import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { useNavigation } from '@react-navigation/native';

type Product = {
  id: string;
  title: string;
  price: number;
  images?: string[];
};

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    async function load() {
      const q = query(collection(db(), 'products'), orderBy('title'), limit(10));
      const snap = await getDocs(q);
      setProducts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
    }
    load();
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 12 }}>Featured</Text>
      <View style={{ gap: 12 }}>
        {products.map((p) => (
          <TouchableOpacity key={p.id} onPress={() => navigation.navigate('ProductDetail', { productId: p.id })}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              {p.images?.[0] ? (
                <Image source={{ uri: p.images[0] }} style={{ width: 72, height: 72, borderRadius: 8 }} />
              ) : null}
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600' }}>{p.title}</Text>
                <Text style={{ marginTop: 4 }}>₹{(p.price / 100).toFixed(2)}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

