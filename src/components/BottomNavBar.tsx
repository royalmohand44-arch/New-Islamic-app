import React from 'react';
import {
  Home,
  BookOpen,
  Clock,
  Sparkles,
  LayoutGrid,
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
    { id: 'home', label: 'الرئيسية', icon: <Home size={22} strokeWidth={1.8} /> },
    { id: 'prayers', label: 'الصلاة', icon: <Clock size={22} strokeWidth={1.8} /> },
    { id: 'mushaf', label: 'المصحف', icon: <BookOpen size={22} strokeWidth={1.8} /> },
    { id: 'azkar', label: 'الأذكار', icon: <Sparkles size={22} strokeWidth={1.8} /> },
    { id: 'settings', label: 'الأقسام', icon: <LayoutGrid size={22} strokeWidth={1.8} /> },
  ];

  return (
    <div className="mr1-bottom-shell fixed bottom-0 inset-x-0 z-40 px-3 pt-2 pointer-events-none">
      <nav
        aria-label="التنقل الرئيسي"
        className="mr1-bottom-nav max-w-2xl mx-auto flex items-center gap-1 p-2 pointer-events-auto"
      >
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`mr1-nav-item ${isActive ? 'mr1-nav-item--active' : ''}`}
            >
              <span className="mr1-nav-icon">{tab.icon}</span>
              <span className="mr1-nav-label">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
