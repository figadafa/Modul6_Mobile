import { router } from 'expo-router';
import type * as Notifications from 'expo-notifications';

const HOME_SCREEN = '/';

// Layar yang boleh dituju dari payload. Mencegah payload asing membuka rute sembarangan.
const ALLOWED_SCREENS = ['/', '/local', '/push'];

/**
 * Membaca payload notifikasi yang diketuk dan mengarahkan pengguna ke layar yang sesuai.
 * Jika `screen` tidak ada atau tidak valid, pengguna diarahkan ke beranda.
 */
export function routeToMissionScreen(
  response: Notifications.NotificationResponse | null | undefined
) {
  if (!response) return;

  const data = response.notification.request.content.data as
    | Record<string, unknown>
    | undefined;

  const screen = typeof data?.screen === 'string' ? data.screen : undefined;
  const target = screen && ALLOWED_SCREENS.includes(screen) ? screen : HOME_SCREEN;

  console.log('Routing to:', target, 'payload:', data);
  router.push(target as any);
}