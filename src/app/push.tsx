import { useState } from 'react';
import { ActivityIndicator, Alert, Button, StyleSheet, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { registerForPushNotificationsAsync } from '../lib/notificationService';

export default function PushScreen() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('Belum terdaftar');

 async function handleRegister() {
  setLoading(true);
  setStatus('Mendaftarkan...');
  try {
    const token = await registerForPushNotificationsAsync();
    setExpoPushToken(token);
    setStatus(token ? 'Terdaftar' : 'Gagal mendapatkan token');
  } catch (e) {
    console.error(e);
    setStatus('Error: ' + String(e));
  } finally {
    setLoading(false);
  }
}

  async function copyToken() {
    if (!expoPushToken) return;
    await Clipboard.setStringAsync(expoPushToken);
    Alert.alert('Tersalin', 'Token sudah disalin ke clipboard.');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Status: {status}</Text>
      {loading && <ActivityIndicator style={{ marginVertical: 12 }} />}
      <Text selectable style={styles.token}>{expoPushToken ?? 'Token belum tersedia'}</Text>
      <Button title="Daftar & Ambil Token" onPress={handleRegister} disabled={loading} />
      <View style={styles.gap} />
      <Button title="Salin Token" onPress={copyToken} disabled={!expoPushToken} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  label: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  token: { fontFamily: 'monospace', textAlign: 'center', marginVertical: 16 },
  gap: { height: 8 },
});