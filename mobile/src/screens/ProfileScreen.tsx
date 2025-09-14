import React from 'react';
import { View, Text, Button } from 'react-native';
import { auth } from '@/services/firebase';
import { signOut } from 'firebase/auth';

export default function ProfileScreen() {
  const user = auth().currentUser;
  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>Profile</Text>
      {user ? <Text>{user.email}</Text> : <Text>Not signed in</Text>}
      {user ? <Button title="Sign out" onPress={() => signOut(auth())} /> : null}
    </View>
  );
}

