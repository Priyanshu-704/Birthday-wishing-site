import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Cake3D } from './Cake3D';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';

export const Room3D: React.FC = () => {
  const {
    isDarkRoom,
    setActiveModal,
    setSelectedMemory,
    cms,
    setFairyMessage,
    unlockSurprise
  } = useStore();

  const [moonClicks, setMoonClicks] = useState(0);
  const [balloonsFly, setBalloonsFly] = useState(false);
  const [petalsFalling, setPetalsFalling] = useState(false);
  const [teddyMessage, setTeddyMessage] = useState<string | null>(null);

  const balloonsGroup = useRef<THREE.Group>(null);
  const petalsGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Balloon floating animation
    if (balloonsGroup.current) {
      if (balloonsFly) {
        balloonsGroup.current.position.y += 0.05;
        if (balloonsGroup.current.position.y > 10) {
          balloonsGroup.current.position.y = 0;
          setBalloonsFly(false);
        }
      } else {
        balloonsGroup.current.position.y = Math.sin(t * 1.2) * 0.1;
      }
    }

    // Petals falling animation
    if (petalsGroup.current && petalsFalling) {
      petalsGroup.current.children.forEach((p, idx) => {
        p.position.y -= 0.02 + (idx % 3) * 0.01;
        p.rotation.x += 0.02;
        p.rotation.z += 0.01;
        if (p.position.y < 0) {
          p.position.y = 2.5;
        }
      });
    }
  });

  const handleTeddyClick = () => {
    audioSynthesizer.playSparkle();
    setTeddyMessage("Teddy says: 'I have something special for you ❤️ You are the sweetest person in the entire world!'");
    setFairyMessage("Aww! Teddy loves you! Check out the Virtual Gift Boxes below! 🧸🎁");
    unlockSurprise('teddy-hug');
  };

  const handleMoonClick = () => {
    audioSynthesizer.playSparkle();
    const count = moonClicks + 1;
    setMoonClicks(count);

    if (count >= 5) {
      setFairyMessage("🌟 MOON EASTER EGG UNLOCKED! 'Under the same moon, thinking of you always. You are my universe.' 🌙✨");
      unlockSurprise('moon-secret');
      setActiveModal('secret-moon');
    } else {
      setFairyMessage(`Click the Moon ${5 - count} more times to unlock a secret space surprise! 🌙`);
    }
  };

  const handleBalloonClick = () => {
    audioSynthesizer.playPop();
    setBalloonsFly(true);
    setFairyMessage("Up, up and away! The birthday balloons are floating into the sky! 🎈");
  };

  const handleFlowerClick = () => {
    audioSynthesizer.playSparkle();
    setPetalsFalling(true);
    setFairyMessage("Magical rose petals are fluttering softly through the air! 🌸");
  };

  return (
    <group position={[0, 0, 0]}>
      {/* Room Walls & Floor */}
      {/* Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color={isDarkRoom ? '#120F24' : '#2A1F3D'} roughness={0.6} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 4, -5]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshStandardMaterial color={isDarkRoom ? '#0F0C1B' : '#3A274C'} roughness={0.8} />
      </mesh>

      {/* Main Party Table (Center) */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.8, 2.2]} />
        <meshStandardMaterial color="#8B4513" roughness={0.4} />
      </mesh>
      {/* Tablecloth */}
      <mesh position={[0, 0.81, 0]} receiveShadow>
        <boxGeometry args={[3.3, 0.04, 2.3]} />
        <meshStandardMaterial color="#FFD1DC" roughness={0.3} />
      </mesh>

      {/* 3D Birthday Cake on Table */}
      <Cake3D />

      {/* Fairy Lights strings across back wall */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = -5.5 + i * 0.75;
        const y = 5.5 + Math.sin(i * 0.8) * 0.4;
        return (
          <group key={i} position={[x, y, -4.8]}>
            <mesh>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#FFD700' : '#E6E6FA'} />
            </mesh>
            {(isDarkRoom || i % 3 === 0) && (
              <pointLight color={i % 2 === 0 ? '#FFD700' : '#E6E6FA'} intensity={isDarkRoom ? 1.5 : 0.6} distance={2.5} />
            )}
          </group>
        );
      })}

      {/* Large Glowing Window with Night Sky & Moon */}
      <group position={[3.5, 4, -4.9]}>
        {/* Frame */}
        <mesh>
          <boxGeometry args={[2.5, 3.2, 0.1]} />
          <meshStandardMaterial color="#5C4033" />
        </mesh>
        {/* Glass Night View */}
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.3, 3.0]} />
          <meshBasicMaterial color="#0A0618" />
        </mesh>

        {/* Starlight Sparkles inside window */}
        <Sparkles position={[0, 0, 0.1]} count={20} scale={2} size={2} speed={0.2} color="#FFFFFF" />

        {/* Interactive Moon inside window */}
        <mesh position={[0.6, 0.8, 0.12]} onClick={handleMoonClick}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshBasicMaterial color="#FFF8DC" />
          <pointLight color="#FFF8DC" intensity={1.2} distance={3} />
        </mesh>
      </group>

      {/* Interactive Teddy Bear on Cozy Carpet */}
      <group position={[-2.5, 0.4, 1.2]} onClick={handleTeddyClick}>
        {/* Body */}
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial color="#D2B48C" roughness={0.9} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 0.75, 0]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color="#D2B48C" roughness={0.9} />
        </mesh>
        {/* Ears */}
        <mesh position={[-0.2, 0.95, 0]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#D2B48C" />
        </mesh>
        <mesh position={[0.2, 0.95, 0]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#D2B48C" />
        </mesh>

        {/* Teddy Speech Bubble Html when clicked */}
        {teddyMessage && (
          <Html position={[0, 1.3, 0]} center>
            <div className="bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 rounded-2xl shadow-xl border border-pink-300 text-xs font-semibold max-w-xs animate-bounce">
              {teddyMessage}
              <button
                className="block text-[10px] text-pink-600 underline mt-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setTeddyMessage(null);
                }}
              >
                Close
              </button>
            </div>
          </Html>
        )}
      </group>

      {/* Interactive Balloons */}
      <group ref={balloonsGroup} position={[2.8, 2.5, 1]} onClick={handleBalloonClick}>
        {['#FFB6C1', '#87CEEB', '#FFD700', '#E6E6FA'].map((col, idx) => (
          <group key={idx} position={[(idx % 2) * 0.4 - 0.2, Math.floor(idx / 2) * 0.6, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.3, 24, 24]} />
              <meshStandardMaterial color={col} roughness={0.2} metalness={0.1} />
            </mesh>
            {/* String */}
            <mesh position={[0, -0.6, 0]}>
              <cylinderGeometry args={[0.003, 0.003, 0.6, 8]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Interactive Flower Vase on Table */}
      <group position={[-1.2, 0.9, -0.4]} onClick={handleFlowerClick}>
        {/* Vase */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.1, 0.08, 0.4, 16]} />
          <meshPhysicalMaterial color="#E0EEEE" roughness={0.1} transmission={0.6} thickness={0.5} />
        </mesh>
        {/* Roses */}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[(i % 3) * 0.08 - 0.08, 0.45, (i % 2) * 0.08]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color="#FF1493" />
          </mesh>
        ))}
      </group>

      {/* Falling Petals Particle Group */}
      <group ref={petalsGroup}>
        {petalsFalling &&
          Array.from({ length: 25 }).map((_, i) => (
            <mesh key={i} position={[(i % 5) - 2.5, 3 + (i % 3), (i % 4) - 2]}>
              <planeGeometry args={[0.08, 0.08]} />
              <meshBasicMaterial color="#FFD1DC" side={THREE.DoubleSide} />
            </mesh>
          ))}
      </group>

      {/* 3D Photo Frames on Wall */}
      {cms.memories.slice(0, 3).map((mem, idx) => (
        <group
          key={mem.id}
          position={[-3.8 + idx * 1.6, 4.2, -4.85]}
          onClick={() => {
            audioSynthesizer.playSparkle();
            setSelectedMemory(mem);
            setActiveModal('memory-detail');
          }}
        >
          {/* Frame */}
          <mesh>
            <boxGeometry args={[1.2, 1.5, 0.08]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Canvas Picture */}
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.05, 1.35]} />
            <meshBasicMaterial color="#FFA07A" />
          </mesh>
          <Html position={[0, -0.5, 0.06]} center>
            <div className="bg-black/60 text-white text-[9px] px-2 py-0.5 rounded cursor-pointer hover:scale-105 transition-transform">
              {mem.title}
            </div>
          </Html>
        </group>
      ))}

      {/* Virtual Gift Boxes under Table */}
      <group position={[1.2, 0.25, 0.8]} onClick={() => setActiveModal('virtual-gifts')}>
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.4, 0.5]} />
          <meshStandardMaterial color="#FF69B4" />
        </mesh>
        {/* Ribbon */}
        <mesh position={[0, 0.21, 0]}>
          <boxGeometry args={[0.52, 0.02, 0.1]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
};
