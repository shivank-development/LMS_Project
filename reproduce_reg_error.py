import requests

url = "http://localhost:8000/api/auth/register/"
data = {
    "username": "testmentor",
    "password": "password123",
    "email": "test@example.com",
    "role": "MENTOR"
}

try:
    response = requests.post(url, json=data)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
