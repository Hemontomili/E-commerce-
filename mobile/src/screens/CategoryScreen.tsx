import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function CategoryScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const categoryId = route.params?.categoryId;

  useEffect(() => {
    async function load() {
      const q = query(collection(db(), 'products'), where('categoryId', '==', categoryId));
      const snap = await getDocs(q);
      setProducts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
    }
    if (categoryId) load();
  }, [categoryId]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>Category</Text>
      {products.map((p) => (
        <TouchableOpacity key={p.id} onPress={() => navigation.navigate('ProductDetail', { productId: p.id })}>
          <View>
            <Text style={{ fontWeight: '600' }}>{p.title}</Text>
            <Text>₹{(p.price / 100).toFixed(2)}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

