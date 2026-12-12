import { useEffect } from 'react';
import { getAppSetting } from '../data/settings';

interface ReminderNotificationsOptions {
  prayerName: string;
  prayerTime: string;
  /** Bumped whenever settings change so timers are rebuilt immediately. */
  revision?: number;
}

/** The largest delay `setTimeout` accepts before wrapping around. */
const MAX_DELAY_MS = 2147483647;

function parseTime(value: string): { hours: number; minutes: number } | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return { hours, minutes };
}

/**
 * Reminders that sit beside the adhan notification: a heads-up a chosen number
 * of minutes before the next prayer, and the morning/evening adhkar times.
 * Everything here is best-effort — the browser only schedules while the page
 * is open, and a blocked notification never interrupts reading.
 */
export function useReminderNotifications({
  prayerName,
  prayerTime,
  revision = 0,
}: ReminderNotificationsOptions): void {
  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    const timers: number[] = [];
    const scheduled = new Set<string>();

    const schedule = (
      key: string,
      title: string,
      body: string,
      fireAt: Date
    ) => {
      if (scheduled.has(key)) return;
      scheduled.add(key);
      const delay = Math.min(
        Math.max(fireAt.getTime() - Date.now(), 0),
        MAX_DELAY_MS
      );
      timers.push(
        window.setTimeout(() => {
          try {
            new Notification(title, { body, tag: key });
          } catch {
            // Notifications can be blocked by the browser.
          }
        }, delay)
      );
    };

    const now = new Date();

    // A heads-up before the next prayer.
    const lead = getAppSetting('prayerReminderMinutes');
    const prayer = parseTime(prayerTime);
    if (lead > 0 && prayer) {
      const target = new Date(now);
      target.setHours(prayer.hours, prayer.minutes, 0, 0);
      if (target.getTime() <= now.getTime()) {
        target.setDate(target.getDate() + 1);
      }
      target.setMinutes(target.getMinutes() - lead);
      if (target.getTime() > now.getTime()) {
        schedule(
          `prayer-${prayerName}-${target.toDateString()}`,
          'قريبًا موعد الصلاة',
          `الصلاة: ${prayerName} — بعد حوالي ${lead} دقيقة`,
          target
        );
      }
    }

    // Morning and evening adhkar windows.
    if (getAppSetting('azkarReminders')) {
      const slots: Array<{ key: string; label: string; value: string }> = [
        {
          key: 'morning',
          label: 'أذكار الصباح',
          value: getAppSetting('azkarMorningTime'),
        },
        {
          key: 'evening',
          label: 'أذكار المساء',
          value: getAppSetting('azkarEveningTime'),
        },
      ];
      for (const slot of slots) {
        const time = parseTime(slot.value);
        if (!time) continue;
        const target = new Date(now);
        target.setHours(time.hours, time.minutes, 0, 0);
        if (target.getTime() <= now.getTime()) continue;
        schedule(
          `adhkar-${slot.key}-${target.toDateString()}`,
          `حان وقت ${slot.label}`,
          `اختر ذكرًا من قسم الأذكار واقرأه الآن.`,
          target
        );
      }
    }

    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [prayerName, prayerTime, revision]);
}
