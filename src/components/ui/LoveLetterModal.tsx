import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Mail, Heart, Volume2, X, Sparkles } from 'lucide-react';

export const LoveLetterModal: React.FC = () => {
  const { activeModal, setActiveModal, cms } = useStore();
  const [isOpenEnvelope, setIsOpenEnvelope] = useState(false);

  if (activeModal !== 'love-letter') return null;

  const handleOpenEnvelope = () => {
    audioSynthesizer.playSparkle();
    audioSynthesizer.playPianoNote(440);
    setIsOpenEnvelope(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl pointer-events-auto text-gray-900 select-none"
      >
        {/* Close Modal Button */}
        <button
          onClick={() => {
            setActiveModal(null);
            setIsOpenEnvelope(false);
          }}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {!isOpenEnvelope ? (
          /* Realistic Envelope Sealed View */
          <motion.div
            initial={{ scale: 0.8, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            onClick={handleOpenEnvelope}
            className="group relative w-80 sm:w-[420px] h-56 sm:h-72 bg-gradient-to-tr from-amber-100 via-rose-50 to-pink-100 rounded-2xl border-2 border-amber-300 shadow-[0_20px_50px_rgba(255,105,180,0.4)] cursor-pointer flex flex-col items-center justify-center p-6 text-center hover:scale-105 transition-transform"
          >
            {/* Wax Seal Heart */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-red-600 to-rose-700 flex items-center justify-center shadow-lg border-2 border-yellow-300 animate-pulse mb-4">
              <Heart className="w-8 h-8 text-yellow-200 fill-yellow-200" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-rose-900">
              For Aditi's Eyes Only ❤️
            </h3>
            <p className="text-xs text-rose-700/80 font-handwriting text-lg mt-1">
              Click to unseal your birthday love letter...
            </p>

            <div className="absolute bottom-3 text-[10px] text-amber-800/60 uppercase font-mono tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-500" /> Sealed With Magic & Forever Love
            </div>
          </motion.div>
        ) : (
          /* Unfolded Parchment Letter View */
          <motion.div
            initial={{ scale: 0.7, rotateX: 90 }}
            animate={{ scale: 1, rotateX: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative w-full max-w-2xl bg-[#FFFDF7] p-8 sm:p-12 rounded-3xl border-4 border-amber-200 shadow-2xl overflow-y-auto max-h-[85vh] font-handwriting text-gray-900 text-xl sm:text-2xl leading-relaxed"
          >
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-amber-200/60 font-sans text-xs text-gray-500">
              <span className="flex items-center gap-1 font-bold text-rose-600">
                <Mail className="w-4 h-4" /> A Special Letter For Aditi
              </span>
              <button
                onClick={() => audioSynthesizer.playBirthdaySongMelody()}
                className="flex items-center gap-1 px-3 py-1 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-full font-sans text-[11px] font-bold"
              >
                <Volume2 className="w-3.5 h-3.5" /> Play Piano Melody
              </button>
            </div>

            <p className="whitespace-pre-line text-rose-950 font-bold tracking-wide">
              {cms.loveLetterText}
            </p>

            <div className="mt-8 text-right font-serif text-lg font-bold text-amber-900">
              Forever & Always Yours, ❤️
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
