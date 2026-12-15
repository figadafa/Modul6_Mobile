// 1.1 IMPORT SECTION
import * as Notifications from 'expo-notifications';

// CODELAB 2: CANCEL SPECIFIC SCHEDULED NOTIFICATION
let activeReminderId: string | null = null;

// 1.2 FUNCTION: START MISSION & SCHEDULE TIMER
export async function startMissionWithReminder(): Promise<string> {
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tactical HQ Alert',
      body: 'Operative! Only 30 minutes remaining to secure your sector!',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 1800, // 30 Minutes
      repeats: false,
    },
  });

  activeReminderId = id;
  console.log('Reminder scheduled with ID:', id);
  return id;
}

// 1.3 FUNCTION: COMPLETE MISSION & CANCEL ALARM EARLY
export async function completeMissionAndCancelAlert(): Promise<boolean> {
  if (!activeReminderId) {
    console.log('No active reminder to cancel.');
    return false;
  }

  await Notifications.cancelScheduledNotificationAsync(activeReminderId);

  activeReminderId = null;
  console.log('Mission accomplished! Scheduled alarm successfully canceled.');
  return true;
}