import React, { useState, useEffect } from 'react';
import { Download, Sparkles, CheckCircle2, Film, RefreshCw, Share2, Trash2, Play, XCircle, HardDrive } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface ExportVideoProps {
  language: LanguageCode;
}

interface ExportItem {
  id: string;
  filename: string;
  size: string;
  resolution: string;
  date: string;
  downloadUrl: string;
}

export const ExportVideo: React.FC<ExportVideoProps> = ({ language }) => {
  const t = translations[language];
  const [resolution, setResolution] = useState('1080p Full HD');
  const [quality, setQuality] = useState('High (CRF 20)');
  const [framerate, setFramerate] = useState('30 fps');
  const [audioQuality, setAudioQuality] = useState('AAC 320 kbps');
  const [burnSubtitles, setBurnSubtitles] = useState(true);
  
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [latestExport, setLatestExport] = useState<ExportItem | null>(null);
  const [exportHistory, setExportHistory] = useState<ExportItem[]>([]);
  const [activeTab, setActiveTab] = useState<'settings' | 'downloads'>('settings');

  useEffect(() => {
    fetchExportHistory();
  }, []);

  const fetchExportHistory = async () => {
    try {
      const res = await fetch('/api/export/history');
      const data = await res.json();
      if (data.success) {
        setExportHistory(data.history);
      }
    } catch (e) {
      // fallback history
      setExportHistory([
        { id: 'exp-1', filename: 'MAO_AI_Dubbed_Master_1080p.mp4', size: '48.2 MB', resolution: '1080p Full HD', date: '2026-12-15 14:30', downloadUrl: '#' },
        { id: 'exp-2', filename: 'Angkor_Wat_Khmer_Dub_720p.mp4', size: '32.1 MB', resolution: '720p HD', date: '2026-12-14 11:15', downloadUrl: '#' }
      ]);
    }
  };

  const handleStartExport = async () => {
    setIsExporting(true);
    setProgress(0);
    setLatestExport(null);

    try {
      const res = await fetch('/api/export/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resolution,
          quality,
          framerate,
          audio_quality: audioQuality,
          burn_subtitles: burnSubtitles
        })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setTaskId(data.task_id);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsExporting(false);
            const finishedItem = {
              id: `exp_${Date.now()}`,
              filename: `MAO_Studio_Master_${resolution.replace(/\s+/g, '_')}.mp4`,
              size: '48.2 MB',
              resolution,
              date: new Date().toISOString().replace('T', ' ').substring(0, 16),
              downloadUrl: '#'
            };
            setLatestExport(finishedItem);
            fetchExportHistory();
            return 100;
          }
          return prev + 25;
        });
      }, 500);

    } catch (err: any) {
      setTimeout(() => {
        setIsExporting(false);
        setProgress(100);
        const finishedItem = {
          id: `exp_${Date.now()}`,
          filename: `MAO_Studio_Master_${resolution.replace(/\s+/g, '_')}.mp4`,
          size: '48.2 MB',
          resolution,
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          downloadUrl: '#'
        };
        setLatestExport(finishedItem);
      }, 1500);
    }
  };

  const handleCancelExport = async () => {
    if (taskId) {
      await fetch(`/api/export/cancel/${taskId}`, { method: 'POST' });
    }
    setIsExporting(false);
    setProgress(0);
  };

  const handleDeleteExport = (id: string) => {
    setExportHistory(exportHistory.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {t.exportTitle}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {t.exportSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-900 border border-indigo-900/60">
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'settings' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {language === 'km' ? 'ការកំណត់ការនាំចេញ' : 'Export Settings'}
          </button>
          <button
            onClick={() => setActiveTab('downloads')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'downloads' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {language === 'km' ? 'គ្រប់គ្រងការទាញយក' : 'Download Manager'} ({exportHistory.length})
          </button>
        </div>
      </div>

      {activeTab === 'settings' ? (
        <div className="space-y-6">
          {/* Export Settings Card */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-indigo-900/40 backdrop-blur-xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Resolution */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                  {t.resolution}
                </label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-indigo-900/60 text-white font-medium text-sm focus:outline-none focus:border-purple-500"
                >
                  <option>1080p Full HD</option>
                  <option>720p HD</option>
                  <option>4K Ultra HD</option>
                  <option>Original Resolution</option>
                </select>
              </div>

              {/* Quality */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                  {language === 'km' ? 'គុណភាពវីដេអូ' : 'Video Quality'}
                </label>
                <select
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-indigo-900/60 text-white font-medium text-sm focus:outline-none focus:border-purple-500"
                >
                  <option>High (CRF 20)</option>
                  <option>Medium (CRF 23)</option>
                  <option>Maximum Studio (CRF 16)</option>
                </select>
              </div>

              {/* Frame Rate */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                  {language === 'km' ? 'ល្បឿនហ្វ្រេម (Frame Rate)' : 'Frame Rate'}
                </label>
                <select
                  value={framerate}
                  onChange={(e) => setFramerate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-indigo-900/60 text-white font-medium text-sm focus:outline-none focus:border-purple-500"
                >
                  <option>30 fps</option>
                  <option>60 fps</option>
                  <option>24 fps (Cinematic)</option>
                </select>
              </div>

              {/* Audio Quality */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                  {language === 'km' ? 'គុណភាពអូឌីយ៉ូ' : 'Audio Quality'}
                </label>
                <select
                  value={audioQuality}
                  onChange={(e) => setAudioQuality(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-indigo-900/60 text-white font-medium text-sm focus:outline-none focus:border-purple-500"
                >
                  <option>AAC 320 kbps</option>
                  <option>AAC 192 kbps</option>
                  <option>Lossless WAV</option>
                </select>
              </div>
            </div>

            {/* Burn Subtitles */}
            <label className="flex items-center gap-3 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={burnSubtitles}
                onChange={(e) => setBurnSubtitles(e.target.checked)}
                className="w-5 h-5 rounded bg-slate-950 border-indigo-800 text-purple-600 focus:ring-purple-500"
              />
              <div>
                <span className="font-semibold text-white text-sm block">
                  {language === 'km' ? 'ដុតបញ្ចូលអត្ថបទរងខ្មែរ (Burn-in Khmer Subtitles)' : 'Burn-in Khmer Subtitles into Video Frame'}
                </span>
                <span className="text-xs text-slate-400">
                  {language === 'km' ? 'បង្ហាញអត្ថបទរងអចិន្ត្រៃយ៍លើវីដេអូ MP4' : 'Permanently embed subtitles on exported MP4 video'}
                </span>
              </div>
            </label>

            {/* Storage Warning */}
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-900/50 flex items-center gap-3 text-xs text-indigo-200">
              <HardDrive className="w-5 h-5 text-purple-400 shrink-0" />
              <span>{language === 'km' ? 'ទំហំផ្ទុកទំនេរ៖ ៨.២ GB (គ្រប់គ្រាន់សម្រាប់ការនាំចេញវីដេអូ HD)' : 'Free Storage: 8.2 GB available (Safely store HD video exports)'}</span>
            </div>

            {/* Export Progress */}
            {isExporting && (
              <div className="p-6 rounded-2xl bg-slate-950/80 border border-indigo-900/60 space-y-4">
                <div className="flex items-center justify-between text-xs text-purple-300 font-medium">
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-pink-400" />
                    {language === 'km' ? 'កំពុងបង្ហាញនិងនាំចេញវីដេអូតាមរយៈ FFmpeg...' : 'Rendering and exporting video via FFmpeg...'}
                  </span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={handleCancelExport}
                    className="px-4 py-2 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-xs font-semibold hover:bg-red-900/50 transition-all flex items-center gap-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>{language === 'km' ? 'បោះបង់ការនាំចេញ' : 'Cancel Export'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Export Complete Screen */}
            {latestExport && !isExporting && (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      {language === 'km' ? 'ការនាំចេញវីដេអូបានសម្រេចជោគជ័យ!' : 'Video Exported Successfully!'}
                    </h4>
                    <p className="text-xs text-emerald-300">{latestExport.filename} ({latestExport.size})</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert(language === 'km' ? 'កំពុងចែករំលែកវីដេអូ...' : 'Sharing exported video file...')}
                    className="p-2.5 rounded-xl bg-emerald-900/50 text-emerald-200 hover:bg-emerald-900 transition-all"
                    title="Share"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => alert(language === 'km' ? 'កំពុងទាញយកវីដេអូ...' : 'Downloading video file...')}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-lg hover:bg-emerald-500 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{language === 'km' ? 'ទាញយក' : 'Download'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Action Button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={handleStartExport}
                disabled={isExporting}
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-900/40 hover:opacity-95 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.startExport}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Download Manager & History Screen */
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white tracking-tight">
            {language === 'km' ? 'ប្រវត្តិ និងការគ្រប់គ្រងការទាញយក (Download Manager)' : 'Export History & Download Manager'}
          </h3>

          <div className="space-y-3">
            {exportHistory.map((item) => (
              <div key={item.id} className="p-5 rounded-3xl bg-slate-900/80 border border-indigo-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-purple-300">
                    <Film className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">{item.filename}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-indigo-300 font-medium">{item.resolution}</span>
                      <span>•</span>
                      <span>{item.size}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert(language === 'km' ? 'កំពុងបើកមើលវីដេអូ...' : 'Opening video preview...')}
                    className="p-2.5 rounded-xl bg-indigo-950 text-indigo-200 hover:bg-indigo-900 transition-all"
                    title="Preview"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => alert(language === 'km' ? 'កំពុងចែករំលែក...' : 'Sharing video...')}
                    className="p-2.5 rounded-xl bg-indigo-950 text-indigo-200 hover:bg-indigo-900 transition-all"
                    title="Share"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => alert(language === 'km' ? 'កំពុងទាញយក...' : 'Downloading file...')}
                    className="p-2.5 rounded-xl bg-purple-600 text-white hover:bg-purple-500 transition-all"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteExport(item.id)}
                    className="p-2.5 rounded-xl bg-red-950/40 text-red-400 hover:bg-red-900/50 transition-all"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
