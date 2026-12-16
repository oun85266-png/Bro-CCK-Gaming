import { Project, VoiceProfile, SubtitleItem } from './types';

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'AI Tech Revolution 2026 - Keynote',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    duration: '04:25',
    sourceLanguage: 'English (US)',
    targetLanguage: 'Khmer (Cambodia)',
    status: 'completed',
    updatedAt: '2026-12-15 14:30',
    subtitlesCount: 42
  },
  {
    id: 'proj-2',
    title: 'Angkor Wat Cultural Heritage Documentary',
    thumbnailUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
    duration: '12:10',
    sourceLanguage: 'Khmer (Cambodia)',
    targetLanguage: 'English (US)',
    status: 'processing',
    updatedAt: '2026-12-15 11:15',
    subtitlesCount: 96
  },
  {
    id: 'proj-3',
    title: 'Startup Pitch & Product Launch 2026',
    thumbnailUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
    duration: '02:45',
    sourceLanguage: 'English (US)',
    targetLanguage: 'Khmer (Cambodia)',
    status: 'draft',
    updatedAt: '2026-12-14 18:00',
    subtitlesCount: 18
  },
  {
    id: 'proj-4',
    title: 'Cambodian Culinary Masterclass Ep 1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    duration: '08:50',
    sourceLanguage: 'Khmer (Cambodia)',
    targetLanguage: 'English (US)',
    status: 'completed',
    updatedAt: '2026-12-13 09:20',
    subtitlesCount: 64
  }
];

export const mockVoices: VoiceProfile[] = [
  {
    id: 'voice-1',
    name: 'Sopheap (Warm Male)',
    language: 'Khmer (Cambodia)',
    gender: 'male',
    tags: ['Narration', 'Documentary', 'Deep Voice'],
    description: 'Professional resonant voice ideal for storytelling, history, and professional documentaries.'
  },
  {
    id: 'voice-2',
    name: 'Bopha (Professional Female)',
    language: 'Khmer (Cambodia)',
    gender: 'female',
    tags: ['Tech', 'News', 'Corporate'],
    description: 'Clear, articulate voice suited for tech tutorials, news broadcasting, and corporate presentations.'
  },
  {
    id: 'voice-3',
    name: 'Marcus (Cinematic English)',
    language: 'English (US)',
    gender: 'male',
    tags: ['Cinematic', 'Trailer', 'Deep'],
    description: 'Deep cinematic trailer voice with high emotional resonance and impact.'
  },
  {
    id: 'voice-4',
    name: 'Elena (Friendly Tech Voice)',
    language: 'English (US)',
    gender: 'female',
    tags: ['Casual', 'Podcast', 'Tutorial'],
    description: 'Warm and engaging American voice perfect for YouTube videos and educational content.'
  },
  {
    id: 'voice-5',
    name: 'Dara (Energetic Youth)',
    language: 'Khmer (Cambodia)',
    gender: 'male',
    tags: ['Vlog', 'Gaming', 'Upbeat'],
    description: 'Energetic young male voice tailored for vlogs, social media, and gaming channels.'
  }
];

export const mockSubtitles: SubtitleItem[] = [
  {
    id: 'sub-1',
    startTime: '00:01.200',
    endTime: '00:04.500',
    originalText: 'Welcome to the future of AI-powered video dubbing and translation.',
    translatedText: 'សូមស្វាគមន៍មកកាន់អនាគតនៃការបំលែងសំឡេងនិងបកប្រែវីដេអូដោយថាមពល AI ។',
    speaker: 'Speaker 1 (Marcus)'
  },
  {
    id: 'sub-2',
    startTime: '00:04.800',
    endTime: '00:08.100',
    originalText: 'MAO Studio allows creators to translate content into Khmer and English instantly.',
    translatedText: 'ស្ទូឌីយោ MAO អនុញ្ញាតឱ្យអ្នកបង្កើតមាតិកាបកប្រែទៅជាភាសាខ្មែរ និងអង់គ្លេសបានភ្លាមៗ។',
    speaker: 'Speaker 1 (Marcus)'
  },
  {
    id: 'sub-3',
    startTime: '00:08.500',
    endTime: '00:12.300',
    originalText: 'Neural lip-sync technology ensures natural facial movement and perfect timing.',
    translatedText: 'បច្ចេកវិទ្យាស៊ីសង្វាក់បបូរមាត់ neural ធានាការធ្វើចលនាផ្ទៃមុខធម្មជាតិនិងពេលវេលាល្អឥតខ្ចោះ។',
    speaker: 'Speaker 2 (Bopha)'
  }
];
