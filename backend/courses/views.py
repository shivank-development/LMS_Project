from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import Course, Chapter, Enrollment
from .serializers import CourseSerializer, CourseDetailSerializer, ChapterSerializer
from accounts.permissions import IsMentorOrAdmin, IsStudentUser
from django.shortcuts import get_object_or_404
from accounts.models import User

class CourseListCreateView(generics.ListCreateAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsMentorOrAdmin()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(mentor=self.request.user)

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Course.objects.all()
        if user.role == 'MENTOR':
            return Course.objects.filter(mentor=user)
        # Students see only assigned courses
        return Course.objects.filter(enrollment__student=user)

class CourseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseDetailSerializer

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsMentorOrAdmin()]
        return [permissions.IsAuthenticated()]

    def get_object(self):
        course = super().get_object()
        user = self.request.user
        if user.role == 'STUDENT':
             # Check if enrolled
             if not Enrollment.objects.filter(student=user, course=course).exists():
                  # Normally 403, but requirement says "Courses must be visible only to assigned students"
                  # and "Unassigned students must not access the course"
                  raise permissions.exceptions.PermissionDenied("You are not enrolled in this course.")
        return course

class ChapterCreateView(generics.CreateAPIView):
    serializer_class = ChapterSerializer
    permission_classes = [IsMentorOrAdmin]

    def perform_create(self, serializer):
        course = get_object_or_404(Course, id=self.kwargs.get('course_id'))
        # Check ownership
        if self.request.user.role != 'ADMIN' and course.mentor != self.request.user:
            raise permissions.exceptions.PermissionDenied("You do not own this course.")
        
        # Auto-increment sequence if not provided? Prompt says "sequence order" is required.
        serializer.save(course=course)

class AssignCourseView(generics.GenericAPIView):
    permission_classes = [IsMentorOrAdmin]

    def post(self, request, pk):
        course = get_object_or_404(Course, pk=pk)
        if request.user.role != 'ADMIN' and course.mentor != request.user:
            return Response({"detail": "Not authorized."}, status=status.HTTP_403_FORBIDDEN)
            
        student_id = request.data.get('student_id')
        student = get_object_or_404(User, id=student_id, role='STUDENT')
        
        Enrollment.objects.get_or_create(student=student, course=course)
        return Response({"detail": f"Course assigned to {student.username}."}, status=status.HTTP_201_CREATED)
