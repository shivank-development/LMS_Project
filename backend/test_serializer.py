import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.serializers import RegisterSerializer
from accounts.models import User

data = {
    "username": "lavi",
    "password": "password123",
    "email": "lavisingh4048@gmail.com",
    "role": "MENTOR"
}

serializer = RegisterSerializer(data=data)
if serializer.is_valid():
    try:
        user = serializer.save()
        print(f"Success: User {user.username} created with role {user.role}")
    except Exception as e:
        print(f"Creation Error: {e}")
else:
    print(f"Validation Error: {serializer.errors}")
