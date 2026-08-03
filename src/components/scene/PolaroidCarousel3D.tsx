import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';

export const PolaroidCarousel3D: React.FC = () => {
  const { cms, setSelectedMemory, setActiveModal } = useStore();
  const carouselGroup = useRef<THREE.Group>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useFrame((state, delta) => {
    if (carouselGroup.current && hoveredIdx === null) {
      carouselGroup.current.rotation.y += delta * 0.1;
    }
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const radius = isMobile ? 2.6 : 3.5;
  const memories = cms.memories;

  return (
    <group position={[0, 0, 0]}>
      <group ref={carouselGroup}>
        {memories.map((mem, idx) => {
          const angle = (idx / memories.length) * Math.PI * 2;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          const rotY = angle;

          const isHovered = hoveredIdx === idx;

          return (
            <group
              key={mem.id}
              position={[x, Math.sin(idx) * 0.3, z]}
              rotation={[0, rotY, 0]}
              onPointerOver={() => setHoveredIdx(idx)}
              onPointerOut={() => setHoveredIdx(null)}
              onClick={() => {
                audioSynthesizer.playSparkle();
                setSelectedMemory(mem);
                setActiveModal('memory-detail');
              }}
            >
              <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                {/* Outer Polaroid Frame */}
                <mesh scale={isHovered ? 1.15 : 1.0}>
                  <boxGeometry args={[1.6, 2.0, 0.05]} />
                  <meshStandardMaterial color="#FAF9F6" roughness={0.4} />
                </mesh>

                {/* Photo Area Mesh */}
                <mesh position={[0, 0.2, 0.03]} scale={isHovered ? 1.15 : 1.0}>
                  <planeGeometry args={[1.4, 1.3]} />
                  <meshBasicMaterial color="#FFB6C1" />
                </mesh>

                {/* Polaroid Text Caption */}
                <Html position={[0, -0.65, 0.04]} center transform scale={0.35}>
                  <div className="w-48 text-center pointer-events-none select-none">
                    <p className="font-handwriting text-gray-900 text-lg font-bold truncate">
                      {mem.title}
                    </p>
                    <p className="text-[10px] text-gray-500 font-sans">{mem.date}</p>
                  </div>
                </Html>
              </Float>
            </group>
          );
        })}
      </group>
    </group>
  );
};
