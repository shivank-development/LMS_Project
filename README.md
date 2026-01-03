# Internship Learning Management System (LMS)

A full-stack LMS with strict Role-Based Access Control, sequential learning paths, and dynamic certificate generation.

## My AI Usage

### AI Tools Used
- **Antigravity (Google DeepMind)**: Used for architecture planning, code generation, and debugging.

### How AI was Used
- **Backend**: AI helped design the custom User model and RBAC permission classes in Django.
- **Frontend**: AI generated the premium glassmorphic CSS and the sequential access logic in React.
- **Troubleshooting**: AI identified and fixed an import error in the accounts views.

### Reflection
AI significantly improved productivity by handling boilerplate code (serializers, basic views, CSS structure) while allowing me to focus on business logic like the sequential progress tracking and certificate eligibility conditions.

## Tech Stack
- **Backend**: Django, Django REST Framework, JWT (SimpleJWT), SQLite (Dev).
- **Frontend**: React (TypeScript), Vite, Vanilla CSS, Lucide Icons.
- **PDF**: ReportLab.

## Setup Instructions

### Backend
1. `cd backend`
2. `python -m venv venv`
3. `.\venv\Scripts\activate`
4. `pip install -r requirements.txt` (or manually install django, djangorestframework, djangorestframework-simplejwt, django-cors-headers, reportlab, pillow)
5. `python manage.py migrate`
6. `python manage.py runserver`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Roles
- **Student**: `role: STUDENT` (Self-register)
- **Mentor**: `role: MENTOR` (Requires Admin approval)
- **Admin**: Create via `python manage.py createsuperuser` and set `role='ADMIN'`.
