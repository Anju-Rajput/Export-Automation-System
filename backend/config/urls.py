from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("buyers.urls")),
    path("api/auth/", include("users.urls")),
    path("api/", include("email_extractor.urls")),
    path("api/", include("email_validation.urls")),
    path("api/", include("ai.urls")),
    path("api/email/", include("email_campaign.urls")),
]