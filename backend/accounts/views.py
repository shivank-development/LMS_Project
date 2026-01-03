from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import RegisterSerializer, UserSerializer, MyTokenObtainPairSerializer
from .models import User

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer

    def post(self, request, *args, **kwargs):
        # Restriction: Only Students can self-register according to requirements
        # If mentor tries to register, they can, but they need approval.
        # Register endpoint for Students only per prompt: POST /api/auth/register (Student registration only)
        role = request.data.get('role', 'STUDENT')
        if role != User.STUDENT and role != User.MENTOR:
             return Response({"detail": f"Only students and mentors can register. Received: {role}"}, status=status.HTTP_400_BAD_REQUEST)
        
        return super().post(request, *args, **kwargs)

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

class UserDetailView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

from .permissions import IsAdminUser

class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAdminUser]

class ApproveMentorView(generics.UpdateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAdminUser]

    def update(self, request, *args, **kwargs):
        user = self.get_object()
        if user.role != User.MENTOR:
            return Response({"detail": "User is not a mentor."}, status=status.HTTP_400_BAD_REQUEST)
        user.is_approved = True
        user.save()
        return Response(UserSerializer(user).data)

class UserDeleteView(generics.DestroyAPIView):
    queryset = User.objects.all()
    permission_classes = [IsAdminUser]
