from django.urls import path
from .views import CompleteChapterView, CourseProgressView, DownloadCertificateView

urlpatterns = [
    path('chapter/<int:chapter_id>/complete/', CompleteChapterView.as_view(), name='complete-chapter'),
    path('course/<int:course_id>/', CourseProgressView.as_view(), name='course-progress'),
    path('certificate/<int:course_id>/', DownloadCertificateView.as_view(), name='download-certificate'),
]
