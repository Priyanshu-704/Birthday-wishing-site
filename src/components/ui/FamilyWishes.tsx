import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { RelationCategory } from '../../types';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Search, Heart, PlusCircle, Sparkles } from 'lucide-react';

export const FamilyWishes: React.FC = () => {
  const { currentScene, cms, addWish, likeWish } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<RelationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const [name, setName] = useState('');
  const [relation, setRelation] = useState<RelationCategory>('Friends');
  const [message, setMessage] = useState('');

  const categories: RelationCategory[] = ['All', 'Family', 'Friends', 'Best Friends', 'Office', 'School'];

  const filteredWishes = useMemo(() => {
    return cms.wishes.filter((w) => {
      const matchCategory = selectedCategory === 'All' || w.relation === selectedCategory;
      const matchSearch =
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.message.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [cms.wishes, selectedCategory, searchQuery]);

  if (currentScene !== 'wishes') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    audioSynthesizer.playSparkle();
    addWish({
      name,
      relation,
      message,
      avatarUrl: `https://picsum.photos/seed/${Date.now()}/200/200`
    });
    setName('');
    setMessage('');
    setIsAdding(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 pt-20 pb-44 px-4 sm:px-8 overflow-y-auto touch-pan-y pointer-events-auto text-white bg-[#0A0714]/95 backdrop-blur-2xl overscroll-contain"
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold uppercase tracking-widest border border-pink-500/40 mb-3 shadow-lg">
            <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" /> Wall Of Wishes
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-black text-white drop-shadow-[0_4px_20px_rgba(255,105,180,0.5)]">
            Family & Friends Wishes Wall
          </h2>
          <p className="text-pink-100/90 text-sm sm:text-base mt-2 font-sans font-medium">
            Over {cms.wishes.length}+ heartfelt wishes from family, best friends, office & school mates!
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-[#140F2D]/95 p-4 rounded-2xl border border-pink-500/30 backdrop-blur-xl shadow-2xl">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  audioSynthesizer.playPop();
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shadow-md ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white scale-105 shadow-pink-500/40'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Write Wish Button */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input
                type="text"
                placeholder="Search wishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-white/25 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-pink-400"
              />
            </div>

            <button
              onClick={() => setIsAdding(!isAdding)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:scale-105 text-white font-extrabold text-xs shadow-xl transition-transform whitespace-nowrap border border-yellow-300/40"
            >
              <PlusCircle className="w-4 h-4" />
              Write Wish
            </button>
          </div>
        </div>

        {/* Add Wish Form */}
        {isAdding && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            onSubmit={handleSubmit}
            className="mb-8 p-6 rounded-2xl bg-[#1A133A] border-2 border-pink-400 backdrop-blur-2xl flex flex-col gap-4 max-w-xl mx-auto shadow-2xl"
          >
            <h3 className="text-lg font-bold text-yellow-300 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" /> Send Birthday Wish for Aditi
            </h3>

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="flex-1 px-4 py-2.5 rounded-xl bg-black/60 border border-white/30 text-sm text-white focus:outline-none focus:border-pink-400"
              />
              <select
                value={relation}
                onChange={(e) => setRelation(e.target.value as RelationCategory)}
                className="px-4 py-2.5 rounded-xl bg-black/80 border border-white/30 text-sm text-white focus:outline-none focus:border-pink-400"
              >
                {categories.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat} className="bg-gray-900 text-white">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              placeholder="Write your heartfelt birthday wish..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/30 text-sm text-white focus:outline-none focus:border-pink-400"
            />

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 rounded-xl bg-gray-800 text-xs font-bold hover:bg-gray-700 text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-xs font-extrabold text-white shadow-lg hover:scale-105"
              >
                Post Wish ❤️
              </button>
            </div>
          </motion.form>
        )}

        {/* Wishes Cards Grid with High Visibility & Contrast */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <AnimatePresence>
            {filteredWishes.map((wish, index) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: (index % 12) * 0.03 }}
                className="group relative p-6 rounded-2xl bg-[#140F2D]/95 backdrop-blur-xl border border-pink-500/30 hover:border-pink-400 shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:shadow-pink-500/20 transition-all hover:scale-[1.02] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={wish.avatarUrl || 'https://picsum.photos/200'}
                      alt={wish.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-pink-400 shadow-md"
                    />
                    <div>
                      <h4 className="font-extrabold text-white text-base group-hover:text-yellow-300 transition-colors">
                        {wish.name}
                      </h4>
                      <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-pink-500/30 text-pink-200 border border-pink-400/40">
                        {wish.relation}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-100 font-sans leading-relaxed italic mb-4 font-normal">
                    "{wish.message}"
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs text-gray-300 border-t border-white/15 pt-3">
                  <span className="font-mono text-[11px]">{wish.date}</span>
                  <button
                    onClick={() => {
                      audioSynthesizer.playSparkle();
                      likeWish(wish.id);
                    }}
                    className="flex items-center gap-1.5 text-pink-300 hover:text-pink-200 transition-colors font-bold px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10"
                  >
                    <Heart className="w-4 h-4 fill-pink-500 text-pink-400" />
                    <span>{wish.likes}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
