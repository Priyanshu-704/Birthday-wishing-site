import { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import { SceneState } from '../types';

const SCENE_ORDER: SceneState[] = [
  'home',
  'room',
  'wishes',
  'timeline',
  'story',
  'gallery',
  'dreams',
  'ending'
];

export function useWheelSceneNavigator() {
  const { currentScene, setScene, activeModal } = useStore();
  const isCooldown = useRef(false);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Don't intercept scroll if a modal is open
      if (activeModal) return;

      // Check if user is scrolling inside an element with internal scroll (like wishes or timeline)
      const target = e.target as HTMLElement;
      const scrollableContainer = target?.closest('.overflow-y-auto');

      if (scrollableContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollableContainer;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
        const isAtTop = scrollTop <= 10;

        // If scrolling down but not at bottom, or scrolling up but not at top, allow normal inner container scroll
        if (e.deltaY > 0 && !isAtBottom) return;
        if (e.deltaY < 0 && !isAtTop) return;
      }

      // Handle scene navigation cooldown to prevent skipping multiple scenes at once
      if (isCooldown.current) return;
      if (Math.abs(e.deltaY) < 30) return;

      isCooldown.current = true;
      setTimeout(() => {
        isCooldown.current = false;
      }, 900);

      const currentIndex = SCENE_ORDER.indexOf(currentScene);
      if (currentIndex === -1) return;

      if (e.deltaY > 0 && currentIndex < SCENE_ORDER.length - 1) {
        // Scroll Down -> Next Scene
        const nextScene = SCENE_ORDER[currentIndex + 1];
        setScene(nextScene);
      } else if (e.deltaY < 0 && currentIndex > 0) {
        // Scroll Up -> Previous Scene
        const prevScene = SCENE_ORDER[currentIndex - 1];
        setScene(prevScene);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentScene, setScene, activeModal]);
}
