from django.contrib import admin
from .models import ItemType, Item, Purchase, PurchaseItem


@admin.register(ItemType)
class ItemTypeAdmin(admin.ModelAdmin):
    list_display = ("id", "type_name")
    search_fields = ("type_name",)


@admin.register(Item)
class ItemAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "item_type", "stock_available")
    search_fields = ("name",)
    list_filter = ("item_type",)


class PurchaseItemInline(admin.TabularInline):
    model = PurchaseItem
    extra = 1


@admin.register(Purchase)
class PurchaseAdmin(admin.ModelAdmin):
    list_display = ("id", "purchase_date", "supplier_name")
    search_fields = ("supplier_name",)
    inlines = [PurchaseItemInline]


@admin.register(PurchaseItem)
class PurchaseItemAdmin(admin.ModelAdmin):
    list_display = ("id", "purchase", "item", "quantity", "unit_price")
    list_filter = ("item",)