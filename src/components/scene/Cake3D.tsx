import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';

export const Cake3D: React.FC = () => {
  const { isCandleLit, isBlowing, cakeCut, setCakeCut, setFairyMessage, cms } = useStore();
  const cakeGroup = useRef<THREE.Group>(null);
  const flameGroup = useRef<THREE.Group>(null);
  const knifeRef = useRef<THREE.Group>(null);
  const [doubleTapCount, setDoubleTapCount] = useState(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cakeGroup.current) {
      cakeGroup.current.position.y = 0.4 + Math.sin(t * 1.5) * 0.03;
    }
    if (flameGroup.current && isCandleLit) {
      flameGroup.current.children.forEach((flame, i) => {
        const flicker = Math.sin(t * 12 + i) * 0.15 + 0.95;
        flame.scale.set(flicker, flicker * 1.2, flicker);
      });
    }
    if (knifeRef.current && cakeCut) {
      knifeRef.current.position.y = Math.max(0.4, 1.8 - (t % 2) * 1.2);
      knifeRef.current.rotation.z = Math.sin(t * 4) * 0.1;
    }
  });

  const handleCakeClick = () => {
    setDoubleTapCount((prev) => {
      const next = prev + 1;
      if (next >= 2) {
        audioSynthesizer.playFireworks();
        audioSynthesizer.playSparkle();
        setFairyMessage("Double Tap Surprise! Sparkles & Secret Cake Fireworks Activated! 🎆✨");
        return 0;
      }
      return next;
    });
  };

  const handleCutCake = (e: any) => {
    e.stopPropagation();
    setCakeCut(true);
    audioSynthesizer.playPop();
    audioSynthesizer.playApplause();
    setFairyMessage("Yum! The birthday cake is cut! Plates are out and everyone is clapping! 👏🎂");
  };

  return (
    <group ref={cakeGroup} position={[0, 0.4, 0]} scale={[1.4, 1.4, 1.4]} onClick={handleCakeClick}>
      {/* Direct Cake Spotlight & PointLight */}
      <pointLight position={[0, 2.0, 0]} color="#FFF8DC" intensity={3.0} distance={5} />

      {/* Sparkles around the cake */}
      <Sparkles count={45} scale={2.5} size={4} speed={0.5} color="#FFD700" />

      {/* Bottom Tier: Cream Vanilla */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.1, 1.15, 0.55, 32]} />
        <meshStandardMaterial color="#FFF5EE" roughness={0.1} />
      </mesh>

      {/* Chocolate Frosting Middle Ring */}
      <mesh position={[0, 0.28, 0]}>
        <torusGeometry args={[1.12, 0.06, 16, 32]} />
        <meshStandardMaterial color="#5C4033" roughness={0.1} />
      </mesh>

      {/* Middle Tier: Strawberry Pink */}
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.85, 0.9, 0.45, 32]} />
        <meshStandardMaterial color="#FFB6C1" roughness={0.2} />
      </mesh>

      {/* Gold Pearls */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.86, 0.8, Math.sin(angle) * 0.86]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.1} />
          </mesh>
        );
      })}

      {/* Top Tier: White Velvet */}
      <mesh position={[0, 0.98, 0]}>
        <cylinderGeometry args={[0.6, 0.63, 0.38, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.1} />
      </mesh>

      {/* Cream Drips */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.61, 0.95, Math.sin(angle) * 0.61]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color="#FFF5EE" />
          </mesh>
        );
      })}

      {/* 3D Topper Text */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
        <Text
          position={[0, 1.6, 0]}
          fontSize={0.24}
          color="#FFD700"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.01}
          outlineColor="#8B008B"
        >
          {cms.personName.toUpperCase()} ❤️
        </Text>
      </Float>

      {/* Lit Candles & Flame Shaders */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2;
        const x = Math.cos(angle) * 0.38;
        const z = Math.sin(angle) * 0.38;
        return (
          <group key={i} position={[x, 1.18, z]}>
            <mesh position={[0, 0.15, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 0.28, 16]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#E6E6FA' : '#FFD1DC'} />
            </mesh>

            <mesh position={[0, 0.3, 0]}>
              <cylinderGeometry args={[0.005, 0.005, 0.04, 8]} />
              <meshStandardMaterial color="#111" />
            </mesh>

            {isCandleLit && (
              <group ref={i === 0 ? flameGroup : undefined} position={[0, 0.36, 0]}>
                <mesh>
                  <coneGeometry args={[0.05, 0.15, 16]} />
                  <meshBasicMaterial color="#FF4500" />
                </mesh>
                <mesh scale={0.6}>
                  <coneGeometry args={[0.05, 0.15, 16]} />
                  <meshBasicMaterial color="#FFD700" />
                </mesh>
                <pointLight color="#FFA500" intensity={2.5} distance={2.5} />
              </group>
            )}

            {isBlowing && (
              <Sparkles position={[0, 0.38, 0]} count={15} scale={0.4} size={2} speed={1.5} color="#888888" />
            )}
          </group>
        );
      })}

      {/* Interactive Knife */}
      <group
        ref={knifeRef}
        position={[1.1, 1.1, 0]}
        rotation={[0, 0, Math.PI / 4]}
        onClick={handleCutCake}
      >
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.05, 0.75, 0.01]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.28, 16]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      </group>
    </group>
  );
};
