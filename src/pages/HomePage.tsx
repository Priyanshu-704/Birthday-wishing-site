import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { audioSynthesizer } from '../utils/audioSynthesizer';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Flame, Gift, ArrowRight } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { currentScene, setScene, cms, setFairyMessage } = useStore();

  useEffect(() => {
    if (currentScene === 'home') {
      // Trigger festive birthday crackers burst on first load!
      audioSynthesizer.playSparkle();
      audioSynthesizer.playFireworks();

      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min;
      }

      const interval: any = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [currentScene]);

  if (currentScene !== 'home') return null;

  const handleEnterWorld = () => {
    audioSynthesizer.playSparkle();
    audioSynthesizer.startDreamyAmbient();
    setScene('room');
    setFairyMessage("Welcome to the 3D Birthday Room! Blow out the candles or click on Teddy & Cake! 🎂");
  };

  const nameLetters = cms.personName.split('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 flex flex-col items-center justify-center pointer-events-auto text-white px-4 text-center select-none bg-gradient-to-b from-[#0F0C1B] via-[#1A0B2E] to-[#0F0C1B]"
    >
      {/* Dynamic Aurora Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-600/20 via-purple-600/20 to-yellow-500/20 blur-3xl animate-aurora opacity-80" />

      {/* Floating Sparkles & Fireworks Indicator */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-wrap items-center justify-center gap-2 mb-6"
      >
        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-pink-300/40 text-pink-200 text-xs sm:text-sm font-semibold tracking-widest uppercase shadow-2xl">
          <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" /> Festive Birthday Celebration 🎇
        </span>

        {/* Age Highlight Badge */}
        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-amber-600 text-white text-xs sm:text-sm font-bold shadow-lg border border-yellow-300/50">
          <Flame className="w-4 h-4 text-yellow-200 animate-bounce" /> Turning {cms.age} Years Young! 🎂
        </span>
      </motion.div>

      {/* Animated Name Letters */}
      <div className="relative z-10 flex justify-center items-center gap-1 sm:gap-3 mb-4">
        {nameLetters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.1, type: 'spring' }}
            className="font-serif text-6xl sm:text-8xl md:text-9xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white via-pink-100 to-yellow-300 drop-shadow-[0_10px_35px_rgba(255,105,180,0.8)]"
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 font-handwriting text-3xl sm:text-5xl text-yellow-300 font-bold mb-4 drop-shadow-md"
      >
        "Happy Birthday My Dear Love!" ❤️
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 max-w-xl text-base sm:text-lg text-pink-200 font-sans font-light leading-relaxed mb-8 px-4"
      >
        {cms.heroSubheadline}
      </motion.p>

      {/* Enter Birthday World Button */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring' }}
        className="relative z-10"
      >
        <button
          onClick={handleEnterWorld}
          className="group relative inline-flex items-center gap-4 px-10 py-5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-xl shadow-[0_0_50px_rgba(255,105,180,0.8)] hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white/40"
        >
          <Gift className="w-6 h-6 text-yellow-300 animate-bounce" />
          <span>Enter Birthday World</span>
          <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-pink-400 via-purple-500 to-yellow-300 blur-xl opacity-60 group-hover:opacity-100 transition-opacity -z-10 animate-pulse" />
        </button>
      </motion.div>
    </motion.div>
  );
};
