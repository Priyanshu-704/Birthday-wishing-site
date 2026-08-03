import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import {
  Home,
  HeartHandshake,
  Clock,
  BookOpen,
  Image,
  Gamepad2,
  Globe,
  Gift,
  Mail,
  Star,
  Lock
} from 'lucide-react';

export const NavigationDock: React.FC = () => {
  const { currentScene, setScene, setActiveModal, setIsAdminOpen } = useStore();

  if (currentScene === 'home') return null;

  const navItems = [
    { id: 'room', label: '3D Room', icon: Home, type: 'scene' },
    { id: 'wishes', label: 'Wishes Wall', icon: HeartHandshake, type: 'scene' },
    { id: 'timeline', label: 'Timeline', icon: Clock, type: 'scene' },
    { id: 'story', label: 'Love Story', icon: BookOpen, type: 'scene' },
    { id: 'gallery', label: '3D Gallery', icon: Image, type: 'scene' },
    { id: 'games', label: 'Mini Games', icon: Gamepad2, type: 'modal', modalId: 'mini-games' },
    { id: 'dreams', label: 'Future Dreams', icon: Globe, type: 'scene' },
    { id: 'virtual-gifts', label: 'Gift Boxes', icon: Gift, type: 'modal', modalId: 'virtual-gifts' },
    { id: 'love-letter', label: 'Love Letter', icon: Mail, type: 'modal', modalId: 'love-letter' },
    { id: 'ending', label: 'Shooting Star', icon: Star, type: 'scene' },
    { id: 'admin', label: 'CMS (Locked)', icon: Lock, type: 'admin' },
  ];

  const handleClick = (item: typeof navItems[0]) => {
    audioSynthesizer.playSparkle();
    if (item.type === 'scene') {
      setScene(item.id as any);
    } else if (item.type === 'modal') {
      setActiveModal(item.modalId!);
    } else if (item.type === 'admin') {
      setIsAdminOpen(true);
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw] overflow-x-auto no-scrollbar py-2 px-3 pointer-events-auto">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-1 sm:gap-2 p-2 rounded-2xl bg-gray-900/90 backdrop-blur-2xl border border-pink-400/30 shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScene === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              title={item.label}
              className={`relative group flex flex-col items-center justify-center p-2.5 sm:px-3 sm:py-2 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg scale-105 font-bold'
                  : 'text-gray-300 hover:text-white hover:bg-white/15'
              }`}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-[10px] font-sans font-medium mt-1 whitespace-nowrap hidden sm:block">
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeDockIndicator"
                  className="absolute -bottom-1 w-2 h-1 bg-yellow-300 rounded-full"
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};
