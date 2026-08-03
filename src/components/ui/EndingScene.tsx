import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Heart, Star } from 'lucide-react';

export const EndingScene: React.FC = () => {
  const { currentScene, setScene } = useStore();

  useEffect(() => {
    if (currentScene === 'ending') {
      audioSynthesizer.playPianoNote(329.63);
      setTimeout(() => {
        audioSynthesizer.playPianoNote(261.63);
      }, 1500);
    }
  }, [currentScene]);

  if (currentScene !== 'ending') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white p-6 text-center select-none pointer-events-auto"
      >
        {/* Shooting Star Animation */}
        <motion.div
          initial={{ x: -200, y: -200, opacity: 1 }}
          animate={{ x: window.innerWidth + 200, y: window.innerHeight + 200, opacity: 0 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          className="absolute w-2 h-2 bg-yellow-200 rounded-full shadow-[0_0_20px_10px_rgba(255,215,0,0.8)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="space-y-6 max-w-2xl"
        >
          <Star className="w-10 h-10 text-yellow-300 mx-auto animate-spin" />

          <h2 className="font-serif text-3xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-200 via-yellow-100 to-rose-300 leading-relaxed">
            "I hope every birthday of yours is spent with happiness."
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="pt-6 font-handwriting text-5xl sm:text-7xl text-rose-400 font-bold flex items-center justify-center gap-3"
          >
            <span>I love you</span>
            <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
            className="pt-10"
          >
            <button
              onClick={() => setScene('room')}
              className="px-6 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs font-bold text-gray-300 hover:text-white transition-all"
            >
              Revisit Birthday World 🎂
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
