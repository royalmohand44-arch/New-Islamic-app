import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  X,
  Play,
  Pause,
  Clock,
  MapPin,
  Sparkles,
  ChevronDown,
  BookOpen,
} from 'lucide-react';
import { MR1BrandLogo } from './MR1BrandLogo';
import { PropheticDua, PROPHETIC_DUAS } from '../data/duas-ruqyah';

const ADHAN_AUDIO_URL =
  'https://archive.org/download/MakkahAdhanAl-asr7-11-13SheikhSaeedFallatah/MakkahAdhanAl-asr7-11-13SheikhSaeedFallatah.mp3';

interface AdhanFullScreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  prayerName: string;
  prayerTime: string;
  cityName: string;
  onOpenMushaf?: () => void;
  /** When false the adhan waits for the user to press play. */
  autoPlayAdhan?: boolean;
}

export const AdhanFullScreenModal: React.FC<AdhanFullScreenModalProps> = ({
  isOpen,
  onClose,
  prayerName,
  prayerTime,
  cityName,
  onOpenMushaf,
  autoPlayAdhan = true,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showDuaa, setShowDuaa] = useState<boolean>(false);
  const [extraDua, setExtraDua] = useState<PropheticDua | null>(null);
  const [bgImageIndex, setBgImageIndex] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const backgroundImages = [
    {
      src: '/images/makkah-clock.jpg',
      label: 'برج الساعة والحرم المكي الشريف',
    },
    {
      src: '/images/nabawi-dome.jpg',
      label: 'المسجد النبوي الشريف والروضة',
    },
  ];

  useEffect(() => {
    if (!isOpen) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setIsPlaying(false);
      return;
    }

    // Start playing Adhan audio when modal opens, unless the user opted out.
    const audio = new Audio(ADHAN_AUDIO_URL);
    audioRef.current = audio;
    if (autoPlayAdhan) {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    } else {
      setIsPlaying(false);
    }

    audio.onended = () => {
      setIsPlaying(false);
      setShowDuaa(true);
    };

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [isOpen, autoPlayAdhan]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!isOpen) return null;

  const currentBg = backgroundImages[bgImageIndex];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-between bg-black text-white select-none animate-fade-slide overflow-hidden">
      {/* Background Photography with atmospheric overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={currentBg.src}
          alt={currentBg.label}
          className="w-full h-full object-cover object-center scale-105 transition-all duration-1000 filter brightness-75 contrast-110"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-radial at-center from-transparent via-black/20 to-black/80" />
      </div>

      {/* Top Bar: Close, Background Switcher, Mute */}
      <div className="relative z-10 p-4 sm:p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
            <MR1BrandLogo className="w-6 h-6 text-[#E2CEAD]" />
          </div>
          <span className="font-pixel font-bold text-xs text-[#E2CEAD] tracking-wider">
            MR1 ADHAN
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Switch background (Makkah Clock / Nabawi) */}
          <button
            onClick={() =>
              setBgImageIndex((prev) => (prev === 0 ? 1 : 0))
            }
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-xs text-[#E2CEAD] hover:bg-black/80 transition-colors cursor-pointer"
          >
            <Sparkles size={12} className="text-[#E2CEAD]" />
            <span>{bgImageIndex === 0 ? 'المسجد النبوي' : 'مكة المكرمة'}</span>
          </button>

          <button
            onClick={toggleMute}
            className="p-2 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 transition-colors cursor-pointer"
            title={isMuted ? 'إلغاء الكتم' : 'كتم'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 transition-colors cursor-pointer"
            title="إغلاق"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Centerpiece: Call to Prayer Animation */}
      <div className="relative z-10 px-6 flex flex-col items-center text-center space-y-5 max-w-lg mx-auto my-auto">
        {/* Animated Pulsing Halo */}
        <div className="relative">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#E2CEAD]/40 flex items-center justify-center bg-black/40 backdrop-blur-lg shadow-2xl relative">
            {isPlaying && (
              <>
                <span className="absolute inset-0 rounded-full border-2 border-[#7E78D2] animate-ping opacity-35" />
                <span className="absolute -inset-3 rounded-full border border-[#E2CEAD] animate-pulse opacity-40" />
              </>
            )}
            <button
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#7E78D2] to-[#E2CEAD] flex items-center justify-center text-[#1C1C1C] shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              {isPlaying ? (
                <Pause size={26} className="fill-current" />
              ) : (
                <Play size={26} className="fill-current mr-0.5" />
              )}
            </button>
          </div>
        </div>

        {/* Prayer Time Readout */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E2CEAD]/20 border border-[#E2CEAD]/30 text-xs font-bold text-[#E2CEAD] backdrop-blur-md">
            <span>حان الآن موعد الأذان</span>
          </div>

          <h2 className="font-quran text-4xl sm:text-5xl font-bold text-white tracking-wide drop-shadow-md">
            صلاة {prayerName}
          </h2>

          <div className="flex items-center justify-center gap-3 text-sm font-bold text-[#E2CEAD]/90">
            <span className="flex items-center gap-1">
              <Clock size={14} />
              <span className="font-num text-base">{prayerTime}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{cityName}</span>
            </span>
          </div>
        </div>

        {/* Audio waveform visualization */}
        {isPlaying && (
          <div className="flex items-center justify-center gap-1.5 h-8">
            {[40, 75, 95, 60, 100, 80, 50, 90, 70, 45, 85, 60].map(
              (h, i) => (
                <span
                  key={i}
                  className="w-1 bg-[#E2CEAD] rounded-full animate-pulse"
                  style={{
                    height: `${h}%`,
                    animationDelay: `${i * 90}ms`,
                  }}
                />
              )
            )}
          </div>
        )}

        {/* Duaa after Adhan toggle */}
        <div className="pt-2">
          <button
            onClick={() => setShowDuaa(!showDuaa)}
            className="inline-flex items-center gap-1 text-xs text-[#E2CEAD] hover:underline bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 cursor-pointer"
          >
            <span>{showDuaa ? 'إخفاء الدعاء' : 'دعاء ما بعد الأذان'}</span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-300 ${
                showDuaa ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {showDuaa && (
          <div className="bg-black/75 backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-[#E2CEAD]/30 text-right space-y-2 animate-fade-slide max-h-48 overflow-y-auto">
            <p className="font-quran text-base sm:text-lg leading-relaxed text-[#F7F5F0]">
              «اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلاَةِ الْقَائِمَةِ، آتِ مُحَمَّداً الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَاماً مَحْمُوداً الَّذِي وَعَدْتَهُ، إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ»
            </p>
            <span className="block text-[11px] text-[#A9A297]">
              رواه البخاري - حلت له شفاعة النبي ﷺ يوم القيامة
            </span>

            {extraDua && (
              <div className="pt-2 border-t border-[#E2CEAD]/20 space-y-1">
                <p className="font-quran text-sm sm:text-base leading-relaxed text-[#F7F5F0]">
                  {extraDua.text}
                </p>
                <span className="block text-[11px] text-[#A9A297]">
                  {extraDua.source}
                </span>
              </div>
            )}

            <button
              onClick={() => {
                const currentIndex = extraDua
                  ? PROPHETIC_DUAS.findIndex((dua) => dua.id === extraDua.id)
                  : -1;
                const nextIndex =
                  (currentIndex +
                    1 +
                    Math.floor(Math.random() * (PROPHETIC_DUAS.length - 1))) %
                  PROPHETIC_DUAS.length;
                setExtraDua(PROPHETIC_DUAS[nextIndex]);
              }}
              className="inline-flex items-center gap-1 text-[11px] text-[#E2CEAD] hover:underline bg-black/40 px-2.5 py-1 rounded-full border border-white/10 cursor-pointer"
            >
              دعاء آخر
            </button>
          </div>
        )}
      </div>

      {/* Bottom Bar: Dismiss / Continue Reading */}
      <div className="relative z-10 p-5 flex flex-col sm:flex-row items-stretch justify-center gap-2">
        {onOpenMushaf && (
          <button
            onClick={onOpenMushaf}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#7E78D2] hover:bg-[#8C84EB] text-white font-bold text-sm transition-all cursor-pointer shadow-lg active:scale-98 flex items-center justify-center gap-2"
          >
            <BookOpen size={18} />
            <span>اقرأ المصحف</span>
          </button>
        )}
        <button
          onClick={onClose}
          className={`w-full py-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold text-sm transition-all cursor-pointer shadow-lg active:scale-98 ${
            onOpenMushaf ? 'sm:w-auto' : 'max-w-xs'
          }`}
        >
          تم، الذهاب للصلاة
        </button>
      </div>
    </div>
  );
};
