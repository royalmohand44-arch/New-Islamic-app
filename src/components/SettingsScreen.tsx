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
} from 'lucide-react';
import { ARAB_CITIES, QURAN_RECITERS } from '../data/islamicData';
import { MR1BrandLogo } from './MR1BrandLogo';
import { InstagramIcon } from './NeoDesignPrimitives';

const INSTAGRAM_URL =
  'https://www.instagram.com/iammuhannd?jplx=eTdkejRqMnBmYXc2';

export const SettingsScreen: React.FC = () => {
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

  const [adhanNotifications, setAdhanNotifications] = useState<boolean>(true);
  const [azkarReminders, setAzkarReminders] = useState<boolean>(true);
  const [keepScreenOn, setKeepScreenOn] = useState<boolean>(true);
  const [hapticVibration, setHapticVibration] = useState<boolean>(true);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const handleSaveSettings = () => {
    localStorage.setItem('mr1_pref_city', selectedCity);
    localStorage.setItem('mr1_reciter', selectedReciter);
    localStorage.setItem('mr1_mushaf_theme', mushafTheme);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-slide pb-24 max-w-xl mx-auto">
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
      <div className="p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-4 shadow-md">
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
              checked={adhanNotifications}
              onChange={(e) => setAdhanNotifications(e.target.checked)}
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
              checked={keepScreenOn}
              onChange={(e) => setKeepScreenOn(e.target.checked)}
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
              checked={hapticVibration}
              onChange={(e) => setHapticVibration(e.target.checked)}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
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
              checked={azkarReminders}
              onChange={(e) => setAzkarReminders(e.target.checked)}
              className="w-5 h-5 accent-[#7E78D2] cursor-pointer"
            />
          </div>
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
};
