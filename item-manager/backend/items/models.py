# from django.db import models


# class ItemType(models.Model):
#     type_name = models.CharField(max_length=100, unique=True)

#     class Meta:
#         db_table = "item_types"

#     def __str__(self):
#         return self.type_name


# class Item(models.Model):
#     name = models.CharField(max_length=200)
#     purchase_date = models.DateField()
#     stock_available = models.PositiveIntegerField(default=0)

#     item_type = models.ForeignKey(
#         ItemType,
#         on_delete=models.PROTECT,
#         related_name="items"
#     )

#     class Meta:
#         db_table = "items"

#     def __str__(self):
#         return self.name

from django.db import models


class ItemType(models.Model):
    type_name = models.CharField(max_length=100, unique=True)

    class Meta:
        db_table = "item_types"

    def __str__(self):
        return self.type_name


class Item(models.Model):
    name = models.CharField(max_length=200)
    stock_available = models.PositiveIntegerField(default=0)

    item_type = models.ForeignKey(
        ItemType,
        on_delete=models.PROTECT,
        related_name="items"
    )

    class Meta:
        db_table = "items"

    def __str__(self):
        return self.name


class Purchase(models.Model):
    purchase_date = models.DateField()
    supplier_name = models.CharField(max_length=200, blank=True)
    note = models.TextField(blank=True)

    class Meta:
        db_table = "purchases"

    def __str__(self):
        return f"Purchase #{self.id} - {self.purchase_date}"


class PurchaseItem(models.Model):
    purchase = models.ForeignKey(
        Purchase,
        on_delete=models.CASCADE,
        related_name="purchase_items"
    )

    item = models.ForeignKey(
        Item,
        on_delete=models.PROTECT,
        related_name="purchase_items"
    )

    quantity = models.PositiveIntegerField(default=1)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        db_table = "purchase_items"

    def __str__(self):
        return f"{self.item.name} - {self.quantity}"

    @property
    def total_price(self):
        return self.quantity * self.unit_price