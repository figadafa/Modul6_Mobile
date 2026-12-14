import React, { useEffect, useRef } from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { routeToMissionScreen } from '../lib/dispatcher';

// Mengatur perilaku notifikasi saat aplikasi di foreground
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export default function RootLayout() {
  const receivedListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // Cold start: aplikasi dibuka dari keadaan mati karena notifikasi diketuk
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        // Jeda kecil agar router sudah siap
        setTimeout(() => routeToMissionScreen(response), 300);
      }
    });

    // Foreground: notifikasi tiba saat aplikasi sedang dibuka
    receivedListener.current = Notifications.addNotificationReceivedListener((notification) => {
      console.log('Foreground notification:', notification.request.content);
    });

    // Background & foreground: pengguna mengetuk notifikasi
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      routeToMissionScreen(response);
    });

    // Bersihkan listener agar tidak bocor
    return () => {
      receivedListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#09090b' } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="local" />
      <Stack.Screen name="push" />
    </Stack>
  );
}