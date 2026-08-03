import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';
import { Settings, X, Save, Lock, Key, AlertCircle } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    cms,
    updateCMS,
    isCmsAuthenticated,
    authenticateCms
  } = useStore();

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Form states
  const [personName, setPersonName] = useState(cms.personName);
  const [age, setAge] = useState(cms.age);
  const [headline, setHeadline] = useState(cms.heroHeadline);
  const [subheadline, setSubheadline] = useState(cms.heroSubheadline);
  const [letterText, setLetterText] = useState(cms.loveLetterText);
  const [newPassword, setNewPassword] = useState(cms.adminPassword);

  if (!isAdminOpen) return null;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = authenticateCms(passwordInput);
    if (success) {
      audioSynthesizer.playSparkle();
      setAuthError(false);
    } else {
      audioSynthesizer.playCandleBlowOut();
      setAuthError(true);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    audioSynthesizer.playSparkle();
    updateCMS({
      personName,
      age: Number(age),
      heroHeadline: headline,
      heroSubheadline: subheadline,
      loveLetterText: letterText,
      adminPassword: newPassword,
    });
    setIsAdminOpen(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl text-white pointer-events-auto select-none"
      >
        <button
          onClick={() => setIsAdminOpen(false)}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {!isCmsAuthenticated ? (
          /* Password Protection Dialog */
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            className="max-w-md w-full bg-gray-900 border-2 border-pink-400/60 p-8 rounded-3xl text-center space-y-6 shadow-2xl"
          >
            <div className="w-16 h-16 rounded-full bg-pink-500/20 border border-pink-400 flex items-center justify-center mx-auto text-pink-300">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-yellow-300">
                Admin Password Required
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                This CMS area is password-protected. Enter the admin secret password to continue.
              </p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400" />
                <input
                  type="password"
                  placeholder="Enter Admin Password..."
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setAuthError(false);
                  }}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none"
                />
              </div>

              {authError && (
                <div className="flex items-center justify-center gap-1.5 text-xs text-rose-400 font-semibold">
                  <AlertCircle className="w-4 h-4" /> Incorrect password. Try default: 'aditi2026'
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl font-bold text-xs shadow-lg hover:scale-105 transition-transform"
              >
                Unlock CMS Controls 🔓
              </button>
            </form>
          </motion.div>
        ) : (
          /* Full CMS Admin Controls */
          <div className="max-w-2xl w-full bg-gray-900 border border-pink-400/50 p-6 sm:p-8 rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
              <Settings className="w-7 h-7 text-yellow-300 animate-spin" />
              <div>
                <h3 className="font-serif text-2xl font-bold text-yellow-300">
                  Admin CMS Dashboard
                </h3>
                <p className="text-xs text-gray-300">
                  Change recipient name, age, love letter, wishes & settings in real-time!
                </p>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* Person Name & Age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-300 uppercase mb-1">
                    Birthday Person Name
                  </label>
                  <input
                    type="text"
                    value={personName}
                    onChange={(e) => setPersonName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-pink-300 uppercase mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Headlines */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-300 uppercase mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-pink-300 uppercase mb-1">
                    Subheadline
                  </label>
                  <input
                    type="text"
                    value={subheadline}
                    onChange={(e) => setSubheadline(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Love Letter */}
              <div>
                <label className="block text-xs font-bold text-pink-300 uppercase mb-1">
                  Love Letter Content
                </label>
                <textarea
                  value={letterText}
                  onChange={(e) => setLetterText(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none font-sans"
                />
              </div>

              {/* Password update */}
              <div>
                <label className="block text-xs font-bold text-pink-300 uppercase mb-1">
                  Change Admin Password
                </label>
                <input
                  type="text"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white focus:border-pink-400 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAdminOpen(false)}
                  className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 rounded-xl text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-xs font-bold shadow-lg hover:scale-105 transition-transform"
                >
                  <Save className="w-4 h-4" /> Save CMS Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
