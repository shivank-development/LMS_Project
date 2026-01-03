from django.urls import path
from .views import CourseListCreateView, CourseDetailView, ChapterCreateView, AssignCourseView

urlpatterns = [
    path('', CourseListCreateView.as_view(), name='course-list'),
    path('<int:pk>/', CourseDetailView.as_view(), name='course-detail'),
    path('<int:course_id>/chapters/', ChapterCreateView.as_view(), name='chapter-create'),
    path('<int:pk>/assign/', AssignCourseView.as_view(), name='course-assign'),
]
