import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges, Text, Billboard, Html } from '@react-three/drei';
import * as THREE from 'three';
import { CityBuildings } from './CityBuildings';

interface DistrictProps {
  id: string;
  name: string;
  color: string;
  points: number[][];
  center: [number, number];
  isSelected: boolean;
  onClick: (id: string) => void;
  onPoiClick: (id: string) => void;
  children?: React.ReactNode;
}

export function District({ id, name, color, points, center, isSelected, onClick, onPoiClick, children }: DistrictProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const poiRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      shape.lineTo(points[i][0], points[i][1]);
    }
    shape.lineTo(points[0][0], points[0][1]);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.6,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
  }, [points]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const targetZ = isSelected ? 0.4 : hovered ? 0.2 : 0;
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, delta * 5);
    }

    if (poiRef.current) {
      poiRef.current.position.z = Math.sin(state.clock.elapsedTime * 2 + center[0]) * 0.05 + 0.7;
      if (!children) {
        poiRef.current.rotation.z += delta;
      }
    }
  });

  const baseColor = new THREE.Color(color);
  if (hovered || isSelected) {
    baseColor.lerp(new THREE.Color('#ffffff'), 0.2);
  }

  // 为密集小区域（越秀、荔湾）增加更大的命中容差
  const isSmallDistrict = ['yuexiu', 'liwan'].includes(id);

  return (
    <group>
      <mesh
        ref={meshRef}
        geometry={geometry}
        onClick={(e) => {
          e.stopPropagation();
          onClick(id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <meshStandardMaterial
          color={baseColor}
          roughness={0.1}
          metalness={0.5}
          transparent
          opacity={0.7}
        />
        <Edges linewidth={isSelected ? 3 : 2} threshold={15} color={isSelected ? '#ffffff' : '#22d3ee'} />

        <CityBuildings points={points} density={60} />

        {/* 为小区域增加隐藏的扩大命中面 */}
        {isSmallDistrict && (
          <mesh
            position={[center[0], center[1], 0.3]}
            onClick={(e) => {
              e.stopPropagation();
              onClick(id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHovered(false);
              document.body.style.cursor = 'auto';
            }}
          >
            <boxGeometry args={[2.5, 2.5, 1.2]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        )}

        {hovered && !isSelected && (
          <Html position={[center[0], center[1], 1.2]} center distanceFactor={12} zIndexRange={[50, 0]}>
            <div className="pointer-events-none rounded-full border border-white/20 bg-white px-4 py-2 text-sm font-bold text-gray-900 shadow-lg">
              {name}
            </div>
          </Html>
        )}

        <group
          position={[center[0], center[1], 0.7]}
          ref={poiRef}
          onClick={(e) => {
            e.stopPropagation();
            onPoiClick(id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'auto';
          }}
        >
          {children && <group rotation={[Math.PI / 2, 0, 0]}>{children}</group>}

          {['tianhe', 'haizhu', 'baiyun'].includes(id) && (
            <Billboard position={[0, 0, children ? 3.5 : 1.5]}>
              <Text
                fontSize={0.8}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.04}
                outlineColor={isSelected ? '#fbbf24' : '#06b6d4'}
              >
                {name}
              </Text>
            </Billboard>
          )}
        </group>
      </mesh>
    </group>
  );
}
