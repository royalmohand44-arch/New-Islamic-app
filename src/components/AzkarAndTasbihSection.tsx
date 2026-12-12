import React, { useState, useEffect } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
  Search,
  Volume2,
  Languages,
  Heart,
} from 'lucide-react';
import { AzkarItem, FALLBACK_AZKAR } from '../data/islamicData';
import { ASMA_UL_HUSNA } from '../data/asma-ul-husna';
import {
  getAppSetting,
  loadAppSettings,
  saveAppSettings,
} from '../data/settings';
import {
  NeoWindowCard,
  SegmentedProgressBar,
  SparkleStar,
  toArabicDigits,
} from './NeoDesignPrimitives';
import { TasbihCounter } from './TasbihCounter';

const getLocalDateKey = (date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
export const AzkarAndTasbihSection = React.memo(function AzkarAndTasbihSection() {
  // The page renders only after the dataset resolves, so the list never swaps
  // underneath the reader (and counters keep their positions).
  const [azkarData, setAzkarData] = useState<Record<string, AzkarItem[]>>({});
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loadingApi, setLoadingApi] = useState<boolean>(true);
  const [showTranslation, setShowTranslation] = useState<boolean>(() =>
    getAppSetting('showAzkarTranslation')
  );
  // Names of Allah are walked in order — never shuffled — so repeated visits
  // keep a stable, readable sequence. The saved cursor resumes where left off.
  const [asmaIndex, setAsmaIndex] = useState<number>(() => {
    try {
      const saved = parseInt(localStorage.getItem('mr1_asma_index') ?? '', 10);
      if (Number.isFinite(saved) && saved >= 0 && saved < ASMA_UL_HUSNA.length) {
        return saved;
      }
    } catch {
      // Ignore storage failures and start from the first name.
    }
    return 0;
  });
  const currentAsma = ASMA_UL_HUSNA[asmaIndex];

  const [countsDone, setCountsDone] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('mr1_azkar_counts');
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [favoriteKeys, setFavoriteKeys] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mr1_azkar_favorites') || '[]');
      return Array.isArray(saved) ? saved.filter((value): value is string => typeof value === 'string') : [];
    } catch {
      return [];
    }
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);

  const [tasbihCount, setTasbihCount] = useState<number>(() => {
    const saved = localStorage.getItem('mr1_tasbih_total');
    return saved ? parseInt(saved, 10) || 0 : 0;
  });
  const [tasbihTarget, setTasbihTarget] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('mr1_tasbih_target');
      const parsed = saved ? parseInt(saved, 10) : 0;
      if (parsed === 100 || parsed === 1000) return parsed;
    } catch {
      // Ignore storage failures and fall through to the default.
    }
    return getAppSetting('tasbihTarget');
  });
  const [selectedTasbihPhrase, setSelectedTasbihPhrase] = useState<string>(
    () => {
      try {
        return (
          localStorage.getItem('mr1_tasbih_phrase') ||
          'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ'
        );
      } catch {
        return 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ';
      }
    }
  );
  const [dailyGoal, setDailyGoal] = useState<number>(() =>
    getAppSetting('tasbihDailyGoal')
  );
  const [todayTasbihCount, setTodayTasbihCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('mr1_tasbih_today');
      if (!saved) return 0;
      const parsed = JSON.parse(saved) as { date?: string; count?: number };
      const today = getLocalDateKey();
      return parsed.date === today && typeof parsed.count === 'number'
        ? parsed.count
        : 0;
    } catch {
      return 0;
    }
  });

  const TASBIH_PHRASES = [
    'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ',
    'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
    'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
  ];

  // Keep the daily counters across reloads so a user's progress is not lost.
  useEffect(() => {
    try {
      localStorage.setItem('mr1_azkar_counts', JSON.stringify(countsDone));
    } catch {
      // Storage can be unavailable in private contexts.
    }
  }, [countsDone]);

  useEffect(() => {
    try {
      localStorage.setItem('mr1_azkar_favorites', JSON.stringify(favoriteKeys));
    } catch {
      // Favorites remain usable for the current session.
    }
  }, [favoriteKeys]);
  // Mirror the translation toggle into the shared settings store so the
  // settings screen reflects the same choice.
  useEffect(() => {
    try {
      localStorage.setItem('mr1_azkar_translation', showTranslation ? 'true' : 'false');
    } catch {
      // Storage can be unavailable in private contexts.
    }
    saveAppSettings({ ...loadAppSettings(), showAzkarTranslation: showTranslation });
  }, [showTranslation]);

  // The settings screen can change the default tasbih cycle; reflect it here.
  useEffect(() => {
    const syncTarget = () => {
      setDailyGoal(getAppSetting('tasbihDailyGoal'));
      try {
        const saved = localStorage.getItem('mr1_tasbih_target');
        const parsed = saved ? parseInt(saved, 10) : 0;
        if (parsed === 33 || parsed === 100 || parsed === 1000) {
          setTasbihTarget((current) => (current === parsed ? current : parsed));
        }
      } catch {
        // Ignore storage failures.
      }
    };
    window.addEventListener('mr1-app-settings-changed', syncTarget);
    return () => window.removeEventListener('mr1-app-settings-changed', syncTarget);
  }, []);

  // A gentle nudge when the daily goal is still open late in the day.
  useEffect(() => {
    if (!getAppSetting('tasbihReminder')) return;
    if (todayTasbihCount >= dailyGoal) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    if (new Date().getHours() < 19) return;
    const key = `mr1_tasbih_reminder_${getLocalDateKey()}`;
    try {
      if (localStorage.getItem(key) === 'sent') return;
      localStorage.setItem(key, 'sent');
    } catch {
      return;
    }
    try {
      new Notification('ذكّرني بالسبحة', {
        body: `يتبقى ${Math.max(dailyGoal - todayTasbihCount, 0)} تسبيحة حتى هدف اليوم.`,
      });
    } catch {
      // Notifications can be blocked by the browser.
    }
  }, [todayTasbihCount, dailyGoal]);

  useEffect(() => {
    let isMounted = true;
    const fetchAllAzkar = async () => {
      setLoadingApi(true);
      try {
        const [res, enResponse] = await Promise.all([
          fetch('/data/adhkar.json'),
          fetch('/data/adhkar-en.json').catch(() => null),
        ]);
        if (!res.ok) throw new Error('Azkar fetch error');
        const json = await res.json();

        // English renderings ship as a parallel file with the same category and
        // item ordering; anything missing simply stays Arabic-only.
        const translations: Record<string, string> = {};
        if (enResponse && enResponse.ok) {
          try {
            const enData = await enResponse.json();
            enData.forEach((enCategory: any, index: number) => {
              if (!Array.isArray(enCategory?.array)) return;
              enCategory.array.forEach((enItem: any) => {
                if (
                  enItem &&
                  typeof enItem.text === 'string' &&
                  enItem.text.trim()
                ) {
                  translations[`${index}|${enItem.id}`] = enItem.text;
                }
              });
            });
          } catch {
            // Fall back to Arabic-only rendering.
          }
        }

        const local: Record<string, AzkarItem[]> = {};

        // Keep the dataset order exactly as published — adhkar are read in
        // sequence, never shuffled.
        json.forEach((entry: any, categoryIndex: number) => {
          if (!entry || !Array.isArray(entry.array)) return;
          const category = entry.category || 'أذكار';
          const items = entry.array
            .filter(
              (item: any) =>
                item && typeof item.text === 'string' && item.text.trim()
            )
            .map((item: any) => ({
              category,
              count: String(item.count || 1)
                .replace(/[^0-9]/g, '')
                .replace(/^0+$/, '') || '1',
              description: category,
              reference: '',
              content: item.text.replace(/\n/g, ' ').trim(),
              translation: translations[`${categoryIndex}|${item.id}`],
              audioUrl:
                typeof item.audio === 'string' && item.audio.startsWith('http')
                  ? item.audio
                  : undefined,
            }));
          if (items.length > 0) local[category] = items;
        });

        const categoryNames = Object.keys(local);

        if (isMounted) {
          if (categoryNames.length > 0) {
            setAzkarData(local);
            setCategories(categoryNames);
            setActiveCategory(categoryNames[0]);
          } else {
            setAzkarData(FALLBACK_AZKAR);
            setCategories(Object.keys(FALLBACK_AZKAR));
            setActiveCategory('أذكار الصباح');
          }
        }
      } catch {
        if (isMounted) {
          setAzkarData(FALLBACK_AZKAR);
          setCategories(Object.keys(FALLBACK_AZKAR));
          setActiveCategory('أذكار الصباح');
        }
      } finally {
        if (isMounted) setLoadingApi(false);
      }
    };

    fetchAllAzkar();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('mr1_tasbih_total', String(tasbihCount));
  }, [tasbihCount]);

  // Keep the screen awake while the user is on the adhkar/tasbih screen when
  // the setting is enabled. The browser API is only a no-op on unsupported
  // browsers, so the existing experience is unchanged there.
  useEffect(() => {
    let wakeLock: WakeLockSentinel | null = null;
    const requestWakeLock = async () => {
      if (!getAppSetting('keepScreenOn') || !('wakeLock' in navigator)) return;
      try {
        wakeLock = await navigator.wakeLock.request('screen');
      } catch {
        // Wake Lock can be rejected by the browser; reading still works.
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') void requestWakeLock();
    };
    void requestWakeLock();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      void wakeLock?.release();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mr1_tasbih_target', String(tasbihTarget));
    } catch {
      // Storage can be unavailable in private contexts.
    }
  }, [tasbihTarget]);

  useEffect(() => {
    try {
      localStorage.setItem('mr1_tasbih_phrase', selectedTasbihPhrase);
    } catch {
      // Storage can be unavailable in private contexts.
    }
  }, [selectedTasbihPhrase]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'mr1_tasbih_today',
        JSON.stringify({
          date: getLocalDateKey(),
          count: todayTasbihCount,
        })
      );
    } catch {
      // Storage can be unavailable in private contexts.
    }
  }, [todayTasbihCount]);

  const currentItems = (azkarData[activeCategory] || []).filter((item) => {
    const favoriteKey = `${activeCategory}::${item.content}`;
    if (showFavoritesOnly && !favoriteKeys.includes(favoriteKey)) return false;
    const query = searchQuery.trim();
    if (!query) return true;
    return (
      item.content.includes(query) ||
      item.description.includes(query) ||
      (item.translation || '').toLowerCase().includes(query.toLowerCase())
    );
  });

  const toggleFavorite = (favoriteKey: string) => {
    setFavoriteKeys((current) =>
      current.includes(favoriteKey)
        ? current.filter((key) => key !== favoriteKey)
        : [...current, favoriteKey]
    );
  };

  const vibrate = (pattern = 10) => {
    if (!getAppSetting('hapticVibration')) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  };

  const handleTapDhikr = (key: string, targetCount: number) => {
    setCountsDone((prev) => {
      const current = prev[key] || 0;
      if (current >= targetCount) return prev;
      return { ...prev, [key]: current + 1 };
    });
    vibrate();
  };

  const handleTasbihTap = () => {
    setTasbihCount((count) => count + 1);
    setTodayTasbihCount((count) => count + 1);
    vibrate();
  };

  const handleResetCategory = () => {
    setCountsDone((prev) => {
      const next = { ...prev };
      currentItems.forEach((item) => {
        const originalIndex = (azkarData[activeCategory] || []).indexOf(item);
        delete next[`${activeCategory}-${originalIndex}`];
      });
      return next;
    });
  };

  const completedInCategory = currentItems.filter((item) => {
    const originalIndex = (azkarData[activeCategory] || []).indexOf(item);
    const target = Math.max(1, parseInt(item.count, 10) || 1);
    const done = countsDone[`${activeCategory}-${originalIndex}`] || 0;
    return done >= target;
  }).length;

  const categoryCompletionPct =
    currentItems.length > 0
      ? Math.round((completedInCategory / currentItems.length) * 100)
      : 0;

  return (
    <div className="mr1-azkar-screen flex flex-col space-y-5 animate-fade-slide">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 neo-dark-card p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SparkleStar size={16} />
              <h2 className="text-base sm:text-lg font-bold text-[#E2CEAD]">
                الأذكار اليومية
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleResetCategory}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1C1C1C] border border-[#C5B091]/30 text-xs font-bold text-[#E2CEAD] hover:border-[#7E78D2] cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>إعادة العداد</span>
              </button>

              <button
                onClick={() => setShowTranslation((current) => !current)}
                aria-pressed={showTranslation}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                  showTranslation
                    ? 'bg-[#7E78D2] text-white border-[#7E78D2]'
                    : 'bg-[#1C1C1C] border-[#C5B091]/30 text-[#E2CEAD] hover:border-[#7E78D2]'
                }`}
              >
                <Languages size={12} />
                <span>الترجمة</span>
              </button>
              <button
                type="button"
                onClick={() => setShowFavoritesOnly((value) => !value)}
                aria-pressed={showFavoritesOnly}
                className={`mr1-favorites-filter ${showFavoritesOnly ? 'is-active' : ''}`}
              >
                <Heart size={12} fill={showFavoritesOnly ? 'currentColor' : 'none'} />
                <span>المفضلة ({toArabicDigits(favoriteKeys.length)})</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#E2CEAD] text-[#1C1C1C] border-[#E2CEAD]'
                      : 'bg-[#1C1C1C] text-[#E7E2D8] border-[#C5B091]/30 hover:border-[#7E78D2]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="pt-1 space-y-2.5">
            <div className="relative">
              <Search
                size={14}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A9A297]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث في الأذكار..."
                className="w-full bg-[#1C1C1C] text-[#F7F5F0] text-xs rounded-xl pr-9 pl-3 py-2 border border-[#C5B091]/30 focus:border-[#7E78D2] outline-none"
              />
            </div>

            <SegmentedProgressBar
              badgeText="إنجاز"
              label={`إتمام ${activeCategory} (${toArabicDigits(
                completedInCategory
              )} من ${toArabicDigits(currentItems.length)})`}
              percentage={categoryCompletionPct}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <NeoWindowCard
            title="السبحة الإلكترونية"
            subtitle="MR1"
            variant="cream"
            className="h-full"
            headerAction={
              <button
                onClick={() => {
                  setTasbihCount(0);
                  setTodayTasbihCount(0);
                }}
                title="تصفير"
                className="text-xs px-2 py-0.5 rounded bg-[#E2CEAD] text-[#1C1C1C] font-bold hover:bg-[#7E78D2] hover:text-white transition-colors cursor-pointer"
              >
                تصفير
              </button>
            }
          >
            <div className="flex flex-col justify-between h-full space-y-3">
              <select
                value={selectedTasbihPhrase}
                onChange={(e) => setSelectedTasbihPhrase(e.target.value)}
                className="w-full bg-[#F2EBDD] text-[#1C1C1C] font-quran text-sm font-bold rounded-xl px-2.5 py-1.5 border border-[#C5B091] outline-none cursor-pointer"
              >
                {TASBIH_PHRASES.map((phrase, idx) => (
                  <option key={idx} value={phrase}>
                    {phrase}
                  </option>
                ))}
              </select>

              <TasbihCounter
                count={tasbihCount}
                targetCount={tasbihTarget}
                todayCount={todayTasbihCount}
                dailyGoal={dailyGoal}
                onTap={handleTasbihTap}
                reduceMotion={getAppSetting('reduceMotion')}
              />

              <p className="text-center text-[10px] text-[#4A3F31] opacity-80">
                اليوم: {toArabicDigits(todayTasbihCount)} /{' '}
                {toArabicDigits(dailyGoal)} تسبيحة
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-[#D5C3A6] text-xs">
                <span className="font-bold text-[#4A3F31]">
                  الدورة: {toArabicDigits(tasbihCount % tasbihTarget)} /{' '}
                  {toArabicDigits(tasbihTarget)}
                </span>
                <div className="flex items-center gap-1">
                  {[33, 100, 1000].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTasbihTarget(t)}
                      className={`px-2 py-0.5 rounded-md font-num text-xs font-bold cursor-pointer ${
                        tasbihTarget === t
                          ? 'bg-[#7E78D2] text-white'
                          : 'bg-[#E2CEAD]/60 text-[#1C1C1C]'
                      }`}
                    >
                      {toArabicDigits(t)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </NeoWindowCard>
        </div>
      </div>

      {loadingApi && currentItems.length === 0 ? (
        <div className="neo-dark-card p-8 text-center">
          <p className="text-[#E2CEAD] text-sm font-bold animate-pulse">
            جاري فتح الأذكار...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentItems.map((item, idx) => {
            const originalIndex = (azkarData[activeCategory] || []).indexOf(item);
            const itemKey = `${activeCategory}-${originalIndex}`;
            const favoriteKey = `${activeCategory}::${item.content}`;
            const isFavorite = favoriteKeys.includes(favoriteKey);
            const targetCount = Math.max(1, parseInt(item.count, 10) || 1);
            const currentCount = countsDone[itemKey] || 0;
            const isDone = currentCount >= targetCount;
            const pct = Math.min(100, Math.round((currentCount / targetCount) * 100));

            return (
              <div
                key={itemKey}
                onClick={() => handleTapDhikr(itemKey, targetCount)}
                className={`group relative rounded-2xl p-4 border-2 transition-all cursor-pointer select-none flex flex-col justify-between gap-3 ${
                  isDone
                    ? 'bg-[#212622] border-[#68B684]/60'
                    : idx % 3 === 0
                    ? 'bg-[#F9F6F0] text-[#1C1C1C] border-[#C5B091] hover:border-[#7E78D2]'
                    : 'bg-[#242424] text-[#F7F5F0] border-[#C5B091]/30 hover:border-[#7E78D2]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-current/10">
                  <div className="flex items-center gap-1.5">
                    <SparkleStar size={13} />
                    <span className="text-xs font-bold opacity-80">
                      {item.reference || item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(favoriteKey); }}
                      aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                      aria-pressed={isFavorite}
                      title={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                      className={`mr1-favorite-button ${isFavorite ? 'is-active' : ''}`}
                    >
                      <Heart size={14} fill={isFavorite ? 'currentColor' : 'none'} />
                    </button>
                    {item.audioUrl && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const audio = new Audio(item.audioUrl);
                          audio.play().catch(() => {});
                        }}
                        title="استماع"
                        className="p-1.5 rounded-lg bg-[#7E78D2]/15 text-[#7E78D2] hover:bg-[#7E78D2] hover:text-white transition-colors"
                      >
                        <Volume2 size={13} />
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigator.clipboard.writeText(item.content);
                        setCopiedKey(itemKey);
                        setTimeout(() => setCopiedKey(null), 1800);
                      }}
                      title="نسخ"
                      className="p-1.5 rounded-lg bg-current/10 hover:bg-[#7E78D2] hover:text-white transition-colors"
                    >
                      {copiedKey === itemKey ? (
                        <Check size={12} />
                      ) : (
                        <Copy size={12} />
                      )}
                    </button>
                  </div>
                </div>

                <p className="font-quran text-lg sm:text-xl leading-[2] text-right">
                  {item.content}
                </p>

                {showTranslation && item.translation && (
                  <p className="text-[11px] leading-relaxed opacity-80" lang="en">
                    {item.translation}
                  </p>
                )}

                {item.description && (
                  <div className="text-xs leading-relaxed opacity-90">
                    <span
                      className={
                        idx % 3 === 0 && !isDone
                          ? 'marker-highlight'
                          : 'marker-highlight-dark'
                      }
                    >
                      الفضل:
                    </span>{' '}
                    <span>{item.description}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-current/10 flex items-center justify-between gap-3">
                  <div className="flex-1 h-2 bg-black/20 rounded-full overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isDone ? 'bg-[#68B684]' : 'bg-[#7E78D2]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div
                    className={`px-3 py-1 rounded-xl font-num font-bold text-xs flex items-center gap-1 shrink-0 ${
                      isDone
                        ? 'bg-[#68B684] text-[#1C1C1C]'
                        : 'bg-[#7E78D2] text-white'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 size={13} />
                        <span>اكتمل ({toArabicDigits(targetCount)})</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={12} />
                        <span>
                          {toArabicDigits(currentCount)} /{' '}
                          {toArabicDigits(targetCount)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    <div className="neo-dark-card p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SparkleStar size={16} />
          <h2 className="text-base sm:text-lg font-bold text-[#E2CEAD]">
            أسماء الله الحسنى
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#A9A297]">
            {toArabicDigits(asmaIndex + 1)} / {toArabicDigits(ASMA_UL_HUSNA.length)}
          </span>
          <button
            onClick={() => {
              const next = (asmaIndex + 1) % ASMA_UL_HUSNA.length;
              setAsmaIndex(next);
              try {
                localStorage.setItem('mr1_asma_index', String(next));
              } catch {
                // Persisting the cursor is best-effort.
              }
            }}
            className="px-3 py-1.5 rounded-lg bg-[#1C1C1C] border border-[#C5B091]/30 text-xs font-bold text-[#E2CEAD] hover:border-[#7E78D2] cursor-pointer"
          >
            الاسم التالي
          </button>
        </div>
      </div>
      <p className="font-quran text-2xl sm:text-3xl leading-relaxed text-center text-[#E2CEAD]">
        {currentAsma.name}
      </p>
      <p className="text-xs sm:text-sm leading-relaxed text-right text-[#D8D2C8]">
        {currentAsma.meaning}
      </p>
    </div>
  </div>
  );
});
