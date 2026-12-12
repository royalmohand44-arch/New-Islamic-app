export interface AppSettings {
  adhanNotifications: boolean;
  azkarReminders: boolean;
  keepScreenOn: boolean;
  hapticVibration: boolean;
  tasbihTarget: number;
  tasbihDailyGoal: number;
  showAzkarTranslation: boolean;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  adhanNotifications: true,
  azkarReminders: true,
  keepScreenOn: true,
  hapticVibration: true,
  tasbihTarget: 33,
  tasbihDailyGoal: 100,
  showAzkarTranslation: false,
};

export const SETTINGS_STORAGE_KEY = 'mr1_settings';

const SETTINGS_CHANGED_EVENT = 'mr1-app-settings-changed';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export function loadAppSettings(): AppSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_APP_SETTINGS };
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_SETTINGS };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return { ...DEFAULT_APP_SETTINGS };
    return {
      adhanNotifications:
        typeof parsed.adhanNotifications === 'boolean'
          ? parsed.adhanNotifications
          : DEFAULT_APP_SETTINGS.adhanNotifications,
      azkarReminders:
        typeof parsed.azkarReminders === 'boolean'
          ? parsed.azkarReminders
          : DEFAULT_APP_SETTINGS.azkarReminders,
      keepScreenOn:
        typeof parsed.keepScreenOn === 'boolean'
          ? parsed.keepScreenOn
          : DEFAULT_APP_SETTINGS.keepScreenOn,
      hapticVibration:
        typeof parsed.hapticVibration === 'boolean'
          ? parsed.hapticVibration
          : DEFAULT_APP_SETTINGS.hapticVibration,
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
      showAzkarTranslation:
        typeof parsed.showAzkarTranslation === 'boolean'
          ? parsed.showAzkarTranslation
          : DEFAULT_APP_SETTINGS.showAzkarTranslation,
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
