import React, { useState } from 'react';
import { Layers, Play, Pause, RotateCcw, Download, CheckCircle2, Trash2, Plus, Sparkles } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface BatchProcessingProps {
  language: LanguageCode;
}

interface BatchTask {
  id: string;
  title: string;
  targetLang: string;
  status: 'queued' | 'processing' | 'paused' | 'completed' | 'failed';
  progress: number;
}

export const BatchProcessing: React.FC<BatchProcessingProps> = ({ language }) => {
  const t = translations[language];
  const [tasks, setTasks] = useState<BatchTask[]>([
    { id: 'task-1', title: 'Tech Keynote Presentation 2026.mp4', targetLang: 'Khmer (Cambodia)', status: 'completed', progress: 100 },
    { id: 'task-2', title: 'Angkor Wat Heritage Doc.mp4', targetLang: 'English (US)', status: 'processing', progress: 65 },
    { id: 'task-3', title: 'Startup Product Pitch.mov', targetLang: 'Khmer (Cambodia)', status: 'queued', progress: 0 },
  ]);

  const handlePause = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'paused' ? 'processing' : 'paused' } : t));
  };

  const handleRetry = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'processing', progress: 10 } : t));
  };

  const handleDelete = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {language === 'km' ? 'ការដំណើរការជាបាច់ (Batch Processing Queue)' : 'Batch Processing Queue'}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {language === 'km' ? 'จัดการ និងតាមដានការបំលែងវីដេអូច្រើនក្នុងពេលដំណាលគ្នា' : 'Queue, monitor, and manage multiple video dubbing tasks in parallel'}
          </p>
        </div>

        <button
          onClick={() => {
            const newTask: BatchTask = {
              id: `task_${Date.now()}`,
              title: `New_Video_Project_${tasks.length + 1}.mp4`,
              targetLang: 'Khmer (Cambodia)',
              status: 'queued',
              progress: 0
            };
            setTasks([...tasks, newTask]);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'km' ? 'បន្ថែមគម្រោងក្នុងជួរ' : 'Add to Queue'}</span>
        </button>
      </div>

      {/* Tasks Queue List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="p-5 rounded-3xl bg-slate-900/80 border border-indigo-900/40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${
                  task.status === 'completed' ? 'bg-emerald-600/30 text-emerald-400 border border-emerald-500/40' :
                  task.status === 'processing' ? 'bg-purple-600/30 text-purple-400 border border-purple-500/40 animate-pulse' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{task.title}</h4>
                  <span className="text-xs text-indigo-300 font-medium">Target: {task.targetLang}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  task.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                  task.status === 'processing' ? 'bg-purple-500/20 text-purple-300' :
                  task.status === 'paused' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  {task.status}
                </span>

                {task.status === 'processing' && (
                  <button onClick={() => handlePause(task.id)} className="p-2 rounded-xl bg-slate-950 text-slate-300 hover:bg-slate-900 transition-all" title="Pause">
                    <Pause className="w-4 h-4" />
                  </button>
                )}
                {task.status === 'paused' && (
                  <button onClick={() => handlePause(task.id)} className="p-2 rounded-xl bg-slate-950 text-slate-300 hover:bg-slate-900 transition-all" title="Resume">
                    <Play className="w-4 h-4" />
                  </button>
                )}
                {task.status === 'failed' && (
                  <button onClick={() => handleRetry(task.id)} className="p-2 rounded-xl bg-slate-950 text-slate-300 hover:bg-slate-900 transition-all" title="Retry">
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                {task.status === 'completed' && (
                  <button onClick={() => alert('Downloading completed video...')} className="p-2 rounded-xl bg-emerald-950 text-emerald-300 hover:bg-emerald-900 transition-all" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                )}
                <button onClick={() => handleDelete(task.id)} className="p-2 rounded-xl bg-red-950/40 text-red-400 hover:bg-red-900/50 transition-all" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>Progress</span>
                <span>{task.progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    task.status === 'completed' ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                  }`}
                  style={{ width: `${task.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
