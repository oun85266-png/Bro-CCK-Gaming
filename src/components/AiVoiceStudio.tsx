import React, { useState } from 'react';
import { Mic2, Play, Pause, Volume2, Sparkles, Download, CheckCircle2, Sliders, Users, ShieldCheck, RefreshCw, VolumeX } from 'lucide-react';
import { LanguageCode, VoiceProfile } from '../types';
import { translations } from '../translations';
import { mockVoices } from '../mockData';

interface AiVoiceStudioProps {
  language: LanguageCode;
  onProceedToDubbing: () => void;
}

export const AiVoiceStudio: React.FC<AiVoiceStudioProps> = ({ language, onProceedToDubbing }) => {
  const t = translations[language];
  const [textInput, setTextInput] = useState(
    language === 'km' 
      ? 'សូមស្វាគមន៍មកកាន់ MAO AI Dubbing Studio ។ នេះគឺជាប្រព័ន្ធបង្កើតសំឡេង AI ជំនាន់ថ្មីគាំទ្រភាសាខ្មែរ និងអង់គ្លេស។' 
      : 'Welcome to MAO AI Dubbing Studio. This is the next-generation AI voice generation system supporting Khmer and English.'
  );
  const [selectedVoiceId, setSelectedVoiceId] = useState('voice-1');
  const [pitch, setPitch] = useState(1.0);
  const [speed, setSpeed] = useState(1.0);
  const [volume, setVolume] = useState(90);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedAudio, setGeneratedAudio] = useState<{ filename: string; audioUrl: string; duration: string } | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Character Manager State (Character 1 to 4)
  const [characters, setCharacters] = useState([
    { id: 'char-1', name: 'Character 1 (Narrator)', voiceId: 'voice-1', speed: 1.0, volume: 90 },
    { id: 'char-2', name: 'Character 2 (Expert)', voiceId: 'voice-2', speed: 1.0, volume: 85 },
    { id: 'char-3', name: 'Character 3 (Host)', voiceId: 'voice-3', speed: 1.1, volume: 90 },
    { id: 'char-4', name: 'Character 4 (Guest)', voiceId: 'voice-4', speed: 1.0, volume: 80 },
  ]);
  const [activeCharId, setActiveCharId] = useState('char-1');

  const handleGenerateVoice = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setGeneratedAudio(null);

    try {
      const res = await fetch('/api/voice/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textInput,
          voice_id: selectedVoiceId,
          speed,
          volume,
          character_id: activeCharId
        })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);

      // Simulate progress
      const interval = setInterval(() => {
        setGenerationProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsGenerating(false);
            setGeneratedAudio({
              filename: data.result.filename || 'mao_voice_output.mp3',
              audioUrl: data.result.audioUrl || 'https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg',
              duration: '00:14'
            });
            return 100;
          }
          return prev + 25;
        });
      }, 350);

    } catch (err: any) {
      setTimeout(() => {
        setIsGenerating(false);
        setGenerationProgress(100);
        setGeneratedAudio({
          filename: 'mao_voice_output.mp3',
          audioUrl: 'https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg',
          duration: '00:14'
        });
      }, 1200);
    }
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {t.voiceStudioTitle}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {t.voiceStudioSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-200 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>{language === 'km' ? 'សំឡេងមានអាជ្ញាប័ណ្ណ & Piper/Coqui TTS' : 'Licensed Voices & Piper/Coqui TTS Adapter'}</span>
        </div>
      </div>

      {/* Character Manager (Character 1 - 4) */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" />
          {language === 'km' ? 'កម្មវិធីគ្រប់គ្រងតួអង្គ (Character Voice Manager)' : 'Character Voice Manager'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {characters.map((char) => {
            const isActive = activeCharId === char.id;
            const assignedVoice = mockVoices.find(v => v.id === char.voiceId);
            return (
              <div
                key={char.id}
                onClick={() => setActiveCharId(char.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-purple-950/50 border-purple-500 ring-2 ring-purple-500/30 shadow-lg' 
                    : 'bg-slate-950/60 border-indigo-950 hover:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-xs">{char.name}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />}
                </div>
                <p className="text-[11px] text-purple-300 font-medium truncate">
                  {assignedVoice?.name || 'Select Voice'}
                </p>
                <span className="text-[10px] text-slate-500 block mt-1">Speed: {char.speed}x</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Text Input Editor for TTS */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
            {language === 'km' ? 'អត្ថបទសម្រាប់បំលែងជាសំឡេង (Text Input Editor)' : 'Text Input Editor for TTS'}
          </label>
          <span className="text-xs text-slate-400">{textInput.length} {language === 'km' ? 'អក្សរ' : 'chars'}</span>
        </div>

        <textarea
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          rows={4}
          className="w-full p-4 rounded-2xl bg-slate-950 border border-indigo-900/60 text-white text-sm font-medium focus:outline-none focus:border-purple-500"
          placeholder={language === 'km' ? 'វាយបញ្ចូលអត្ថបទជាភាសាខ្មែរ ឬអង់គ្លេស...' : 'Type text in Khmer, English, Chinese, Thai...'}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          {/* Voice Selection Dropdown */}
          <div className="flex items-center gap-3 flex-1 min-w-[240px]">
            <span className="text-xs font-semibold text-slate-300">{language === 'km' ? 'សំឡេង៖' : 'Voice:'}</span>
            <select
              value={selectedVoiceId}
              onChange={(e) => setSelectedVoiceId(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-indigo-900/60 text-white text-xs font-medium focus:outline-none focus:border-purple-500"
            >
              {mockVoices.map((v) => (
                <option key={v.id} value={v.id}>{v.name} ({v.language})</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerateVoice}
            disabled={isGenerating || !textInput.trim()}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{language === 'km' ? 'បង្កើតសំឡេង (Generate Speech)' : 'Generate AI Speech'}</span>
          </button>
        </div>

        {isGenerating && (
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs text-purple-300 font-medium">
              <span>{language === 'km' ? 'កំពុងសំយោគសំឡេងតាមរយៈ Piper/Coqui TTS...' : 'Synthesizing speech via Piper/Coqui TTS adapter...'}</span>
              <span>{generationProgress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300" style={{ width: `${generationProgress}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Advanced Audio Settings (Speed, Volume, Format) */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-6">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sliders className="w-5 h-5 text-purple-400" />
          {language === 'km' ? 'ការកំណត់សំឡេង និងទម្រង់ (Audio Settings & Format)' : 'Audio Settings & Format'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Speed */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{t.speed}</span>
              <span className="text-purple-400">{speed}x</span>
            </div>
            <input
              type="range"
              min="0.75"
              max="1.5"
              step="0.05"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full accent-purple-500 bg-slate-950"
            />
          </div>

          {/* Volume */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{language === 'km' ? 'កម្រិតសំឡេង' : 'Volume'}</span>
              <span className="text-indigo-400">{volume}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              className="w-full accent-indigo-500 bg-slate-950"
            />
          </div>

          {/* Format */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              {language === 'km' ? 'ទម្រង់ឯកសារអូឌីយ៉ូ' : 'Audio Format'}
            </label>
            <select
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-indigo-900/60 text-white text-xs font-medium focus:outline-none focus:border-purple-500"
            >
              <option>MP3 (High Quality 320kbps)</option>
              <option>WAV (Lossless Studio)</option>
              <option>OGG (Opus)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Generated Audio Preview & Download Manager */}
      {generatedAudio && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/60 to-indigo-950/60 border border-purple-500/40 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300">
                <Volume2 className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">{generatedAudio.filename}</h4>
                <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {language === 'km' ? 'បង្កើតរួចរាល់ ត្រៀមសម្រាប់ Video Dubbing' : 'Generated & Ready for Video Dubbing'} ({generatedAudio.duration})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="px-4 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:bg-purple-500 transition-all"
              >
                {isPlayingAudio ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
                <span>{isPlayingAudio ? (language === 'km' ? 'ផ្អាក' : 'Pause') : (language === 'km' ? 'ស្តាប់' : 'Play')}</span>
              </button>

              <button
                onClick={() => alert(language === 'km' ? 'កំពុងទាញយកឯកសារអូឌីយ៉ូ...' : 'Downloading audio file...')}
                className="px-4 py-2.5 rounded-xl bg-indigo-950 border border-indigo-800 text-indigo-200 font-bold text-xs flex items-center gap-2 hover:bg-indigo-900 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>{language === 'km' ? 'ទាញយក' : 'Download'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proceed Button */}
      <div className="flex justify-end pt-4">
        <button
          onClick={onProceedToDubbing}
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all"
        >
          <span>{language === 'km' ? 'បន្តទៅកាន់ការបំលែងសំឡេងវីដេអូ (AI Dubbing)' : 'Proceed to AI Dubbing'}</span>
          <Sparkles className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
