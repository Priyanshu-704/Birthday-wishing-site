import React, { useEffect, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import { SceneContainer } from './components/scene/SceneContainer';
import { HomePage } from './pages/HomePage';
import { NavigationDock } from './components/ui/NavigationDock';
import { CandleBlowController } from './components/ui/CandleBlowController';
import { AiFairyAssistant } from './components/ui/AiFairyAssistant';
import { MusicPlayer } from './components/ui/MusicPlayer';
import { useWheelSceneNavigator } from './hooks/useWheelSceneNavigator';

const FamilyWishes = lazy(() =>
  import('./components/ui/FamilyWishes').then((m) => ({ default: m.FamilyWishes }))
);
const MemoryTimeline = lazy(() =>
  import('./components/ui/MemoryTimeline').then((m) => ({ default: m.MemoryTimeline }))
);
const LoveStorySection = lazy(() =>
  import('./components/ui/LoveStorySection').then((m) => ({ default: m.LoveStorySection }))
);
const LoveLetterModal = lazy(() =>
  import('./components/ui/LoveLetterModal').then((m) => ({ default: m.LoveLetterModal }))
);
const MemoryDetailModal = lazy(() =>
  import('./components/ui/MemoryDetailModal').then((m) => ({ default: m.MemoryDetailModal }))
);
const MiniGamesModal = lazy(() =>
  import('./components/ui/MiniGamesModal').then((m) => ({ default: m.MiniGamesModal }))
);
const VirtualGiftBoxes = lazy(() =>
  import('./components/ui/VirtualGiftBoxes').then((m) => ({ default: m.VirtualGiftBoxes }))
);
const EasterEggModal = lazy(() =>
  import('./components/ui/EasterEggModal').then((m) => ({ default: m.EasterEggModal }))
);
const EndingScene = lazy(() =>
  import('./components/ui/EndingScene').then((m) => ({ default: m.EndingScene }))
);
const AdminDashboard = lazy(() =>
  import('./components/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

export const App: React.FC = () => {
  // Register mouse wheel scene navigator
  useWheelSceneNavigator();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[#0F0C1B] text-white overflow-x-hidden font-sans">
      {/* 3D Canvas Scene */}
      <SceneContainer />

      {/* First Page Gateway */}
      <HomePage />

      {/* Controls & Widgets */}
      <NavigationDock />
      <CandleBlowController />
      <AiFairyAssistant />
      <MusicPlayer />

      {/* Pages & Interactive Modals */}
      <Suspense fallback={null}>
        <FamilyWishes />
        <MemoryTimeline />
        <LoveStorySection />
        <LoveLetterModal />
        <MemoryDetailModal />
        <MiniGamesModal />
        <VirtualGiftBoxes />
        <EasterEggModal />
        <EndingScene />
        <AdminDashboard />
      </Suspense>
    </div>
  );
};
