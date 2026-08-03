export type RelationCategory = 'All' | 'Family' | 'Friends' | 'Best Friends' | 'Office' | 'School';

export interface Wish {
  id: string;
  name: string;
  relation: RelationCategory;
  message: string;
  avatarUrl?: string;
  mediaUrl?: string;
  mediaType?: 'photo' | 'video' | 'audio';
  date: string;
  likes: number;
}

export interface MemoryItem {
  id: string;
  date: string;
  title: string;
  location: string;
  story: string;
  photos: string[];
  videoUrl?: string;
  voiceUrl?: string;
  likes: number;
}

export interface LoveStoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  dateStr: string;
  description: string;
  image: string;
  quote?: string;
  bgGradient: string;
}

export interface FutureDestination {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  image: string;
  dreamStory: string;
  targetYear: string;
}

export interface GiftBoxItem {
  id: string;
  title: string;
  type: 'coupon' | 'photo' | 'letter' | 'video' | 'audio';
  content: string;
  imageUrl?: string;
  code?: string;
  isOpened: boolean;
}

export interface CMSData {
  personName: string;
  age: number;
  birthDate: string;
  heroHeadline: string;
  heroSubheadline: string;
  loveLetterText: string;
  primaryColor: string;
  secondaryColor: string;
  adminPassword: string;
  musicTrackUrl?: string;
  wishes: Wish[];
  memories: MemoryItem[];
  loveStory: LoveStoryChapter[];
  destinations: FutureDestination[];
  giftBoxes: GiftBoxItem[];
}

export type SceneState =
  | 'home'
  | 'room'
  | 'wishes'
  | 'timeline'
  | 'story'
  | 'gallery'
  | 'dreams'
  | 'ending';
