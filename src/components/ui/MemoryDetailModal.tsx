import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { X, Calendar, MapPin, Heart, ZoomIn, ZoomOut } from 'lucide-react';

export const MemoryDetailModal: React.FC = () => {
  const { activeModal, setActiveModal, selectedMemory, likeMemory } = useStore();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (activeModal !== 'memory-detail' || !selectedMemory) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl pointer-events-auto text-white"
      >
        <button
          onClick={() => {
            setActiveModal(null);
            setZoomLevel(1);
          }}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="max-w-4xl w-full flex flex-col md:flex-row gap-6 bg-gray-900/80 border border-white/20 p-6 rounded-3xl shadow-2xl overflow-hidden">
          {/* Main Photo Preview with Zoom */}
          <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-black/60 rounded-2xl min-h-[300px]">
            <motion.img
              src={selectedMemory.photos[activePhotoIdx] || selectedMemory.photos[0]}
              alt={selectedMemory.title}
              style={{ scale: zoomLevel }}
              transition={{ type: 'spring' }}
              className="max-h-[60vh] object-contain rounded-xl select-none"
            />

            {/* Zoom Controls */}
            <div className="absolute bottom-3 right-3 flex gap-2 bg-black/60 p-1.5 rounded-xl border border-white/20">
              <button
                onClick={() => setZoomLevel((prev) => Math.min(2.5, prev + 0.25))}
                className="p-1.5 hover:bg-white/20 rounded-lg text-white"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel((prev) => Math.max(1, prev - 0.25))}
                className="p-1.5 hover:bg-white/20 rounded-lg text-white"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail selector if multiple photos */}
            {selectedMemory.photos.length > 1 && (
              <div className="absolute bottom-3 left-3 flex gap-2 overflow-x-auto max-w-[60%]">
                {selectedMemory.photos.map((p, i) => (
                  <img
                    key={i}
                    src={p}
                    alt=""
                    onClick={() => setActivePhotoIdx(i)}
                    className={`w-10 h-10 object-cover rounded-lg border-2 cursor-pointer ${
                      activePhotoIdx === i ? 'border-pink-500 scale-105' : 'border-transparent opacity-60'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Details & Info Sidebar */}
          <div className="w-full md:w-80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-pink-300 mb-1">
                <Calendar className="w-4 h-4 text-yellow-300" />
                {selectedMemory.date}
              </div>

              <h3 className="font-serif text-2xl font-bold text-yellow-300 mb-2">
                {selectedMemory.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-gray-300 mb-4 bg-white/10 px-3 py-1 rounded-full w-fit">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                {selectedMemory.location}
              </div>

              <p className="text-xs sm:text-sm text-gray-200 font-sans leading-relaxed">
                {selectedMemory.story}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-between items-center">
              <button
                onClick={() => {
                  audioSynthesizer.playSparkle();
                  likeMemory(selectedMemory.id);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-pink-600/80 hover:bg-pink-500 rounded-xl text-xs font-bold transition-all shadow-lg"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{selectedMemory.likes} Hearts</span>
              </button>

              <button
                onClick={() => setActiveModal(null)}
                className="text-xs text-gray-400 hover:text-white underline"
              >
                Back to Memory Wall
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
