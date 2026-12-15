import { View, Button, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modul 6 - Push Notification</Text>

      <Text style={styles.section}>Codelab 1 - Pengingat Harian</Text>
      <Button title="Buka Codelab 1" onPress={() => router.push('/local')} />

      <View style={styles.gap} />

      <Text style={styles.section}>Codelab 2 - Batalkan Notifikasi</Text>
      <Button title="Buka Codelab 2" onPress={() => router.push('/local')} />

      <View style={styles.gap} />

      <Text style={styles.section}>Codelab 3 - Routing Notifikasi</Text>
      <Text style={styles.hint}>
        Kirim notifikasi dengan data {'{"screen": "/local"}'} lalu ketuk notifikasinya.
      </Text>
      <Button title="Buka Push & Token" onPress={() => router.push('/push')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 24, color: '#fafafa' },
  section: { fontSize: 16, fontWeight: '600', marginTop: 8, marginBottom: 6, color: '#fafafa' },
  hint: { fontSize: 13, color: '#a1a1aa', marginBottom: 6 },
  gap: { height: 16 },
});