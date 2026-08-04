from django.urls import path
from .views import BuyerListCreate, BuyerRetrieveUpdateDelete

urlpatterns = [
    path("buyers/", BuyerListCreate.as_view(), name="buyer-list"),
    path("buyers/<int:pk>/", BuyerRetrieveUpdateDelete.as_view(), name="buyer-detail"),
]