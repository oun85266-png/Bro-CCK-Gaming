import React from 'react';
import { Sparkles, Globe, HelpCircle, Bell } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  language: LanguageCode;
  onToggleLanguage: () => void;
  onOpenChecklist: () => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onToggleLanguage, onOpenChecklist }) => {
  const t = translations[language];

  return (
    <header className="h-16 bg-slate-950/80 border-b border-indigo-900/40 backdrop-blur-xl px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="md:hidden w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-base md:text-lg font-bold text-white tracking-tight">
            {t.appName}
          </h2>
          <p className="text-xs text-indigo-300 hidden sm:block">
            {t.tagline}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Phase 1 Checklist Button */}
        <button
          onClick={onOpenChecklist}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-200 text-xs font-semibold hover:bg-purple-900/50 transition-all shadow-sm shadow-purple-950/50"
        >
          <HelpCircle className="w-4 h-4 text-purple-400" />
          <span className="hidden sm:inline">Phase 1 Checklist</span>
        </button>

        {/* Language Switcher */}
        <button
          onClick={onToggleLanguage}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-950/80 border border-indigo-800/60 text-indigo-200 text-xs font-semibold hover:bg-indigo-900/60 transition-all"
        >
          <Globe className="w-4 h-4 text-indigo-400" />
          <span>{language === 'km' ? '🇰🇭 ភាសាខ្មែរ' : '🇺🇸 English'}</span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
        </button>

        {/* User Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 p-0.5 shadow-md shadow-purple-900/40">
          <div className="w-full h-full rounded-[10px] bg-slate-900 flex items-center justify-center text-white font-bold text-xs">
            MA
          </div>
        </div>
      </div>
    </header>
  );
};
