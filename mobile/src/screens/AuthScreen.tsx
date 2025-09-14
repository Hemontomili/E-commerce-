import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { auth, googleProvider } from '@/services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';

export default function AuthScreen() {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('secret123');

  async function login() {
    try {
      await signInWithEmailAndPassword(auth(), email.trim(), password);
      Alert.alert('Signed in');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  }
  async function register() {
    try {
      await createUserWithEmailAndPassword(auth(), email.trim(), password);
      Alert.alert('Registered');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  }
  async function google() {
    try {
      await signInWithPopup(auth(), googleProvider);
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  }
  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8 }} />
      <Text>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8 }} />
      <Button title="Login" onPress={login} />
      <Button title="Register" onPress={register} />
      <Button title="Sign In with Google" onPress={google} />
    </View>
  );
}

