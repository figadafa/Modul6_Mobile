import { View, Button, StyleSheet } from 'react-native';
import { scheduleFiveSecondNotification } from '../lib/code1';
import { startMissionWithReminder, completeMissionAndCancelAlert } from '../lib/code2';

export default function LocalScreen() {
  return (
    <View style={styles.container}>
      <Button title="Pengingat Makan Siang (12:00)" onPress={scheduleFiveSecondNotification} />
      <View style={styles.gap} />
      <Button title="Mulai Sesi Belajar 30 Menit" onPress={startMissionWithReminder} />
      <View style={styles.gap} />
      <Button title="Selesai Lebih Awal (Batalkan)" onPress={completeMissionAndCancelAlert} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  gap: { height: 8 },
});