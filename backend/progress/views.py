from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import UserProgress, Certificate
from courses.models import Chapter, Course, Enrollment
from django.utils import timezone
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from io import BytesIO

class CompleteChapterView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, chapter_id):
        user = request.user
        if user.role != 'STUDENT':
            return Response({"detail": "Only students can track progress."}, status=status.HTTP_403_FORBIDDEN)
            
        chapter = get_object_or_404(Chapter, id=chapter_id)
        course = chapter.course
        
        # 1. Check enrollment
        if not Enrollment.objects.filter(student=user, course=course).exists():
            return Response({"detail": "Not enrolled in this course."}, status=status.HTTP_403_FORBIDDEN)
            
        # 2. Check sequential logic
        # Find all chapters in this course with a lower sequence_order
        previous_chapters = Chapter.objects.filter(course=course, sequence_order__lt=chapter.sequence_order)
        for prev in previous_chapters:
            if not UserProgress.objects.filter(student=user, chapter=prev, is_completed=True).exists():
                return Response({"detail": "You must complete previous chapters first."}, status=status.HTTP_400_BAD_REQUEST)
        
        # 3. Mark as complete
        progress, created = UserProgress.objects.get_or_create(student=user, chapter=chapter)
        progress.is_completed = True
        progress.completed_at = timezone.now()
        progress.save()
        
        return Response({"detail": f"Chapter '{chapter.title}' marked as complete."}, status=status.HTTP_200_OK)

class CourseProgressView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, course_id):
        user = request.user
        course = get_object_or_404(Course, id=course_id)
        
        total_chapters = course.chapters.count()
        completed_chapters = UserProgress.objects.filter(
            student=user, 
            chapter__course=course, 
            is_completed=True
        ).count()
        
        percentage = (completed_chapters / total_chapters * 100) if total_chapters > 0 else 0
        
        return Response({
            "course_id": course.id,
            "total_chapters": total_chapters,
            "completed_chapters": completed_chapters,
            "percentage": percentage
        })

class DownloadCertificateView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, course_id):
        user = request.user
        course = get_object_or_404(Course, id=course_id)
        
        # 1. Check completion
        total_chapters = course.chapters.count()
        completed_chapters = UserProgress.objects.filter(
            student=user, 
            chapter__course=course, 
            is_completed=True
        ).count()
        
        if total_chapters == 0 or completed_chapters < total_chapters:
            return Response({"detail": "Course not 100% complete."}, status=status.HTTP_403_FORBIDDEN)
            
        # 2. Generate PDF
        buffer = BytesIO()
        p = canvas.Canvas(buffer)
        p.setFont("Helvetica-Bold", 24)
        p.drawCentredString(300, 750, "CERTIFICATE OF COMPLETION")
        p.setFont("Helvetica", 18)
        p.drawCentredString(300, 700, "This is to certify that")
        p.setFont("Helvetica-Bold", 20)
        p.drawCentredString(300, 650, user.username)
        p.setFont("Helvetica", 18)
        p.drawCentredString(300, 600, "has successfully completed the course")
        p.setFont("Helvetica-Bold", 20)
        p.drawCentredString(300, 550, course.title)
        p.setFont("Helvetica", 14)
        p.drawCentredString(300, 500, f"Date: {timezone.now().strftime('%Y-%m-%d')}")
        p.showPage()
        p.save()
        
        buffer.seek(0)
        return HttpResponse(buffer, content_type='application/pdf', 
                            headers={'Content-Disposition': f'attachment; filename="certificate_{course.id}.pdf"'})
