from django.urls import path
from .views import RegisterView, MyTokenObtainPairView, UserDetailView, UserListView, ApproveMentorView, UserDeleteView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', MyTokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('me/', UserDetailView.as_view(), name='user_detail'),
    # Admin only
    path('users/', UserListView.as_view(), name='user-list'),
    path('users/<int:pk>/approve/', ApproveMentorView.as_view(), name='approve-mentor'),
    path('users/<int:pk>/', UserDeleteView.as_view(), name='user-delete'),
]
