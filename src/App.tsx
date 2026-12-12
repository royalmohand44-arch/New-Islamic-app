import { useState, useEffect } from 'react';
import { MR1BrandLogo } from './components/MR1BrandLogo';
import { InstagramIcon } from './components/NeoDesignPrimitives';
import { MushafPagesReader } from './components/MushafPagesReader';
import { PrayerTimesSection } from './components/PrayerTimesSection';
import {
  formatPrayerTime12,
  usePrayerTimes,
} from './hooks/usePrayerTimes';
import { useAdhanNotifications } from './hooks/useAdhanNotifications';
import { useReminderNotifications } from './hooks/useReminderNotifications';
import { getAppSetting } from './data/settings';
import { AzkarAndTasbihSection } from './components/AzkarAndTasbihSection';
import { HadithSection } from './components/HadithSection';
import { HomeMobileScreen } from './components/HomeMobileScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { BottomNavBar, MobileTab } from './components/BottomNavBar';
import { AdhanFullScreenModal } from './components/AdhanFullScreenModal';
import { A4LessonDocument } from './components/A4LessonDocument';

const INSTAGRAM_URL =
  'https://www.instagram.com/iammuhannd?jplx=eTdkejRqMnBmYXc2';

export function App() {
  const [currentTab, setCurrentTab] = useState<MobileTab>('home');
  const [showLesson, setShowLesson] = useState<boolean>(false);
  const [settingsRevision, setSettingsRevision] = useState<number>(0);

  useEffect(() => {
    const bump = () => setSettingsRevision((value) => value + 1);
    window.addEventListener('mr1-app-settings-changed', bump);
    return () => window.removeEventListener('mr1-app-settings-changed', bump);
  }, []);

  const prayer = usePrayerTimes();
  useAdhanNotifications(prayer.nextPrayer.name, prayer.nextPrayer.time);
  useReminderNotifications({
    prayerName: prayer.nextPrayer.name,
    prayerTime: prayer.nextPrayer.time,
    revision: settingsRevision,
  });
  const autoPlayAdhan = getAppSetting('autoPlayAdhan');
  const reduceMotion = getAppSetting('reduceMotion');

  // Adhan Fullscreen Modal State
  const [adhanModalOpen, setAdhanModalOpen] = useState<boolean>(false);
  const [adhanPrayerInfo, setAdhanPrayerInfo] = useState<{
    name: string;
    time: string;
  }>({
    name: 'المغرب',
    time: '٠٥:٥٩ م',
  });

  const handleOpenAdhan = (prayerName: string, prayerTime: string) => {
    setAdhanPrayerInfo({ name: prayerName, time: prayerTime });
    setAdhanModalOpen(true);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#0F0F12] text-[#F7F5F0] selection:bg-[#7E78D2] selection:text-white ${reduceMotion ? 'reduce-motion' : ''}`}>
      {/* Top Mobile Bar (Fixed, Sleek & Minimal) */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#0F0F12]/85 border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-2.5 flex items-center justify-between">
          {/* Logo MR1 without background */}
          <button
            onClick={() => {
              setCurrentTab('home');
              setShowLesson(false);
            }}
            className="flex items-center gap-2 cursor-pointer group text-right focus:outline-none"
          >
            <div className="p-1.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#7E78D2] transition-colors shadow-sm">
              <MR1BrandLogo className="w-6 h-6 text-[#E2CEAD] group-hover:text-white transition-colors" />
            </div>
            <div>
              <span className="font-pixel font-bold text-sm tracking-wider text-[#E2CEAD] block leading-none">
                MR1
              </span>
              <span className="text-[10px] text-[#A9A297] font-bold">
                قُرْآنٌ وَأَذْكَارٌ
              </span>
            </div>
          </button>

          {/* Quick Actions in Header */}
          <div className="flex items-center gap-2">
            {/* Toggle Lesson A4 */}
            <button
              onClick={() => setShowLesson(!showLesson)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                showLesson
                  ? 'bg-[#7E78D2] text-white'
                  : 'bg-white/5 text-[#E2CEAD] border border-white/10 hover:border-white/20'
              }`}
            >
              {showLesson ? 'العودة للتطبيق' : 'ملف الدرس A4'}
            </button>

            {/* Instagram Profile Link */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram @iammuhannd"
              className="p-2 rounded-xl bg-gradient-to-tr from-[#7E78D2] to-[#9B5DE5] text-white shadow-md hover:scale-105 transition-transform"
            >
              <InstagramIcon size={16} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content View Container (Mobile App Frame) */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-3.5 sm:px-5 pt-3 pb-8">
        {showLesson ? (
          <A4LessonDocument />
        ) : (
          <>
            {currentTab === 'home' && (
              <HomeMobileScreen
                onNavigate={(tab) => setCurrentTab(tab)}
                onOpenAdhan={handleOpenAdhan}
                nextPrayerName={prayer.nextPrayer.name}
                nextPrayerTime={formatPrayerTime12(prayer.nextPrayer.time)}
                remainingText={prayer.nextPrayer.remainingText}
                cityLabel={prayer.selectedCity.label.split('(')[0].trim()}
              />
            )}

            {currentTab === 'mushaf' && <MushafPagesReader />}

            {currentTab === 'prayers' && (
              <div className="space-y-6 animate-fade-slide pb-24">
                <PrayerTimesSection
                  onOpenAdhanModal={handleOpenAdhan}
                  prayer={prayer}
                />
                <HadithSection />
              </div>
            )}

            {currentTab === 'azkar' && (
              <div className="pb-24">
                <AzkarAndTasbihSection />
              </div>
            )}

            {currentTab === 'settings' && <SettingsScreen />}
          </>
        )}
      </main>

      {/* Modern Floating Bottom Navigation Bar like leading Islamic Mobile Apps */}
      {!showLesson && (
        <BottomNavBar
          currentTab={currentTab}
          onTabChange={(tab) => {
            setCurrentTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Full Screen Live Adhan Experience Modal with Makkah/Nabawi Photography & Audio */}
      <AdhanFullScreenModal
        isOpen={adhanModalOpen}
        onClose={() => setAdhanModalOpen(false)}
        prayerName={adhanPrayerInfo.name}
        prayerTime={adhanPrayerInfo.time}
        cityName={prayer.selectedCity.label}
        autoPlayAdhan={autoPlayAdhan}
        onOpenMushaf={() => {
          setAdhanModalOpen(false);
          setCurrentTab('mushaf');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
