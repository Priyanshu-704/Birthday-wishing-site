import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { useKonamiCode } from '../../hooks/useKonamiCode';
import { useDeviceShake } from '../../hooks/useDeviceShake';
import confetti from 'canvas-confetti';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Moon, Sparkles, X, Heart } from 'lucide-react';

export const EasterEggModal: React.FC = () => {
  const { activeModal, setActiveModal, unlockSurprise, setFairyMessage } = useStore();

  // Konami Code trigger (↑↑↓↓←→←→ba)
  useKonamiCode(() => {
    audioSynthesizer.playFireworks();
    confetti();
    unlockSurprise('konami-secret');
    setFairyMessage("🎮 KONAMI CODE UNLOCKED! Secret Developer Love Message Activated! 🚀");
    setActiveModal('secret-konami');
  });

  // Device Shake trigger
  useDeviceShake(() => {
    audioSynthesizer.playSparkle();
    confetti();
    setFairyMessage("📱 Device Shake Detected! Confetti Explosion Triggered! 🎉");
  });

  if (activeModal !== 'secret-moon' && activeModal !== 'secret-konami') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl text-white pointer-events-auto select-none"
      >
        <button
          onClick={() => setActiveModal(null)}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="max-w-md w-full bg-gray-900 border-2 border-yellow-300 p-8 rounded-3xl text-center space-y-4 shadow-2xl">
          <Moon className="w-12 h-12 text-yellow-300 mx-auto animate-pulse" />

          {activeModal === 'secret-moon' ? (
            <div>
              <h3 className="font-serif text-3xl font-bold text-yellow-300">
                Moon Easter Egg Unlocked! 🌙
              </h3>
              <p className="text-sm text-pink-200 mt-2 font-handwriting text-2xl leading-relaxed">
                "No matter how far we are, whenever you look at the moon, remember that I am looking at it too, wishing for your happiness." ❤️
              </p>
            </div>
          ) : (
            <div>
              <h3 className="font-serif text-3xl font-bold text-yellow-300">
                Secret Konami Code Activated! 🎮
              </h3>
              <p className="text-sm text-gray-200 mt-2 font-sans leading-relaxed">
                You found the gamer cheat code easter egg! You get infinite birthday hugs & endless happiness forever!
              </p>
            </div>
          )}

          <div className="pt-4">
            <button
              onClick={() => setActiveModal(null)}
              className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-bold text-xs hover:scale-105 transition-transform"
            >
              Close Secret Note ❤️
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
