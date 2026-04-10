from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Order, OrderItem, Assignment, DeliveryStatusLog
from .serializers import *
from core.models import Warehouse, Inventory, Vehicle, Driver
import math

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

    def perform_create(self, serializer):
        order = serializer.save(customer=self.request.user)
        self.smart_allocate(order)

    def smart_allocate(self, order):
        # Calculate nearest warehouse
        warehouses = Warehouse.objects.all()
        if not warehouses:
            return

        def calculate_distance(lat1, lon1, lat2, lon2):
            return math.sqrt((lat1 - lat2)**2 + (lon1 - lon2)**2)

        warehouse_distances = []
        for w in warehouses:
            dist = calculate_distance(order.latitude, order.longitude, w.latitude, w.longitude)
            warehouse_distances.append((w, dist))

        # Sort by distance
        warehouse_distances.sort(key=lambda x: x[1])

        # Check stock in nearest warehouses
        order_items = OrderItem.objects.filter(order=order)
        allocated = False

        for warehouse, distance in warehouse_distances:
            stock_available = True
            for item in order_items:
                inventory = Inventory.objects.filter(warehouse=warehouse, product=item.product).first()
                if not inventory or inventory.quantity < item.quantity:
                    stock_available = False
                    break
            
            if stock_available:
                # Deduct stock and assign warehouse
                for item in order_items:
                    inventory = Inventory.objects.get(warehouse=warehouse, product=item.product)
                    inventory.quantity -= item.quantity
                    inventory.save()
                
                order.assigned_warehouse = warehouse
                order.status = 'SCHEDULED'
                order.save()
                allocated = True
                # Auto-assign vehicle and driver
                self.assign_logistics(order)
                break
        
        if not allocated:
            order.status = 'BACKORDER'
            order.save()

    def assign_logistics(self, order):
        # Find available smallest vehicle that can carry the order
        total_weight = sum(item.product.weight * item.quantity for item in order.items.all())
        
        vehicles = Vehicle.objects.filter(status='AVAILABLE', capacity_weight__gte=total_weight).order_by('capacity_weight')
        drivers = Driver.objects.filter(status='AVAILABLE')

        if vehicles.exists() and drivers.exists():
            vehicle = vehicles.first()
            driver = drivers.first()
            
            Assignment.objects.create(
                order=order,
                vehicle=vehicle,
                driver=driver
            )
            
            vehicle.status = 'IN_TRANSIT'
            vehicle.save()
            driver.status = 'ON_DELIVERY'
            driver.save()
            
            order.status = 'DISPATCHED'
            order.save()


class AssignmentViewSet(viewsets.ModelViewSet):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer

class DeliveryStatusLogViewSet(viewsets.ModelViewSet):
    queryset = DeliveryStatusLog.objects.all()
    serializer_class = DeliveryStatusLogSerializer
