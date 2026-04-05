import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function LightRain({ count = 5000 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions, setPositions] = useState<Float32Array | null>(null);

  useEffect(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60; // x
      pos[i * 3 + 1] = Math.random() * 40;     // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60; // z
    }
    setPositions(pos);
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current && positions) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const array = posAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        array[i * 3 + 1] -= delta * 15; // fall speed
        if (array[i * 3 + 1] < 0) {
          array[i * 3 + 1] = 40; // reset to top
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  if (!positions) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffffff"
        transparent
        opacity={0.3}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
