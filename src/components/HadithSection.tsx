import React, { useState, useEffect } from 'react';
import {
  Search,
  Copy,
  Check,
  Shuffle,
  BookMarked,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { CURATED_ABU_DAWUD_HADITHS, HadithItem } from '../data/islamicData';
import {
  NeoWindowCard,
  SparkleStar,
  toArabicDigits,
} from './NeoDesignPrimitives';

export const HadithSection: React.FC = () => {
  const [hadiths, setHadiths] = useState<HadithItem[]>(
    CURATED_ABU_DAWUD_HADITHS
  );
  const [featuredHadith, setFeaturedHadith] = useState<HadithItem>(
    CURATED_ABU_DAWUD_HADITHS[0]
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    let isMounted = true;
    const fetchHadithLibrary = async () => {
      try {
        const res = await fetch('/data/hadith-library.json');
        if (!res.ok) throw new Error('Hadith fetch error');
        const json = await res.json();
        const mapped: HadithItem[] = [];

        const nawawi = Array.isArray(json?.nawawi) ? json.nawawi : [];
        nawawi.forEach((item: any, index: number) => {
          if (!item || typeof item.text !== 'string') return;
          mapped.push({
            number: Number(item.number) || index + 1,
            arab: item.text,
            id: item.id,
            topic: item.title || '',
            narrator: item.narrator || '',
            grade: item.source || '',
            benefit:
              typeof item.benefit === 'string' ? item.benefit : undefined,
            chapter:
              typeof item.chapter === 'string' ? item.chapter : undefined,
          });
        });

        const riyad = Array.isArray(json?.riyad) ? json.riyad : [];
        riyad.forEach((item: any, index: number) => {
          if (!item || typeof item.text !== 'string') return;
          mapped.push({
            number: 101 + index,
            arab: item.text,
            id: item.id,
            topic: item.title || '',
            narrator: item.narrator || '',
            grade: item.source || '',
            benefit:
              typeof item.benefit === 'string' ? item.benefit : undefined,
            chapter:
              typeof item.chapter === 'string' ? item.chapter : undefined,
          });
        });

        if (mapped.length > 0 && isMounted) {
          setHadiths([...CURATED_ABU_DAWUD_HADITHS, ...mapped]);
        }
      } catch {
        // Keep the curated fallback list.
      }
    };

    fetchHadithLibrary();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredHadiths = hadiths.filter(
    (h) =>
      !searchQuery.trim() ||
      h.arab.includes(searchQuery.trim()) ||
      h.topic.includes(searchQuery.trim()) ||
      String(h.number).includes(searchQuery.trim())
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredHadiths.length / ITEMS_PER_PAGE)
  );
  const paginatedHadiths = filteredHadiths.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const pickRandomHadith = () => {
    const randomIdx = Math.floor(Math.random() * hadiths.length);
    setFeaturedHadith(hadiths[randomIdx]);
  };

  return (
    <div className="mr1-hadith-screen flex flex-col space-y-5 animate-fade-slide">
      <NeoWindowCard
        title="حديث اليوم"
        subtitle={`حديث #${toArabicDigits(featuredHadith.number)}`}
        variant="cream"
        headerAction={
          <button
            onClick={pickRandomHadith}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1C1C1C] text-[#E2CEAD] text-xs font-bold hover:bg-[#7E78D2] hover:text-white transition-colors cursor-pointer"
          >
            <Shuffle size={12} />
            <span>حديث آخر</span>
          </button>
        }
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="marker-highlight text-xs">
              {featuredHadith.topic}
            </span>
            <span className="text-xs font-bold text-[#4A3F31] bg-[#E2CEAD]/50 px-2.5 py-0.5 rounded-full">
              {featuredHadith.grade}
            </span>
          </div>

          <p className="font-quran text-lg sm:text-xl leading-[2.1] text-[#1C1C1C] bg-[#F2EBDD] p-3.5 sm:p-4 rounded-xl border border-[#D5C3A6]">
            {featuredHadith.arab}
          </p>

          <div className="flex items-center justify-between text-xs text-[#4A3F31] pt-0.5">
            <span>الراوي: {featuredHadith.narrator}</span>
          </div>
        </div>
      </NeoWindowCard>

      <div className="mr1-hadith-search neo-dark-card p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SparkleStar size={15} />
          <h3 className="text-sm sm:text-base font-bold text-[#E2CEAD]">
            مختارات من السنن النبوية
          </h3>
        </div>

        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search
            size={14}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A9A297]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="بحث في الأحاديث..."
            className="w-full bg-[#1C1C1C] text-[#F7F5F0] text-xs rounded-xl pr-9 pl-3 py-2 border border-[#C5B091]/30 focus:border-[#7E78D2] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedHadiths.map((h) => (
          <div
            key={h.number}
            className="neo-dark-card p-4 flex flex-col justify-between gap-3 hover:border-[#7E78D2] transition-all"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-[#C5B091]/20">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#E2CEAD] text-[#1C1C1C] font-num font-bold text-xs flex items-center justify-center">
                  {toArabicDigits(h.number)}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-[#E2CEAD]">
                    {h.topic}
                  </h4>
                  <span className="text-[10px] text-[#9E988E]">{h.grade}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  const lines = [`${h.arab}`, `[حديث رقم ${h.number}]`];
                  if (h.topic) lines.push(`الموضوع: ${h.topic}`);
                  if (h.grade) lines.push(`المصدر: ${h.grade}`);
                  if (h.benefit) lines.push(`الفائدة: ${h.benefit}`);
                  navigator.clipboard.writeText(lines.join('\n'));
                  setCopiedId(h.number);
                  setTimeout(() => setCopiedId(null), 1800);
                }}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#1C1C1C] border border-[#C5B091]/30 text-xs text-[#E2CEAD] hover:border-[#7E78D2] cursor-pointer"
              >
                {copiedId === h.number ? (
                  <>
                    <Check size={12} className="text-green-400" />
                    <span>تم</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>نسخ</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-quran text-base sm:text-lg leading-[2.1] text-[#F7F5F0] text-justify">
              {h.arab}
            </p>

            <div className="pt-1.5 border-t border-[#C5B091]/15 flex items-center justify-between text-xs text-[#A39C90]">
              <span className="flex items-center gap-1">
                <BookMarked size={12} className="text-[#7E78D2]" />
                {h.narrator}
              </span>
              <span className="font-num text-[11px]">#{toArabicDigits(h.number)}</span>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2.5 pt-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#242424] border border-[#C5B091]/30 text-[#E2CEAD] disabled:opacity-40 text-xs font-bold cursor-pointer"
          >
            <ChevronRight size={15} />
            <span>السابق</span>
          </button>
          <span className="font-num text-xs text-[#E2CEAD] px-3 py-1 rounded-lg bg-[#242424] border border-[#7E78D2]/40">
            {toArabicDigits(currentPage)} / {toArabicDigits(totalPages)}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#7E78D2] text-white disabled:opacity-40 text-xs font-bold cursor-pointer"
          >
            <span>التالي</span>
            <ChevronLeft size={15} />
          </button>
        </div>
      )}
    </div>
  );
};
