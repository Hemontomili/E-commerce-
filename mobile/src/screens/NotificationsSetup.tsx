import React, { useEffect, useState } from 'react';
import { View, Text, Button, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export default function NotificationsSetup() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') return;
      const t = await Notifications.getExpoPushTokenAsync();
      setToken(t.data);
      if (Platform.OS === 'android') {
        Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
        });
      }
    })();
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <Text>Notifications Token:</Text>
      <Text selectable numberOfLines={2}>{token || 'Not granted'}</Text>
      <Button title="Test Local Notification" onPress={() => Notifications.scheduleNotificationAsync({ content: { title: 'Hello', body: 'Test' }, trigger: null })} />
    </View>
  );
}

