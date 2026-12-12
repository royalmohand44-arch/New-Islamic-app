import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Bookmark,
  Volume2,
  Pause,
  Copy,
  Check,
  Search,
  RotateCw,
  Share2,
  Download,
  X,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Moon,
  Sun,
  LayoutGrid,
  Type,
} from 'lucide-react';
import {
  SURAHS_META,
  JUZ_START_PAGES,
  QURAN_RECITERS,
} from '../data/islamicData';
import { toArabicDigits } from './NeoDesignPrimitives';
import { CHAPTER_INDEXES, CHAPTERS } from '../data/chapters';
import { getAppSetting } from '../data/settings';
import { QuranRadioSection } from './QuranRadioSection';
import './mushafReader.css';

interface MushafAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  hizbQuarter: number;
  surah: {
    number: number;
    name: string;
    englishName: string;
    revelationType: string;
    numberOfAyahs: number;
  };
}

type MushafFont = 'uthmani' | 'amiri';

type MushafSegment = any[];
type MushafRow = MushafSegment[];
type MushafPage = MushafRow[];

interface MushafLayout {
  pages: MushafPage[];
  widths: number[][];
  layout: string;
  textSha256: string;
  notice: string;
}

const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

const BISMILLAH_ALT = 'بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ';

function bismillahForOffset(offset: number): string {
  // Surahs 95 and 97 use the short-spaced Bismillah variant in the layout.
  return offset === 40 ? BISMILLAH_ALT : BISMILLAH;
}

function bismillahPrefixForOffset(offset: number): string {
  // The layout places a space after the short-spaced variant of surahs 95
  // and 97, so their ayah offsets start one character later.
  return offset === 40 ? `${BISMILLAH_ALT} ` : BISMILLAH;
}

/**
 * The layout file sometimes stores an ayah's end marker as an empty segment
 * (start === end, flag 1) on the following line. Move that marker to the
 * previous segment so the ayah number stays at the end of the actual text.
 */
function prepareMushafRows(rows: MushafRow): MushafRow {
  const prepared: MushafRow[] = [];

  for (const row of rows) {
    const nextRow: MushafRow = [];

    for (const segment of row) {
      const isEmptyVerseEnd =
        segment[0] === 'v' &&
        segment[3] === segment[4] &&
        segment[5] === 1;

      if (isEmptyVerseEnd) {
        const sameRowPrevious =
          nextRow.length && nextRow[nextRow.length - 1][0] === 'v'
            ? nextRow[nextRow.length - 1]
            : null;
        const previousRow = prepared[prepared.length - 1];
        const previousRowPrevious =
          previousRow &&
          previousRow.length &&
          previousRow[previousRow.length - 1][0] === 'v'
            ? previousRow[previousRow.length - 1]
            : null;

        const target = sameRowPrevious || previousRowPrevious;
        if (target) {
          // Replace the continuation flag with the ayah-end flag; the empty
          // marker carries no characters of its own.
          const marked = [...target.slice(0, 5), 1];
          if (sameRowPrevious) {
            nextRow[nextRow.length - 1] = marked;
          } else if (previousRow && previousRow.length) {
            previousRow[previousRow.length - 1] = marked;
          }
        }
        continue;
      }

      nextRow.push(segment);
    }

    prepared.push(nextRow);
  }

  return prepared;
}

const readMushafPage = (key: string, fallback = 33): number => {
  try {
    const saved = Number(localStorage.getItem(key));
    return Number.isInteger(saved) && saved >= 1 && saved <= 604
      ? saved
      : fallback;
  } catch {
    return fallback;
  }
};

const readMushafTheme = (): 'dark' | 'parchment' => {
  try {
    return localStorage.getItem('mr1_mushaf_theme_v2') === 'dark'
      ? 'dark'
      : 'parchment';
  } catch {
    return 'parchment';
  }
};

export const MushafPagesReader = React.memo(function MushafPagesReader() {
  // Restore the latest reading position; invalid or unavailable values fall back safely.
  const [currentPage, setCurrentPage] = useState<number>(() =>
    readMushafPage('mr1_mushaf_page', 33)
  );

  const [paperTheme, setPaperTheme] = useState<'dark' | 'parchment'>(readMushafTheme);

  const [mushafFont, setMushafFont] = useState<MushafFont>(() => {
    // KFGQPC is the printed Mushaf's own typeface; Amiri Quran is the
    // alternative many readers prefer.
    return localStorage.getItem('mr1_mushaf_font') === 'amiri'
      ? 'amiri'
      : 'uthmani';
  });

  const [bookmarkedPage, setBookmarkedPage] = useState<number>(() =>
    readMushafPage('mr1_mushaf_bookmark', 33)
  );

  const [pageAyahs, setPageAyahs] = useState<MushafAyah[]>([]);
  const [loadingPage, setLoadingPage] = useState<boolean>(false);
  const [pageError, setPageError] = useState<string | null>(null);
  const [mushafLayout, setMushafLayout] = useState<MushafLayout | null>(null);

  // Selected Ayah for Floating Action Bottom Sheet
  const [activeAyah, setActiveAyah] = useState<MushafAyah | null>(null);
  const [tafsirMap, setTafsirMap] = useState<Record<string, string>>({});
  const [asbabData, setAsbabData] = useState<Record<string, string> | null>(
    null
  );
  const [loadingTafsir, setLoadingTafsir] = useState<boolean>(false);

  // Recitation
  const [reciter, setReciter] = useState<string>(() => {
    return localStorage.getItem('mr1_reciter') || QURAN_RECITERS[0].id;
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [playingAyahGlobal, setPlayingAyahGlobal] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number; at: number } | null>(null);

  // Natural book-like page turning: horizontal finger swipes change one page.
  const handleMushafTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY, at: Date.now() };
  };

  const handleMushafTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Date.now() - start.at > 900 || Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    if (dx < 0) goToNextPage();
    else goToPrevPage();
  };

  // Quick Surah Drawer
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [drawerSearch, setDrawerSearch] = useState<string>('');
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);
  const [bookmarkedAyahSuccess, setBookmarkedAyahSuccess] = useState<boolean>(false);

  const pageCacheRef = useRef<Record<number, MushafAyah[]>>({});
  const localPagesRef = useRef<Record<number, MushafAyah[]> | null>(null);
  const localPagesPromiseRef = useRef<Promise<Record<number, MushafAyah[]> | null> | null>(null);
  const tafsirCacheRef = useRef<Record<number, Record<number, string>>>({});
  const tafsirLibraryRef = useRef<Record<string, string[]> | null>(null);
  const asbabLibraryRef = useRef<Record<string, string> | null>(null);
  const tafsirDataPromiseRef = useRef<Promise<void> | null>(null);

  // Save current page
  useEffect(() => {
    try {
      localStorage.setItem('mr1_mushaf_page', String(currentPage));
      localStorage.setItem('mr1_mushaf_last_read_at', new Date().toISOString());
    } catch {
      // Reading continues normally when browser storage is unavailable.
    }
  }, [currentPage]);

  useEffect(() => {
    try {
      localStorage.setItem('mr1_mushaf_theme_v2', paperTheme);
    } catch {
      // Theme remains active for this session even if it cannot be persisted.
    }
  }, [paperTheme]);

  // Load the exact Madinah Mushaf line layout once.
  useEffect(() => {
    let isMounted = true;

    fetch('/data/mushaf-lines.json')
      .then((res) => {
        if (!res.ok) throw new Error('تعذر تحميل تخطيط المصحف');
        return res.json();
      })
      .then((data: MushafLayout) => {
        if (isMounted) setMushafLayout(data);
      })
      .catch(() => {
        // The paragraph fallback remains available if layout data is missing.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Load the bundled Quran pages once. The file is the offline source of truth;
  // the alquran.cloud endpoint remains a fallback for older/partial builds.
  const loadLocalPages = (): Promise<Record<number, MushafAyah[]> | null> => {
    if (localPagesRef.current) return Promise.resolve(localPagesRef.current);
    if (!localPagesPromiseRef.current) {
      localPagesPromiseRef.current = fetch('/data/quran-pages.json')
        .then((res) => {
          if (!res.ok) throw new Error('تعذر تحميل نص القرآن المحلي');
          return res.json();
        })
        .then((pages: MushafAyah[][]) => {
          const map: Record<number, MushafAyah[]> = {};
          pages.forEach((page, index) => {
            map[index + 1] = page;
          });
          localPagesRef.current = map;
          return map;
        })
        .catch(() => {
          localPagesPromiseRef.current = null;
          return null;
        });
    }
    return localPagesPromiseRef.current;
  };

  // Fetch Page Data. The bundled pages are used first; the API is only a
  // fallback so reading keeps working if the local file is unavailable.
  useEffect(() => {
    let isMounted = true;
    const fetchPageData = async (pageNum: number): Promise<MushafAyah[]> => {
      if (pageCacheRef.current[pageNum]) {
        return pageCacheRef.current[pageNum];
      }
      const localPages = await loadLocalPages();
      const localPage = localPages?.[pageNum];
      if (localPage && localPage.length > 0) {
        pageCacheRef.current[pageNum] = localPage;
        return localPage;
      }
      const res = await fetch(
        `https://api.alquran.cloud/v1/page/${pageNum}/quran-uthmani`
      );
      if (!res.ok) throw new Error('تعذر جلب صفحة المصحف');
      const json = await res.json();
      const ayahs: MushafAyah[] = json?.data?.ayahs || [];
      pageCacheRef.current[pageNum] = ayahs;
      return ayahs;
    };

    const loadPages = async () => {
      setLoadingPage(true);
      setPageError(null);
      try {
        const ayahs = await fetchPageData(currentPage);
        if (!isMounted) return;
        setPageAyahs(ayahs);
      } catch {
        if (isMounted) {
          setPageError('تعذر عرض الصفحة، يرجى المحاولة مرة أخرى.');
        }
      } finally {
        if (isMounted) setLoadingPage(false);
      }
    };

    loadPages();
    return () => {
      isMounted = false;
    };
  }, [currentPage]);

  // Load the local Tafsir Al-Muyassar and Asbab an-Nuzul libraries once.
  const loadTafsirData = (): Promise<void> => {
    if (tafsirLibraryRef.current && asbabLibraryRef.current) {
      return Promise.resolve();
    }
    if (tafsirDataPromiseRef.current) {
      return tafsirDataPromiseRef.current;
    }
    const request = Promise.all([
      fetch('/data/tafsir-muyassar.json'),
      fetch('/data/asbab-nuzul.json'),
    ])
      .then(async ([tafsirResponse, asbabResponse]) => {
        if (!tafsirResponse.ok || !asbabResponse.ok) {
          throw new Error('تعذر تحميل بيانات التفسير');
        }
        const [tafsir, asbab] = await Promise.all([
          tafsirResponse.json(),
          asbabResponse.json(),
        ]);
        tafsirLibraryRef.current = tafsir;
        asbabLibraryRef.current = asbab;
      })
      .catch((error) => {
        tafsirDataPromiseRef.current = null;
        throw error;
      });
    tafsirDataPromiseRef.current = request;
    return request;
  };

  // Fetch Tafsir Al-Muyassar when activeAyah changes
  useEffect(() => {
    if (!activeAyah) return;
    const surahNum = activeAyah.surah.number;

    if (tafsirCacheRef.current[surahNum]) {
      setTafsirMap(tafsirCacheRef.current[surahNum]);
      setAsbabData(asbabLibraryRef.current || {});
      return;
    }

    let isMounted = true;
    const fetchTafsir = async () => {
      setLoadingTafsir(true);
      try {
        await loadTafsirData();
        const library = tafsirLibraryRef.current;
        if (!library) throw new Error('تعذر تحميل بيانات التفسير');
        const surahTafsir = library[String(surahNum)] || [];
        const map: Record<number, string> = {};
        surahTafsir.forEach((text, index) => {
          map[index + 1] = text;
        });
        tafsirCacheRef.current[surahNum] = map;
        if (isMounted) {
          setTafsirMap(map);
          setAsbabData(asbabLibraryRef.current || {});
        }
      } catch {
        // Fallback message remains in the sheet.
      } finally {
        if (isMounted) setLoadingTafsir(false);
      }
    };

    fetchTafsir();
    return () => {
      isMounted = false;
    };
  }, [activeAyah]);

  const playAyahAudio = (ayah: MushafAyah) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    if (isPlaying && playingAyahGlobal === ayah.number) {
      setIsPlaying(false);
      setPlayingAyahGlobal(null);
      return;
    }

    const audioUrl = `https://cdn.islamic.network/quran/audio/128/${reciter}/${ayah.number}.mp3`;
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    setPlayingAyahGlobal(ayah.number);
    setIsPlaying(true);

    audio.play().catch(() => {
      setIsPlaying(false);
      setPlayingAyahGlobal(null);
    });

    audio.onended = () => {
      if (isLooping) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        return;
      }

      // Continue with the next ayah even when it starts on the following page.
      const nextNumber = ayah.number + 1;
      const next =
        pageAyahs.find((candidate) => candidate.number === nextNumber) ||
        Object.values(localPagesRef.current || {})
          .flat()
          .find((candidate) => candidate.number === nextNumber);

      if (next) {
        if (next.page !== currentPage) setCurrentPage(next.page);
        setActiveAyah(next);
        playAyahAudio(next);
      } else {
        setIsPlaying(false);
        setPlayingAyahGlobal(null);
      }
    };

    audio.onerror = () => {
      setIsPlaying(false);
      setPlayingAyahGlobal(null);
    };
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleSaveBookmark = (pageToSave?: number) => {
    const page = pageToSave || currentPage;
    setBookmarkedPage(page);
    try {
      localStorage.setItem('mr1_mushaf_bookmark', String(page));
    } catch {
      // Keep the in-session bookmark even when persistent storage is blocked.
    }
    setBookmarkedAyahSuccess(true);
    setTimeout(() => setBookmarkedAyahSuccess(false), 2000);
  };

  // Export the bundled text as a plain-text file. The reader itself uses the
  // same local data, so this works even when the network is unavailable.
  // `loadLocalPages` keys pages by their printed number (1..604).
  const handleDownloadQuran = async () => {
    const pages =
      localPagesRef.current ?? (await loadLocalPages());
    if (!pages) return;
    const lines: string[] = [
      'القرآن الكريم — نسخة نصية',
      'مصدر النص: Tanzil Quran Text (Uthmani, Version 1.1)',
      '',
    ];
    const pageCount = Object.keys(pages).length;
    for (let page = 1; page <= pageCount; page++) {
      const ayahs = pages[page];
      if (!ayahs || ayahs.length === 0) continue;
      lines.push(`--- الصفحة ${page} ---`);
      let currentSurah = 0;
      for (const ayah of ayahs) {
        if (ayah.surah.number !== currentSurah) {
          currentSurah = ayah.surah.number;
          lines.push(`\nسورة ${ayah.surah.name} (${ayah.surah.number})`);
        }
        lines.push(`${ayah.numberInSurah}|${ayah.text}`);
      }
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'al-quran-uthmani.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const goToNextPage = () => {
    setCurrentPage((p) => Math.min(604, p + 1));
  };

  const goToPrevPage = () => {
    setCurrentPage((p) => Math.max(1, p - 1));
  };

  const stripLeadingBismillah = (text: string, surahNum: number, ayahNumInSurah: number) => {
    if (surahNum !== 1 && surahNum !== 9 && ayahNumInSurah === 1) {
      if (text.startsWith(BISMILLAH)) {
        return text.slice(BISMILLAH.length).replace(/^\s+/, '');
      }
      if (text.startsWith(BISMILLAH_ALT)) {
        return text.slice(BISMILLAH_ALT.length).replace(/^\s+/, '');
      }
      return text.trim();
    }
    return text;
  };

  const handleCopyAyah = (ayah: MushafAyah) => {
    const tafsirText = tafsirMap[ayah.numberInSurah] || '';
    const fullText = `﴿ ${ayah.text} ﴾ [سورة ${ayah.surah.name}: ${toArabicDigits(
      ayah.numberInSurah
    )}]\n${tafsirText ? `التفسير: ${tafsirText}` : ''}`;
    navigator.clipboard.writeText(fullText);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  const handleShareAyah = (ayah: MushafAyah) => {
    const fullText = `﴿ ${ayah.text} ﴾ [سورة ${ayah.surah.name}: ${toArabicDigits(
      ayah.numberInSurah
    )}]`;
    if (navigator.share) {
      navigator.share({
        title: `آية من سورة ${ayah.surah.name}`,
        text: fullText,
      }).catch(() => {});
    } else {
      handleCopyAyah(ayah);
    }
  };

  // Group ayahs by surah on this page
  const surahBlocks: {
    surah: MushafAyah['surah'];
    ayahs: MushafAyah[];
  }[] = [];

  pageAyahs.forEach((ayah) => {
    const lastBlock = surahBlocks[surahBlocks.length - 1];
    if (!lastBlock || lastBlock.surah.number !== ayah.surah.number) {
      surahBlocks.push({ surah: ayah.surah, ayahs: [ayah] });
    } else {
      lastBlock.ayahs.push(ayah);
    }
  });

  const firstAyah = pageAyahs[0];
  const juzNum = firstAyah?.juz || 1;
  const currentSurah = firstAyah?.surah.name || 'البقرة';
  const isDark = paperTheme === 'dark';
  const readingProgress = Math.round((currentPage / 604) * 100);
  const mushafTextSize = getAppSetting('mushafTextSize');
  const mushafScale =
    mushafTextSize === 1 ? 0.9 : mushafTextSize === 3 ? 1.12 : 1;

  const ayahMap = useMemo(() => {
    const map = new Map<string, MushafAyah>();
    pageAyahs.forEach((ayah) => {
      // Layout segments address an ayah by surah and its number within the
      // surah; `ayah.number` is the global Quran index.
      map.set(`${ayah.surah.number}-${ayah.numberInSurah}`, ayah);
    });
    return map;
  }, [pageAyahs]);

  const preparedLayoutRows = useMemo(() => {
    if (!mushafLayout) return null;
    const pageRows = mushafLayout.pages[currentPage - 1];
    return pageRows ? prepareMushafRows(pageRows) : null;
  }, [mushafLayout, currentPage]);

  const layoutMatchesPage = useMemo(() => {
    if (!preparedLayoutRows) return false;
    for (const row of preparedLayoutRows) {
      for (const segment of row) {
        if (segment[0] !== 'v') continue;
        const surahNumber = Number(segment[1]);
        const ayahNumber = Number(segment[2]);
        const ayah = ayahMap.get(`${surahNumber}-${ayahNumber}`);
        if (!ayah) return false;

        // Reject a layout that addresses a different ayah numbering/text
        // than the page payload (e.g. a source that starts Fatiha at 1).
        const start = Number(segment[3]);
        const end = Number(segment[4]);
        const text = stripLeadingBismillah(
          ayah.text,
          surahNumber,
          ayah.numberInSurah
        );
        const isOpeningAyah =
          ayah.numberInSurah === 1 && surahNumber !== 1 && surahNumber !== 9;
        const prefix = isOpeningAyah ? bismillahPrefixForOffset(start) : '';
        // Surah-opening ayahs carry one trailing space in the layout string.
        const allowance = isOpeningAyah ? 1 : 0;
        if (end > prefix.length + text.length + allowance) return false;
      }
    }
    return true;
  }, [preparedLayoutRows, ayahMap]);

  // The paragraph renderer is the deliberate fallback; surface it while
  // developing so a mismatched layout file is never mistaken for a regression.
  useEffect(() => {
    if (import.meta.env.DEV && preparedLayoutRows && !layoutMatchesPage) {
      console.warn(
        `[Mushaf] exact line layout unavailable for page ${currentPage}; using the paragraph renderer.`
      );
    }
  }, [preparedLayoutRows, layoutMatchesPage, currentPage]);

  const filteredSurahs = SURAHS_META.filter((s) =>
    s.name.includes(drawerSearch.trim())
  );

  const chapterTransliterations = useMemo(
    () => new Map(CHAPTERS.map((chapter) => [chapter.id, chapter.transliteration])),
    []
  );

  // Positions where the traditional prayer of prostration is recommended.
  const sajdaAyahs = useMemo(
    () =>
      new Set(
        CHAPTER_INDEXES.sajdas.map((sajda) => `${sajda.sura}-${sajda.aya}`)
      ),
    []
  );

  const renderLayoutSegment = (
    segment: MushafSegment,
    key: string
  ) => {
    const surahNumber = Number(segment[1]);
    const ayahNumber = Number(segment[2]);
    const start = Number(segment[3]);
    const end = Number(segment[4]);
    const hasMarker = Number(segment[5]) === 1;
    const ayah = ayahMap.get(`${surahNumber}-${ayahNumber}`);
    if (!ayah) return null;

    let text = stripLeadingBismillah(
      ayah.text,
      surahNumber,
      ayah.numberInSurah
    );
    if (ayah.numberInSurah === 1 && surahNumber !== 1 && surahNumber !== 9) {
      text = `${bismillahPrefixForOffset(start)}${text}`;
    }

    const slice = text.slice(start, end);
    if (!slice && !hasMarker) return null;

    const isSelected = activeAyah?.number === ayah.number;
    const isCurrentlyPlaying = playingAyahGlobal === ayah.number;
    const isSajda =
      hasMarker && sajdaAyahs.has(`${surahNumber}-${ayahNumber}`);

    return (
      <span
        key={key}
        className={`mushaf-layout__segment mushaf-ayah ${
          isCurrentlyPlaying ? 'is-playing' : ''
        } ${isSelected ? 'is-selected' : ''}`}
        title={isSajda ? 'موضع سجدة تلبية' : undefined}
        onClick={() => setActiveAyah(ayah)}
      >
        <span className="mushaf-layout__text">{slice}</span>
        {hasMarker && (
          <span
            className={`mushaf-ayah__marker${isSajda ? ' is-sajda' : ''}`}
            aria-hidden="true"
          >
            {toArabicDigits(ayah.numberInSurah)}
          </span>
        )}
      </span>
    );
  };

  return (
    <div
      className={`mushaf-reader ${
        mushafFont === 'amiri' ? 'mushaf-reader--amiri' : ''
      } ${isDark ? 'mushaf-page--dark' : 'mushaf-page--light'} mushaf-reader--immersive relative min-h-[82vh] flex flex-col animate-fade-slide pb-20`}
      style={{ '--mushaf-scale': mushafScale } as React.CSSProperties}
    >
      {/* Minimal page controls */}
      <div className="mushaf-toolbar">
        <div className="mushaf-toolbar__group">
          <button
            onClick={() => setShowDrawer(true)}
            className="mushaf-button"
            aria-label="فهرس السور"
          >
            <LayoutGrid size={14} />
            <span>فهرس السور</span>
          </button>

          <div className="mushaf-juz-select">
            <select
              value={juzNum}
              onChange={(e) => {
                const jNum = parseInt(e.target.value, 10);
                const meta = JUZ_START_PAGES.find((j) => j.juz === jNum);
                if (meta) setCurrentPage(meta.page);
              }}
              aria-label="اختيار الجزء"
            >
              {JUZ_START_PAGES.map((j) => (
                <option key={j.juz} value={j.juz}>
                  الجزء {toArabicDigits(j.juz)}
                </option>
              ))}
            </select>
          </div>
          {bookmarkedPage !== currentPage && (
            <button
              type="button"
              onClick={() => setCurrentPage(bookmarkedPage)}
              className="mushaf-button mushaf-resume-button"
              aria-label={`العودة إلى العلامة المحفوظة في الصفحة ${toArabicDigits(bookmarkedPage)}`}
            >
              <Bookmark size={13} />
              <span>علامتي</span>
              <strong>{toArabicDigits(bookmarkedPage)}</strong>
            </button>
          )}
        </div>

        <div className="mushaf-toolbar__group">
          <button
            onClick={() =>
              setMushafFont((current) =>
                current === 'uthmani' ? 'amiri' : 'uthmani'
              )
            }
            className="mushaf-icon-button"
            title={
              mushafFont === 'uthmani'
                ? 'خط المصحف (KFGQPC) — اضغط للتبديل إلى أميري'
                : 'أميري — اضغط للتبديل إلى خط المصحف'
            }
            aria-label="تبديل خط المصحف"
          >
            <Type size={15} />
          </button>

          <button
            onClick={() =>
              setPaperTheme((t) => (t === 'dark' ? 'parchment' : 'dark'))
            }
            className="mushaf-icon-button"
            title="تبديل الوضع الليلي / النهاري"
            aria-label="تبديل الوضع الليلي / النهاري"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={handleDownloadQuran}
            className="mushaf-icon-button"
            title="تنزيل نص القرآن الكامل بصيغة نصية"
            aria-label="تنزيل نص القرآن الكامل"
          >
            <Download size={15} />
          </button>

          <button
            onClick={() => handleSaveBookmark()}
            className={`mushaf-icon-button ${
              bookmarkedPage === currentPage ? 'is-active' : ''
            }`}
            title="حفظ موضع القراءة"
            aria-label="حفظ موضع القراءة"
          >
            <Bookmark
              size={15}
              className={
                bookmarkedPage === currentPage
                  ? 'fill-current text-[#C9A96A]'
                  : ''
              }
            />
          </button>
        </div>
      </div>

      <section className="mushaf-navigation-panel" aria-label="التنقل بين صفحات المصحف">
        <div className="mushaf-navigation-panel__top">
          <button
            type="button"
            className="mushaf-page-step"
            onClick={goToPrevPage}
            disabled={currentPage <= 1}
            aria-label="الصفحة السابقة"
          >
            <ChevronRight size={18} />
          </button>

          <div className="mushaf-navigation-panel__position">
            <span>الصفحة الحالية</span>
            <strong>
              {toArabicDigits(currentPage)}
              <small> / {toArabicDigits(604)}</small>
            </strong>
          </div>

          <button
            type="button"
            className="mushaf-page-step"
            onClick={goToNextPage}
            disabled={currentPage >= 604}
            aria-label="الصفحة التالية"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        <input
          className="mushaf-page-range"
          type="range"
          min="1"
          max="604"
          step="1"
          value={currentPage}
          onChange={(event) => setCurrentPage(Number(event.target.value))}
          aria-label="التنقل إلى صفحة محددة"
          aria-valuetext={`الصفحة ${toArabicDigits(currentPage)} من ${toArabicDigits(604)}`}
          style={{ '--mushaf-progress': `${readingProgress}%` } as React.CSSProperties}
        />

        <div className="mushaf-navigation-panel__labels">
          <span>بداية المصحف</span>
          <span>{toArabicDigits(readingProgress)}٪ مكتمل</span>
          <span>نهاية المصحف</span>
        </div>
      </section>

      {isPlaying && playingAyahGlobal !== null && (
        <div className="mushaf-playing-bar" role="status" aria-live="polite">
          <span className="mushaf-playing-bar__pulse"><Volume2 size={15} /></span>
          <span>تلاوة مستمرة — الآية {toArabicDigits(activeAyah?.numberInSurah || 1)}</span>
          <button
            type="button"
            onClick={() => {
              audioRef.current?.pause();
              setIsPlaying(false);
              setPlayingAyahGlobal(null);
            }}
            aria-label="إيقاف التلاوة"
          >
            <Pause size={16} />
            <span>إيقاف</span>
          </button>
        </div>
      )}

      <div className="mushaf-offline-note">
        <Download size={12} />
        <span>
          نص القرآن وتخطيط صفحات المصحف محفوظان داخل التطبيق للقراءة دون اتصال.
        </span>
      </div>

      {/* Traditional Madinah Mushaf page */}
      <div
        className={`mushaf-page ${
          isDark ? 'mushaf-page--dark' : 'mushaf-page--light'
        }`}
        role="region"
        aria-label="صفحة القرآن الكريم — اسحب يمينًا أو يسارًا لتقليب الصفحة"
        onTouchStart={handleMushafTouchStart}
        onTouchEnd={handleMushafTouchEnd}
        onTouchCancel={() => { swipeStartRef.current = null; }}
      >
        <div className="mushaf-header">
          <span className="mushaf-header__juz">
            الجزء {toArabicDigits(juzNum)}
          </span>
          <span className="mushaf-header__mark" aria-hidden="true" />
          <span className="mushaf-header__surah">{currentSurah}</span>
        </div>

        {loadingPage ? (
          <div className="mushaf-loading">
            <div className="mushaf-spinner" />
            <p className="font-quran text-lg">جاري فتح الصفحة...</p>
          </div>
        ) : pageError ? (
          <div className="mushaf-error">
            <p className="text-red-400 text-sm font-bold">{pageError}</p>
            <button
              onClick={() => setCurrentPage((p) => p)}
              className="mushaf-retry"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : preparedLayoutRows && layoutMatchesPage ? (
          <div className="mushaf-layout">
            {preparedLayoutRows.map((row, rowIndex) => {
              if (!row.length) {
                return (
                  <div
                    key={`blank-${rowIndex}`}
                    className="mushaf-layout__blank"
                    aria-hidden="true"
                  />
                );
              }

              const first = row[0];

              if (first[0] === 'h') {
                if (rowIndex === 0) return null;
                const surahNumber = Number(first[1]);
                const surahName =
                  SURAHS_META.find((s) => s.number === surahNumber)?.name ||
                  'القرآن';
                return (
                  <div
                    key={`heading-${rowIndex}`}
                    className="mushaf-surah-heading"
                  >
                    <span className="mushaf-rule" />
                    <span className="mushaf-diamond" />
                    <span className="mushaf-surah-heading__text">
                      سورة {surahName}
                    </span>
                    <span className="mushaf-diamond" />
                    <span className="mushaf-rule" />
                  </div>
                );
              }

              if (first[0] === 'b') {
                return (
                  <div
                    key={`bismillah-${rowIndex}`}
                    className="mushaf-bismillah"
                  >
                    {bismillahForOffset(Number(first[2]))}
                  </div>
                );
              }

              return (
                <div
                  key={`line-${rowIndex}`}
                  className="mushaf-layout__line"
                >
                  {row.map((segment, segmentIndex) =>
                    renderLayoutSegment(
                      segment,
                      `line-${rowIndex}-${segmentIndex}`
                    )
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mushaf-body">
            {surahBlocks.map((block, blockIndex) => {
              const startsOnThisPage = block.ayahs[0]?.numberInSurah === 1;
              const showBismillah =
                startsOnThisPage &&
                block.surah.number !== 1 &&
                block.surah.number !== 9;

              return (
                <div key={block.surah.number} className="mushaf-surah">
                  {blockIndex > 0 && (
                    <div className="mushaf-surah-divider" aria-hidden="true">
                      <span />
                    </div>
                  )}

                  {startsOnThisPage && (
                    <div className="mushaf-surah-heading">
                      <span className="mushaf-rule" />
                      <span className="mushaf-diamond" />
                      <span className="mushaf-surah-heading__text">
                        سورة {block.surah.name}
                      </span>
                      <span className="mushaf-diamond" />
                      <span className="mushaf-rule" />
                    </div>
                  )}

                  {showBismillah && (
                    <div className="mushaf-bismillah">{BISMILLAH}</div>
                  )}

                  <div className="mushaf-verses">
                    {block.ayahs.map((ayah) => {
                      const isSelected = activeAyah?.number === ayah.number;
                      const isCurrentlyPlaying =
                        playingAyahGlobal === ayah.number;
                      const cleanText = stripLeadingBismillah(
                        ayah.text,
                        block.surah.number,
                        ayah.numberInSurah
                      );

                      return (
                        <span
                          key={ayah.number}
                          onClick={() => {
                            setActiveAyah(ayah);
                          }}
                          className={`mushaf-ayah ${
                            isCurrentlyPlaying ? 'is-playing' : ''
                          } ${isSelected ? 'is-selected' : ''}`}
                          title={
                            sajdaAyahs.has(`${block.surah.number}-${ayah.numberInSurah}`)
                              ? 'موضع سجدة تلبية'
                              : undefined
                          }
                        >
                          <span>{cleanText}</span>
                          <span
                            className={`mushaf-ayah__marker${
                              sajdaAyahs.has(
                                `${block.surah.number}-${ayah.numberInSurah}`
                              )
                                ? ' is-sajda'
                                : ''
                            }`}
                            aria-hidden="true"
                          >
                            {toArabicDigits(ayah.numberInSurah)}
                          </span>
                          {' '}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mushaf-footer">
          <div className="mushaf-page-number" aria-label={`صفحة ${toArabicDigits(currentPage)}`}>
            {toArabicDigits(currentPage)}
          </div>
        </div>


      </div>

      <QuranRadioSection />

      {/* ========================================================
          SLICK NATIVE-LIKE BOTTOM ACTION SHEET (On Ayah Tap)
          - Slides up instantly when an Ayah is tapped
          - Features: Recite, Tafsir, Bookmark, Copy, Loop, Share
          ======================================================== */}
      {activeAyah && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-slide">
          {/* Backdrop Click Dismiss */}
          <div
            className="flex-1 cursor-pointer"
            onClick={() => setActiveAyah(null)}
          />

          {/* Action Sheet Panel */}
          <div className="relative w-full max-w-xl mx-auto bg-[#1C1C22] text-[#F7F5F0] rounded-t-3xl border-t border-[#7E78D2]/40 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto -mt-1 mb-2" />

            {/* Header: Ayah Number & Surah Name */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-[#7E78D2] text-white font-bold text-xs">
                  سورة {activeAyah.surah.name}
                </span>
                <span className="text-xs text-[#A9A297] font-bold">
                  الآية {toArabicDigits(activeAyah.numberInSurah)} • الجزء{' '}
                  {toArabicDigits(activeAyah.juz)}
                </span>
              </div>

              <button
                onClick={() => setActiveAyah(null)}
                className="p-1 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Full Ayah Text */}
            <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 font-quran text-lg sm:text-xl leading-relaxed text-center text-[#E2CEAD]">
              ﴿ {activeAyah.text} ﴾
            </div>

            {/* Quick Action Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {/* Play / Pause Recitation */}
              <button
                onClick={() => playAyahAudio(activeAyah)}
                className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl border transition-all cursor-pointer ${
                  isPlaying && playingAyahGlobal === activeAyah.number
                    ? 'bg-[#7E78D2] text-white border-[#7E78D2]'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-[#E2CEAD]'
                }`}
              >
                {isPlaying && playingAyahGlobal === activeAyah.number ? (
                  <Pause size={18} />
                ) : (
                  <Volume2 size={18} />
                )}
                <span className="text-[11px] font-bold">
                  {isPlaying && playingAyahGlobal === activeAyah.number
                    ? 'إيقاف'
                    : 'استماع'}
                </span>
              </button>

              {/* Loop / Repeat */}
              <button
                onClick={() => setIsLooping(!isLooping)}
                className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl border transition-all cursor-pointer ${
                  isLooping
                    ? 'bg-[#7E78D2]/30 text-[#7E78D2] border-[#7E78D2]'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-[#E2CEAD]'
                }`}
              >
                <RotateCw size={18} />
                <span className="text-[11px] font-bold">
                  {isLooping ? 'مفعل' : 'تكرار'}
                </span>
              </button>

              {/* Bookmark */}
              <button
                onClick={() => handleSaveBookmark(activeAyah.page)}
                className="flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#E2CEAD] transition-all cursor-pointer"
              >
                <Bookmark
                  size={18}
                  className={bookmarkedAyahSuccess ? 'fill-[#7E78D2] text-[#7E78D2]' : ''}
                />
                <span className="text-[11px] font-bold">
                  {bookmarkedAyahSuccess ? 'تم الحفظ' : 'علامة'}
                </span>
              </button>

              {/* Copy */}
              <button
                onClick={() => handleCopyAyah(activeAyah)}
                className="flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#E2CEAD] transition-all cursor-pointer"
              >
                {copiedSuccess ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                <span className="text-[11px] font-bold">
                  {copiedSuccess ? 'تم النسخ' : 'نسخ'}
                </span>
              </button>

              {/* Share */}
              <button
                onClick={() => handleShareAyah(activeAyah)}
                className="flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#E2CEAD] transition-all cursor-pointer"
              >
                <Share2 size={18} />
                <span className="text-[11px] font-bold">مشاركة</span>
              </button>

              {/* Reciter Selector */}
              <div className="col-span-3 sm:col-span-1 flex flex-col justify-center">
                <select
                  value={reciter}
                  onChange={(e) => {
                    setReciter(e.target.value);
                    localStorage.setItem('mr1_reciter', e.target.value);
                  }}
                  className="w-full bg-black/40 text-[#E2CEAD] text-[11px] font-bold rounded-2xl p-2 border border-white/10 outline-none cursor-pointer"
                >
                  {QURAN_RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Instant Tafsir Al-Muyassar Section */}
            <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-2 text-right">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#E2CEAD]">
                <Sparkles size={14} className="text-[#7E78D2]" />
                <span>التفسير الميسر:</span>
              </div>

              {loadingTafsir ? (
                <p className="text-xs text-[#A9A297] animate-pulse py-2">
                  جاري جلب التفسير...
                </p>
              ) : (
                <>
                  {asbabData?.[`${activeAyah.surah.number}:${activeAyah.numberInSurah}`] && (
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-[10px] font-bold text-[#A9A297] mb-1">
                        سبب النزول
                      </p>
                      <p className="text-xs leading-relaxed text-[#EDE8DF]">
                        {asbabData[
                          `${activeAyah.surah.number}:${activeAyah.numberInSurah}`
                        ]}
                      </p>
                    </div>
                  )}
                  <p className="text-xs sm:text-sm leading-relaxed text-[#EDE8DF]">
                    {tafsirMap[activeAyah.numberInSurah] ||
                      'لا يوجد تفسير ميسر مسجل لهذه الآية في هذا المحل.'}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          QUICK SURAHS DRAWER MODAL
          ======================================================== */}
      {showDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-slide">
          <div className="w-full max-w-lg bg-[#1C1C22] text-[#F7F5F0] rounded-3xl border border-white/15 p-5 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="font-bold text-base text-[#E2CEAD]">
                فهرس سور القرآن الكريم (١١٤ سورة)
              </h3>
              <button
                onClick={() => setShowDrawer(false)}
                className="p-1 rounded-full bg-white/5 hover:bg-white/15"
              >
                <X size={16} />
              </button>
            </div>

            <div className="relative">
              <Search
                size={15}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A9A297]"
              />
              <input
                type="text"
                value={drawerSearch}
                onChange={(e) => setDrawerSearch(e.target.value)}
                placeholder="السورة..."
                className="w-full bg-black/40 text-xs rounded-xl pr-9 pl-3 py-2.5 border border-white/10 focus:border-[#7E78D2] outline-none"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-[420px]">
              {filteredSurahs.map((s) => (
                <button
                  key={s.number}
                  onClick={() => {
                    setCurrentPage(s.startPage);
                    setShowDrawer(false);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-right transition-all cursor-pointer ${
                    firstAyah?.surah.number === s.number
                      ? 'bg-[#7E78D2] text-white border-[#7E78D2]'
                      : 'bg-white/5 border-white/5 hover:border-[#7E78D2] text-[#E7E2D8]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-black/30 font-num text-xs font-bold flex items-center justify-center">
                      {toArabicDigits(s.number)}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">سورة {s.name}</span>
                      {chapterTransliterations.get(s.number) && (
                        <span className="text-[10px] opacity-70">
                          {chapterTransliterations.get(s.number)}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="font-num text-xs opacity-70">
                    ص {toArabicDigits(s.startPage)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
