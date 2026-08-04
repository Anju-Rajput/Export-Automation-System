from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .utils import validate_email

@api_view(["POST"])
def check_email(request):

    email = request.data.get("email")

    is_valid = validate_email(email)

    return Response({
        "email": email,
        "valid": is_valid
    })