import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

export function LocationIcon() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Bobbing animation
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 1.0;
      // Rotation around Z axis
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Stylized Pin */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.4]}>
          <coneGeometry args={[0.3, 0.8, 4]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.8} metalness={0.5} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.8]} rotation={[Math.PI / 2, 0, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Data connection lines */}
      <Line points={[[0,0,0], [1.5, 2, -1]]} color="#22d3ee" lineWidth={2} transparent opacity={0.6} />
      <Line points={[[0,0,0], [-2, 1.5, -1.5]]} color="#22d3ee" lineWidth={2} transparent opacity={0.6} />
      <Line points={[[0,0,0], [1, -2, -0.5]]} color="#22d3ee" lineWidth={2} transparent opacity={0.6} />
    </group>
  );
}
