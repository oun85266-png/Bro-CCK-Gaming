import React from 'react';
import { ShieldCheck, X, Lock, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../types';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose, language }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-950 border border-purple-500/40 p-6 md:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-indigo-950 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {language === 'km' ? 'គោលការណ៍ឯកជនភាព និងលក្ខខណ្ឌសេវាកម្ម' : 'Privacy Policy & Terms of Service'}
              </h2>
              <p className="text-xs text-purple-300">MAO AI Dubbing Studio v1.0</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-400" />
              {language === 'km' ? '១. សុវត្ថិភាពឯកសារវីដេអូ និងអូឌីយ៉ូ' : '1. Secure Media Files'}
            </h3>
            <p>
              {language === 'km' 
                ? 'ឯកសារវីដេអូ និងអូឌីយ៉ូទាំងអស់ដែលអ្នកបានផ្ទុកឡើងត្រូវបានរក្សាទុកដោយសុវត្ថិភាពក្នុងប្រព័ន្ធ Cloud ឯកជនរបស់អ្នក ហើយគ្មានភាគីទីបីណាម្នាក់អាចចូលមើលបានឡើយ។' 
                : 'All uploaded video and audio files are securely stored in your private cloud environment and remain fully confidential.'}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              {language === 'km' ? '២. ការសុំការយល់ព្រមលើការក្លូនសំឡេង (Voice Cloning Consent)' : '2. Voice Cloning Consent'}
            </h3>
            <p>
              {language === 'km' 
                ? 'រាល់ការបង្កើតសំឡេង ឬ Voice Clone ត្រូវទាមទារការយល់ព្រមយ៉ាងច្បាស់លាស់ពីម្ចាស់សំឡេងផ្ទាល់ ដើម្បីការពារសិទ្ធិអ្នកនិពន្ធនិងសីលធម៌។' 
                : 'All voice cloning and custom model creation require explicit permission from the original voice owner to protect copyright and ethics.'}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-indigo-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
          >
            {language === 'km' ? 'យល់ព្រម និងបន្ត' : 'Accept & Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
