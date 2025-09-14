import React, { useEffect, useState } from 'react';
import { View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
import { collection, getDocs, limit, orderBy, query, startAt, endAt } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { useNavigation } from '@react-navigation/native';

export default function SearchScreen() {
  const [qtext, setQtext] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    const t = setTimeout(async () => {
      if (!qtext) return setResults([]);
      const q = query(collection(db(), 'products'), orderBy('title'), startAt(qtext), endAt(qtext + '\uf8ff'), limit(10));
      const snap = await getDocs(q);
      setResults(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
    }, 250);
    return () => clearTimeout(t);
  }, [qtext]);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput value={qtext} onChangeText={setQtext} placeholder="Search products" style={{ borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 8, marginBottom: 12 }} />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
            <Text style={{ paddingVertical: 8 }}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

