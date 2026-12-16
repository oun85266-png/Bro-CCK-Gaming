import React, { useState } from 'react';
import { FolderClock, Play, Trash2, Download, Search, ArrowRight } from 'lucide-react';
import { LanguageCode, Project } from '../types';
import { translations } from '../translations';
import { mockProjects } from '../mockData';

interface ProjectHistoryProps {
  language: LanguageCode;
  onSelectProject: (proj: Project) => void;
}

export const ProjectHistory: React.FC<ProjectHistoryProps> = ({ language, onSelectProject }) => {
  const t = translations[language];
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sourceLanguage.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.targetLanguage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {t.historyTitle}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {t.historySubtitle}
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder={language === 'km' ? 'ស្វែងរកគម្រោង...' : 'Search projects...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-indigo-900/60 text-white text-xs focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="p-5 rounded-3xl bg-slate-900/80 border border-indigo-900/40 hover:border-purple-500/50 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-4">
              <div className="relative w-32 h-20 rounded-2xl overflow-hidden shrink-0 bg-slate-800">
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 rounded text-[9px] font-bold text-white">
                  {project.duration}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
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
                <h3 className="font-bold text-white text-base group-hover:text-purple-300 transition-colors mb-1">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{project.sourceLanguage}</span>
                  <span>→</span>
                  <span className="text-indigo-300 font-medium">{project.targetLanguage}</span>
                  <span>•</span>
                  <span>{project.subtitlesCount} {language === 'km' ? 'បន្ទាត់អត្ថបទរង' : 'subtitles'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  alert(language === 'km' ? 'កំពុងទាញយកគម្រោង...' : 'Downloading project archive...');
                }}
                className="p-2.5 rounded-xl bg-indigo-950 text-indigo-200 hover:bg-indigo-900 transition-all"
                title="Download"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={(e) => handleDelete(project.id, e)}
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
  );
};
