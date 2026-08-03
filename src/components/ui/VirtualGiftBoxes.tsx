import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import confetti from 'canvas-confetti';
import { Gift, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { GiftBoxItem } from '../../types';

export const VirtualGiftBoxes: React.FC = () => {
  const { activeModal, setActiveModal, cms, openGiftBox, setFairyMessage } = useStore();
  const [selectedGift, setSelectedGift] = useState<GiftBoxItem | null>(null);

  if (activeModal !== 'virtual-gifts') return null;

  const handleOpenBox = (gift: GiftBoxItem) => {
    audioSynthesizer.playSparkle();
    audioSynthesizer.playPop();
    confetti();
    openGiftBox(gift.id);
    setSelectedGift(gift);
    setFairyMessage(`Unwrapped Gift Box: ${gift.title}! 🎁`);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl pointer-events-auto text-white"
      >
        <button
          onClick={() => {
            setActiveModal(null);
            setSelectedGift(null);
          }}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="max-w-3xl w-full bg-gray-900/90 border border-pink-400/40 p-6 sm:p-8 rounded-3xl shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
            <Gift className="w-7 h-7 text-pink-400 animate-bounce" />
            <div>
              <h3 className="font-serif text-2xl font-bold text-yellow-300">Aditi's Virtual Gift Boxes</h3>
              <p className="text-xs text-gray-300">Click on any gift box to unwrap coupons, photos & audio surprises!</p>
            </div>
          </div>

          {/* Gift Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {cms.giftBoxes.map((gift) => (
              <motion.div
                key={gift.id}
                whileHover={{ scale: 1.03 }}
                onClick={() => handleOpenBox(gift)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                  gift.isOpened
                    ? 'bg-pink-950/40 border-pink-500/50 shadow-md'
                    : 'bg-white/10 border-white/20 hover:border-yellow-300 shadow-xl'
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg shrink-0">
                  {gift.isOpened ? '🎁' : '📦'}
                </div>

                <div className="flex-1">
                  <h4 className="font-bold text-sm text-yellow-200">{gift.title}</h4>
                  <span className="text-[10px] text-gray-300 flex items-center gap-1 mt-1">
                    {gift.isOpened ? (
                      <span className="text-green-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Opened
                      </span>
                    ) : (
                      'Click to Unwrap Gift'
                    )}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Unwrapped Gift Modal Card */}
          {selectedGift && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-5 rounded-2xl bg-pink-900/60 border-2 border-yellow-300 text-center space-y-3"
            >
              <h4 className="text-xl font-bold text-yellow-300 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-300" /> {selectedGift.title}
              </h4>
              <p className="text-sm text-gray-100 font-sans">{selectedGift.content}</p>

              {selectedGift.code && (
                <div className="inline-block font-mono text-xs font-bold text-yellow-300 bg-black/60 px-4 py-1.5 rounded-lg border border-yellow-300/40">
                  COUPON CODE: {selectedGift.code}
                </div>
              )}

              {selectedGift.imageUrl && (
                <img
                  src={selectedGift.imageUrl}
                  alt=""
                  className="w-full h-40 object-cover rounded-xl mt-2 border border-white/20"
                />
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
