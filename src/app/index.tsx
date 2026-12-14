import { View, Button, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modul 6 - Push Notification</Text>
      <Button title="Notifikasi Lokal & Terjadwal" onPress={() => router.push('/local')} />
      <View style={{ height: 12 }} />
      <Button title="Push & Token" onPress={() => router.push('/push')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 24 },
});