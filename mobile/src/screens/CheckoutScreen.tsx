import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useCartStore } from '@/store/useCartStore';

export default function CheckoutScreen() {
  const { items, clear } = useCartStore();
  const [address, setAddress] = useState('123 Main St, City');
  const [payment, setPayment] = useState<'razorpay' | 'stripe' | 'cod'>('razorpay');
  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  function mockPay() {
    // Placeholder to demonstrate flow; real payment via server-driven Razorpay/Stripe Checkout
    Alert.alert('Payment', `Simulated ${payment.toUpperCase()} payment for ₹${(total / 100).toFixed(2)}`);
    clear();
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>Checkout</Text>
      <Text>Shipping Address</Text>
      <TextInput
        value={address}
        onChangeText={setAddress}
        placeholder="Enter address"
        style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8 }}
        accessibilityLabel="Address input"
      />
      <Text>Payment Method</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button title="Razorpay" onPress={() => setPayment('razorpay')} />
        <Button title="Stripe" onPress={() => setPayment('stripe')} />
        <Button title="COD" onPress={() => setPayment('cod')} />
      </View>
      <Text style={{ fontSize: 16, fontWeight: '600' }}>Total: ₹{(total / 100).toFixed(2)}</Text>
      <Button title="Place Order" onPress={mockPay} />
    </View>
  );
}

