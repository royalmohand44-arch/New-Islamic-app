import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Radio } from 'lucide-react';

interface RadioStation {
  id: number;
  name: string;
  radio_url: string;
}

// Always available so the reader keeps a working station even when the remote
// catalogue cannot be reached.
const FALLBACK_STATIONS: RadioStation[] = [
  {
    id: 0,
    name: 'قرآن كريم مباشر',
    radio_url: 'https://stream.radiojar.com/8s5u5tpdtwzuv',
  },
];

/**
 * Small live-radio player backed by the Islamic-APIs radio catalogue. It is
 * intentionally self-contained and renders nothing until the station list
 * loads, so a blocked request never disturbs the Mushaf page.
 */
export const QuranRadioSection: React.FC = () => {
  const [stations, setStations] = useState<RadioStation[]>(FALLBACK_STATIONS);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('https://data-rosy.vercel.app/radio.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: unknown) => {
        if (cancelled || !Array.isArray(data)) return;
        const usable = data.filter(
          (station): station is RadioStation =>
            !!station &&
            typeof (station as RadioStation).name === 'string' &&
            typeof (station as RadioStation).radio_url === 'string'
        );
        if (usable.length > 0) {
          const fallbackUrl = FALLBACK_STATIONS[0].radio_url;
          setStations([
            ...FALLBACK_STATIONS,
            ...usable.filter((station) => station.radio_url !== fallbackUrl),
          ]);
        }
      })
      .catch(() => {
        // The radio section is optional; keep the Mushaf reader untouched.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const station = stations[selected];
  if (!station) return null;

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => setPlaying(false));
    }
  };

  return (
    <div className="mt-6 rounded-2xl border border-[#C5B091]/30 bg-[#242424] p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Radio size={15} className="text-[#7E78D2]" />
        <h3 className="text-sm font-bold text-[#E2CEAD]">
          راديو القرآن المباشر
        </h3>
      </div>
      <div className="flex items-center gap-2">
        <select
          value={selected}
          onChange={(e) => {
            setSelected(parseInt(e.target.value, 10) || 0);
            setPlaying(false);
            if (audioRef.current) audioRef.current.pause();
          }}
          className="flex-1 bg-black/30 text-xs font-bold rounded-xl px-2.5 py-2 border border-[#C5B091]/25 outline-none cursor-pointer"
          aria-label="اختر محطة الراديو"
        >
          {stations.map((item, index) => (
            <option key={item.id ?? index} value={index}>
              {item.name}
            </option>
          ))}
        </select>
        <button
          onClick={togglePlayback}
          className="h-10 w-10 shrink-0 rounded-xl bg-[#7E78D2] text-white flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          aria-label={playing ? 'إيقاف الراديو' : 'تشغيل الراديو'}
        >
          {playing ? <Pause size={16} /> : <Play size={16} className="mr-0.5" />}
        </button>
      </div>
      <audio
        ref={audioRef}
        src={station.radio_url}
        preload="none"
        className="hidden"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
    </div>
  );
};
