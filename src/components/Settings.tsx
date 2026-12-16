import React from 'react';
import { Settings as SettingsIcon, Globe, ShieldCheck, Key, Database, Sparkles, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface SettingsProps {
  language: LanguageCode;
  onToggleLanguage: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ language, onToggleLanguage }) => {
  const t = translations[language];

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {t.settingsTitle}
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          {t.settingsSubtitle}
        </p>
      </div>

      <div className="space-y-6">
        {/* Language Preference */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-300">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">{t.language}</h3>
              <p className="text-xs text-slate-400">
                {language === 'km' ? 'ប្តូររវាងភាសាខ្មែរ និងអង់គ្លេស' : 'Switch between Khmer and English UI'}
              </p>
            </div>
          </div>

          <button
            onClick={onToggleLanguage}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center gap-2"
          >
            <Globe className="w-4 h-4" />
            <span>{language === 'km' ? '🇰🇭 ភាសាខ្មែរ (Active) → 🇺🇸 English' : '🇺🇸 English (Active) → 🇰🇭 ភាសាខ្មែរ'}</span>
          </button>
        </div>

        {/* Gemini API Status */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-950 border border-purple-800 flex items-center justify-center text-purple-300">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Gemini API Integration</h3>
              <p className="text-xs text-slate-400">
                {t.apiKeyNotice}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-950 flex items-center justify-between text-xs">
            <span className="text-slate-300 font-mono">GEMINI_API_KEY</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              {language === 'km' ? 'បានភ្ជាប់ដោយសុវត្ថិភាព' : 'Secured & Active'}
            </span>
          </div>
        </div>

        {/* Storage & Cache */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-950 border border-pink-800 flex items-center justify-center text-pink-300">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                {language === 'km' ? 'ការគ្រប់គ្រងទំហំផ្ទុក' : 'Storage & Project Cache'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'km' ? 'ទំហំផ្ទុកដែលកំពុងប្រើប្រាស់: 340 MB លើ 10 GB' : 'Used storage: 340 MB of 10 GB cloud quota'}
              </p>
            </div>
          </div>

          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
            <div className="w-[15%] h-full bg-gradient-to-r from-indigo-500 to-purple-500" />
          </div>
        </div>
      </div>
    </div>
  );
};
