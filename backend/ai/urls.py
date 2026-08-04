from django.urls import path
from .views import ai_email

urlpatterns = [
    path("generate-email/", ai_email),
]