import React from 'react';
import {
  Home,
  BookOpen,
  Clock,
  Sparkles,
  Settings,
} from 'lucide-react';

export type MobileTab = 'home' | 'mushaf' | 'prayers' | 'azkar' | 'settings';

interface BottomNavBarProps {
  currentTab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentTab,
  onTabChange,
}) => {
  const tabs: {
    id: MobileTab;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'home',
      label: 'الرئيسية',
      icon: <Home size={19} />,
    },
    {
      id: 'mushaf',
      label: 'المصحف',
      icon: <BookOpen size={19} />,
    },
    {
      id: 'prayers',
      label: 'المواقيت',
      icon: <Clock size={19} />,
    },
    {
      id: 'azkar',
      label: 'الأذكار',
      icon: <Sparkles size={19} />,
    },
    {
      id: 'settings',
      label: 'الإعدادات',
      icon: <Settings size={19} />,
    },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-2 sm:p-3 pointer-events-none">
      <nav className="max-w-md mx-auto bg-[#17171C]/92 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.7)] p-1.5 flex items-center justify-around pointer-events-auto">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center justify-center py-2 px-3 rounded-2xl transition-all duration-300 cursor-pointer active:scale-95 ${
                isActive
                  ? 'text-[#F7F5F0]'
                  : 'text-[#8E92A0] hover:text-[#E2CEAD]'
              }`}
            >
              {/* Active Pill Background */}
              {isActive && (
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#7E78D2] to-[#9B5DE5] shadow-[0_4px_16px_rgba(126,120,210,0.45)] -z-10 animate-fade-slide" />
              )}

              <span className={`transition-transform duration-300 ${isActive ? 'scale-110 -translate-y-0.5' : ''}`}>
                {tab.icon}
              </span>
              <span className={`text-[10px] font-bold mt-1 tracking-tight ${isActive ? 'text-white font-extrabold' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
