/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavigationTab, LanguageCode, Project } from './types';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { UploadVideo } from './components/UploadVideo';
import { VideoTranslator } from './components/VideoTranslator';
import { AiVoiceStudio } from './components/AiVoiceStudio';
import { AiDubbing } from './components/AiDubbing';
import { SubtitleEditor } from './components/SubtitleEditor';
import { AiStorySummarizer } from './components/AiStorySummarizer';
import { BatchProcessing } from './components/BatchProcessing';
import { ExportVideo } from './components/ExportVideo';
import { ProjectHistory } from './components/ProjectHistory';
import { Settings } from './components/Settings';
import { Phase1ChecklistModal } from './components/Phase1ChecklistModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('home');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const handleToggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'km' : 'en');
  };

  const handleSelectProject = (project: Project) => {
    setCurrentTab('dubbing');
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar 
        currentTab={currentTab} 
        onSelectTab={setCurrentTab} 
        language={language} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <Header 
          language={language} 
          onToggleLanguage={handleToggleLanguage} 
          onOpenChecklist={() => setIsChecklistOpen(true)} 
        />

        {/* Scrollable View Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8 scrollbar-thin scrollbar-thumb-indigo-900/50">
          {currentTab === 'home' && (
            <Dashboard 
              language={language} 
              onSelectTab={setCurrentTab} 
              onOpenChecklist={() => setIsChecklistOpen(true)} 
            />
          )}
          {currentTab === 'upload' && (
            <UploadVideo 
              language={language} 
              onProceedToTranslator={() => setCurrentTab('translator')} 
              onVideoSelected={(video) => console.log('Video selected:', video)}
            />
          )}
          {currentTab === 'translator' && (
            <VideoTranslator 
              language={language} 
              onProceedToVoiceStudio={() => setCurrentTab('voice_studio')} 
            />
          )}
          {currentTab === 'voice_studio' && (
            <AiVoiceStudio 
              language={language} 
              onProceedToDubbing={() => setCurrentTab('dubbing')} 
            />
          )}
          {currentTab === 'dubbing' && (
            <AiDubbing 
              language={language} 
              onProceedToSubtitles={() => setCurrentTab('subtitles')} 
            />
          )}
          {currentTab === 'subtitles' && (
            <SubtitleEditor 
              language={language} 
              onProceedToExport={() => setCurrentTab('export')} 
            />
          )}
          {currentTab === 'story_summarizer' && (
            <AiStorySummarizer 
              language={language} 
            />
          )}
          {currentTab === 'batch_processing' && (
            <BatchProcessing 
              language={language} 
            />
          )}
          {currentTab === 'export' && (
            <ExportVideo 
              language={language} 
            />
          )}
          {currentTab === 'history' && (
            <ProjectHistory 
              language={language} 
              onSelectProject={handleSelectProject} 
            />
          )}
          {currentTab === 'settings' && (
            <Settings 
              language={language} 
              onToggleLanguage={handleToggleLanguage} 
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation for Android & Web */}
      <BottomNav 
        currentTab={currentTab} 
        onSelectTab={setCurrentTab} 
        language={language} 
      />

      {/* Phase 1 Completion Checklist Modal */}
      <Phase1ChecklistModal 
        isOpen={isChecklistOpen} 
        onClose={() => setIsChecklistOpen(false)} 
        language={language} 
      />

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)} 
        language={language} 
      />
    </div>
  );
}
