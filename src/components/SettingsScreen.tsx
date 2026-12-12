import React, { useState } from 'react';
import {
  MapPin,
  Volume2,
  Moon,
  Sun,
  Smartphone,
  ExternalLink,
  ShieldCheck,
  Check,
  Bell,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { ARAB_CITIES, QURAN_RECITERS } from '../data/islamicData';
import {
  AppSettings,
  DEFAULT_APP_SETTINGS,
  loadAppSettings,
  saveAppSettings,
} from '../data/settings';
import { MR1BrandLogo } from './MR1BrandLogo';
import { InstagramIcon, toArabicDigits } from './NeoDesignPrimitives';

const INSTAGRAM_URL =
  'https://www.instagram.com/iammuhannd?jplx=eTdkejRqMnBmYXc2';

/** Half-hour slots from 06:00 to 22:30 for the adhkar reminder pickers. */
const TIME_OPTIONS = Array.from({ length: 34 }, (_, index) => {
  const totalMinutes = 6 * 60 + index * 30;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
});

export const SettingsScreen = React.memo(function SettingsScreen() {
  const [selectedCity, setSelectedCity] = useState<string>(() => {
    return localStorage.getItem('mr1_pref_city') || 'cairo';
  });

  const [selectedReciter, setSelectedReciter] = useState<string>(() => {
    return localStorage.getItem('mr1_reciter') || QURAN_RECITERS[0].id;
  });

  const [mushafTheme, setMushafTheme] = useState<'dark' | 'parchment'>(() => {
    return (
      (localStorage.getItem('mr1_mushaf_theme') as 'dark' | 'parchment') ||
      'dark'
    );
  });

  const [settings, setSettings] = useState<AppSettings>(() => loadAppSettings());
  const [notificationPermission, setNotificationPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'unsupported';
    }
    return Notification.permission;
  });
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const isAndroidDevice =
    typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);

  const toggleSetting = (key: keyof AppSettings) => {
    setSettings((previous) => ({ ...previous, [key]: !previous[key] }));
  };

  const handleSaveSettings = () => {
    saveAppSettings(settings);
    localStorage.setItem('mr1_pref_city', selectedCity);
    localStorage.setItem('mr1_reciter', selectedReciter);
    localStorage.setItem('mr1_mushaf_theme', mushafTheme);
    localStorage.setItem('mr1_tasbih_target', String(settings.tasbihTarget));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleRequestNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
    } catch {
      // The user agent may block the request outside a secure context.
    }
  };

  const [testNotificationSent, setTestNotificationSent] = useState<boolean>(false);

  const handleTestNotification = () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') {
      void handleRequestNotifications();
      return;
    }
    try {
      new Notification('تنبيه تجريبي', {
        body: 'بهذا الشكل يصلك التذكير قبل موعد الصلاة أو وقت الأذكار.',
      });
      setTestNotificationSent(true);
      setTimeout(() => setTestNotificationSent(false), 2500);
    } catch {
      // The user agent may block notifications outside a secure context.
    }
  };

  const handleOpenOverlaySettings = () => {
    if (!isAndroidDevice) return;
    // Android exposes overlay permission through the system settings screen;
    // an app cannot grant it silently. Open the closest available screen and
    // let the user enable "العرض فوق التطبيقات" for this app.
    window.open(
      'intent://#Intent;action=android.settings.SETTINGS;category=android.intent.category.DEFAULT;end',
      '_system'
    );
  };

  const handleResetSettings = () => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm(
        'هل تريد إعادة تعيين كل الإعدادات إلى القيم الافتراضية؟'
      )
    ) {
      return;
    }
    setSettings({ ...DEFAULT_APP_SETTINGS });
    saveAppSettings({ ...DEFAULT_APP_SETTINGS });
    try {
      localStorage.setItem('mr1_tasbih_target', '33');
      localStorage.setItem('mr1_azkar_translation', 'false');
    } catch {
      // Storage can be unavailable in private contexts.
    }
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="mr1-settings-screen flex flex-col space-y-6 animate-fade-slide pb-24 max-w-xl mx-auto">
      {/* Top Header Card with MR1 Brand Logo */}
      <div className="p-5 rounded-3xl bg-[#1A1B22] border border-white/10 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-2xl bg-white/5 border border-white/10">
            <MR1BrandLogo className="w-12 h-12 text-[#E2CEAD]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-pixel font-bold text-base text-[#E2CEAD]">
                MR1 ISLAMIC
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#7E78D2]/20 text-[#7E78D2] font-bold">
                الإصدار ٣.٠
              </span>
            </div>
            <p className="text-xs text-[#A9A297] mt-0.5">
              إعدادات التطبيق والمظهر والتنبيهات
            </p>
          </div>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-2xl bg-white/5 hover:bg-[#7E78D2] text-[#E2CEAD] hover:text-white border border-white/10 transition-all"
          title="إنستغرام"
        >
          <InstagramIcon size={20} />
        </a>
      </div>

      {/* Group 1: Prayer & Location Settings */}
      <div className="mr1-settings-group p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-4 shadow-md">
        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
          <MapPin size={16} className="text-[#7E78D2]" />
          <h3 className="font-bold text-sm sm:text-base text-[#F7F5F0]">
            المدينة ومواقيت الصلاة
          </h3>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#A9A297] font-bold">
              المدينة المعتمدة لحساب المواقيت:
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-black/40 text-[#F7F5F0] text-xs sm:text-sm font-bold rounded-2xl px-3.5 py-2.5 border border-white/10 outline-none cursor-pointer"
            >
              {ARAB_CITIES.map((c) => (
                <option key={c.city} value={c.city}>
                  {c.label.split('(')[0].trim()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="block text-xs font-bold text-white">
                تنبيهات الأذان
              </span>
              <span className="text-[11px] text-[#A9A297]">
                تشغيل شاشة الأذان التفاعلية عند دخول وقت الصلاة
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.adhanNotifications}
              onChange={() => toggleSetting('adhanNotifications')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Group 2: Daily reminders */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-4 shadow-md">
        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
          <Bell size={16} className="text-[#7E78D2]" />
          <h3 className="font-bold text-sm sm:text-base text-[#F7F5F0]">
            التنبيهات اليومية
          </h3>
        </div>

        <div className="space-y-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#A9A297] font-bold">
              تنبيه قبل موعد الصلاة:
            </label>
            <select
              value={settings.prayerReminderMinutes}
              onChange={(e) =>
                setSettings((previous) => ({
                  ...previous,
                  prayerReminderMinutes: parseInt(e.target.value, 10) || 0,
                }))
              }
              className="bg-black/40 text-[#F7F5F0] text-xs sm:text-sm font-bold rounded-2xl px-3.5 py-2.5 border border-white/10 outline-none cursor-pointer"
            >
              <option value={0}>بدون تنبيه</option>
              <option value={5}>قبل ٥ دقائق</option>
              <option value={10}>قبل ١٠ دقائق</option>
              <option value={15}>قبل ١٥ دقيقة</option>
              <option value={30}>قبل ٣٠ دقيقة</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#A9A297] font-bold">
              وقت أذكار الصباح:
            </label>
            <select
              value={settings.azkarMorningTime}
              onChange={(e) =>
                setSettings((previous) => ({
                  ...previous,
                  azkarMorningTime: e.target.value,
                }))
              }
              className="bg-black/40 text-[#F7F5F0] text-xs sm:text-sm font-bold rounded-2xl px-3.5 py-2.5 border border-white/10 outline-none cursor-pointer"
            >
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#A9A297] font-bold">
              وقت أذكار المساء:
            </label>
            <select
              value={settings.azkarEveningTime}
              onChange={(e) =>
                setSettings((previous) => ({
                  ...previous,
                  azkarEveningTime: e.target.value,
                }))
              }
              className="bg-black/40 text-[#F7F5F0] text-xs sm:text-sm font-bold rounded-2xl px-3.5 py-2.5 border border-white/10 outline-none cursor-pointer"
            >
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="block text-xs font-bold text-white">
                تذكير السبحة اليومي
              </span>
              <span className="text-[11px] text-[#A9A297]">
                تنبيه إذا لم تُكمل هدف التسبيحات
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.tasbihReminder}
              onChange={() => toggleSetting('tasbihReminder')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Group 2: Quran & Reciter Settings */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-4 shadow-md">
        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
          <Volume2 size={16} className="text-[#7E78D2]" />
          <h3 className="font-bold text-sm sm:text-base text-[#F7F5F0]">
            المصحف والتلاوة الصوتية
          </h3>
        </div>

        <div className="space-y-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#A9A297] font-bold">
              القارئ المفضل لتلاوة الآيات:
            </label>
            <select
              value={selectedReciter}
              onChange={(e) => setSelectedReciter(e.target.value)}
              className="bg-black/40 text-[#F7F5F0] text-xs sm:text-sm font-bold rounded-2xl px-3.5 py-2.5 border border-white/10 outline-none cursor-pointer"
            >
              {QURAN_RECITERS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.style})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="block text-xs font-bold text-white">
                مظهر ورق المصحف
              </span>
              <span className="text-[11px] text-[#A9A297]">
                الوضع الداكن المريح للعين أو ورق المصحف العاجي
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-2xl border border-white/10">
              <button
                onClick={() => setMushafTheme('dark')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  mushafTheme === 'dark'
                    ? 'bg-[#7E78D2] text-white'
                    : 'text-white/60'
                }`}
                title="داكن"
              >
                <Moon size={14} />
              </button>
              <button
                onClick={() => setMushafTheme('parchment')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  mushafTheme === 'parchment'
                    ? 'bg-[#7E78D2] text-white'
                    : 'text-white/60'
                }`}
                title="عاجي"
              >
                <Sun size={14} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[#A9A297] font-bold">
              حجم خط القرآن:
            </label>
            <select
              value={settings.mushafTextSize}
              onChange={(e) =>
                setSettings((previous) => ({
                  ...previous,
                  mushafTextSize: parseInt(e.target.value, 10) || 2,
                }))
              }
              className="bg-black/40 text-[#F7F5F0] text-xs sm:text-sm font-bold rounded-2xl px-3.5 py-2.5 border border-white/10 outline-none cursor-pointer"
            >
              <option value={1}>أصغر</option>
              <option value={2}>عادي</option>
              <option value={3}>أكبر</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="block text-xs font-bold text-white">
                عرض الترجمة مع الأذكار
              </span>
              <span className="text-[11px] text-[#A9A297]">
                إظهار الترجمة الإنجليزية أسفل كل ذكر
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.showAzkarTranslation}
              onChange={() => toggleSetting('showAzkarTranslation')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Group 3: App Behavior & Experience */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-4 shadow-md">
        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
          <Smartphone size={16} className="text-[#7E78D2]" />
          <h3 className="font-bold text-sm sm:text-base text-[#F7F5F0]">
            تجربة الهاتف والسبحة
          </h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="block text-xs font-bold text-white">
                إبقاء الشاشة مضاءة أثناء القراءة (Wakelock)
              </span>
              <span className="text-[11px] text-[#A9A297]">
                منع انطفاء الشاشة التلقائي أثناء قراءة الورد
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.keepScreenOn}
              onChange={() => toggleSetting('keepScreenOn')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="block text-xs font-bold text-white">
                الاهتزاز مع السبحة (Haptic Feedback)
              </span>
              <span className="text-[11px] text-[#A9A297]">
                استجابة لمسية مع كل تسبيحة وإتمام دورة الـ 33
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.hapticVibration}
              onChange={() => toggleSetting('hapticVibration')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="block text-xs font-bold text-white">
                تقليل الحركة
              </span>
              <span className="text-[11px] text-[#A9A297]">
                إيقاف الرسوم المتحركة والانتقالات
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.reduceMotion}
              onChange={() => toggleSetting('reduceMotion')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-white">
                دورة السبحة الافتراضية
              </span>
              <span className="text-[11px] text-[#A9A297]">
                عدد التسبيحات التي تُعدّ دورة واحدة
              </span>
            </div>
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              {[33, 100, 1000].map((target) => (
                <button
                  key={target}
                  onClick={() =>
                    setSettings((previous) => ({
                      ...previous,
                      tasbihTarget: target,
                    }))
                  }
                  className={`px-2.5 py-1 rounded-lg font-num text-xs font-bold transition-colors cursor-pointer ${
                    settings.tasbihTarget === target
                      ? 'bg-[#7E78D2] text-white'
                      : 'text-[#E2CEAD] hover:text-white'
                  }`}
                >
                  {toArabicDigits(target)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-white">
                الهدف اليومي
              </span>
              <span className="text-[11px] text-[#A9A297]">
                عدد التسبيحات المستهدف في اليوم
              </span>
            </div>
            <select
              value={settings.tasbihDailyGoal}
              onChange={(e) =>
                setSettings((previous) => ({
                  ...previous,
                  tasbihDailyGoal: parseInt(e.target.value, 10) || 100,
                }))
              }
              className="bg-black/40 text-[#F7F5F0] text-xs font-bold rounded-xl px-2.5 py-1.5 border border-white/10 outline-none cursor-pointer"
            >
              {[50, 100, 200, 500, 1000].map((goal) => (
                <option key={goal} value={goal}>
                  {toArabicDigits(goal)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="block text-xs font-bold text-white">
                تذكير أذكار الصباح والمساء
              </span>
              <span className="text-[11px] text-[#A9A297]">
                إشعار يومي بعد صلاتي الفجر والعصر
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.azkarReminders}
              onChange={() => toggleSetting('azkarReminders')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Group 4: Permissions & System Integration */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-4 shadow-md">
        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
          <Bell size={16} className="text-[#7E78D2]" />
          <h3 className="font-bold text-sm sm:text-base text-[#F7F5F0]">
            الإشعارات والتكامل مع النظام
          </h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-white">
                إشعارات الأذان
              </span>
              <span className="text-[11px] text-[#A9A297]">
                تنبيه عند دخول وقت الصلاة
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.adhanNotifications}
              onChange={() => toggleSetting('adhanNotifications')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-white">
                حالة الإشعارات
              </span>
              <span className="text-[11px] text-[#A9A297]">
                {notificationPermission === 'granted'
                  ? 'مفعّلة'
                  : notificationPermission === 'denied'
                    ? 'محظورة'
                    : notificationPermission === 'unsupported'
                      ? 'غير مدعومة في هذا المتصفح'
                      : 'غير مفعّلة'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleRequestNotifications}
                disabled={
                  notificationPermission === 'granted' ||
                  notificationPermission === 'unsupported'
                }
                className="px-3 py-1.5 rounded-xl bg-[#7E78D2] text-white text-xs font-bold hover:opacity-90 disabled:opacity-40 cursor-pointer"
              >
                {notificationPermission === 'granted' ? 'مفعّلة' : 'تفعيل'}
              </button>
              <button
                onClick={handleTestNotification}
                disabled={
                  notificationPermission === 'unsupported' ||
                  testNotificationSent
                }
                className="px-3 py-1.5 rounded-xl bg-[#1C1C1C] border border-white/10 text-[#E2CEAD] text-xs font-bold hover:border-[#7E78D2] disabled:opacity-40 cursor-pointer"
              >
                {testNotificationSent ? 'تم الإرسال' : 'تجربة'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-white">
                العرض فوق التطبيقات
              </span>
              <span className="text-[11px] text-[#A9A297]">
                لوحة تراكب مفيدة لشاشات الطبّ أو الطواف
              </span>
            </div>
            <button
              onClick={handleOpenOverlaySettings}
              disabled={!isAndroidDevice}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1C1C1C] border border-white/10 text-[#E2CEAD] text-xs font-bold hover:border-[#7E78D2] disabled:opacity-40 cursor-pointer"
            >
              <SlidersHorizontal size={13} />
              <span>فتح الإعدادات</span>
            </button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="block text-xs font-bold text-white">
                تشغيل الأذان تلقائيًا
              </span>
              <span className="text-[11px] text-[#A9A297]">
                بدون الضغط على زر التشغيل عند فتح شاشة الأذان
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.autoPlayAdhan}
              onChange={() => toggleSetting('autoPlayAdhan')}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>

          <p className="text-[10px] leading-relaxed text-[#A9A297]">
            لا يمكن لموقع الويب أن يرسم فوق تطبيقات أخرى؛ يظهر الأذان في شاشة
            كاملة داخل التطبيق، ويمكن تفعيل التراكب الحقيقي عند تغليفه
            حزمةً أصلية لأندرويد.
          </p>
        </div>
      </div>

      {/* Save Settings CTA */}
      <button
        onClick={handleSaveSettings}
        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7E78D2] via-[#8C84EB] to-[#E2CEAD] text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
      >
        {saveSuccess ? (
          <>
            <Check size={18} />
            <span>تم حفظ التفضيلات بنجاح</span>
          </>
        ) : (
          <>
            <ShieldCheck size={18} />
            <span>حفظ الإعدادات</span>
          </>
        )}
      </button>

      <button
        onClick={handleResetSettings}
        className="w-full py-3 rounded-xl bg-black/40 border border-white/10 text-[#E2CEAD] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
      >
        <Trash2 size={15} />
        <span>إعادة تعيين الإعدادات</span>
      </button>

      {/* Creator Credits & Instagram */}
      <div className="p-4 rounded-3xl bg-black/40 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <MR1BrandLogo className="w-7 h-7 text-[#E2CEAD]" />
          <div>
            <span className="font-bold text-[#E2CEAD] block">
              تصميم وتطوير مهند رجب (MR1)
            </span>
            <span className="text-[11px] text-[#A9A297]">
              جميع الحقوق محفوظة © 2026
            </span>
          </div>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-tr from-[#7E78D2] to-[#9B5DE5] text-white font-bold text-xs shadow-md"
        >
          <InstagramIcon size={14} />
          <span>@iammuhannd</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
});
