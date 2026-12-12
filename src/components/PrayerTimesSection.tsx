import React, { useState, useEffect } from 'react';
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
} from 'lucide-react';
import { ARAB_CITIES, CityOption } from '../data/islamicData';
import {
  NeoWindowCard,
  SegmentedProgressBar,
  SparkleStar,
  VectorSelectionBox,
  toArabicDigits,
} from './NeoDesignPrimitives';

interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak?: string;
  Midnight?: string;
}

interface HijriDateInfo {
  date: string;
  day: string;
  weekday: { ar: string };
  month: { ar: string; number: number };
  year: string;
}

const FALLBACK_TIMINGS: PrayerTimings = {
  Fajr: '04:42',
  Sunrise: '06:09',
  Dhuhr: '12:04',
  Asr: '15:28',
  Maghrib: '17:59',
  Isha: '19:17',
  Imsak: '04:32',
  Midnight: '00:04',
};

interface PrayerTimesSectionProps {
  onOpenAdhanModal?: (prayerName: string, prayerTime: string) => void;
}

export const PrayerTimesSection: React.FC<PrayerTimesSectionProps> = ({
  onOpenAdhanModal,
}) => {
  const [selectedCity, setSelectedCity] = useState<CityOption>(ARAB_CITIES[0]);
  const [timings, setTimings] = useState<PrayerTimings>(FALLBACK_TIMINGS);
  const [hijri, setHijri] = useState<HijriDateInfo>({
    date: '14-09-1447',
    day: '14',
    weekday: { ar: 'الجمعة' },
    month: { ar: 'رمضان', number: 9 },
    year: '1447',
  });
  const [gregorianDate, setGregorianDate] = useState<string>('2026');
  const [loading, setLoading] = useState<boolean>(false);
  const [nextPrayer, setNextPrayer] = useState<{
    name: string;
    key: keyof PrayerTimings;
    time: string;
    remainingText: string;
    progressPct: number;
  }>({
    name: 'المغرب',
    key: 'Maghrib',
    time: '17:59',
    remainingText: '٠١:٢٤:١٠',
    progressPct: 72,
  });

  const fetchTimings = async (cityObj: CityOption) => {
    setLoading(true);
    try {
      const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
        cityObj.city
      )}&country=${encodeURIComponent(cityObj.country)}&method=${cityObj.method}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Prayer time fetch error');
      const json = await res.json();
      if (json?.data?.timings) {
        setTimings(json.data.timings);
      }
      if (json?.data?.date?.hijri) {
        setHijri(json.data.date.hijri);
      }
      if (json?.data?.date?.gregorian?.date) {
        setGregorianDate(json.data.date.gregorian.date);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimings(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    const prayerOrder: { key: keyof PrayerTimings; name: string }[] = [
      { key: 'Fajr', name: 'الفجر' },
      { key: 'Sunrise', name: 'الشروق' },
      { key: 'Dhuhr', name: 'الظهر' },
      { key: 'Asr', name: 'العصر' },
      { key: 'Maghrib', name: 'المغرب' },
      { key: 'Isha', name: 'العشاء' },
    ];

    const parseMinutes = (timeStr: string) => {
      const clean = timeStr.split(' ')[0];
      const [h, m] = clean.split(':').map(Number);
      return (h || 0) * 60 + (m || 0);
    };

    const updateCountdown = () => {
      const now = new Date();
      const nowSeconds =
        now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const nowMinutes = nowSeconds / 60;

      let upcoming = prayerOrder[0];
      let prevMinutes = parseMinutes(timings.Isha) - 24 * 60;
      let nextMinutes = parseMinutes(timings.Fajr) + 24 * 60;

      for (let i = 0; i < prayerOrder.length; i++) {
        const pMin = parseMinutes(timings[prayerOrder[i].key] || '00:00');
        if (pMin > nowMinutes) {
          upcoming = prayerOrder[i];
          nextMinutes = pMin;
          prevMinutes =
            i > 0
              ? parseMinutes(timings[prayerOrder[i - 1].key] || '00:00')
              : parseMinutes(timings.Isha) - 24 * 60;
          break;
        }
      }

      const diffSec = Math.max(0, Math.floor(nextMinutes * 60 - nowSeconds));
      const hrs = String(Math.floor(diffSec / 3600)).padStart(2, '0');
      const mins = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
      const secs = String(diffSec % 60).padStart(2, '0');

      const totalWindow = Math.max(1, nextMinutes - prevMinutes);
      const elapsed = Math.max(0, nowMinutes - prevMinutes);
      const pct = Math.min(98, Math.max(8, Math.round((elapsed / totalWindow) * 100)));

      setNextPrayer({
        name: upcoming.name,
        key: upcoming.key,
        time: (timings[upcoming.key] || '00:00').split(' ')[0],
        remainingText: toArabicDigits(`${hrs}:${mins}:${secs}`),
        progressPct: pct,
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [timings]);

  const format12HourArabic = (time24: string) => {
    const clean = (time24 || '00:00').split(' ')[0];
    const [hStr, mStr] = clean.split(':');
    const h = parseInt(hStr, 10);
    const suffix = h >= 12 ? 'م' : 'ص';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${toArabicDigits(String(h12).padStart(2, '0'))}:${toArabicDigits(
      mStr || '00'
    )} ${suffix}`;
  };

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
    <div className="space-y-5 animate-fade-slide">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7">
          <NeoWindowCard
            title="مواقيت الصلاة"
            subtitle={selectedCity.label.split('(')[0].trim()}
            variant="cream"
            className="h-full"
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
                      {format12HourArabic(nextPrayer.time)}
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
                          format12HourArabic(nextPrayer.time)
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
              label={`الإمساك (${format12HourArabic(timings.Imsak || '04:32')})`}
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
            <span>منتصف الليل: {format12HourArabic(timings.Midnight || '00:04')}</span>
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
                      {format12HourArabic(timings[p.key] || '00:00')}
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
                  {format12HourArabic(timings[p.key] || '00:00')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
