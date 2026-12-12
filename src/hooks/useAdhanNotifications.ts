import { useEffect, useRef } from 'react';
import { getAppSetting } from '../data/settings';

/**
 * Fires a local notification when the next prayer time arrives. The browser
 * only schedules while the page is open; the settings screen remains the place
 * where the user grants notification permission.
 */
export function useAdhanNotifications(
  nextPrayerName: string,
  nextPrayerTime: string
): void {
  const notifiedRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    if (!getAppSetting('adhanNotifications')) return;
    if (!nextPrayerTime) return;

    const [hours, minutes] = nextPrayerTime.split(':').map(Number);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return;

    const now = new Date();
    const target = new Date(now);
    target.setHours(hours, minutes, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target.setDate(target.getDate() + 1);
    }

    const key = `${nextPrayerName}-${nextPrayerTime}-${target.toDateString()}`;
    if (notifiedRef.current === key) return;

    const delay = Math.min(
      target.getTime() - now.getTime(),
      2147483647
    );
    const timer = window.setTimeout(() => {
      notifiedRef.current = key;
      try {
        new Notification('حان وقت الصلاة', {
          body: `الصلاة: ${nextPrayerName}`,
          tag: key,
        });
      } catch {
        // Notifications can be blocked by the browser; reading is unaffected.
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [nextPrayerName, nextPrayerTime]);
}
