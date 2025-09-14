import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Button } from 'react-native';
import { db } from '@/services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useCartStore } from '@/store/useCartStore';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '@/navigation/RootNavigator';

export default function ProductDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'ProductDetail'>>();
  const { productId } = route.params;
  const [product, setProduct] = useState<any>(null);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    async function load() {
      const ref = doc(db(), 'products', productId);
      const snap = await getDoc(ref);
      setProduct({ id: snap.id, ...(snap.data() as any) });
    }
    load();
  }, [productId]);

  if (!product) return <Text style={{ padding: 16 }}>Loading...</Text>;

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      {product.images?.[0] ? (
        <Image source={{ uri: product.images[0] }} style={{ width: '100%', height: 300, borderRadius: 12 }} />
      ) : null}
      <Text style={{ fontSize: 22, fontWeight: '700' }}>{product.title}</Text>
      <Text>₹{(product.price / 100).toFixed(2)}</Text>
      <Text>{product.description}</Text>
      <Button
        title="Add to Cart"
        onPress={() =>
          addItem({ productId: product.id, title: product.title, price: product.price, quantity: 1, image: product.images?.[0] })
        }
      />
    </ScrollView>
  );
}

