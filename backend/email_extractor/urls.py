from django.urls import path
from .views import email_search

urlpatterns = [
    path("extract-email/", email_search),
]