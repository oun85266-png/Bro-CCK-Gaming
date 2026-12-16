import React from 'react';
import { Sparkles, CheckCircle2, X, Globe2, ShieldCheck } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface Phase1ChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
}

export const Phase1ChecklistModal: React.FC<Phase1ChecklistModalProps> = ({ isOpen, onClose, language }) => {
  if (!isOpen) return null;

  const t = translations[language];

  const checklistItems = [
    t.check1,
    t.check2,
    t.check3,
    t.check4,
    t.check5,
    t.check6,
    t.check7,
    t.check8,
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-950 border border-purple-500/40 p-6 md:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-indigo-950 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{t.phase1Checklist}</h2>
              <p className="text-xs text-purple-300">MAO AI Dubbing Studio - Phase 1 Foundation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-xs text-slate-300 leading-relaxed">
            {t.checklistDesc}
          </p>

          <div className="space-y-2.5 pt-2">
            {checklistItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-indigo-950/40 border border-indigo-900/40">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs md:text-sm text-slate-200 font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-indigo-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
          >
            {t.closeChecklist}
          </button>
        </div>
      </div>
    </div>
  );
};
