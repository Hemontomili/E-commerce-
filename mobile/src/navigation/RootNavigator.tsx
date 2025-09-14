import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '@/screens/HomeScreen';
import CartScreen from '@/screens/CartScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import ProductDetailScreen from '@/screens/ProductDetailScreen';
import CategoryScreen from '@/screens/CategoryScreen';
import CheckoutScreen from '@/screens/CheckoutScreen';
import AuthScreen from '@/screens/AuthScreen';
import OrdersScreen from '@/screens/OrdersScreen';
import SearchScreen from '@/screens/SearchScreen';

export type RootStackParamList = {
  Tabs: undefined;
  ProductDetail: { productId: string };
  Category: { categoryId: string };
  Checkout: undefined;
  Auth: undefined;
  Orders: undefined;
  Search: undefined;
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}

