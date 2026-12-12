import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Wifi, WifiOff } from 'lucide-react';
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

const INSTAGRAM_URL =
  'https://www.instagram.com/iammuhannd?jplx=eTdkejRqMnBmYXc2';

export function App() {
  const [currentTab, setCurrentTab] = useState<MobileTab>('home');
  const [settingsRevision, setSettingsRevision] = useState<number>(0);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );

  useEffect(() => {
    const markOnline = () => setIsOnline(true);
    const markOffline = () => setIsOnline(false);
    window.addEventListener('online', markOnline);
    window.addEventListener('offline', markOffline);
    return () => {
      window.removeEventListener('online', markOnline);
      window.removeEventListener('offline', markOffline);
    };
  }, []);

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
    <div className={`min-h-screen flex flex-col bg-[#091519] text-[#F3F0E8] selection:bg-[#A9823B] selection:text-white ${reduceMotion ? 'reduce-motion' : ''}`}>
      {/* MR1 mobile header */}
      <header className="mr1-topbar sticky top-0 z-30 backdrop-blur-xl">
        <div className="max-w-2xl mx-auto px-4 h-[68px] flex items-center justify-between relative">
          <button
            onClick={() => setCurrentTab('home')}
            className="mr1-brand-button"
            aria-label="العودة إلى الرئيسية"
          >
            <MR1BrandLogo className="w-7 h-7 text-[#E3C574]" />
          </button>

          <h1 className="mr1-page-title absolute left-1/2 -translate-x-1/2 text-2xl font-bold text-[#F3F0E8]">
            {({ home: 'نداء', prayers: 'الصلاة', mushaf: 'المصحف', azkar: 'الأذكار', settings: 'الإعدادات' } as Record<MobileTab, string>)[currentTab]}
          </h1>

          <div className="flex items-center gap-2">
            <span className={`mr1-network-pill ${isOnline ? 'is-online' : 'is-offline'}`} role="status" aria-live="polite">
              {isOnline ? <Wifi size={13} /> : <WifiOff size={13} />}
              <span>{isOnline ? 'متصل' : 'بدون إنترنت'}</span>
            </span>
            <button
              onClick={() => setCurrentTab('settings')}
              className="mr1-icon-button"
              title="الإعدادات"
              aria-label="الإعدادات"
            >
              <SettingsIcon size={20} />
            </button>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram @iammuhannd"
              aria-label="Instagram"
              className="mr1-icon-button"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content View Container (Mobile App Frame) */}
      <main className="mr1-screen-frame flex-1 max-w-2xl w-full mx-auto px-3.5 sm:px-5 pt-4 pb-32">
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
      </main>

      {/* Modern Floating Bottom Navigation Bar like leading Islamic Mobile Apps */}
      <BottomNavBar
          currentTab={currentTab}
          onTabChange={(tab) => {
            setCurrentTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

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
