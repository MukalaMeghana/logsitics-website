from rest_framework import serializers
from .models import Order, OrderItem, Assignment, DeliveryStatusLog
from core.serializers import ProductSerializer, WarehouseSerializer, VehicleSerializer, DriverSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    product_detail = ProductSerializer(source='product', read_only=True)
    class Meta:
        model = OrderItem
        fields = '__all__'

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    customer_name = serializers.ReadOnlyField(source='customer.username')
    warehouse_detail = WarehouseSerializer(source='assigned_warehouse', read_only=True)
    
    class Meta:
        model = Order
        fields = '__all__'

class AssignmentSerializer(serializers.ModelSerializer):
    order_detail = OrderSerializer(source='order', read_only=True)
    vehicle_detail = VehicleSerializer(source='vehicle', read_only=True)
    driver_detail = DriverSerializer(source='driver', read_only=True)
    class Meta:
        model = Assignment
        fields = '__all__'

class DeliveryStatusLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryStatusLog
        fields = '__all__'
