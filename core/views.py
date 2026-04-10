from rest_framework import viewsets, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum
from .models import Product, Warehouse, Inventory, Vehicle, Driver
from logistics.models import Order
from payments.models import Transaction
from .serializers import (
    ProductSerializer, WarehouseSerializer, InventorySerializer,
    VehicleSerializer, DriverSerializer
)

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class WarehouseViewSet(viewsets.ModelViewSet):
    queryset = Warehouse.objects.all()
    serializer_class = WarehouseSerializer

class InventoryViewSet(viewsets.ModelViewSet):
    queryset = Inventory.objects.all()
    serializer_class = InventorySerializer

class VehicleViewSet(viewsets.ModelViewSet):
    queryset = Vehicle.objects.all()
    serializer_class = VehicleSerializer

class DriverViewSet(viewsets.ModelViewSet):
    queryset = Driver.objects.all()
    serializer_class = DriverSerializer

class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        total_orders = Order.objects.count()
        active_warehouses = Warehouse.objects.count()
        vehicles_in_transit = Vehicle.objects.filter(status='IN_TRANSIT').count()
        
        # Calculate total revenue from completed transactions
        revenue_data = Transaction.objects.filter(status='COMPLETED').aggregate(total_revenue=Sum('amount'))
        revenue = revenue_data['total_revenue'] or 0
        
        # Pending invoices (mocked from pending transactions for now)
        pending_invoices = Transaction.objects.filter(status='PENDING').count()

        # Fetch recent orders for activity stream
        recent_activity = list(Order.objects.all().order_by('-created_at')[:5].values(
            'id', 'status', 'created_at', 'delivery_address'
        ))

        return Response({
            'total_orders': total_orders,
            'active_warehouses': active_warehouses,
            'vehicles_in_transit': vehicles_in_transit,
            'revenue': float(revenue),
            'pending_invoices': pending_invoices,
            'recent_activity': recent_activity
        })
