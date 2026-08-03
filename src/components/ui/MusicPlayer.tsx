import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Play, Pause, Volume2, VolumeX, Music, FileText, X } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const { currentScene, isPlayingMusic, setIsPlayingMusic, volume, setVolume } = useStore();
  const [showLyrics, setShowLyrics] = useState(false);



  const togglePlay = () => {
    if (isPlayingMusic) {
      audioSynthesizer.stopDreamyAmbient();
      setIsPlayingMusic(false);
    } else {
      audioSynthesizer.startDreamyAmbient();
      setIsPlayingMusic(true);
    }
  };

  return (
    <>
      <div className="fixed top-3 left-3 sm:top-6 sm:left-6 z-40 pointer-events-auto select-none">
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2.5 rounded-full shadow-2xl text-white">
          <button
            onClick={togglePlay}
            className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white hover:scale-105 transition-transform"
          >
            {isPlayingMusic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <div className="hidden sm:block">
            <h4 className="text-xs font-bold text-yellow-300">Dreamy Birthday Piano</h4>
            <p className="text-[10px] text-pink-200/80 font-sans">Acoustic Dreamscape</p>
          </div>

          {/* Equalizer Visualizer Bars */}
          {isPlayingMusic && (
            <div className="flex items-end gap-0.5 h-4 px-1">
              <span className="w-1 bg-yellow-300 rounded-full animate-bounce h-full" />
              <span className="w-1 bg-pink-400 rounded-full animate-bounce h-2/3 delay-100" />
              <span className="w-1 bg-purple-400 rounded-full animate-bounce h-4/5 delay-200" />
            </div>
          )}

          <button
            onClick={() => setShowLyrics(true)}
            className="p-1.5 hover:bg-white/15 rounded-lg text-gray-300 hover:text-white transition-colors"
            title="View Song Lyrics"
          >
            <FileText className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lyrics Modal */}
      <AnimatePresence>
        {showLyrics && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl text-white pointer-events-auto"
          >
            <div className="max-w-md w-full bg-gray-900 border border-pink-400/40 p-6 rounded-3xl relative text-center">
              <button
                onClick={() => setShowLyrics(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <Music className="w-8 h-8 text-pink-400 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-yellow-300 mb-4 font-serif">
                Happy Birthday Song Lyrics ❤️
              </h3>

              <div className="space-y-3 font-handwriting text-2xl text-pink-100 leading-relaxed italic">
                <p>Happy birthday to you...</p>
                <p>Happy birthday to you...</p>
                <p className="text-yellow-300 font-bold">Happy birthday dear Aditi!</p>
                <p>Happy birthday to you!</p>
                <p className="text-lg font-sans text-gray-300 mt-4 not-italic">
                  May your year be filled with golden dreams & infinite joy! ✨
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
