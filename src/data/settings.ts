export type MushafTheme = 'dark' | 'parchment';

/** A reminder time stored as 24-hour "HH:MM" so it survives midnight. */
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

const DEFAULT_MORNING_TIME = '07:00';
const DEFAULT_EVENING_TIME = '18:00';

const PRAYER_REMINDER_OPTIONS = [0, 5, 10, 15, 30] as const;
const MUSHAF_TEXT_SIZES = [1, 2, 3] as const;

export interface AppSettings {
  // Prayer & location
  adhanNotifications: boolean;
  prayerReminderMinutes: number;
  // Quran
  mushafTextSize: number;
  showAzkarTranslation: boolean;
  // Adhkar & tasbih
  azkarReminders: boolean;
  azkarMorningTime: string;
  azkarEveningTime: string;
  tasbihTarget: number;
  tasbihDailyGoal: number;
  tasbihReminder: boolean;
  // Device & experience
  keepScreenOn: boolean;
  hapticVibration: boolean;
  reduceMotion: boolean;
  autoPlayAdhan: boolean;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  adhanNotifications: true,
  prayerReminderMinutes: 10,
  mushafTextSize: 2,
  showAzkarTranslation: false,
  azkarReminders: true,
  azkarMorningTime: DEFAULT_MORNING_TIME,
  azkarEveningTime: DEFAULT_EVENING_TIME,
  tasbihTarget: 33,
  tasbihDailyGoal: 100,
  tasbihReminder: true,
  keepScreenOn: true,
  hapticVibration: true,
  reduceMotion: false,
  autoPlayAdhan: true,
};

export const SETTINGS_STORAGE_KEY = 'mr1_settings';

const SETTINGS_CHANGED_EVENT = 'mr1-app-settings-changed';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isBoolean = (value: unknown): value is boolean =>
  typeof value === 'boolean';

const isTime = (value: unknown): value is string =>
  typeof value === 'string' && TIME_PATTERN.test(value);

const isReminderLead = (value: unknown): boolean =>
  PRAYER_REMINDER_OPTIONS.includes(value as (typeof PRAYER_REMINDER_OPTIONS)[number]);

const isMushafTextSize = (value: unknown): boolean =>
  MUSHAF_TEXT_SIZES.includes(value as (typeof MUSHAF_TEXT_SIZES)[number]);

export function loadAppSettings(): AppSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_APP_SETTINGS };
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_SETTINGS };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return { ...DEFAULT_APP_SETTINGS };
    return {
      adhanNotifications: isBoolean(parsed.adhanNotifications)
        ? parsed.adhanNotifications
        : DEFAULT_APP_SETTINGS.adhanNotifications,
      prayerReminderMinutes: isReminderLead(parsed.prayerReminderMinutes)
        ? (parsed.prayerReminderMinutes as number)
        : DEFAULT_APP_SETTINGS.prayerReminderMinutes,
      mushafTextSize: isMushafTextSize(parsed.mushafTextSize)
        ? (parsed.mushafTextSize as number)
        : DEFAULT_APP_SETTINGS.mushafTextSize,
      showAzkarTranslation: isBoolean(parsed.showAzkarTranslation)
        ? parsed.showAzkarTranslation
        : DEFAULT_APP_SETTINGS.showAzkarTranslation,
      azkarReminders: isBoolean(parsed.azkarReminders)
        ? parsed.azkarReminders
        : DEFAULT_APP_SETTINGS.azkarReminders,
      azkarMorningTime: isTime(parsed.azkarMorningTime)
        ? parsed.azkarMorningTime
        : DEFAULT_APP_SETTINGS.azkarMorningTime,
      azkarEveningTime: isTime(parsed.azkarEveningTime)
        ? parsed.azkarEveningTime
        : DEFAULT_APP_SETTINGS.azkarEveningTime,
      tasbihTarget:
        parsed.tasbihTarget === 100 || parsed.tasbihTarget === 1000
          ? Number(parsed.tasbihTarget)
          : DEFAULT_APP_SETTINGS.tasbihTarget,
      tasbihDailyGoal:
        typeof parsed.tasbihDailyGoal === 'number' &&
        Number.isFinite(parsed.tasbihDailyGoal) &&
        parsed.tasbihDailyGoal > 0
          ? Math.floor(parsed.tasbihDailyGoal)
          : DEFAULT_APP_SETTINGS.tasbihDailyGoal,
      tasbihReminder: isBoolean(parsed.tasbihReminder)
        ? parsed.tasbihReminder
        : DEFAULT_APP_SETTINGS.tasbihReminder,
      keepScreenOn: isBoolean(parsed.keepScreenOn)
        ? parsed.keepScreenOn
        : DEFAULT_APP_SETTINGS.keepScreenOn,
      hapticVibration: isBoolean(parsed.hapticVibration)
        ? parsed.hapticVibration
        : DEFAULT_APP_SETTINGS.hapticVibration,
      reduceMotion: isBoolean(parsed.reduceMotion)
        ? parsed.reduceMotion
        : DEFAULT_APP_SETTINGS.reduceMotion,
      autoPlayAdhan: isBoolean(parsed.autoPlayAdhan)
        ? parsed.autoPlayAdhan
        : DEFAULT_APP_SETTINGS.autoPlayAdhan,
    };
  } catch {
    return { ...DEFAULT_APP_SETTINGS };
  }
}

export function saveAppSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable in private contexts.
  }
  // Let mounted screens (e.g. the adhkar/tasbih card) react to settings that
  // were changed elsewhere, such as the settings screen.
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SETTINGS_CHANGED_EVENT));
  }
}

export function getAppSetting<K extends keyof AppSettings>(
  key: K
): AppSettings[K] {
  return loadAppSettings()[key];
}
