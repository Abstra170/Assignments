from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import ItemTypeViewSet, ItemViewSet, PurchaseViewSet


router = DefaultRouter()

router.register(r"item-types", ItemTypeViewSet, basename="item-type")
router.register(r"items", ItemViewSet, basename="item")
router.register(r"purchases", PurchaseViewSet, basename="purchase")


urlpatterns = [
    path("", include(router.urls)),
]