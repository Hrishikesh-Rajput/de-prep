import { Platform } from 'react-native';

let N = null;
const load = () => {
  if (N) return N;
  try {
    N = require('expo-notifications');
  } catch (e) {
    N = null;
  }
  return N;
};

const BODY = 'Keep your streak alive. A few minutes of Data Engineering today.';

export async function enableReminder(hour, minute) {
  const Notif = load();
  if (!Notif) return { ok: false, msg: 'Notifications are not available in this build.' };
  try {
    Notif.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true, shouldShowBanner: true, shouldShowList: true,
        shouldPlaySound: false, shouldSetBadge: false,
      }),
    });
    if (Platform.OS === 'android') {
      await Notif.setNotificationChannelAsync('reminders', {
        name: 'Daily reminder',
        importance: Notif.AndroidImportance.DEFAULT,
      });
    }
    let { status } = await Notif.getPermissionsAsync();
    if (status !== 'granted') ({ status } = await Notif.requestPermissionsAsync());
    if (status !== 'granted') {
      return { ok: false, msg: 'Permission denied. Allow notifications for this app in system settings.' };
    }
    await Notif.cancelAllScheduledNotificationsAsync();
    await Notif.scheduleNotificationAsync({
      content: { title: 'DE Prep', body: BODY },
      trigger: {
        type: Notif.SchedulableTriggerInputTypes?.DAILY ?? 'daily',
        hour,
        minute,
        channelId: 'reminders',
      },
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, msg: String(e.message || e) };
  }
}

export async function disableReminder() {
  const Notif = load();
  if (!Notif) return;
  try {
    await Notif.cancelAllScheduledNotificationsAsync();
  } catch (e) {}
}

export async function testReminder() {
  const Notif = load();
  if (!Notif) return { ok: false, msg: 'Notifications are not available in this build.' };
  try {
    const r = await enableReminder(20, 0); // makes sure permission and channel exist
    if (!r.ok) return r;
    await Notif.scheduleNotificationAsync({
      content: { title: 'DE Prep', body: BODY },
      trigger: {
        type: Notif.SchedulableTriggerInputTypes?.TIME_INTERVAL ?? 'timeInterval',
        seconds: 3,
        channelId: 'reminders',
      },
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, msg: String(e.message || e) };
  }
}