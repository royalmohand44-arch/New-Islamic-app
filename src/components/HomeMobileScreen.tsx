import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Sparkles,
  Clock,
  BookMarked,
  Volume2,
  ChevronLeft,
  Bookmark,
  Bell,
  Calendar,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { toArabicDigits } from './NeoDesignPrimitives';
import { getAppSetting } from '../data/settings';
import { SURAHS_META } from '../data/islamicData';

const getLocalDateKey = (date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const readTodayTasbihCount = (): number => {
  try {
    const raw = localStorage.getItem('mr1_tasbih_today');
    if (!raw) return 0;
    const saved = JSON.parse(raw) as { date?: string; count?: number };
    return saved.date === getLocalDateKey() && Number.isFinite(saved.count)
      ? Math.max(0, Math.floor(saved.count || 0))
      : 0;
  } catch {
    return 0;
  }
};
interface HomeMobileScreenProps {
  onNavigate: (tab: 'home' | 'mushaf' | 'prayers' | 'azkar' | 'settings') => void;
  onOpenAdhan: (prayerName: string, prayerTime: string) => void;
  nextPrayerName: string;
  nextPrayerTime: string;
  remainingText: string;
  cityLabel: string;
}

export const HomeMobileScreen: React.FC<HomeMobileScreenProps> = ({
  onNavigate,
  onOpenAdhan,
  nextPrayerName,
  nextPrayerTime,
  remainingText,
  cityLabel,
}) => {
  const todayLabel = new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
  const hijriLabel = new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const [bookmarkedPage, setBookmarkedPage] = useState<number>(33);
  const [dailyDhikrCount, setDailyDhikrCount] = useState<number>(readTodayTasbihCount);
  const dailyTasbihGoal = getAppSetting('tasbihDailyGoal');

  // Daily verse audio
  const [isPlayingVerse, setIsPlayingVerse] = useState<boolean>(false);
  const verseAudioRef = React.useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('mr1_mushaf_bookmark');
    if (saved) setBookmarkedPage(parseInt(saved, 10) || 33);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mr1_tasbih_today', JSON.stringify({
        date: getLocalDateKey(),
        count: dailyDhikrCount,
      }));
    } catch {
      // Keep the counter usable when storage is unavailable.
    }
  }, [dailyDhikrCount]);

  useEffect(() => {
    const refreshForNewDay = () => setDailyDhikrCount(readTodayTasbihCount());
    const interval = window.setInterval(refreshForNewDay, 60000);
    window.addEventListener('focus', refreshForNewDay);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshForNewDay);
    };
  }, []);
  const surahAtBookmark =
    SURAHS_META.slice()
      .reverse()
      .find((s) => s.startPage <= bookmarkedPage) || SURAHS_META[1]; // Surah Al-Baqarah for page 33

  const playDailyVerse = () => {
    if (isPlayingVerse && verseAudioRef.current) {
      verseAudioRef.current.pause();
      setIsPlayingVerse(false);
      return;
    }
    // Ayah 214 of Surah Al-Baqarah (Global #221)
    const audio = new Audio(
      'https://cdn.islamic.network/quran/audio/128/ar.alafasy/221.mp3'
    );
    verseAudioRef.current = audio;
    audio.play().then(() => setIsPlayingVerse(true)).catch(() => {});
    audio.onended = () => setIsPlayingVerse(false);
  };

  return (
    <div className="mr1-home-screen flex flex-col space-y-5 animate-fade-slide pb-24">
      {/* Welcome and daily date */}
      <div className="flex items-start justify-between gap-3 px-2 py-3">
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-bold text-[#DDBB69]">أهلاً بك</p>
          <h2 className="font-quran text-2xl sm:text-3xl font-bold text-[#F3F0E8]">مهند</h2>
          <p className="text-[11px] leading-relaxed text-[#9AAEB0]">
            {todayLabel} <span className="mx-1 text-[#DDBB69]">•</span> {hijriLabel} هـ
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#122A31] border border-[#DDBB69]/25 text-xs font-bold text-[#E3C574]">
            <MapPin size={13} />
            {cityLabel}
          </span>
          <button
            onClick={() => onOpenAdhan(nextPrayerName, nextPrayerTime)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#A9823B] text-[#10252B] text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Bell size={13} />
            <span>شاشة الأذان</span>
          </button>
        </div>
      </div>

      {/* Hero Visual Card: Open Quran on Rihal with Next Prayer Countdown */}
      <div className="mr1-prayer-hero relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        <img
          src="/images/nabawi-dome.jpg"
          alt="قبة المسجد النبوي"
          className="w-full h-48 sm:h-56 object-cover object-center filter brightness-50 saturate-75 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#15151A] via-black/40 to-transparent" />

        {/* Floating Content Inside Hero */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#E2CEAD] font-bold">
            <span className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              <Calendar size={13} />
              <span>{todayLabel}</span>
            </span>
            <span className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              <MapPin size={13} />
              <span>{cityLabel}</span>
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] text-[#E2CEAD] font-bold tracking-wide">
              الصلاة القادمة
            </span>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-quran text-3xl font-bold text-white drop-shadow-md">
                  صلاة {nextPrayerName}
                </h3>
                <span className="font-num text-xs text-[#E2CEAD]">
                  الأذان: {nextPrayerTime} • متبقي {remainingText}
                </span>
              </div>

              <button
                onClick={() => onNavigate('prayers')}
                className="p-2.5 rounded-full bg-[#E2CEAD] text-[#1C1C1C] hover:bg-[#7E78D2] hover:text-white transition-all shadow-lg cursor-pointer"
                title="عرض مواقيت الصلاة"
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* "متابعة الورد القرآني" Card (Instant Resume Reading Bookmark) */}
      <div
        onClick={() => onNavigate('mushaf')}
        className="mr1-resume-card group p-4 sm:p-5 rounded-3xl bg-[#1F2026] hover:bg-[#252630] border border-white/10 transition-all cursor-pointer shadow-lg flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#7E78D2]/20 border border-[#7E78D2]/40 text-[#7E78D2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Bookmark size={22} className="fill-current" />
          </div>
          <div>
            <span className="text-[11px] text-[#A9A297] font-bold block">
              متابعة الورد القرآني
            </span>
            <h4 className="font-quran text-lg sm:text-xl font-bold text-white group-hover:text-[#E2CEAD] transition-colors">
              سورة {surahAtBookmark.name}
            </h4>
            <span className="font-num text-xs text-[#E2CEAD] font-bold">
              الصفحة {toArabicDigits(bookmarkedPage)} • اضغط للمتابعة فوراً
            </span>
          </div>
        </div>

        <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#E2CEAD] group-hover:bg-[#7E78D2] group-hover:text-white transition-all shrink-0">
          <ChevronLeft size={18} />
        </div>
      </div>

      {/* 4 Quick Access Icons Grid */}
      <div className="mr1-home-shortcuts grid grid-cols-4 gap-2.5">
        {[
          {
            id: 'mushaf',
            label: 'المصحف',
            icon: <BookOpen size={20} />,
            color: 'bg-[#7E78D2]/20 text-[#7E78D2] border-[#7E78D2]/40',
            action: () => onNavigate('mushaf'),
          },
          {
            id: 'prayers',
            label: 'المواقيت',
            icon: <Clock size={20} />,
            color: 'bg-[#E2CEAD]/20 text-[#E2CEAD] border-[#E2CEAD]/40',
            action: () => onNavigate('prayers'),
          },
          {
            id: 'azkar',
            label: 'الأذكار',
            icon: <Sparkles size={20} />,
            color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
            action: () => onNavigate('azkar'),
          },
          {
            id: 'hadith',
            label: 'السنن',
            icon: <BookMarked size={20} />,
            color: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
            action: () => onNavigate('prayers'),
          },
        ].map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-[#1A1B22] border border-white/5 hover:border-white/20 transition-all cursor-pointer active:scale-95"
          >
            <div
              className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.color}`}
            >
              {item.icon}
            </div>
            <span className="text-xs font-bold text-[#E7E2D8]">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Daily Verse Card with Audio Recitation */}
      <div className="mr1-daily-ayah p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 space-y-3 shadow-md">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7E78D2]" />
            <h4 className="font-bold text-xs sm:text-sm text-[#E2CEAD]">
              آية اليوم المختارة
            </h4>
          </div>

          <button
            onClick={playDailyVerse}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              isPlayingVerse
                ? 'bg-[#7E78D2] text-white animate-pulse'
                : 'bg-white/5 text-[#E2CEAD] border border-white/10'
            }`}
          >
            {isPlayingVerse ? <RotateCcw size={13} /> : <Volume2 size={13} />}
            <span>{isPlayingVerse ? 'إيقاف' : 'استماع'}</span>
          </button>
        </div>

        <p className="font-quran text-lg sm:text-xl leading-relaxed text-[#F7F5F0] text-center py-1">
          ﴿ أَمْ حَسِبْتُمْ أَن تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُم مَّثَلُ الَّذِينَ خَلَوْا مِن قَبْلِكُم ﴾
        </p>

        <div className="flex items-center justify-between text-[11px] text-[#A9A297] pt-1">
          <span>سورة البقرة • الآية ٢١٤</span>
          <span>بصوت مشاري العفاسي</span>
        </div>
      </div>

      {/* Interactive Quick Tasbih Counter Card */}
      <div className="mr1-daily-tasbih p-4 sm:p-5 rounded-3xl bg-[#1A1B22] border border-white/10 flex items-center justify-between gap-4 shadow-md">
        <div className="space-y-1">
          <span className="text-[11px] text-[#A9A297] font-bold">
            التسبيح اليومي
          </span>
          <h4 className="font-quran text-base font-bold text-white">
            سُبْحَانَ اللَّهِ وَبِحَمْدِهِ
          </h4>
          <span className="font-num text-xs text-[#E2CEAD] font-bold">
            العدد: {toArabicDigits(dailyDhikrCount)} / {toArabicDigits(dailyTasbihGoal)} تسبيحة
          </span>
          <div className="h-2 w-full max-w-[190px] overflow-hidden rounded-full bg-black/25 p-0.5">
            <div
              className="h-full rounded-full bg-[#DDBB69] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.round((dailyDhikrCount / Math.max(1, dailyTasbihGoal)) * 100))}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => setDailyDhikrCount((c) => c + 1)}
          aria-label="إضافة تسبيحة إلى عداد اليوم"
          title="إضافة تسبيحة"
          className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#7E78D2] to-[#9B5DE5] text-white font-num font-bold text-lg flex items-center justify-center shadow-lg active:scale-90 transition-transform cursor-pointer"
        >
          {toArabicDigits(dailyDhikrCount)}
        </button>
      </div>
    </div>
  );
};
