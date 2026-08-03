import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FutureDestination } from '../../types';
import { useStore } from '../../store/useStore';
import { audioSynthesizer } from '../../utils/audioSynthesizer';

export const Globe3D: React.FC = () => {
  const { cms, setFairyMessage } = useStore();
  const globeRef = useRef<THREE.Group>(null);
  const [selectedDest, setSelectedDest] = useState<FutureDestination | null>(null);

  useFrame((_, delta) => {
    if (globeRef.current && !selectedDest) {
      globeRef.current.rotation.y += delta * 0.15;
    }
  });

  // Convert lat/lng to 3D Cartesian coordinates on sphere of radius R
  const latLngToVector3 = (lat: number, lng: number, radius: number = 2) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const globeRadius = isMobile ? 1.5 : 2;

  return (
    <group position={[0, 0, 0]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={globeRef}>
          {/* Main Globe Mesh */}
          <mesh>
            <sphereGeometry args={[globeRadius, 64, 64]} />
            <meshStandardMaterial
              color="#1E3A8A"
              emissive="#0F172A"
              roughness={0.4}
              metalness={0.1}
              wireframe={false}
            />
          </mesh>

          {/* Continents / Grid overlay */}
          <mesh scale={1.01}>
            <sphereGeometry args={[2, 32, 32]} />
            <meshStandardMaterial
              color="#60A5FA"
              wireframe={true}
              transparent={true}
              opacity={0.15}
            />
          </mesh>

          {/* Atmosphere Glow */}
          <mesh scale={1.08}>
            <sphereGeometry args={[2, 32, 32]} />
            <meshBasicMaterial color="#93C5FD" transparent opacity={0.08} side={THREE.BackSide} />
          </mesh>

          <Sparkles count={50} scale={5} size={3} speed={0.4} color="#87CEEB" />

          {/* Interactive Destination Pins */}
          {cms.destinations.map((dest) => {
            const pos = latLngToVector3(dest.latitude, dest.longitude, 2.05);
            return (
              <group key={dest.id} position={pos}>
                {/* Glowing Marker Pin */}
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    audioSynthesizer.playSparkle();
                    setSelectedDest(dest);
                    setFairyMessage(`Dream Destination: ${dest.name}, ${dest.country}! Target year: ${dest.targetYear} ✈️`);
                  }}
                >
                  <sphereGeometry args={[0.08, 16, 16]} />
                  <meshBasicMaterial color="#FFD700" />
                </mesh>
                <pointLight color="#FFD700" intensity={1.5} distance={1} />
              </group>
            );
          })}
        </group>
      </Float>

      {/* HTML Popup Modal when a Destination Pin is clicked */}
      {selectedDest && (
        <Html position={[0, 0.5, 0]} center>
          <div className="bg-gray-900/90 backdrop-blur-md text-white p-5 rounded-2xl border border-pink-400/50 shadow-2xl max-w-sm w-72 animate-in fade-in zoom-in duration-300">
            <img
              src={selectedDest.image}
              alt={selectedDest.name}
              className="w-full h-32 object-cover rounded-xl mb-3 border border-white/10"
            />
            <span className="text-xs font-semibold px-2 py-0.5 bg-pink-500/30 text-pink-300 rounded-full">
              Year {selectedDest.targetYear}
            </span>
            <h4 className="text-lg font-bold text-yellow-300 mt-1">{selectedDest.name}</h4>
            <p className="text-xs text-gray-300 mt-1 font-sans leading-relaxed">
              {selectedDest.dreamStory}
            </p>
            <button
              className="mt-4 w-full py-1.5 bg-pink-600 hover:bg-pink-500 text-white rounded-lg text-xs font-bold transition-colors"
              onClick={() => setSelectedDest(null)}
            >
              Close Dream Pin
            </button>
          </div>
        </Html>
      )}
    </group>
  );
};
