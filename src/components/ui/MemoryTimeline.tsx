import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Calendar, MapPin, Heart, Sparkles, Image as ImageIcon } from 'lucide-react';

export const MemoryTimeline: React.FC = () => {
  const { currentScene, cms, likeMemory, setSelectedMemory, setActiveModal } = useStore();

  if (currentScene !== 'timeline') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 pt-20 pb-44 px-4 sm:px-8 overflow-y-auto touch-pan-y pointer-events-auto text-white bg-[#0A0714]/95 backdrop-blur-2xl overscroll-contain"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-300 text-xs font-extrabold uppercase tracking-widest border border-pink-500/40 mb-3 shadow-lg">
            <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" /> Moments In Time
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-black text-white drop-shadow-[0_4px_20px_rgba(255,105,180,0.5)]">
            Memory Timeline
          </h2>
          <p className="text-pink-100/90 text-sm sm:text-base mt-2 font-sans font-medium">
            A journey through our most cherished days, laughter & golden adventures.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative border-l-2 border-pink-500 ml-4 sm:ml-32 pl-6 sm:pl-10 space-y-12 mb-16">
          {cms.memories.map((mem, index) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Glowing Node Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-pink-500 border-4 border-black group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(255,105,180,0.8)]" />

              {/* Date Badge */}
              <div className="sm:absolute sm:-left-36 sm:top-1 font-mono text-xs font-bold text-yellow-300 flex items-center gap-1.5 mb-2 sm:mb-0 bg-black/60 px-3 py-1 rounded-lg border border-yellow-300/30 w-fit">
                <Calendar className="w-4 h-4 text-yellow-300" />
                {mem.date}
              </div>

              {/* Memory Card Box */}
              <div className="p-6 rounded-2xl bg-[#140F2D]/95 backdrop-blur-xl border border-pink-500/30 hover:border-pink-400 transition-all shadow-2xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-yellow-300">
                    {mem.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-pink-200 bg-pink-950/80 px-3 py-1 rounded-full border border-pink-500/40 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-pink-400" />
                    {mem.location}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-100 font-sans leading-relaxed mb-4 font-normal">
                  {mem.story}
                </p>

                {/* Photo Previews */}
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {mem.photos.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${mem.title} ${i}`}
                      onClick={() => {
                        audioSynthesizer.playSparkle();
                        setSelectedMemory(mem);
                        setActiveModal('memory-detail');
                      }}
                      className="w-28 h-20 sm:w-36 sm:h-24 object-cover rounded-xl border border-pink-400/40 cursor-pointer hover:scale-105 transition-transform shadow-md"
                    />
                  ))}
                </div>

                {/* Action Bar */}
                <div className="flex justify-between items-center mt-4 border-t border-white/15 pt-3">
                  <button
                    onClick={() => {
                      audioSynthesizer.playSparkle();
                      setSelectedMemory(mem);
                      setActiveModal('memory-detail');
                    }}
                    className="flex items-center gap-1.5 text-xs text-yellow-300 hover:underline font-bold"
                  >
                    <ImageIcon className="w-4 h-4" /> Expand Photos
                  </button>

                  <button
                    onClick={() => {
                      audioSynthesizer.playSparkle();
                      likeMemory(mem.id);
                    }}
                    className="flex items-center gap-1.5 text-xs text-pink-300 hover:text-pink-200 font-bold px-3 py-1 rounded-lg bg-white/5"
                  >
                    <Heart className="w-4 h-4 fill-pink-500 text-pink-400" />
                    <span>{mem.likes} Hearts</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
