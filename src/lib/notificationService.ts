import { Alert, Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

export async function registerForPushNotificationsAsync(): Promise<string | null> {
  // 1. Harus perangkat fisik
  if (!Device.isDevice) {
    Alert.alert('Perangkat tidak valid', 'Gunakan perangkat fisik untuk push notification.');
    return null;
  }

    // 2. Channel Android (wajib Android 8.0+)
  if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync('default', {
      name: 'General Tactical Notifications',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#fafafa',
      sound: null,
    });
    } catch (e) {
      console.warn('Gagal membuat channel:', e);
    }
  }

  // 3. Izin pengguna
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    Alert.alert('Permission Denied', 'Kamu tidak akan menerima push notification.');
    return null;
  }

  // 4. Ambil ExponentPushToken
  try {
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
    if (!projectId) throw new Error('projectId tidak ditemukan. Jalankan `npx eas-cli init`.');

    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    console.log('Expo Push Token:', token);
    return token;
  } catch (error) {
    console.error('Gagal mendapatkan push token:', error);
    return null;
  }
}