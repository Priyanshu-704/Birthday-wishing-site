import { create } from 'zustand';
import { CMSData, SceneState, Wish, MemoryItem, LoveStoryChapter, FutureDestination, GiftBoxItem } from '../types';

const INITIAL_WISHES: Wish[] = [
  {
    id: 'w-1',
    name: 'Mom & Dad',
    relation: 'Family',
    message: 'To our wonderful daughter Aditi, watching you grow into such an inspiring, kind, and brilliant soul has been our greatest joy. May your birthday be as magical as your heart! ❤️',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    date: 'August 3, 2026',
    likes: 42
  },
  {
    id: 'w-2',
    name: 'Aarav (Your Bestie)',
    relation: 'Best Friends',
    message: 'Happy Birthday Aditi! Thank you for always bringing endless laughter, crazy midnight conversations, and infinite positivity. Here is to another year of unforgettable adventures!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    date: 'August 3, 2026',
    likes: 38
  },
  {
    id: 'w-3',
    name: 'Ananya & Riya',
    relation: 'Friends',
    message: 'Happy Birthday queen! May your life be filled with sweet coffee, cozy rain showers, and non-stop travel. Stay as amazing and sparkling as you are!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    date: 'August 3, 2026',
    likes: 29
  },
  {
    id: 'w-4',
    name: 'Tech Team Friends',
    relation: 'Office',
    message: 'Happy Birthday Aditi! Working with you makes every project 100x more fun. May your code always compile on the first try!',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    date: 'August 3, 2026',
    likes: 24
  },
  {
    id: 'w-5',
    name: 'School Gang',
    relation: 'School',
    message: 'From sharing lunch boxes in 7th grade to celebrating another milestone birthday together! Happy Birthday Aditi, sending you huge hugs!',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    date: 'August 3, 2026',
    likes: 31
  }
];

for (let i = 6; i <= 105; i++) {
  const relations: ('Family' | 'Friends' | 'Best Friends' | 'Office' | 'School')[] = ['Family', 'Friends', 'Best Friends', 'Office', 'School'];
  const names = ['Siddharth', 'Pooja', 'Karan', 'Neha', 'Vikram', 'Meera', 'Rohan', 'Tanvi', 'Deepak', 'Sneha', 'Arjun', 'Divya'];
  const name = `${names[i % names.length]} #${i}`;
  const rel = relations[i % relations.length];
  INITIAL_WISHES.push({
    id: `w-${i}`,
    name,
    relation: rel,
    message: `Sending so much love and happiness to Aditi on your special day! Wish number #${i} comes with warm wishes for success, peace and endless smiles! ✨🎂`,
    avatarUrl: `https://picsum.photos/seed/wish${i}/200/200`,
    date: 'August 3, 2026',
    likes: Math.floor(Math.random() * 25) + 5
  });
}

const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'm-1',
    date: 'October 14, 2023',
    title: 'The Sunset by the Beach',
    location: 'Goa Coast',
    story: 'We sat near the shore watching the horizon turn gold and magenta. We spoke about our wild dreams, favorite songs, and promised to explore the world.',
    photos: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80'
    ],
    likes: 88
  },
  {
    id: 'm-2',
    date: 'December 31, 2024',
    title: 'New Year Stargazing Midnight',
    location: 'Himachal Hills',
    story: 'Wrapped in thick warm blankets under millions of sparkling stars, sipping hot chocolate while listening to gentle acoustic guitar strings as 12 AM struck.',
    photos: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80'
    ],
    likes: 124
  },
  {
    id: 'm-3',
    date: 'March 15, 2025',
    title: 'The Unexpected Rainy Day Coffee',
    location: 'Old Cafe Corner',
    story: 'When the rain caught us off guard, we ran into a tiny vintage cafe, shared warm cinnamon pastries, and giggled watching raindrops race down the glass window.',
    photos: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80'
    ],
    likes: 95
  }
];

const INITIAL_LOVE_STORY: LoveStoryChapter[] = [
  {
    id: 'ls-1',
    chapterNumber: 1,
    title: 'First Meeting',
    subtitle: 'Where it all started',
    dateStr: 'September 2022',
    description: 'A random chilly evening, a crowded room, and then our eyes met. One gentle smile changed everything.',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
    quote: '"Some people feel like sunshine from the very first hello."',
    bgGradient: 'from-pink-900/40 via-purple-900/30 to-black'
  },
  {
    id: 'ls-2',
    chapterNumber: 2,
    title: 'First Long Chat',
    subtitle: 'Losing track of time',
    dateStr: 'October 2022',
    description: 'What was supposed to be a 5-minute message turned into an 8-hour late night call talking about universe secrets, childhood memories, and favorite songs.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    quote: '"Time flies when soulmates talk."',
    bgGradient: 'from-purple-900/40 via-sky-900/30 to-black'
  },
  {
    id: 'ls-3',
    chapterNumber: 3,
    title: 'First Date',
    subtitle: 'Butterflies & Coffee',
    dateStr: 'November 2022',
    description: 'Walking under fairy lit trees, holding hands for the first time, and feeling like the rest of the world completely faded away.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    quote: '"Every moment with you feels effortless."',
    bgGradient: 'from-rose-900/40 via-pink-900/30 to-black'
  },
  {
    id: 'ls-4',
    chapterNumber: 4,
    title: 'Road Trips & Adventures',
    subtitle: 'Chasing Sunsets Together',
    dateStr: '2023 - 2024',
    description: 'From mountain peaks to beach waves, every journey became ten times more beautiful because we shared it together.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    quote: '"With you, every road leads to happiness."',
    bgGradient: 'from-amber-900/40 via-rose-900/30 to-black'
  },
  {
    id: 'ls-5',
    chapterNumber: 5,
    title: 'Dreams & Forever',
    subtitle: 'Building our future',
    dateStr: 'Today & Beyond',
    description: 'Looking into your eyes today, I know that my happiest places will always be wherever you are. Happy Birthday my love!',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80',
    quote: '"I love you more than words could ever express."',
    bgGradient: 'from-purple-900/40 via-pink-900/40 to-black'
  }
];

const INITIAL_DESTINATIONS: FutureDestination[] = [
  {
    id: 'd-1',
    name: 'Kyoto Cherry Blossom',
    country: 'Japan',
    latitude: 35.0116,
    longitude: 135.7681,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    dreamStory: 'Walking together under falling pink sakura petals in Kyoto old town.',
    targetYear: '2027'
  },
  {
    id: 'd-2',
    name: 'Northern Lights Aurora',
    country: 'Norway',
    latitude: 69.6492,
    longitude: 18.9553,
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80',
    dreamStory: 'Watching the dancing green aurora borealis lights from a glass igloo cabin.',
    targetYear: '2028'
  },
  {
    id: 'd-3',
    name: 'Santorini Sunset',
    country: 'Greece',
    latitude: 36.3932,
    longitude: 25.4615,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    dreamStory: 'White dome houses, blue oceans, and sipping wine at sunset cliff side.',
    targetYear: '2027'
  }
];

const INITIAL_GIFTS: GiftBoxItem[] = [
  {
    id: 'g-1',
    title: 'Golden Coupon: Unlimited Hugs & Coffee',
    type: 'coupon',
    content: 'Redeemable anytime 24/7! Entitles Aditi to warm coffee & non-stop hugs whenever needed.',
    code: 'HUG-COFFEE-2026',
    isOpened: false
  },
  {
    id: 'g-2',
    title: 'Secret Memories Photo Album',
    type: 'photo',
    content: 'A collection of your cutest candid smiles that brightened every dark day.',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
    isOpened: false
  },
  {
    id: 'g-3',
    title: 'Personalized Song Voice Note',
    type: 'audio',
    content: 'A sweet acoustic birthday melody recorded just for you!',
    isOpened: false
  },
  {
    id: 'g-4',
    title: 'Movie Night Wish Pass',
    type: 'coupon',
    content: 'You get full control of the TV remote, unlimited popcorn, and zero complaints for 3 full movies!',
    code: 'MOVIE-PASS-100',
    isOpened: false
  }
];

interface AppState {
  currentScene: SceneState;
  setScene: (scene: SceneState) => void;
  
  // CMS Data
  cms: CMSData;
  updateCMS: (data: Partial<CMSData>) => void;
  addWish: (wish: Omit<Wish, 'id' | 'date' | 'likes'>) => void;
  likeWish: (id: string) => void;
  likeMemory: (id: string) => void;

  // Candle & Cake State
  isCandleLit: boolean;
  setCandleLit: (lit: boolean) => void;
  isBlowing: boolean;
  setIsBlowing: (blowing: boolean) => void;
  isDarkRoom: boolean;
  setDarkRoom: (dark: boolean) => void;
  showFireworks: boolean;
  setShowFireworks: (show: boolean) => void;
  cakeCut: boolean;
  setCakeCut: (cut: boolean) => void;

  // Interactive Object States
  activeModal: string | null;
  setActiveModal: (modal: string | null) => void;
  selectedMemory: MemoryItem | null;
  setSelectedMemory: (mem: MemoryItem | null) => void;

  // Audio State
  isPlayingMusic: boolean;
  setIsPlayingMusic: (playing: boolean) => void;
  volume: number;
  setVolume: (vol: number) => void;

  // Easter Eggs & Mini Games
  unlockedSurprises: string[];
  unlockSurprise: (id: string) => void;
  gameScores: Record<string, number>;
  setGameScore: (gameId: string, score: number) => void;
  openGiftBox: (id: string) => void;

  // AI Assistant Fairy State
  fairyMessage: string;
  setFairyMessage: (msg: string) => void;
  showFairy: boolean;
  setShowFairy: (show: boolean) => void;

  // Admin CMS Modal & Auth
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isCmsAuthenticated: boolean;
  authenticateCms: (password: string) => boolean;
}

export const useStore = create<AppState>((set, get) => ({
  currentScene: 'home',
  setScene: (scene) => set({ currentScene: scene }),

  cms: {
    personName: 'Aditi',
    age: 22,
    birthDate: 'August 3, 2026',
    heroHeadline: 'Happy Birthday',
    heroSubheadline: 'Celebrating 22 Magical Years of Joy, Love & Bright Dreams! ✨',
    loveLetterText: `Dearest Aditi,\n\nHappy 22nd Birthday! Today is a celebration of the wonderful, bright, and beautiful soul that you are. Watching you bring joy to everyone around you is pure magic.\n\nMay this year bring you closer to all your dreams, fill your heart with peace, and wrap your days in happiness.\n\nThank you for being you. I love you! ❤️`,
    primaryColor: '#FFD1DC',
    secondaryColor: '#9370DB',
    adminPassword: 'aditi2026',
    wishes: INITIAL_WISHES,
    memories: INITIAL_MEMORIES,
    loveStory: INITIAL_LOVE_STORY,
    destinations: INITIAL_DESTINATIONS,
    giftBoxes: INITIAL_GIFTS
  },

  updateCMS: (data) => set((state) => ({ cms: { ...state.cms, ...data } })),
  
  addWish: (wishData) => set((state) => {
    const newWish: Wish = {
      ...wishData,
      id: `w-${Date.now()}`,
      date: 'Just now',
      likes: 1
    };
    return {
      cms: {
        ...state.cms,
        wishes: [newWish, ...state.cms.wishes]
      }
    };
  }),

  likeWish: (id) => set((state) => ({
    cms: {
      ...state.cms,
      wishes: state.cms.wishes.map((w) => w.id === id ? { ...w, likes: w.likes + 1 } : w)
    }
  })),

  likeMemory: (id) => set((state) => ({
    cms: {
      ...state.cms,
      memories: state.cms.memories.map((m) => m.id === id ? { ...m, likes: m.likes + 1 } : m)
    }
  })),

  isCandleLit: true,
  setCandleLit: (lit) => set({ isCandleLit: lit }),
  isBlowing: false,
  setIsBlowing: (blowing) => set({ isBlowing: blowing }),
  isDarkRoom: false,
  setDarkRoom: (dark) => set({ isDarkRoom: dark }),
  showFireworks: false,
  setShowFireworks: (show) => set({ showFireworks: show }),
  cakeCut: false,
  setCakeCut: (cut) => set({ cakeCut: cut }),

  activeModal: null,
  setActiveModal: (modal) => set({ activeModal: modal }),
  selectedMemory: null,
  setSelectedMemory: (mem) => set({ selectedMemory: mem }),

  isPlayingMusic: false,
  setIsPlayingMusic: (playing) => set({ isPlayingMusic: playing }),
  volume: 0.7,
  setVolume: (vol) => set({ volume: vol }),

  unlockedSurprises: [],
  unlockSurprise: (id) => set((state) => ({
    unlockedSurprises: state.unlockedSurprises.includes(id) ? state.unlockedSurprises : [...state.unlockedSurprises, id]
  })),

  gameScores: {},
  setGameScore: (gameId, score) => set((state) => ({
    gameScores: { ...state.gameScores, [gameId]: score }
  })),

  openGiftBox: (id) => set((state) => ({
    cms: {
      ...state.cms,
      giftBoxes: state.cms.giftBoxes.map((g) => g.id === id ? { ...g, isOpened: true } : g)
    }
  })),

  fairyMessage: "Hi Aditi! Welcome to your Birthday World! Click on the 3D Cake, Teddy, Balloons or explore pages below! ✨",
  setFairyMessage: (msg) => set({ fairyMessage: msg }),
  showFairy: true,
  setShowFairy: (show) => set({ showFairy: show }),

  isAdminOpen: false,
  setIsAdminOpen: (open) => set({ isAdminOpen: open }),
  isCmsAuthenticated: false,
  authenticateCms: (password) => {
    const currentPassword = get().cms.adminPassword;
    if (password === currentPassword) {
      set({ isCmsAuthenticated: true });
      return true;
    }
    return false;
  }
}));
