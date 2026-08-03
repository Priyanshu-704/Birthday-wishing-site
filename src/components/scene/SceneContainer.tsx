import React, { useRef, useEffect, Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { Room3D } from './Room3D';
import { useStore } from '../../store/useStore';

const Globe3D = lazy(() => import('./Globe3D').then((m) => ({ default: m.Globe3D })));
const PolaroidCarousel3D = lazy(() =>
  import('./PolaroidCarousel3D').then((m) => ({ default: m.PolaroidCarousel3D }))
);

const CameraRig: React.FC = () => {
  const { currentScene } = useStore();
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useEffect(() => {
    if (!cameraRef.current) return;
    const cam = cameraRef.current;

    const targets: Record<string, { pos: [number, number, number]; lookAt: [number, number, number] }> = {
      home: { pos: [0, 2, 8], lookAt: [0, 1, 0] },
      room: { pos: [0, 0.6, 3.8], lookAt: [0, 0.1, 0] },
      timeline: { pos: [-3, 2, 6], lookAt: [-1, 1, 0] },
      story: { pos: [3, 2.5, 6], lookAt: [1, 1, 0] },
      wishes: { pos: [0, 3, 7], lookAt: [0, 1, 0] },
      gallery: { pos: [0, 0, 6], lookAt: [0, 0, 0] },
      games: { pos: [0, 1.5, 4], lookAt: [0, 0.4, 0] },
      dreams: { pos: [0, 0, 5], lookAt: [0, 0, 0] },
      ending: { pos: [0, 5, 12], lookAt: [0, 0, 0] },
    };

    const isMobile = window.innerWidth < 640;
    const target = targets[currentScene] || targets.room;
    const zOffset = isMobile ? 1.5 : 0;

    gsap.to(cam.position, {
      x: target.pos[0],
      y: target.pos[1],
      z: target.pos[2] + zOffset,
      duration: 1.8,
      ease: 'power3.inOut',
    });

    const lookTarget = new THREE.Vector3(...target.lookAt);
    gsap.to(cam, {
      duration: 1.8,
      ease: 'power3.inOut',
      onUpdate: () => {
        cam.lookAt(lookTarget);
      },
    });
  }, [currentScene]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0.6, 3.8]} fov={isMobile ? 65 : 55} />;
};

export const SceneContainer: React.FC = () => {
  const { currentScene, isDarkRoom } = useStore();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden bg-[#0F0C1B]">
      <Canvas
        dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)]}
        gl={{ powerPreference: 'high-performance', antialias: true }}
      >
        <CameraRig />

        {/* High-Visibility Ambient & Key Lights */}
        <ambientLight intensity={isDarkRoom ? 0.4 : 1.4} />
        <hemisphereLight color="#ffffff" groundColor="#444444" intensity={isDarkRoom ? 0.3 : 1.2} />
        <directionalLight position={[0, 5, 5]} intensity={isDarkRoom ? 0.5 : 1.8} />
        <pointLight position={[0, 2, 2]} color="#FFF5EE" intensity={isDarkRoom ? 0.8 : 2.0} />

        {/* Ambient Sparkles */}
        <Sparkles count={isMobile ? 25 : 45} scale={10} size={3} speed={0.3} color="#FFD700" />
        <Sparkles count={isMobile ? 15 : 25} scale={12} size={2} speed={0.2} color="#E6E6FA" />

        <Suspense fallback={null}>
          {currentScene === 'dreams' ? (
            <Globe3D />
          ) : currentScene === 'gallery' ? (
            <PolaroidCarousel3D />
          ) : (
            <Room3D />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
