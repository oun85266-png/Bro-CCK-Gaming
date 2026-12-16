import React from 'react';
import { 
  Sparkles, 
  Upload, 
  Languages, 
  Mic2, 
  Film, 
  FileText, 
  Download, 
  FolderClock, 
  Clock, 
  Play, 
  CheckCircle2, 
  ArrowRight,
  Video,
  Globe2
} from 'lucide-react';
import { NavigationTab, LanguageCode, Project } from '../types';
import { translations } from '../translations';
import { mockProjects } from '../mockData';

interface DashboardProps {
  language: LanguageCode;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenChecklist: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ language, onSelectTab, onOpenChecklist }) => {
  const t = translations[language];

  const quickModules = [
    { id: 'upload' as NavigationTab, title: t.upload, desc: language === 'km' ? 'ផ្ទុកវីដេអូ ឬជ្រើសរើសវីដេអូគំរូ' : 'Upload or select demo video', icon: <Upload className="w-6 h-6 text-pink-400" />, color: 'from-pink-900/40 to-purple-900/40 border-pink-500/30' },
    { id: 'translator' as NavigationTab, title: t.translator, desc: language === 'km' ? 'បកប្រែវីដេអូនិងស្គាល់អ្នកនិយាយ' : 'Auto transcribe & translate', icon: <Languages className="w-6 h-6 text-indigo-400" />, color: 'from-indigo-900/40 to-blue-900/40 border-indigo-500/30' },
    { id: 'voice_studio' as NavigationTab, title: t.voice_studio, desc: language === 'km' ? 'ស្ទូឌីយោសំឡេង AI និងកោសិកា' : 'Custom AI voices & cloning', icon: <Mic2 className="w-6 h-6 text-purple-400" />, color: 'from-purple-900/40 to-pink-900/40 border-purple-500/30' },
    { id: 'dubbing' as NavigationTab, title: t.dubbing, desc: language === 'km' ? 'កាលវិភាគបំលែងសំឡេង & Lip-Sync' : 'Audio waveform & lip-sync', icon: <Film className="w-6 h-6 text-emerald-400" />, color: 'from-emerald-900/40 to-teal-900/40 border-emerald-500/30' },
    { id: 'subtitles' as NavigationTab, title: t.subtitles, desc: language === 'km' ? 'កែសម្រួលអត្ថបទរង SRT' : 'Edit timestamps & subtitles', icon: <FileText className="w-6 h-6 text-amber-400" />, color: 'from-amber-900/40 to-orange-900/40 border-amber-500/30' },
    { id: 'export' as NavigationTab, title: t.export, desc: language === 'km' ? 'នាំចេញវីដេអូកម្រិតខ្ពស់ HD/4K' : 'Render & export final video', icon: <Download className="w-6 h-6 text-cyan-400" />, color: 'from-cyan-900/40 to-blue-900/40 border-cyan-500/30' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 p-6 md:p-10 border border-indigo-800/50 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-40 top-0 w-60 h-60 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            {t.phase1Title}
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            {t.welcome}
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            {language === 'km' 
              ? 'ស្ទូឌីយោបំលែងសំឡេងវីដេអូកម្រិតខ្ពស់ដោយប្រើប្រាស់បច្ចេកវិទ្យា AI ដ៏ទំនើបគាំទ្រភាសាខ្មែរ និងអង់គ្លេសយ៉ាងរលូន។' 
              : 'Professional AI-powered video dubbing and voice translation studio with seamless Khmer & English localization.'}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onSelectTab('upload')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
            >
              <Upload className="w-4 h-4" />
              {t.startNewProject}
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              onClick={onOpenChecklist}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/80 border border-indigo-500/40 text-purple-200 font-semibold text-sm hover:bg-slate-900 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {t.phase1Checklist}
            </button>
          </div>
        </div>
      </div>

      {/* Beginner Guide Banner (Requested by user) */}
      <div className="rounded-2xl bg-gradient-to-r from-purple-950/60 to-indigo-950/60 p-6 border border-purple-500/30">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center shrink-0 text-purple-300">
            <Globe2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1">
              {t.beginnerGuideTitle}
            </h3>
            <p className="text-xs md:text-sm text-slate-300 mb-4 leading-relaxed">
              {t.beginnerGuideDesc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-900/40 text-xs">
                <span className="font-bold text-purple-400 block mb-1">1. {language === 'km' ? 'ផ្ទុកវីដេអូ' : 'Upload Video'}</span>
                <span className="text-slate-400">{language === 'km' ? 'ជ្រើសរើសវីដេអូ ឬវីដេអូគំរូ' : 'Select video or sample file'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-900/40 text-xs">
                <span className="font-bold text-indigo-400 block mb-1">2. {language === 'km' ? 'ជ្រើសរើសភាសា' : 'Choose Language'}</span>
                <span className="text-slate-400">{language === 'km' ? 'បម្លែងពីអង់គ្លេសទៅខ្មែរ ឬច្រាសមកវិញ' : 'English to Khmer or vice-versa'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-900/40 text-xs">
                <span className="font-bold text-pink-400 block mb-1">3. {language === 'km' ? 'បំលែង & នាំចេញ' : 'Dub & Export'}</span>
                <span className="text-slate-400">{language === 'km' ? 'បង្កើតសំឡេង AI និងនាំចេញវីដេអូ HD' : 'Generate voice & export HD video'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-900/40 backdrop-blur-md">
          <div className="flex items-center justify-between text-indigo-400 mb-2">
            <span className="text-xs font-semibold uppercase">{t.totalProjects}</span>
            <FolderClock className="w-4 h-4" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-white">12</div>
          <span className="text-[11px] text-emerald-400 font-medium">+3 {language === 'km' ? 'សប្តាហ៍នេះ' : 'this week'}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-900/40 backdrop-blur-md">
          <div className="flex items-center justify-between text-purple-400 mb-2">
            <span className="text-xs font-semibold uppercase">{t.hoursDubbed}</span>
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-white">48.5 hrs</div>
          <span className="text-[11px] text-purple-300 font-medium">{language === 'km' ? 'គុណភាពខ្ពស់' : 'Studio Quality'}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-900/40 backdrop-blur-md">
          <div className="flex items-center justify-between text-pink-400 mb-2">
            <span className="text-xs font-semibold uppercase">{t.aiVoices}</span>
            <Mic2 className="w-4 h-4" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-white">24</div>
          <span className="text-[11px] text-pink-300 font-medium">{language === 'km' ? 'ខ្មែរ និងអង់គ្លេស' : 'Khmer & English'}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-900/40 backdrop-blur-md">
          <div className="flex items-center justify-between text-emerald-400 mb-2">
            <span className="text-xs font-semibold uppercase">{t.activeLanguages}</span>
            <Languages className="w-4 h-4" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-white">8</div>
          <span className="text-[11px] text-emerald-300 font-medium">{language === 'km' ? 'គាំទ្រទូទាំងពិភពលោក' : 'Global Ready'}</span>
        </div>
      </div>

      {/* Quick Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white tracking-tight">
            {t.quickActions}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickModules.map((mod) => (
            <button
              key={mod.id}
              onClick={() => onSelectTab(mod.id)}
              className={`p-5 rounded-2xl bg-gradient-to-br ${mod.color} border text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-xl group`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900/80 flex items-center justify-center shadow-md">
                  {mod.icon}
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-bold text-white text-base mb-1 group-hover:text-purple-300 transition-colors">
                {mod.title}
              </h4>
              <p className="text-xs text-slate-300">
                {mod.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white tracking-tight">
            {t.recentProjects}
          </h3>
          <button
            onClick={() => onSelectTab('history')}
            className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1"
          >
            {t.viewAll} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockProjects.map((project: Project) => (
            <div
              key={project.id}
              onClick={() => onSelectTab('dubbing')}
              className="p-4 rounded-2xl bg-slate-900/70 border border-indigo-900/40 hover:border-purple-500/50 transition-all cursor-pointer flex gap-4 group"
            >
              <div className="relative w-28 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-800">
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 rounded text-[9px] font-bold text-white">
                  {project.duration}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    project.status === 'completed' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : project.status === 'processing'
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-slate-700/50 text-slate-300'
                  }`}>
                    {project.status === 'completed' ? t.completed : project.status === 'processing' ? t.processing : t.draft}
                  </span>
                  <span className="text-[10px] text-slate-400">{project.updatedAt}</span>
                </div>
                <h4 className="font-semibold text-white text-sm truncate mb-1 group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{project.sourceLanguage}</span>
                  <span>→</span>
                  <span className="text-indigo-300 font-medium">{project.targetLanguage}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
