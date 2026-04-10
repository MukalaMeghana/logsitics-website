from rest_framework import serializers
from .models import PaymentMethod, Transaction

class PaymentMethodSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentMethod
        fields = ['id', 'provider', 'last4', 'expiry_date', 'is_default', 'created_at']
        read_only_fields = ['id', 'created_at']

class TransactionSerializer(serializers.ModelSerializer):
    payment_method_details = PaymentMethodSerializer(source='payment_method', read_only=True)

    class Meta:
        model = Transaction
        fields = ['id', 'invoice_id', 'amount', 'currency', 'status', 'payment_method', 'payment_method_details', 'created_at']
        read_only_fields = ['id', 'created_at', 'status']
