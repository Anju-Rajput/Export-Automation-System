from django.urls import path
from .views import check_email

urlpatterns = [
    path("validate-email/", check_email),
]