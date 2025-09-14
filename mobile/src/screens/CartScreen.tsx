import React, { useEffect } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useCartStore } from '@/store/useCartStore';
import { useNavigation } from '@react-navigation/native';

export default function CartScreen() {
  const { items, load, setQuantity, removeItem } = useCartStore();
  const navigation = useNavigation<any>();

  useEffect(() => {
    load();
  }, [load]);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.productId}
        ListEmptyComponent={<Text>Your cart is empty.</Text>}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: '600' }}>{item.title}</Text>
            <Text>Qty: {item.quantity}</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
              <Button title="-" onPress={() => setQuantity(item.productId, Math.max(1, item.quantity - 1))} />
              <Button title="+" onPress={() => setQuantity(item.productId, item.quantity + 1)} />
              <Button title="Remove" onPress={() => removeItem(item.productId)} />
            </View>
          </View>
        )}
      />
      <Text style={{ fontSize: 18, fontWeight: '700', marginVertical: 12 }}>Total: ₹{(total / 100).toFixed(2)}</Text>
      <Button title="Checkout" onPress={() => navigation.navigate('Checkout')} />
    </View>
  );
}

