import React from 'react';
import * as THREE from 'three';

export function CantonTower() {
  return (
    <group scale={[0.8, 0.8, 0.8]}>
      {/* Main body */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.2, 0.4, 3, 16, 1, false]} />
        <meshStandardMaterial color="#ffffff" wireframe={true} />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.18, 0.38, 3, 16]} />
        <meshStandardMaterial color="#e2e8f0" transparent opacity={0.8} />
      </mesh>
      {/* Top antenna */}
      <mesh position={[0, 3.5, 0]}>
        <cylinderGeometry args={[0.02, 0.05, 1, 8]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      <mesh position={[0, 3.5, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  );
}

export function EastTower() {
  return (
    <group scale={[0.8, 0.8, 0.8]}>
      {/* Main body */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.5, 2.4, 0.5]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Stepped top */}
      <mesh position={[0, 2.6, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 2.9, 0]}>
        <boxGeometry args={[0.3, 0.2, 0.3]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function WestTower() {
  return (
    <group scale={[0.8, 0.8, 0.8]}>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.25, 0.35, 2.4, 16]} />
        <meshStandardMaterial color="#0f766e" metalness={0.6} roughness={0.2} emissive="#042f2e" emissiveIntensity={0.5} />
      </mesh>
      {/* Helipad/Top */}
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.05, 16]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
    </group>
  );
}

export function MemorialHall() {
  return (
    <group scale={[0.8, 0.8, 0.8]}>
      {/* Base */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.8, 0.4, 0.6]} />
        <meshStandardMaterial color="#f87171" />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 0.55, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[0, 0.6, 0.3, 4]} />
        <meshStandardMaterial color="#1d4ed8" />
      </mesh>
    </group>
  );
}

export function EuropeanBuilding() {
  return (
    <group scale={[0.8, 0.8, 0.8]}>
      {/* Base */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.7, 0.6, 0.5]} />
        <meshStandardMaterial color="#fef08a" />
      </mesh>
      {/* Dome */}
      <mesh position={[0, 0.6, 0]}>
        <sphereGeometry args={[0.25, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#10b981" />
      </mesh>
      {/* Flag pole */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.3]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[0.05, 1.05, 0]}>
        <planeGeometry args={[0.1, 0.06]} />
        <meshStandardMaterial color="#ef4444" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
