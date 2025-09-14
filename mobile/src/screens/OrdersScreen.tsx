import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { auth, db } from '@/services/firebase';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';

export default function OrdersScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const user = auth().currentUser;
      if (!user) return;
      const q = query(collection(db(), 'orders'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setOrders(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
    })();
  }, []);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>My Orders</Text>
      {orders.map((o) => (
        <View key={o.id} style={{ borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8 }}>
          <Text>ID: {o.id}</Text>
          <Text>Status: {o.status}</Text>
          <Text>Total: ₹{(o.total / 100).toFixed(2)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

