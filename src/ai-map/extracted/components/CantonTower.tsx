import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CantonTowerProps {
  position: [number, number, number];
}

export function CantonTower({ position }: CantonTowerProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Base/Main body */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.1, 0.25, 1.2, 12, 4]} />
        <meshStandardMaterial color="#ec4899" wireframe={true} emissive="#be185d" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Observation Deck (Torus) */}
      <mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.15, 0.04, 16, 32]} />
        <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={0.8} />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.01, 0.02, 1.0, 8]} />
        <meshStandardMaterial color="#fca5a5" emissive="#fca5a5" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

