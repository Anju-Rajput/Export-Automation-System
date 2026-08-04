from rest_framework.decorators import api_view
from rest_framework.response import Response
from .utils import generate_email

@api_view(["POST"])
def ai_email(request):

    company = request.data.get("company")
    product = request.data.get("product")

    result = generate_email(company, product)

    return Response({
        "email": result
    })