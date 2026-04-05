import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges, Html, Text, Billboard } from '@react-three/drei';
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
  const [poiHovered, setPoiHovered] = useState(false);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      shape.lineTo(points[i][0], points[i][1]);
    }
    shape.lineTo(points[0][0], points[0][1]);

    const extrudeSettings = {
      depth: 0.6, // Thin depth for acrylic slice look
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, [points]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Float animation for the district block
      const targetZ = isSelected ? 0.4 : (hovered ? 0.2 : 0);
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, delta * 5);
    }
    
    if (poiRef.current) {
      // Bobbing animation
      poiRef.current.position.z = Math.sin(state.clock.elapsedTime * 2 + center[0]) * 0.05 + 0.7;
      // Only rotate if it's the generic POI (no children)
      if (!children) {
        poiRef.current.rotation.z += delta;
      }
    }
  });

  const baseColor = new THREE.Color(color);
  if (hovered || isSelected) {
    baseColor.lerp(new THREE.Color('#ffffff'), 0.2);
  }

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
        <Edges
          linewidth={isSelected ? 3 : 2}
          threshold={15}
          color={isSelected ? '#ffffff' : '#22d3ee'}
        />
        
        {/* Procedural City Buildings */}
        <CityBuildings points={points} density={60} />

        {/* Focus Beam */}
        {(hovered || isSelected) && (
          <mesh position={[center[0], center[1], 5]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.8, 0.8, 10, 32]} />
            <meshBasicMaterial 
              color={isSelected ? "#fbbf24" : "#06b6d4"} 
              transparent 
              opacity={0.15} 
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}
        
        {/* POI Marker or Custom Landmark */}
        <group 
          position={[center[0], center[1], 0.7]} 
          ref={poiRef}
          onClick={(e) => {
            e.stopPropagation();
            onPoiClick(id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setPoiHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setPoiHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          {children && (
            <group rotation={[Math.PI / 2, 0, 0]}>
              {children}
            </group>
          )}
          
          {/* Core District Name */}
          {['tianhe', 'haizhu', 'baiyun'].includes(id) && (
            <Billboard position={[0, 0, children ? 3.5 : 1.5]}>
              <Text
                fontSize={0.8}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.04}
                outlineColor={isSelected ? "#fbbf24" : "#06b6d4"}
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


