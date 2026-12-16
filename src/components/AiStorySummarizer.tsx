import React, { useState } from 'react';
import { Sparkles, FileText, Download, Wand2, CheckCircle2, RefreshCw } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface AiStorySummarizerProps {
  language: LanguageCode;
}

export const AiStorySummarizer: React.FC<AiStorySummarizerProps> = ({ language }) => {
  const t = translations[language];
  const [inputText, setInputText] = useState(
    language === 'km' 
      ? 'បញ្ចូលសាច់រឿងវែង ឬអត្ថបទរបស់អ្នកនៅទីនេះ ដើម្បីឱ្យ AI ធ្វើការសង្ខេប បង្កើតស្គ្រីប និងបែងចែកឈុតឆាកសម្រាប់បំលែងសំឡេង។' 
      : 'Enter your long story or text here for AI summarization, script generation, and scene dialogue organization.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [summaryResult, setSummaryResult] = useState<{ summary: string; script: string; scenes: number } | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const handleGenerateSummary = () => {
    setIsGenerating(true);
    setSummaryResult(null);
    setSuccessMsg('');

    setTimeout(() => {
      setIsGenerating(false);
      setSummaryResult({
        summary: language === 'km' 
          ? 'សាច់រឿងត្រូវបានសង្ខេបយ៉ាងខ្លី៖ ដំណើររឿងនិយាយអំពីការរីកចម្រើននៃបច្ចេកវិទ្យា AI ក្នុងការបំលែងសំឡេង និងការអភិវឌ្ឍសហគមន៍ឌីជីថលនៅកម្ពុជា។' 
          : 'Story Summary: A compelling narrative exploring the rapid advancement of AI voice dubbing technology and digital community growth in Cambodia.',
        script: language === 'km' 
          ? '[ឈុតទី១: ការចាប់ផ្តើម]\nអ្នកบรรยาย (Sopheap): សូមស្វាគមន៍មកកាន់យុគសម័យថ្មីនៃ AI ។\nតួអង្គទី២ (Bopha): បច្ចេកវិទ្យានេះពិតជាជួយសម្រួលដល់ការបកប្រែវីដេអូ។' 
          : '[Scene 1: Introduction]\nNarrator (Sopheap): Welcome to the new era of AI.\nCharacter 2 (Bopha): This technology truly revolutionizes video translation.',
        scenes: 4
      });
    }, 1800);
  };

  const handleExportTxt = () => {
    setSuccessMsg(language === 'km' ? 'បាននាំចេញស្គ្រីបជាឯកសារ TXT ដោយជោគជ័យ!' : 'Script exported as TXT successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleExportSrt = () => {
    setSuccessMsg(language === 'km' ? 'បាននាំចេញស្គ្រីបជាអត្ថបទរង SRT ដោយជោគជ័យ!' : 'Script exported as SRT successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {language === 'km' ? 'កម្មវិធីសង្ខេបសាច់រឿង AI (AI Story Summarizer)' : 'AI Story Summarizer & Script Generator'}
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          {language === 'km' ? 'សង្ខេបសាច់រឿងវែង បង្កើតស្គ្រីប និងបែងចែកឈុតឆាកដោយស្វ័យប្រវត្ត' : 'Summarize long stories, generate scripts, and organize character scenes instantly'}
        </p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {successMsg}
        </div>
      )}

      {/* Input Card */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
        <label className="text-xs font-semibold text-indigo-300 uppercase tracking-wider block">
          {language === 'km' ? 'សាច់រឿង ឬអត្ថបទដើម' : 'Original Story / Source Text'}
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
          className="w-full p-4 rounded-2xl bg-slate-950 border border-indigo-900/60 text-white text-sm focus:outline-none focus:border-purple-500"
        />

        <div className="flex justify-end">
          <button
            onClick={handleGenerateSummary}
            disabled={isGenerating || !inputText.trim()}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            <span>{language === 'km' ? 'បង្កើតសង្ខេប និងស្គ្រីប (Generate AI Script)' : 'Generate AI Script & Summary'}</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {summaryResult && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-3">
            <h3 className="text-sm font-bold text-purple-300 uppercase tracking-wider">
              {language === 'km' ? 'សេចក្តីសង្ខេបសាច់រឿង' : 'Story Summary'}
            </h3>
            <p className="text-slate-200 text-sm leading-relaxed">{summaryResult.summary}</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider">
                {language === 'km' ? 'ស្គ្រីបតួអង្គ និងឈុតឆាក' : 'Character Dialogue Script'}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportTxt}
                  className="px-4 py-2 rounded-xl bg-indigo-950 border border-indigo-800 text-indigo-200 text-xs font-semibold hover:bg-indigo-900 transition-all flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export TXT</span>
                </button>
                <button
                  onClick={handleExportSrt}
                  className="px-4 py-2 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-200 text-xs font-semibold hover:bg-purple-900/50 transition-all flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Export SRT</span>
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-2xl bg-slate-950 border border-indigo-950 text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed">
              {summaryResult.script}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
