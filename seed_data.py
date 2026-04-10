import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from users.models import User
from core.models import Product, Warehouse, Inventory, Vehicle, Driver

def seed():
    # Create Users
    admin, created = User.objects.get_or_create(username='admin', defaults={'role': 'ADMIN', 'email': 'admin@logistics.com'})
    admin.set_password('admin123')
    admin.save()
    
    manager, created = User.objects.get_or_create(username='manager1', defaults={'role': 'WAREHOUSE_MANAGER', 'email': 'manager1@logistics.com'})
    manager.set_password('manager123')
    manager.save()
    
    driver_user, created = User.objects.get_or_create(username='driver1', defaults={'role': 'DRIVER', 'email': 'driver1@logistics.com'})
    driver_user.set_password('driver123')
    driver_user.save()
    
    customer, created = User.objects.get_or_create(username='customer1', defaults={'role': 'CUSTOMER', 'email': 'customer1@logistics.com'})
    customer.set_password('customer123')
    customer.save()

    # Create Warehouse
    warehouse, _ = Warehouse.objects.get_or_create(
        name='Main Central Warehouse',
        location_name='Industrial Area, Mumbai',
        latitude=19.0760,
        longitude=72.8777,
        capacity=10000,
        manager=manager
    )

    # Create Products
    p1, _ = Product.objects.get_or_create(sku='SKU001', name='Industrial Motor', category='Equipment', weight=50.0)
    p2, _ = Product.objects.get_or_create(sku='SKU002', name='Heavy Duty Pipe', category='Construction', weight=20.0)

    # Add Inventory
    Inventory.objects.get_or_create(warehouse=warehouse, product=p1, quantity=100)
    Inventory.objects.get_or_create(warehouse=warehouse, product=p2, quantity=200)

    # Create Vehicle
    vehicle, _ = Vehicle.objects.get_or_create(
        registration_number='MH-01-AB-1234',
        vehicle_type='MEDIUM',
        capacity_weight=2000.0,
        fuel_type='Diesel'
    )

    # Create Driver
    Driver.objects.get_or_create(
        user=driver_user,
        assigned_vehicle=vehicle,
        license_number='DL-1234567890'
    )

    print("Seeding completed successfully!")

if __name__ == '__main__':
    seed()
