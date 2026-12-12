import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Compass,
  Calendar,
  RefreshCw,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Sparkles,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { ARAB_CITIES } from '../data/islamicData';
import {
  NeoWindowCard,
  SegmentedProgressBar,
  SparkleStar,
  VectorSelectionBox,
  toArabicDigits,
} from './NeoDesignPrimitives';
import {
  formatPrayerTime12,
  PrayerTimings,
  usePrayerTimes,
} from '../hooks/usePrayerTimes';

const getPrayerLogDate = (date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const TRACKED_PRAYERS = [
  { key: 'Fajr', label: 'الفجر' },
  { key: 'Dhuhr', label: 'الظهر' },
  { key: 'Asr', label: 'العصر' },
  { key: 'Maghrib', label: 'المغرب' },
  { key: 'Isha', label: 'العشاء' },
] as const;

const loadPrayerLog = (date: string): string[] => {
  try {
    const raw = localStorage.getItem('mr1_prayer_log');
    if (!raw) return [];
    const saved = JSON.parse(raw) as { date?: string; completed?: unknown };
    if (saved.date !== date || !Array.isArray(saved.completed)) return [];
    return saved.completed.filter((key): key is string =>
      TRACKED_PRAYERS.some((prayer) => prayer.key === key)
    );
  } catch {
    return [];
  }
};
interface PrayerTimesSectionProps {
  onOpenAdhanModal?: (prayerName: string, prayerTime: string) => void;
  prayer: ReturnType<typeof usePrayerTimes>;
}

export const PrayerTimesSection: React.FC<PrayerTimesSectionProps> = ({
  onOpenAdhanModal,
  prayer,
}) => {
  const [prayerLogDate, setPrayerLogDate] = useState<string>(getPrayerLogDate);
  const [completedPrayers, setCompletedPrayers] = useState<string[]>(() =>
    loadPrayerLog(getPrayerLogDate())
  );

  useEffect(() => {
    try {
      localStorage.setItem('mr1_prayer_log', JSON.stringify({
        date: prayerLogDate,
        completed: completedPrayers,
      }));
    } catch {
      // Prayer tracking remains usable without persistent storage.
    }
  }, [prayerLogDate, completedPrayers]);

  useEffect(() => {
    const refreshDay = () => {
      const today = getPrayerLogDate();
      if (today !== prayerLogDate) {
        setPrayerLogDate(today);
        setCompletedPrayers(loadPrayerLog(today));
      }
    };
    const interval = window.setInterval(refreshDay, 60000);
    window.addEventListener('focus', refreshDay);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshDay);
    };
  }, [prayerLogDate]);

  const togglePrayerCompletion = (key: string) => {
    setCompletedPrayers((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key]
    );
  };
  const {
    selectedCity,
    setSelectedCity,
    timings,
    hijri,
    gregorianDate,
    loading,
    nextPrayer,
    fetchTimings,
  } = prayer;


  const prayersList: {
    key: keyof PrayerTimings;
    name: string;
    icon: React.ReactNode;
    waveX: number;
    waveY: number;
  }[] = [
    {
      key: 'Fajr',
      name: 'صلاة الفجر',
      icon: <Sunrise size={16} />,
      waveX: 70,
      waveY: 78,
    },
    {
      key: 'Sunrise',
      name: 'الشروق',
      icon: <Sun size={16} />,
      waveX: 200,
      waveY: 50,
    },
    {
      key: 'Dhuhr',
      name: 'صلاة الظهر',
      icon: <Sun size={16} />,
      waveX: 340,
      waveY: 16,
    },
    {
      key: 'Asr',
      name: 'صلاة العصر',
      icon: <Sun size={16} />,
      waveX: 480,
      waveY: 60,
    },
    {
      key: 'Maghrib',
      name: 'صلاة المغرب',
      icon: <Sunset size={16} />,
      waveX: 620,
      waveY: 96,
    },
    {
      key: 'Isha',
      name: 'صلاة العشاء',
      icon: <Moon size={16} />,
      waveX: 750,
      waveY: 58,
    },
  ];

  return (
    <div className="mr1-prayer-screen flex flex-col space-y-5 animate-fade-slide">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7">
          <NeoWindowCard
            title="مواقيت الصلاة"
            subtitle={selectedCity.label.split('(')[0].trim()}
            variant="cream"
            className="h-full mr1-prayer-main-card"
            headerAction={
              <button
                onClick={() => fetchTimings(selectedCity)}
                title="تحديث"
                className="p-1 rounded hover:bg-[#E2CEAD] text-[#1C1C1C] transition-colors cursor-pointer"
              >
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              </button>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs text-[#4A3F31]">
                    الصلاة القادمة:
                  </p>
                  <div className="flex items-center gap-3 pt-0.5">
                    <VectorSelectionBox
                      showCursor={false}
                      boxClassName="bg-[#1C1C1C] text-[#E2CEAD] px-3.5 py-1 font-bold text-lg sm:text-xl"
                    >
                      صلاة {nextPrayer.name}
                    </VectorSelectionBox>
                    <span className="font-num font-bold text-base sm:text-lg text-[#7E78D2]">
                      {formatPrayerTime12(nextPrayer.time)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="bg-[#1C1C1C] text-[#F7F5F0] px-3.5 py-2 rounded-xl border border-[#7E78D2] text-center min-w-[140px] shadow-sm">
                    <span className="block text-[11px] text-[#E2CEAD] mb-0.5">
                      متبقي على الأذان
                    </span>
                    <span className="font-num text-lg sm:text-xl font-bold tracking-wider text-white">
                      {nextPrayer.remainingText}
                    </span>
                  </div>

                  {onOpenAdhanModal && (
                    <button
                      onClick={() =>
                        onOpenAdhanModal(
                          nextPrayer.name,
                          formatPrayerTime12(nextPrayer.time)
                        )
                      }
                      className="w-full py-1.5 px-3 rounded-xl bg-gradient-to-r from-[#7E78D2] to-[#9B5DE5] text-white text-xs font-bold shadow-md hover:opacity-90 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Sparkles size={12} />
                      <span>شاشة الأذان المباشر</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#D5C3A6] flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 flex-1 min-w-[180px]">
                  <MapPin size={15} className="text-[#7E78D2] shrink-0" />
                  <select
                    value={selectedCity.city}
                    onChange={(e) => {
                      const found = ARAB_CITIES.find(
                        (c) => c.city === e.target.value
                      );
                      if (found) setSelectedCity(found);
                    }}
                    className="w-full bg-[#F2EBDD] text-[#1C1C1C] font-bold text-xs rounded-lg px-2.5 py-1.5 border border-[#C5B091] focus:border-[#7E78D2] outline-none cursor-pointer"
                  >
                    {ARAB_CITIES.map((c) => (
                      <option key={c.city} value={c.city}>
                        {c.label.split('(')[0].trim()}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold bg-[#F2EBDD] px-2.5 py-1.5 rounded-lg border border-[#C5B091] text-[#1C1C1C]">
                  <Calendar size={13} className="text-[#7E78D2]" />
                  <span>
                    {hijri.weekday.ar} {toArabicDigits(hijri.day)} {hijri.month.ar}{' '}
                    {toArabicDigits(hijri.year)} هـ
                  </span>
                </div>
              </div>
            </div>
          </NeoWindowCard>
        </div>

        <div className="lg:col-span-5 neo-dark-card p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SparkleStar size={15} />
              <h3 className="font-bold text-sm sm:text-base text-[#E2CEAD]">
                مؤشرات اليوم
              </h3>
            </div>
            <span className="text-[11px] font-num text-[#9E988E]">
              {toArabicDigits(gregorianDate)}
            </span>
          </div>

          <div className="space-y-2.5">
            <SegmentedProgressBar
              badgeText="صلاة"
              label={`الاقتراب من صلاة ${nextPrayer.name}`}
              percentage={nextPrayer.progressPct}
            />
            <SegmentedProgressBar
              badgeText="إمساك"
              label={`الإمساك (${formatPrayerTime12(timings.Imsak || '04:32')})`}
              percentage={100}
            />
            <SegmentedProgressBar
              badgeText="قبلة"
              label="اتجاه القبلة"
              percentage={85}
            />
          </div>
        </div>
      </div>

      {/* Daily prayer completion tracker */}
      <section className="mr1-prayer-tracker rounded-3xl border p-4 sm:p-5 space-y-4" aria-label="سجل الصلوات اليومي">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#E3C574]">سجل صلوات اليوم</h3>
            <p className="mt-1 text-xs text-[#9AAEB0]">علّم الصلاة بعد أدائها لتتابع إنجازك اليومي.</p>
          </div>
          <div className="mr1-prayer-tracker__score">
            {toArabicDigits(completedPrayers.length)} / {toArabicDigits(TRACKED_PRAYERS.length)}
          </div>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-black/25 p-0.5">
          <div className="h-full rounded-full bg-[#DDBB69] transition-all duration-300" style={{ width: `${(completedPrayers.length / TRACKED_PRAYERS.length) * 100}%` }} />
        </div>
        <div className="grid grid-cols-5 gap-2">
          {TRACKED_PRAYERS.map((tracked) => {
            const isComplete = completedPrayers.includes(tracked.key);
            return (
              <button key={tracked.key} type="button" onClick={() => togglePrayerCompletion(tracked.key)} aria-pressed={isComplete} aria-label={`${tracked.label}: ${isComplete ? 'تمت' : 'لم تتم بعد'}`} className={`mr1-prayer-check ${isComplete ? 'is-complete' : ''}`}>
                {isComplete ? <CheckCircle2 size={21} /> : <Circle size={21} />}
                <span>{tracked.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-[#9AAEB0]">يُحفظ السجل على هذا الجهاز ويتجدد تلقائيًا مع بداية يوم جديد.</p>
      </section>

      {/* Wave Curve */}
      <div className="neo-dark-card p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SparkleStar size={16} />
            <h3 className="text-base font-bold text-[#E2CEAD]">
              منحنى أوقات اليوم
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#9E988E]">
            <Compass size={13} className="text-[#7E78D2]" />
            <span>منتصف الليل: {formatPrayerTime12(timings.Midnight || '00:04')}</span>
          </div>
        </div>

        <div className="relative w-full overflow-x-auto pb-1">
          <div className="min-w-[620px]">
            <svg
              viewBox="0 0 820 135"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-28 sm:h-32 overflow-visible"
            >
              <line
                x1="40"
                y1="78"
                x2="780"
                y2="78"
                stroke="#C5B091"
                strokeOpacity="0.18"
                strokeDasharray="4 4"
              />

              <path
                d="M 40 78 C 90 78, 150 50, 200 50 C 260 50, 290 16, 340 16 C 395 16, 430 60, 480 60 C 535 60, 570 96, 620 96 C 670 96, 710 58, 750 58 L 780 78"
                stroke="#F7F5F0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle
                cx="40"
                cy="78"
                r="6"
                fill="#1C1C1C"
                stroke="#7E78D2"
                strokeWidth="3.5"
              />
              <circle
                cx="780"
                cy="78"
                r="6"
                fill="#1C1C1C"
                stroke="#7E78D2"
                strokeWidth="3.5"
              />

              {prayersList.map((p) => {
                const isNext = nextPrayer.key === p.key;
                return (
                  <g key={p.key}>
                    {isNext && (
                      <circle
                        cx={p.waveX}
                        cy={p.waveY}
                        r="12"
                        fill="#7E78D2"
                        fillOpacity="0.25"
                      />
                    )}
                    <circle
                      cx={p.waveX}
                      cy={p.waveY}
                      r={isNext ? '7' : '5'}
                      fill={isNext ? '#7E78D2' : '#E2CEAD'}
                      stroke="#1C1C1C"
                      strokeWidth="2.5"
                    />
                    <text
                      x={p.waveX}
                      y={p.waveY - 12}
                      textAnchor="middle"
                      fill={isNext ? '#7E78D2' : '#E2CEAD'}
                      className="text-[11px] font-bold"
                    >
                      {p.name.replace('صلاة ', '')}
                    </text>
                    <text
                      x={p.waveX}
                      y="122"
                      textAnchor="middle"
                      fill="#A9A297"
                      className="text-[11px] font-num font-bold"
                    >
                      {formatPrayerTime12(timings[p.key] || '00:00')}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1">
          {prayersList.map((p) => {
            const isNext = nextPrayer.key === p.key;
            return (
              <div
                key={p.key}
                className={`relative p-3 rounded-xl border transition-all ${
                  isNext
                    ? 'bg-[#7E78D2]/20 border-[#7E78D2]'
                    : 'bg-[#1C1C1C] border-[#C5B091]/25 hover:border-[#E2CEAD]/50'
                }`}
              >
                {isNext && (
                  <span className="absolute -top-2 left-2.5 px-2 py-0.5 rounded-full bg-[#7E78D2] text-white text-[9px] font-bold flex items-center gap-1">
                    <Sparkles size={9} /> القادمة
                  </span>
                )}
                <div className="flex items-center justify-between text-[#E2CEAD] mb-1">
                  <span className="text-xs font-bold">{p.name.replace('صلاة ', '')}</span>
                  <span className={isNext ? 'text-[#7E78D2]' : 'text-[#A9A297]'}>
                    {p.icon}
                  </span>
                </div>
                <div className="font-num text-sm sm:text-base font-bold text-[#F7F5F0]">
                  {formatPrayerTime12(timings[p.key] || '00:00')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
