import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import confetti from 'canvas-confetti';
import { Gamepad2, X, Sparkles, Trophy, RotateCcw, Heart } from 'lucide-react';

export const MiniGamesModal: React.FC = () => {
  const { activeModal, setActiveModal, unlockSurprise, setFairyMessage } = useStore();
  const [activeTab, setActiveTab] = useState<'memory' | 'quiz' | 'wheel' | 'scavenger'>('memory');

  // Memory Game State
  const initialCards = ['🎂', '🎁', '🎈', '❤️', '🌟', '💖', '🎂', '🎁', '🎈', '❤️', '🌟', '💖'].sort(
    () => Math.random() - 0.5
  );
  const [cards, setCards] = useState<string[]>(initialCards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);

  // Quiz Game State
  const quizQuestions = [
    { q: "What is Aditi's favorite birthday treat?", options: ['Chocolate Cake', 'Ice Cream', 'Red Velvet', 'Macarons'], correct: 0 },
    { q: "Which place is on Aditi's dream travel wishlist?", options: ['Kyoto Japan', 'Paris', 'New York', 'Sydney'], correct: 0 },
    { q: "What brings the biggest smile to Aditi's face?", options: ['Late night coffee chats', 'Rainy music', 'Cute surprises', 'All of the above!'], correct: 3 },
  ];
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);

  // Wheel State
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState<string | null>(null);

  if (activeModal !== 'mini-games') return null;

  const handleCardClick = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx)) return;
    audioSynthesizer.playPop();
    const newFlipped = [...flipped, idx];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        audioSynthesizer.playSparkle();
        setMatched((prev) => [...prev, first, second]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) {
          confetti();
          unlockSurprise('game-memory-win');
          setFairyMessage("🎉 Congratulations! Memory Card Game Mastered! Secret Memory Unlocked! 🏆");
        }
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    audioSynthesizer.playSparkle();

    const prizes = [
      'Golden Hug Coupon 🎁',
      'Midnight Movie Choice 🎬',
      '1000 Extra Birthday Wishes ✨',
      'Secret Love Note 💌',
      'Unlimited Coffee Voucher ☕'
    ];

    setTimeout(() => {
      const win = prizes[Math.floor(Math.random() * prizes.length)];
      setWheelResult(win);
      setIsSpinning(false);
      confetti();
      audioSynthesizer.playApplause();
      setFairyMessage(`🎡 Spin Wheel Winner: ${win}!`);
      unlockSurprise('wheel-win');
    }, 2500);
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
          onClick={() => setActiveModal(null)}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="max-w-2xl w-full bg-gray-900/90 border border-pink-400/40 p-6 sm:p-8 rounded-3xl shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
            <Gamepad2 className="w-7 h-7 text-yellow-300" />
            <div>
              <h3 className="font-serif text-2xl font-bold text-yellow-300">Birthday Mini Games</h3>
              <p className="text-xs text-gray-300">Play games to unlock secret memories & birthday surprises!</p>
            </div>
          </div>

          {/* Game Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: 'memory', label: 'Memory Flip 🎴' },
              { id: 'quiz', label: 'Birthday Quiz 🧠' },
              { id: 'wheel', label: 'Spin Wheel 🎡' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Memory Cards */}
          {activeTab === 'memory' && (
            <div>
              <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto mb-4">
                {cards.map((emoji, idx) => {
                  const isFlipped = flipped.includes(idx) || matched.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => handleCardClick(idx)}
                      className={`h-20 rounded-xl text-2xl font-bold flex items-center justify-center transition-all duration-300 border ${
                        isFlipped
                          ? 'bg-gradient-to-br from-pink-500 to-purple-600 border-yellow-300 scale-105'
                          : 'bg-white/10 hover:bg-white/20 border-white/20'
                      }`}
                    >
                      {isFlipped ? emoji : '❓'}
                    </button>
                  );
                })}
              </div>

              {matched.length === cards.length && (
                <div className="text-center font-bold text-yellow-300 text-sm animate-bounce">
                  🏆 All Cards Matched! You unlocked a secret birthday memory!
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Quiz */}
          {activeTab === 'quiz' && (
            <div className="text-center space-y-4">
              {quizIdx < quizQuestions.length ? (
                <div>
                  <span className="text-xs text-pink-300 font-mono">Question {quizIdx + 1} of {quizQuestions.length}</span>
                  <h4 className="text-lg font-bold text-white mt-1 mb-4">{quizQuestions[quizIdx].q}</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                    {quizQuestions[quizIdx].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          audioSynthesizer.playSparkle();
                          if (i === quizQuestions[quizIdx].correct) {
                            setQuizScore((s) => s + 1);
                          }
                          setQuizIdx((prev) => prev + 1);
                        }}
                        className="p-3 bg-white/10 hover:bg-pink-600/80 rounded-xl text-xs font-bold transition-all border border-white/20 text-left"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <Trophy className="w-12 h-12 text-yellow-300 mx-auto animate-bounce" />
                  <h4 className="text-xl font-bold text-yellow-300">Quiz Completed!</h4>
                  <p className="text-sm">You scored {quizScore} / {quizQuestions.length}!</p>
                  <button
                    onClick={() => {
                      setQuizIdx(0);
                      setQuizScore(0);
                    }}
                    className="px-4 py-2 bg-pink-600 rounded-xl text-xs font-bold flex items-center gap-1.5 mx-auto"
                  >
                    <RotateCcw className="w-4 h-4" /> Try Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Spin Wheel */}
          {activeTab === 'wheel' && (
            <div className="text-center space-y-6">
              <div className="relative w-48 h-48 mx-auto rounded-full border-4 border-yellow-300 bg-gradient-to-tr from-pink-500 via-purple-600 to-yellow-400 flex items-center justify-center shadow-2xl overflow-hidden">
                <motion.div
                  animate={{ rotate: isSpinning ? 1440 : 0 }}
                  transition={{ duration: 2.5, ease: 'easeOut' }}
                  className="w-full h-full flex items-center justify-center font-bold text-3xl select-none"
                >
                  🎡
                </motion.div>
              </div>

              {wheelResult && (
                <div className="p-4 bg-pink-950/80 rounded-2xl border border-pink-400 font-bold text-yellow-300 text-sm animate-pulse">
                  Prize Won: {wheelResult}
                </div>
              )}

              <button
                onClick={handleSpinWheel}
                disabled={isSpinning}
                className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:scale-105 rounded-full text-white font-bold text-sm shadow-xl transition-transform"
              >
                {isSpinning ? 'Spinning...' : 'Spin Birthday Fortune Wheel!'}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
