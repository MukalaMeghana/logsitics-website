from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('ADMIN', 'Admin'),
        ('WAREHOUSE_MANAGER', 'Warehouse Manager'),
        ('DRIVER', 'Driver'),
        ('CUSTOMER', 'Customer'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='CUSTOMER')
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.username} ({self.role})"

class OrganizationSettings(models.Model):
    name = models.CharField(max_length=255, default="Test Organization")
    contact_email = models.EmailField(default="admin@logistics.com")
    physical_address = models.TextField(default="Industrial Area, 400001, Mumbai, India")
