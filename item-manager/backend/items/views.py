from rest_framework.viewsets import ModelViewSet

from .models import ItemType, Item, Purchase
from .serializers import (
    ItemTypeSerializer,
    ItemSerializer,
    PurchaseSerializer,
)


class ItemTypeViewSet(ModelViewSet):
    queryset = ItemType.objects.all().order_by("type_name")
    serializer_class = ItemTypeSerializer


class ItemViewSet(ModelViewSet):
    queryset = Item.objects.select_related("item_type").all().order_by("name")
    serializer_class = ItemSerializer


class PurchaseViewSet(ModelViewSet):
    queryset = Purchase.objects.prefetch_related(
        "purchase_items__item"
    ).all().order_by("-purchase_date", "-id")

    serializer_class = PurchaseSerializer
    