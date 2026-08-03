import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Sparkles, X, Wand2, Gift, Star, Moon, HelpCircle } from 'lucide-react';

export const AiFairyAssistant: React.FC = () => {
  const { fairyMessage, showFairy, setShowFairy, setActiveModal, setScene } = useStore();
  const [showSurpriseGuide, setShowSurpriseGuide] = useState(false);

  if (!showFairy) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="fixed top-3 right-3 sm:top-6 sm:right-6 z-40 max-w-[240px] sm:max-w-xs pointer-events-auto select-none"
      >
        <div className="relative flex flex-col gap-2 bg-gray-900/90 backdrop-blur-2xl border border-pink-400/40 p-3.5 sm:p-4 rounded-3xl shadow-[0_10px_30px_rgba(255,105,180,0.4)] text-white">
          {/* Close button */}
          <button
            onClick={() => setShowFairy(false)}
            className="absolute -top-2 -right-2 p-1 bg-gray-800 rounded-full text-gray-300 hover:text-white border border-white/20"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-start gap-2.5">
            {/* Glowing Fairy Avatar */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              onClick={() => {
                audioSynthesizer.playSparkle();
                setShowSurpriseGuide(!showSurpriseGuide);
              }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-pink-400 via-purple-500 to-yellow-300 flex items-center justify-center text-xl shadow-lg border-2 border-white/60 shrink-0 cursor-pointer"
              title="Click Luna for Easter Egg Guide!"
            >
              🧚‍♀️
            </motion.div>

            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-[11px] font-bold text-yellow-300">
                  <Wand2 className="w-3.5 h-3.5 text-pink-300 animate-spin" /> Luna Fairy Guide
                </span>
                <button
                  onClick={() => setShowSurpriseGuide(!showSurpriseGuide)}
                  className="text-[10px] text-pink-300 hover:underline font-bold flex items-center gap-0.5"
                >
                  <HelpCircle className="w-3 h-3" /> Surprises
                </button>
              </div>

              <p className="text-xs text-gray-100 font-sans leading-relaxed">
                {fairyMessage}
              </p>
            </div>
          </div>

          {/* Quick Surprises Guide Drawer */}
          {showSurpriseGuide && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-2 pt-2 border-t border-white/15 space-y-1.5 text-xs"
            >
              <div className="font-bold text-yellow-300 text-[11px]">✨ How to Access All Surprises:</div>

              <button
                onClick={() => {
                  audioSynthesizer.playSparkle();
                  setActiveModal('virtual-gifts');
                  setShowSurpriseGuide(false);
                }}
                className="w-full flex items-center gap-2 p-1.5 bg-pink-950/60 hover:bg-pink-900 rounded-xl text-left border border-pink-400/30"
              >
                <Gift className="w-3.5 h-3.5 text-pink-400" />
                <span>Open Virtual Gift Boxes 🎁</span>
              </button>

              <button
                onClick={() => {
                  audioSynthesizer.playSparkle();
                  setScene('ending');
                  setShowSurpriseGuide(false);
                }}
                className="w-full flex items-center gap-2 p-1.5 bg-purple-950/60 hover:bg-purple-900 rounded-xl text-left border border-purple-400/30"
              >
                <Star className="w-3.5 h-3.5 text-yellow-300" />
                <span>Shooting Star Ending 🌠</span>
              </button>

              <button
                onClick={() => {
                  audioSynthesizer.playSparkle();
                  setActiveModal('secret-moon');
                  setShowSurpriseGuide(false);
                }}
                className="w-full flex items-center gap-2 p-1.5 bg-blue-950/60 hover:bg-blue-900 rounded-xl text-left border border-blue-400/30"
              >
                <Moon className="w-3.5 h-3.5 text-yellow-200" />
                <span>Moon 5-Clicks Easter Egg 🌙</span>
              </button>

              <div className="text-[10px] text-gray-300 italic pt-1">
                💡 Tip: Press ↑↑↓↓←→←→ba on keyboard for Konami Cheat!
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
