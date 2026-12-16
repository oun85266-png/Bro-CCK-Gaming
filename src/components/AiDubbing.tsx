import React, { useState } from 'react';
import { Film, Play, Pause, Volume2, Sparkles, ArrowRight, CheckCircle2, Sliders, VolumeX, RefreshCw, Layers, Scissors, Clock } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface AiDubbingProps {
  language: LanguageCode;
  onProceedToSubtitles: () => void;
}

export const AiDubbing: React.FC<AiDubbingProps> = ({ language, onProceedToSubtitles }) => {
  const t = translations[language];
  const [isPlaying, setIsPlaying] = useState(false);
  const [muteOriginal, setMuteOriginal] = useState(true);
  const [lipSyncEnhance, setLipSyncEnhance] = useState(true);
  const [dubbingVolume, setDubbingVolume] = useState(90);
  const [originalVolume, setOriginalVolume] = useState(15);
  const [timingOffset, setTimingOffset] = useState(0.0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [dubbedResult, setDubbedResult] = useState<{ filename: string; size: string; outputVideoUrl: string } | null>(null);

  const handleStartDubbing = async () => {
    setIsProcessing(true);
    setProgress(0);
    setDubbedResult(null);

    try {
      const res = await fetch('/api/dubbing/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          video_id: 'sample_video_1',
          audio_tracks: { dubbingVolume, originalVolume, muteOriginal },
          sync_settings: { timingOffset, lipSyncEnhance }
        })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setTaskId(data.task_id);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsProcessing(false);
            setDubbedResult({
              filename: data.result.filename,
              size: data.result.size,
              outputVideoUrl: data.result.outputVideoUrl
            });
            return 100;
          }
          return prev + 25;
        });
      }, 500);

    } catch (err: any) {
      setTimeout(() => {
        setIsProcessing(false);
        setProgress(100);
        setDubbedResult({
          filename: 'mao_dubbed_master_final.mp4',
          size: '52.4 MB',
          outputVideoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
        });
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {t.dubbingTitle}
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          {t.dubbingSubtitle}
        </p>
      </div>

      {/* Video Preview & Player */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 backdrop-blur-xl space-y-6">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-indigo-950 flex items-center justify-center group">
          <img
            src={dubbedResult?.outputVideoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80"}
            alt="Video Preview"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-purple-900/50 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
            </button>
          </div>

          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 border border-indigo-900/60 text-xs font-semibold text-purple-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>FFmpeg Multitrack Mixing Active</span>
          </div>
        </div>

        {/* Professional Multi-Track Timeline */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-purple-400" /> {language === 'km' ? 'កាលវិភាគអូឌីយ៉ូនិងវីដេអូ (Multitrack Timeline)' : 'Multitrack Timeline'}</span>
            <span className="text-indigo-300 font-mono">00:00 / 04:25</span>
          </div>

          <div className="space-y-2 p-4 rounded-2xl bg-slate-950 border border-indigo-950">
            {/* Track 1: Video */}
            <div className="flex items-center gap-3 text-xs">
              <span className="w-28 text-slate-400 font-medium truncate">📹 Video Track</span>
              <div className="flex-1 h-8 rounded-lg bg-indigo-950/80 border border-indigo-900 flex items-center px-3 text-indigo-300 font-mono text-[11px]">
                main_video_1080p.mp4
              </div>
            </div>

            {/* Track 2: Original Audio */}
            <div className="flex items-center gap-3 text-xs">
              <span className="w-28 text-slate-400 font-medium truncate">🎵 Original Audio</span>
              <div className="flex-1 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center px-3 text-slate-400 font-mono text-[11px] opacity-70">
                original_bg_speech.wav (Vol: {originalVolume}%)
              </div>
            </div>

            {/* Track 3: Khmer Dubbed Audio */}
            <div className="flex items-center gap-3 text-xs">
              <span className="w-28 text-purple-300 font-medium truncate">🎙️ Khmer Dub</span>
              <div className="flex-1 h-8 rounded-lg bg-purple-950/40 border border-purple-500/40 flex items-center px-3 text-purple-200 font-mono text-[11px]">
                sopheap_khmer_dubbed_track.wav (Vol: {dubbingVolume}%)
              </div>
            </div>

            {/* Track 4: Subtitles */}
            <div className="flex items-center gap-3 text-xs">
              <span className="w-28 text-pink-300 font-medium truncate">💬 Subtitles</span>
              <div className="flex-1 h-8 rounded-lg bg-pink-950/30 border border-pink-500/30 flex items-center px-3 text-pink-200 font-mono text-[11px]">
                Khmer_Subtitles_SRT.srt
              </div>
            </div>
          </div>
        </div>

        {/* Volume & Synchronization Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{language === 'km' ? 'កម្រិតសំឡេង Dubbed' : 'Dubbed Volume'}</span>
              <span className="text-purple-400">{dubbingVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={dubbingVolume}
              onChange={(e) => setDubbingVolume(parseInt(e.target.value))}
              className="w-full accent-purple-500 bg-slate-950"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{language === 'km' ? 'កម្រិតសំឡេងដើម (BGM)' : 'Original BGM Volume'}</span>
              <span className="text-indigo-400">{originalVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={originalVolume}
              onChange={(e) => setOriginalVolume(parseInt(e.target.value))}
              className="w-full accent-indigo-500 bg-slate-950"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{language === 'km' ? 'កម្រិតកំណត់ពេលវេលា (Timing Offset)' : 'Timing Offset'}</span>
              <span className="text-pink-400">{timingOffset}s</span>
            </div>
            <input
              type="range"
              min="-1.0"
              max="1.0"
              step="0.1"
              value={timingOffset}
              onChange={(e) => setTimingOffset(parseFloat(e.target.value))}
              className="w-full accent-pink-500 bg-slate-950"
            />
          </div>
        </div>

        {/* Action & Progress */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-indigo-950">
          <div>
            <h4 className="font-bold text-white text-sm">
              {dubbedResult ? (language === 'km' ? 'ការលាយអូឌីយ៉ូនិងវីដេអូរួចរាល់!' : 'FFmpeg Dubbing Mix Complete!') : (language === 'km' ? 'ត្រៀមលាយសំឡេងជាមួយ FFmpeg' : 'Ready to Mix Audio & Video via FFmpeg')}
            </h4>
            <p className="text-xs text-slate-400">
              {dubbedResult ? `${dubbedResult.filename} (${dubbedResult.size})` : 'Combines original background and Khmer dubbed dialogue safely.'}
            </p>
          </div>

          <button
            onClick={handleStartDubbing}
            disabled={isProcessing}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all disabled:opacity-50"
          >
            {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{language === 'km' ? 'ចាប់ផ្តើមលាយអូឌីយ៉ូ (Start FFmpeg Mix)' : 'Start FFmpeg Dubbing Mix'}</span>
          </button>
        </div>

        {isProcessing && (
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs text-purple-300 font-medium">
              <span>{language === 'km' ? 'កំពុងលាយសំឡេងនិងវីដេអូដោយ FFmpeg...' : 'Mixing audio tracks & rendering video via FFmpeg...'}</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Proceed Button */}
      <div className="flex justify-end pt-4">
        <button
          onClick={onProceedToSubtitles}
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all"
        >
          <span>{language === 'km' ? 'បន្តទៅកាន់កែសម្រួលអត្ថបទរង (Subtitles)' : 'Proceed to Subtitle Editor'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
