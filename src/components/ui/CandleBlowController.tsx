import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { useMicBlow } from '../../hooks/useMicBlow';
import { Mic, MicOff, Wind, Flame } from 'lucide-react';

export const CandleBlowController: React.FC = () => {
  const { currentScene, isCandleLit, isBlowing } = useStore();
  const { hasMicPermission, micVolume, startMicListening, triggerCandleExtinguish } = useMicBlow();

  if (currentScene !== 'room') return null;

  return (
    <div className="fixed top-16 sm:top-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-auto w-[92vw] max-w-sm">
      {isCandleLit ? (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col items-center gap-3 bg-white/10 backdrop-blur-md border border-pink-400/40 p-3 sm:px-6 sm:py-3 rounded-2xl shadow-2xl text-white w-full text-center"
        >
          <div className="flex items-center gap-2 font-serif text-sm sm:text-base font-bold text-yellow-300">
            <Flame className="w-5 h-5 text-orange-400 animate-bounce" />
            Make a Wish & Blow out the Candles!
          </div>

          {/* Microphone Volume Meter */}
          {hasMicPermission && (
            <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden border border-white/10">
              <div
                className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 h-full transition-all duration-75"
                style={{ width: `${micVolume}%` }}
              />
            </div>
          )}

          <div className="flex gap-2 items-center">
            {hasMicPermission === null ? (
              <button
                onClick={startMicListening}
                className="flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-bold transition-all shadow-md"
              >
                <Mic className="w-4 h-4" /> Enable Mic Blow
              </button>
            ) : hasMicPermission ? (
              <div className="flex items-center gap-1.5 text-xs text-green-300 font-mono bg-green-950/60 px-3 py-1.5 rounded-lg border border-green-500/40">
                <Mic className="w-4 h-4 text-green-400 animate-pulse" /> Mic Active: Blow now!
              </div>
            ) : (
              <div className="flex items-center gap-1 text-xs text-red-300 font-mono">
                <MicOff className="w-4 h-4 text-red-400" /> Mic Off
              </div>
            )}

            {/* Instant Fallback Blow Button */}
            <button
              onClick={triggerCandleExtinguish}
              disabled={isBlowing}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg hover:scale-105 active:scale-95"
            >
              <Wind className="w-4 h-4" /> Blow Candles
            </button>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
};
