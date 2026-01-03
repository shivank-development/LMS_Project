from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    STUDENT = 'STUDENT'
    MENTOR = 'MENTOR'
    ADMIN = 'ADMIN'
    
    ROLE_CHOICES = [
        (STUDENT, 'Student'),
        (MENTOR, 'Mentor'),
        (ADMIN, 'Admin'),
    ]
    
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default=STUDENT)
    is_approved = models.BooleanField(default=False) # Specifically for Mentors
    
    def save(self, *args, **kwargs):
        # Admins and Students are auto-approved for simplicity in this project
        # or handled separately. But specifically, Mentors need manual approval.
        if self.role == self.ADMIN or self.role == self.STUDENT:
            self.is_approved = True
        super().save(*args, **kwargs)

    @property
    def is_mentor(self):
        return self.role == self.MENTOR

    @property
    def is_student(self):
        return self.role == self.STUDENT

    @property
    def is_admin_role(self):
        return self.role == self.ADMIN or self.is_superuser
