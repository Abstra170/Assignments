from rest_framework import serializers
from .models import ItemType, Item, Purchase, PurchaseItem
from django.db import transaction


class ItemTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ItemType
        fields = "__all__"


class ItemSerializer(serializers.ModelSerializer):
    item_type_name = serializers.CharField(
        source="item_type.type_name",
        read_only=True
    )

    class Meta:
        model = Item
        fields = [
            "id",
            "name",
            "stock_available",
            "item_type",
            "item_type_name",
        ]


class PurchaseItemSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(
        source="item.name",
        read_only=True
    )

    total_price = serializers.SerializerMethodField()

    class Meta:
        model = PurchaseItem
        fields = [
            "id",
            "item",
            "item_name",
            "quantity",
            "unit_price",
            "total_price",
        ]

    def get_total_price(self, obj):
        return obj.quantity * obj.unit_price


class PurchaseSerializer(serializers.ModelSerializer):
    purchase_items = PurchaseItemSerializer(many=True)

    class Meta:
        model = Purchase
        fields = [
            "id",
            "purchase_date",
            "supplier_name",
            "note",
            "purchase_items",
        ]

    def create(self, validated_data):
        purchase_items_data = validated_data.pop("purchase_items")

        with transaction.atomic():
            purchase = Purchase.objects.create(**validated_data)

            for purchase_item_data in purchase_items_data:
                item = purchase_item_data["item"]
                quantity = purchase_item_data["quantity"]

                PurchaseItem.objects.create(
                    purchase=purchase,
                    **purchase_item_data
                )

                item.stock_available = item.stock_available + quantity
                item.save()

        return purchase