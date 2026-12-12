import React, { useState, useEffect, useRef } from 'react';
import {
  Bookmark,
  Volume2,
  Pause,
  Copy,
  Check,
  Search,
  RotateCw,
  Share2,
  X,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Moon,
  Sun,
  LayoutGrid,
} from 'lucide-react';
import {
  SURAHS_META,
  JUZ_START_PAGES,
  QURAN_RECITERS,
} from '../data/islamicData';
import { toArabicDigits } from './NeoDesignPrimitives';
import { MR1BrandLogo } from './MR1BrandLogo';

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

interface TafsirAyah {
  id: string;
  sura: string;
  aya: string;
  arabic_text: string;
  translation: string;
}

const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

export const MushafPagesReader: React.FC = () => {
  // Start on page 33 (matching the user's uploaded Mushaf photo!) or last saved page
  const [currentPage, setCurrentPage] = useState<number>(() => {
    const saved = localStorage.getItem('mr1_mushaf_page');
    return saved ? parseInt(saved, 10) || 33 : 33;
  });

  const [paperTheme, setPaperTheme] = useState<'dark' | 'parchment'>(() => {
    const saved = localStorage.getItem('mr1_mushaf_theme');
    return (saved as 'dark' | 'parchment') || 'dark'; // Dark theme matching the user's reference photo
  });

  const [bookmarkedPage, setBookmarkedPage] = useState<number>(() => {
    const saved = localStorage.getItem('mr1_mushaf_bookmark');
    return saved ? parseInt(saved, 10) || 33 : 33;
  });

  const [pageAyahs, setPageAyahs] = useState<MushafAyah[]>([]);
  const [loadingPage, setLoadingPage] = useState<boolean>(false);
  const [pageError, setPageError] = useState<string | null>(null);

  // Selected Ayah for Floating Action Bottom Sheet
  const [activeAyah, setActiveAyah] = useState<MushafAyah | null>(null);
  const [tafsirMap, setTafsirMap] = useState<Record<string, string>>({});
  const [loadingTafsir, setLoadingTafsir] = useState<boolean>(false);

  // Recitation
  const [reciter, setReciter] = useState<string>(() => {
    return localStorage.getItem('mr1_reciter') || QURAN_RECITERS[0].id;
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [playingAyahGlobal, setPlayingAyahGlobal] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Quick Surah Drawer
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [drawerSearch, setDrawerSearch] = useState<string>('');
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);
  const [bookmarkedAyahSuccess, setBookmarkedAyahSuccess] = useState<boolean>(false);

  const pageCacheRef = useRef<Record<number, MushafAyah[]>>({});
  const tafsirCacheRef = useRef<Record<number, Record<number, string>>>({});

  // Save current page
  useEffect(() => {
    localStorage.setItem('mr1_mushaf_page', String(currentPage));
  }, [currentPage]);

  useEffect(() => {
    localStorage.setItem('mr1_mushaf_theme', paperTheme);
  }, [paperTheme]);

  // Fetch Page Data from api.alquran.cloud
  useEffect(() => {
    let isMounted = true;
    const fetchPageData = async (pageNum: number): Promise<MushafAyah[]> => {
      if (pageCacheRef.current[pageNum]) {
        return pageCacheRef.current[pageNum];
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

  // Fetch Tafsir Al-Muyassar when activeAyah changes
  useEffect(() => {
    if (!activeAyah) return;
    const surahNum = activeAyah.surah.number;

    if (tafsirCacheRef.current[surahNum]) {
      setTafsirMap(tafsirCacheRef.current[surahNum]);
      return;
    }

    let isMounted = true;
    const fetchTafsir = async () => {
      setLoadingTafsir(true);
      try {
        const res = await fetch(
          `https://quranenc.com/api/v1/translation/sura/arabic_moyassar/${surahNum}`
        );
        if (!res.ok) throw new Error('Tafsir fetch error');
        const json = await res.json();
        const resultList: TafsirAyah[] = json?.result || [];
        const map: Record<number, string> = {};
        resultList.forEach((item) => {
          map[parseInt(item.aya, 10)] = item.translation;
        });
        tafsirCacheRef.current[surahNum] = map;
        if (isMounted) setTafsirMap(map);
      } catch {
        // Fallback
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

      // Next Ayah automatically
      const currentIdx = pageAyahs.findIndex((a) => a.number === ayah.number);
      if (currentIdx !== -1 && currentIdx + 1 < pageAyahs.length) {
        const next = pageAyahs[currentIdx + 1];
        setActiveAyah(next);
        playAyahAudio(next);
      } else {
        setIsPlaying(false);
        setPlayingAyahGlobal(null);
      }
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
    localStorage.setItem('mr1_mushaf_bookmark', String(page));
    setBookmarkedAyahSuccess(true);
    setTimeout(() => setBookmarkedAyahSuccess(false), 2000);
  };

  const goToNextPage = () => {
    setCurrentPage((p) => Math.min(604, p + 1));
  };

  const goToPrevPage = () => {
    setCurrentPage((p) => Math.max(1, p - 1));
  };

  const stripLeadingBismillah = (text: string, surahNum: number, ayahNumInSurah: number) => {
    if (surahNum !== 1 && surahNum !== 9 && ayahNumInSurah === 1) {
      return text
        .replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', '')
        .replace('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', '')
        .trim();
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

  const filteredSurahs = SURAHS_META.filter((s) =>
    s.name.includes(drawerSearch.trim())
  );

  return (
    <div className="relative min-h-[82vh] flex flex-col justify-between select-none animate-fade-slide pb-20">
      {/* Top Floating App Bar (Discreet Minimal Controls) */}
      <div className="flex items-center justify-between px-3 py-2 bg-black/40 backdrop-blur-md rounded-2xl border border-white/5 mb-3">
        <div className="flex items-center gap-2">
          {/* Quick Surahs Drawer Trigger */}
          <button
            onClick={() => setShowDrawer(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#E2CEAD] border border-white/10 text-xs font-bold transition-all cursor-pointer"
          >
            <LayoutGrid size={14} />
            <span>فهرس السور</span>
          </button>

          {/* Quick Juz Select */}
          <select
            value={juzNum}
            onChange={(e) => {
              const jNum = parseInt(e.target.value, 10);
              const meta = JUZ_START_PAGES.find((j) => j.juz === jNum);
              if (meta) setCurrentPage(meta.page);
            }}
            className="bg-black/50 text-[#F7F5F0] text-xs font-bold rounded-xl px-2.5 py-1.5 border border-white/10 outline-none cursor-pointer"
          >
            {JUZ_START_PAGES.map((j) => (
              <option key={j.juz} value={j.juz}>
                الجزء {toArabicDigits(j.juz)}
              </option>
            ))}
          </select>
        </div>

        {/* Center: Bookmark Quick Indicator */}
        <div className="flex items-center gap-1.5">
          {bookmarkedPage === currentPage && (
            <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#7E78D2]/20 text-[#7E78D2] border border-[#7E78D2]/40">
              <Bookmark size={10} className="fill-current" />
              <span>المحفوظة</span>
            </span>
          )}
        </div>

        {/* Right Actions: Dark/Light Mode, Reciter, Bookmark */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() =>
              setPaperTheme((t) => (t === 'dark' ? 'parchment' : 'dark'))
            }
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#E2CEAD] border border-white/10 cursor-pointer"
            title="تبديل الوضع الليلي / النهاري"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={() => handleSaveBookmark()}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#E2CEAD] border border-white/10 cursor-pointer"
            title="حفظ موضع القراءة"
          >
            <Bookmark
              size={15}
              className={
                bookmarkedPage === currentPage
                  ? 'fill-[#7E78D2] text-[#7E78D2]'
                  : ''
              }
            />
          </button>
        </div>
      </div>

      {/* ========================================================
          THE AUTHENTIC MADINAH MUSHAF PAGE (Exactly like Image #1)
          - Deep Dark Tone: #131418 with high contrast soft white Uthmani text
          - Top Header: Right = Surah Name ("البقرة"), Left = Juz ("الجزء الثاني")
          - Completely Pure Body: Justified Quran Verses with Stop Signs
          - Bottom Center: Ornate Oval Cartouche with Page Number
          ======================================================== */}
      <div
        className={`relative w-full max-w-2xl mx-auto rounded-3xl p-4 sm:p-7 transition-all duration-300 shadow-2xl border ${
          isDark
            ? 'bg-[#131417] text-[#EDE8DF] border-[#2E313A] shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
            : 'bg-[#FBF8F1] text-[#1A1815] border-[#C5B091] shadow-xl'
        }`}
      >
        {/* Top Header Margin Bar (Exactly like Image #1) */}
        <div
          className={`flex items-center justify-between pb-3 mb-4 border-b text-xs sm:text-sm font-amiri font-bold select-none ${
            isDark
              ? 'border-white/10 text-[#8E94A0]'
              : 'border-[#D4C1A3] text-[#4E3E28]'
          }`}
        >
          {/* Top Right: Surah Name */}
          <div className="font-bold tracking-wide text-sm sm:text-base">
            {currentSurah}
          </div>

          {/* Discreet Logo Watermark */}
          <div className="flex items-center gap-1 opacity-40">
            <MR1BrandLogo className="w-3.5 h-3.5" />
            <span className="font-pixel text-[10px]">MR1</span>
          </div>

          {/* Top Left: Juz Name */}
          <div className="font-bold tracking-wide text-sm sm:text-base">
            الجزء {toArabicDigits(juzNum)}
          </div>
        </div>

        {/* Loading / Error / Main Verse Flow */}
        {loadingPage ? (
          <div className="min-h-[520px] flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full border-3 border-[#7E78D2] border-t-transparent animate-spin" />
            <p className="font-quran text-lg opacity-80">جاري فتح الصفحة...</p>
          </div>
        ) : pageError ? (
          <div className="min-h-[520px] flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-red-400 text-sm font-bold">{pageError}</p>
            <button
              onClick={() => setCurrentPage((p) => p)}
              className="px-4 py-2 rounded-xl bg-[#7E78D2] text-white text-xs font-bold"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : (
          <div className="min-h-[520px] flex flex-col justify-between py-2">
            <div className="space-y-4">
              {surahBlocks.map((block) => {
                const startsOnThisPage = block.ayahs[0]?.numberInSurah === 1;
                const showBismillah =
                  startsOnThisPage &&
                  block.surah.number !== 1 &&
                  block.surah.number !== 9;

                return (
                  <div key={block.surah.number} className="space-y-3">
                    {/* Surah Ornamental Header Banner */}
                    {startsOnThisPage && (
                      <div
                        className={`my-3 py-2 px-4 rounded-2xl border text-center relative overflow-hidden ${
                          isDark
                            ? 'bg-[#1C1E26] border-[#313645] text-[#E2CEAD]'
                            : 'bg-[#EFE3CE] border-[#B89B6E] text-[#1C1C1C]'
                        }`}
                      >
                        <h4 className="font-quran text-xl sm:text-2xl font-bold tracking-wide">
                          سورة {block.surah.name}
                        </h4>
                      </div>
                    )}

                    {/* Bismillah Line */}
                    {showBismillah && (
                      <div
                        className={`text-center font-quran text-2xl sm:text-3xl py-2 ${
                          isDark ? 'text-[#E2CEAD]' : 'text-[#2B2114]'
                        }`}
                      >
                        {BISMILLAH}
                      </div>
                    )}

                    {/* The Pure Quran Page Verses (Click Ayah -> Bottom Sheet) */}
                    <div
                      className="font-quran text-justify leading-[2.65] sm:leading-[2.85] tracking-normal select-text text-xl sm:text-[23px]"
                      style={{ textAlignLast: 'justify' }}
                    >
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
                            className={`inline cursor-pointer rounded-lg px-1 py-0.5 transition-all duration-200 ${
                              isCurrentlyPlaying
                                ? 'bg-[#7E78D2]/35 text-[#9D97F7] ring-1 ring-[#7E78D2]'
                                : isSelected
                                ? isDark
                                  ? 'bg-[#E2CEAD]/20 text-[#E2CEAD] ring-1 ring-[#E2CEAD]/40'
                                  : 'bg-[#DEC79B]/70 text-[#14110C]'
                                : isDark
                                ? 'hover:bg-white/5'
                                : 'hover:bg-[#E2CEAD]/30'
                            }`}
                          >
                            <span>{cleanText} </span>
                            {/* Authentic Ayah End Star Medallion ﴿٢١١﴾ */}
                            <span
                              className={`inline-flex items-center justify-center mx-1 px-1.5 py-0.5 rounded-full text-sm font-amiri font-bold select-none transition-transform hover:scale-110 ${
                                isCurrentlyPlaying
                                  ? 'bg-[#7E78D2] text-white'
                                  : isSelected
                                  ? 'bg-[#E2CEAD] text-[#1C1C1C]'
                                  : isDark
                                  ? 'text-[#C5B091] bg-white/5 border border-white/10'
                                  : 'text-[#5C4B33] bg-[#E2CEAD]/60 border border-[#B89B6E]'
                              }`}
                            >
                              ﴿{toArabicDigits(ayah.numberInSurah)}﴾
                            </span>{' '}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Ornate Oval Cartouche with Page Number (Identical to Image #1) */}
            <div className="pt-6 mt-4 flex items-center justify-center">
              <div
                className={`relative px-5 py-1.5 rounded-full border flex items-center justify-center shadow-md select-none transition-transform hover:scale-105 ${
                  isDark
                    ? 'bg-[#1D1F26] border-white/15 text-[#9DA3B0]'
                    : 'bg-[#EFE3CE] border-[#C5B091] text-[#4E3E28]'
                }`}
              >
                {/* Oval flanking decorative wings */}
                <span className="w-1.5 h-1.5 rounded-full bg-[#7E78D2] ml-2" />
                <span className="font-num text-sm sm:text-base font-bold tracking-widest text-[#F7F5F0]">
                  {toArabicDigits(currentPage)}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7E78D2] mr-2" />
              </div>
            </div>
          </div>
        )}

        {/* Discreet Side Page-Turn Buttons (Invisible edge tap areas for mobile) */}
        <button
          onClick={goToPrevPage}
          disabled={currentPage <= 1}
          className="absolute right-0 top-16 bottom-16 w-10 sm:w-12 flex items-center justify-start pr-1 opacity-0 hover:opacity-80 transition-opacity disabled:pointer-events-none cursor-pointer"
          title="الصفحة السابقة"
        >
          <div className="p-1 rounded-full bg-black/60 text-[#E2CEAD]">
            <ChevronRight size={18} />
          </div>
        </button>

        <button
          onClick={goToNextPage}
          disabled={currentPage >= 604}
          className="absolute left-0 top-16 bottom-16 w-10 sm:w-12 flex items-center justify-end pl-1 opacity-0 hover:opacity-80 transition-opacity disabled:pointer-events-none cursor-pointer"
          title="الصفحة التالية"
        >
          <div className="p-1 rounded-full bg-black/60 text-[#E2CEAD]">
            <ChevronLeft size={18} />
          </div>
        </button>
      </div>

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
                <p className="text-xs sm:text-sm leading-relaxed text-[#EDE8DF]">
                  {tafsirMap[activeAyah.numberInSurah] ||
                    'جاري تجهيز التفسير الميسر للآية الكريمة...'}
                </p>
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
                    <span className="font-bold text-sm">سورة {s.name}</span>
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
};
