import React, { useState } from 'react';
import { FileText, Plus, Download, Sparkles, ArrowRight, Trash2, CheckCircle2 } from 'lucide-react';
import { LanguageCode, SubtitleItem } from '../types';
import { translations } from '../translations';
import { mockSubtitles } from '../mockData';

interface SubtitleEditorProps {
  language: LanguageCode;
  onProceedToExport: () => void;
}

export const SubtitleEditor: React.FC<SubtitleEditorProps> = ({ language, onProceedToExport }) => {
  const t = translations[language];
  const [subtitles, setSubtitles] = useState<SubtitleItem[]>(mockSubtitles);
  const [successMessage, setSuccessMessage] = useState('');

  const handleAddSubtitle = () => {
    const newItem: SubtitleItem = {
      id: `sub-${Date.now()}`,
      startTime: '00:12.500',
      endTime: '00:16.000',
      originalText: 'New subtitle text...',
      translatedText: 'អត្ថបទរងថ្មី...',
      speaker: 'Speaker 1'
    };
    setSubtitles([...subtitles, newItem]);
  };

  const handleDelete = (id: string) => {
    setSubtitles(subtitles.filter(s => s.id !== id));
  };

  const handleExportSrt = () => {
    setSuccessMessage(language === 'km' ? 'បាននាំចេញ ፋይል SRT ដោយជោគជ័យ!' : 'SRT / VTT subtitles exported successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {t.subtitleTitle}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {t.subtitleSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAddSubtitle}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-950/80 border border-indigo-800 text-indigo-200 text-xs font-semibold hover:bg-indigo-900 transition-all shadow-md"
          >
            <Plus className="w-4 h-4 text-purple-400" />
            <span>{t.addSubtitle}</span>
          </button>
          <button
            onClick={handleExportSrt}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-200 text-xs font-semibold hover:bg-purple-900/50 transition-all shadow-md"
          >
            <Download className="w-4 h-4 text-pink-400" />
            <span>{t.exportSrt}</span>
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {successMessage}
        </div>
      )}

      {/* Subtitles List */}
      <div className="space-y-4">
        {subtitles.map((sub, index) => (
          <div key={sub.id} className="p-5 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4 group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-indigo-950 border border-indigo-800 flex items-center justify-center text-xs font-bold text-purple-300 font-mono">
                  #{index + 1}
                </span>
                <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-xl border border-indigo-950 text-xs text-indigo-300 font-mono">
                  <span>{sub.startTime}</span>
                  <span>→</span>
                  <span>{sub.endTime}</span>
                </div>
              </div>

              <button
                onClick={() => handleDelete(sub.id)}
                className="p-2 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-950/30 transition-all"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Original (English)
                </label>
                <textarea
                  value={sub.originalText}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSubtitles(subtitles.map(s => s.id === sub.id ? { ...s, originalText: val } : s));
                  }}
                  rows={2}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-indigo-900/60 text-slate-200 text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                  Translated (Khmer ភាសាខ្មែរ)
                </label>
                <textarea
                  value={sub.translatedText}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSubtitles(subtitles.map(s => s.id === sub.id ? { ...s, translatedText: val } : s));
                  }}
                  rows={2}
                  className="w-full p-3 rounded-xl bg-purple-950/30 border border-purple-900/50 text-white font-medium text-xs focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Proceed Button */}
      <div className="flex justify-end pt-4">
        <button
          onClick={onProceedToExport}
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all"
        >
          <span>{language === 'km' ? 'បន្តទៅកាន់ការនាំចេញវីដេអូ (Export)' : 'Proceed to Export Video'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
