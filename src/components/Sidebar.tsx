import React from 'react';
import { 
  LayoutDashboard, 
  Upload, 
  Languages, 
  Mic2, 
  Film, 
  FileText, 
  Download, 
  FolderClock, 
  Settings as SettingsIcon,
  Sparkles,
  ShieldCheck,
  Layers
} from 'lucide-react';
import { NavigationTab, LanguageCode } from '../types';
import { translations } from '../translations';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  language: LanguageCode;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onSelectTab, language }) => {
  const t = translations[language];

  const menuItems: { id: NavigationTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.home, icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'upload', label: t.upload, icon: <Upload className="w-5 h-5" /> },
    { id: 'translator', label: t.translator, icon: <Languages className="w-5 h-5" /> },
    { id: 'voice_studio', label: t.voice_studio, icon: <Mic2 className="w-5 h-5" /> },
    { id: 'dubbing', label: t.dubbing, icon: <Film className="w-5 h-5" /> },
    { id: 'subtitles', label: t.subtitles, icon: <FileText className="w-5 h-5" /> },
    { id: 'story_summarizer', label: t.story_summarizer, icon: <Sparkles className="w-5 h-5" /> },
    { id: 'batch_processing', label: t.batch_processing, icon: <Layers className="w-5 h-5" /> },
    { id: 'export', label: t.export, icon: <Download className="w-5 h-5" /> },
    { id: 'history', label: t.history, icon: <FolderClock className="w-5 h-5" /> },
    { id: 'settings', label: t.settings, icon: <SettingsIcon className="w-5 h-5" /> },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 bg-slate-950/90 border-r border-indigo-900/40 backdrop-blur-xl text-slate-200 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-indigo-900/30 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-900/50 ring-2 ring-purple-400/30">
          <Sparkles className="w-6 h-6 text-white animate-pulse" />
        </div>
        <div>
          <h1 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-purple-300 text-lg tracking-wide leading-tight">
            MAO STUDIO
          </h1>
          <span className="text-xs text-purple-400 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> AI Dubbing v1.0
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-900/50">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-indigo-400/70">
          {language === 'km' ? 'ម៉ូឌុលស្ទូឌីយោ' : 'Studio Modules'}
        </div>
        {menuItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group relative ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/80 to-purple-600/80 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-white/20'
                  : 'text-slate-300 hover:bg-indigo-950/60 hover:text-white'
              }`}
            >
              <span className={`transition-transform duration-200 ${isActive ? 'scale-110 text-white' : 'text-indigo-400 group-hover:text-purple-300'}`}>
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
              {isActive && (
                <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 mx-4 mb-6 rounded-2xl bg-gradient-to-b from-indigo-950/80 to-purple-950/50 border border-indigo-800/40 text-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-purple-300">Phase 1 Foundation</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">Active</span>
        </div>
        <p className="text-slate-400 text-[11px] leading-relaxed">
          {language === 'km' ? 'គាំទ្រភាសាខ្មែរ និងអង់គ្លេសពេញលេញ' : 'Khmer & English AI Dubbing Ready'}
        </p>
      </div>
    </aside>
  );
};
