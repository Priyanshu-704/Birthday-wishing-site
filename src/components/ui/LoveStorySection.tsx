import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Heart, Sparkles, Quote, ChevronDown } from 'lucide-react';

export const LoveStorySection: React.FC = () => {
  const { currentScene, cms } = useStore();

  if (currentScene !== 'story') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 overflow-y-auto snap-y snap-mandatory no-scrollbar pointer-events-auto text-white bg-black/75 backdrop-blur-xl"
    >
      {cms.loveStory.map((chapter) => (
        <section
          key={chapter.id}
          className={`relative min-h-screen w-full snap-start flex flex-col justify-center items-center px-6 py-20 bg-gradient-to-b ${chapter.bgGradient}`}
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image Card with Floating Glow */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative group rounded-3xl overflow-hidden shadow-2xl border border-pink-400/40"
            >
              <img
                src={chapter.image}
                alt={chapter.title}
                className="w-full h-80 sm:h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-xs font-mono font-bold text-yellow-300 bg-black/60 px-3 py-1 rounded-full border border-yellow-300/30">
                  Chapter 0{chapter.chapterNumber} • {chapter.dateStr}
                </span>
              </div>
            </motion.div>

            {/* Text & Content */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <span className="text-pink-300 text-xs font-semibold uppercase tracking-widest flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-4 h-4 text-yellow-300" /> {chapter.subtitle}
                </span>
                <h2 className="font-serif text-4xl sm:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-200 via-yellow-100 to-rose-300">
                  {chapter.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-gray-200 font-sans leading-relaxed">
                {chapter.description}
              </p>

              {chapter.quote && (
                <div className="p-4 rounded-2xl bg-white/10 border-l-4 border-pink-400 backdrop-blur-md italic text-pink-200 text-sm flex items-start gap-3">
                  <Quote className="w-6 h-6 text-pink-400 shrink-0" />
                  <span>{chapter.quote}</span>
                </div>
              )}
            </motion.div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-pink-300 text-xs flex flex-col items-center gap-1 animate-bounce opacity-70">
            <span>Scroll Down</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </section>
      ))}
    </motion.div>
  );
};
