import { useEffect } from 'react';

export function useDeviceShake(onShake: () => void, threshold = 15) {
  useEffect(() => {
    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastZ: number | null = null;
    let lastTime = Date.now();

    const handleMotion = (e: DeviceMotionEvent) => {
      const current = e.accelerationIncludingGravity;
      if (!current) return;

      const currentTime = Date.now();
      if (currentTime - lastTime > 100) {
        const diffTime = currentTime - lastTime;
        lastTime = currentTime;

        if (lastX !== null && lastY !== null && lastZ !== null) {
          const deltaX = Math.abs(current.x! - lastX);
          const deltaY = Math.abs(current.y! - lastY);
          const deltaZ = Math.abs(current.z! - lastZ);

          const speed = ((deltaX + deltaY + deltaZ) / diffTime) * 10000;
          if (speed > threshold * 100) {
            onShake();
          }
        }

        lastX = current.x!;
        lastY = current.y!;
        lastZ = current.z!;
      }
    };

    if (typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => {
      if (typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
        window.removeEventListener('devicemotion', handleMotion);
      }
    };
  }, [onShake, threshold]);
}
