import React from 'react';
import { LayoutDashboard, Upload, Languages, Mic2, Film } from 'lucide-react';
import { NavigationTab, LanguageCode } from '../types';
import { translations } from '../translations';

interface BottomNavProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  language: LanguageCode;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab, language }) => {
  const t = translations[language];

  const mobileTabs: { id: NavigationTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.home, icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'upload', label: t.upload, icon: <Upload className="w-5 h-5" /> },
    { id: 'translator', label: t.translator, icon: <Languages className="w-5 h-5" /> },
    { id: 'voice_studio', label: t.voice_studio, icon: <Mic2 className="w-5 h-5" /> },
    { id: 'dubbing', label: t.dubbing, icon: <Film className="w-5 h-5" /> },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950/95 border-t border-indigo-950 backdrop-blur-xl z-50 px-2 py-2 flex items-center justify-around shadow-2xl">
      {mobileTabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive
                ? 'text-purple-400 bg-indigo-950/80 ring-1 ring-purple-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] mt-1 font-medium truncate max-w-[64px]">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
