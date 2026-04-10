from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import PaymentMethod, Transaction
from .serializers import PaymentMethodSerializer, TransactionSerializer

class PaymentMethodViewSet(viewsets.ModelViewSet):
    serializer_class = PaymentMethodSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return PaymentMethod.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # If this is the first payment method, make it default
        is_default = not PaymentMethod.objects.filter(user=self.request.user).exists()
        serializer.save(user=self.request.user, is_default=is_default)

class TransactionViewSet(viewsets.ModelViewSet):
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)

    @action(detail=False, methods=['post'])
    def process_payment(self, request):
        invoice_id = request.data.get('invoice_id')
        amount = request.data.get('amount')
        payment_method_id = request.data.get('payment_method_id')

        if not all([invoice_id, amount, payment_method_id]):
            return Response({'error': 'Missing required fields'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            payment_method = PaymentMethod.objects.get(id=payment_method_id, user=request.user)
        except PaymentMethod.DoesNotExist:
            return Response({'error': 'Payment method not found'}, status=status.HTTP_404_NOT_FOUND)

        # MOCK PAYMENT LOGIC
        # In a real app, this is where you'd call Stripe/Braintree/etc.
        transaction = Transaction.objects.create(
            user=request.user,
            payment_method=payment_method,
            invoice_id=invoice_id,
            amount=amount,
            status='COMPLETED'  # For our mock, we just assume it works
        )

        return Response(TransactionSerializer(transaction).data, status=status.HTTP_201_CREATED)
