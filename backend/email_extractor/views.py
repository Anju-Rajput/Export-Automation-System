from rest_framework.decorators import api_view
from rest_framework.response import Response
from .utils import extract_emails

@api_view(["POST"])
def email_search(request):
    website = request.data.get("website")

    emails = extract_emails(website)

    return Response({
        "emails": emails
    })