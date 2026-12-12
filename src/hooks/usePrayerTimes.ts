import { useEffect, useState } from 'react';
import { ARAB_CITIES, CityOption } from '../data/islamicData';
import { toArabicDigits } from '../components/NeoDesignPrimitives';

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak?: string;
  Midnight?: string;
}

export interface HijriDateInfo {
  date: string;
  day: string;
  weekday: { ar: string };
  month: { ar: string; number: number };
  year: string;
}

export interface NextPrayerState {
  name: string;
  key: keyof PrayerTimings;
  time: string;
  remainingText: string;
  progressPct: number;
}

export const FALLBACK_TIMINGS: PrayerTimings = {
  Fajr: '04:42',
  Sunrise: '06:09',
  Dhuhr: '12:04',
  Asr: '15:28',
  Maghrib: '17:59',
  Isha: '19:17',
  Imsak: '04:32',
  Midnight: '00:04',
};

export const FALLBACK_HIJRI: HijriDateInfo = {
  date: '14-09-1447',
  day: '14',
  weekday: { ar: 'الجمعة' },
  month: { ar: 'رمضان', number: 9 },
  year: '1447',
};

type CachedPrayerTimes = {
  timings?: PrayerTimings;
  hijri?: HijriDateInfo;
  gregorianDate?: string;
};

function getPreferredCity(): CityOption {
  try {
    const preferred = localStorage.getItem('mr1_pref_city');
    return ARAB_CITIES.find((city) => city.city === preferred) || ARAB_CITIES[0];
  } catch {
    return ARAB_CITIES[0];
  }
}

function loadCachedPrayerTimes(city: CityOption): CachedPrayerTimes | null {
  try {
    const raw = localStorage.getItem(`mr1_prayer_times_${city.city}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPrayerTimes;
    if (!parsed.timings || typeof parsed.timings.Fajr !== 'string' || typeof parsed.timings.Isha !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}
/**
 * Shared prayer-time state. The home screen and the prayers screen both read
 * the same fetched timings and countdown, so the "next prayer" card can never
 * drift away from the prayer list (the previous hardcoded countdown did).
 */
export function usePrayerTimes() {
  const [selectedCity, setSelectedCity] = useState<CityOption>(getPreferredCity);
  const [timings, setTimings] = useState<PrayerTimings>(() =>
    loadCachedPrayerTimes(getPreferredCity())?.timings || FALLBACK_TIMINGS
  );
  const [hijri, setHijri] = useState<HijriDateInfo>(() =>
    loadCachedPrayerTimes(getPreferredCity())?.hijri || FALLBACK_HIJRI
  );
  const [gregorianDate, setGregorianDate] = useState<string>(() =>
    loadCachedPrayerTimes(getPreferredCity())?.gregorianDate || '2026'
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [nextPrayer, setNextPrayer] = useState<NextPrayerState>({
    name: 'المغرب',
    key: 'Maghrib',
    time: '17:59',
    remainingText: '٠١:٢٤:١٠',
    progressPct: 72,
  });

  const fetchTimings = async (cityObj: CityOption) => {
    try {
      localStorage.setItem('mr1_pref_city', cityObj.city);
    } catch {
      // Keep city selection usable if browser storage is disabled.
    }
    const cached = loadCachedPrayerTimes(cityObj);
    if (cached?.timings) setTimings(cached.timings);
    if (cached?.hijri) setHijri(cached.hijri);
    if (cached?.gregorianDate) setGregorianDate(cached.gregorianDate);
    setLoading(true);
    try {
      const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
        cityObj.city
      )}&country=${encodeURIComponent(cityObj.country)}&method=${cityObj.method}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Prayer time fetch error');
      const json = await res.json();
      const nextTimings = json?.data?.timings as PrayerTimings | undefined;
      const nextHijri = json?.data?.date?.hijri as HijriDateInfo | undefined;
      const nextGregorianDate = json?.data?.date?.gregorian?.date as string | undefined;

      if (nextTimings) setTimings(nextTimings);
      if (nextHijri) setHijri(nextHijri);
      if (nextGregorianDate) setGregorianDate(nextGregorianDate);

      if (nextTimings) {
        try {
          localStorage.setItem(`mr1_prayer_times_${cityObj.city}`, JSON.stringify({
            timings: nextTimings,
            hijri: nextHijri,
            gregorianDate: nextGregorianDate,
          }));
        } catch {
          // Cached timings are an enhancement; live prayer times still work.
        }
      }
    } catch {
      // Keep the last known timings; the UI remains usable offline.
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchTimings(selectedCity);
    // The city is the only input that changes the result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  return {
    selectedCity,
    setSelectedCity,
    timings,
    hijri,
    gregorianDate,
    loading,
    nextPrayer,
    fetchTimings,
  };
}

export const formatPrayerTime12 = (time24: string): string => {
  const clean = (time24 || '00:00').split(' ')[0];
  const [hStr, mStr] = clean.split(':');
  const h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'م' : 'ص';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${toArabicDigits(String(h12).padStart(2, '0'))}:${toArabicDigits(
    mStr || '00'
  )} ${suffix}`;
};
