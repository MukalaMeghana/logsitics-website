from django.db import models
from django.conf import settings

class Product(models.Model):
    sku = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    weight = models.FloatField(help_text="Weight in kg")
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.sku})"

class Warehouse(models.Model):
    name = models.CharField(max_length=200)
    location_name = models.CharField(max_length=255)
    latitude = models.FloatField()
    longitude = models.FloatField()
    capacity = models.FloatField(help_text="Storage capacity in cubic meters or kg")
    manager = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, limit_choices_to={'role': 'WAREHOUSE_MANAGER'})

    def __str__(self):
        return self.name

class Inventory(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    warehouse = models.ForeignKey(Warehouse, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=0)
    last_updated = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Inventories"
        unique_together = ('product', 'warehouse')

class Vehicle(models.Model):
    VEHICLE_TYPES = (
        ('SMALL', 'Small Van'),
        ('MEDIUM', 'Medium Truck'),
        ('LARGE', 'Heavy Duty Truck'),
    )
    vehicle_type = models.CharField(max_length=20, choices=VEHICLE_TYPES)
    registration_number = models.CharField(max_length=20, unique=True)
    capacity_weight = models.FloatField(help_text="Max weight in kg")
    fuel_type = models.CharField(max_length=50)
    status = models.CharField(max_length=20, default='AVAILABLE', choices=(
        ('AVAILABLE', 'Available'),
        ('IN_TRANSIT', 'In Transit'),
        ('MAINTENANCE', 'Maintenance'),
    ))

    def __str__(self):
        return f"{self.registration_number} ({self.vehicle_type})"

class Driver(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, limit_choices_to={'role': 'DRIVER'})
    assigned_vehicle = models.ForeignKey(Vehicle, on_delete=models.SET_NULL, null=True, blank=True)
    license_number = models.CharField(max_length=50, unique=True)
    status = models.CharField(max_length=20, default='AVAILABLE', choices=(
        ('AVAILABLE', 'Available'),
        ('ON_DELIVERY', 'On Delivery'),
        ('OFF_DUTY', 'Off Duty'),
    ))

    def __str__(self):
        return self.user.get_full_name() or self.user.username
