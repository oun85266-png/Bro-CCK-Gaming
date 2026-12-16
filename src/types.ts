export type NavigationTab = 
  | 'home' 
  | 'upload' 
  | 'translator' 
  | 'voice_studio' 
  | 'dubbing' 
  | 'subtitles' 
  | 'story_summarizer' 
  | 'batch_processing' 
  | 'export' 
  | 'history' 
  | 'settings';

export interface Project {
  id: string;
  title: string;
  thumbnailUrl: string;
  duration: string;
  sourceLanguage: string;
  targetLanguage: string;
  status: 'completed' | 'processing' | 'draft';
  updatedAt: string;
  videoUrl?: string;
  subtitlesCount: number;
}

export interface VoiceProfile {
  id: string;
  name: string;
  language: string;
  gender: 'male' | 'female' | 'neutral';
  previewUrl?: string;
  tags: string[];
  description: string;
}

export interface SubtitleItem {
  id: string;
  startTime: string;
  endTime: string;
  originalText: string;
  translatedText: string;
  speaker: string;
}

export type LanguageCode = 'en' | 'km';
