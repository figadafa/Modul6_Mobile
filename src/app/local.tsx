import { useState } from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';
import { scheduleFiveSecondNotification } from '../lib/code1';
import { startMissionWithReminder, completeMissionAndCancelAlert } from '../lib/code2';

export default function LocalScreen() {
  const [status, setStatus] = useState('Belum ada aksi.');

  async function onDaily() {
    await scheduleFiveSecondNotification();
    setStatus('✅ Codelab 1: pengingat harian berhasil dijadwalkan.');
  }

  async function onStart() {
    const id = await startMissionWithReminder();
    setStatus(`✅ Codelab 2: timer 30 menit dijadwalkan. ID: ${id.slice(0, 8)}...`);
  }

  async function onCancel() {
    const ok = await completeMissionAndCancelAlert();
    setStatus(
      ok
        ? '✅ Codelab 2: notifikasi berhasil dibatalkan.'
        : '⚠️ Codelab 2: tidak ada timer aktif untuk dibatalkan.'
    );
  }

  return (
    <View style={styles.container}>
      <Button title="Pengingat Makan Siang (12:00)" onPress={onDaily} />
      <View style={styles.gap} />
      <Button title="Mulai Sesi Belajar 30 Menit" onPress={onStart} />
      <View style={styles.gap} />
      <Button title="Selesai Lebih Awal (Batalkan)" onPress={onCancel} />

      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  gap: { height: 8 },
  status: { marginTop: 24, textAlign: 'center', fontSize: 14, color: '#fafafa' },
});