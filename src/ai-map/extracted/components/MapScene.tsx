'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { District } from './District';
import { Particles } from './Particles';
import { LightRain } from './LightRain';
import { CantonTower, EastTower, WestTower, MemorialHall, EuropeanBuilding } from './Landmarks';

export const districtsData = [
  {
    id: 'conghua',
    name: '从化区',
    description: '以温泉闻名，是广州的后花园，生态资源丰富。',
    color: '#080b12',
    points: [[-2, 10], [3, 10], [5, 6], [3, 3], [1, 2], [-2, 2], [-2, 5]],
    center: [1, 6] as [number, number],
  },
  {
    id: 'huadu',
    name: '花都区',
    description: '广州白云国际机场所在地，重要的交通枢纽。',
    color: '#080b12',
    points: [[-7, 5], [-2, 5], [-2, 2], [-4, 2], [-5, 0], [-7, 1]],
    center: [-4.5, 2.5] as [number, number],
  },
  {
    id: 'baiyun',
    name: '白云区',
    description: '白云山风景区所在地，人口众多，商贸发达。',
    color: '#080b12',
    points: [[-4, 2], [-2, 2], [1, 2], [1, -2], [0, -2], [-2, -2], [-4, -2], [-5, 0]],
    center: [-1.5, 0] as [number, number],
  },
  {
    id: 'huangpu',
    name: '黄埔区',
    description: '广州的工业和高新技术产业基地。',
    color: '#080b12',
    points: [[1, 2], [3, 3], [3, -4], [2, -4], [1, -2]],
    center: [2, -0.5] as [number, number],
  },
  {
    id: 'zengcheng',
    name: '增城区',
    description: '著名的荔枝之乡，生态环境优美，东部发展引擎。',
    color: '#080b12',
    points: [[3, 3], [5, 6], [7, 6], [8, 0], [3, -4]],
    center: [5, 2] as [number, number],
  },
  {
    id: 'tianhe',
    name: '天河区',
    description: '广州市的现代商业与金融中心，包含花城广场、天河体育中心等核心地标。',
    color: '#080b12',
    points: [[0, -2], [1, -2], [2, -4], [0, -4]],
    center: [1, -3] as [number, number],
  },
  {
    id: 'yuexiu',
    name: '越秀区',
    description: '广州的传统政治、文化和商业中心，拥有北京路步行街、越秀公园等。',
    color: '#080b12',
    points: [[-2, -2], [0, -2], [0, -4], [-2, -4]],
    center: [-1, -3] as [number, number],
  },
  {
    id: 'liwan',
    name: '荔湾区',
    description: '最具岭南特色的老城区，以西关大屋、上下九步行街闻名。',
    color: '#080b12',
    points: [[-4, -2], [-2, -2], [-2, -4], [-4, -4]],
    center: [-3, -3] as [number, number],
  },
  {
    id: 'haizhu',
    name: '海珠区',
    description: '四面环水的岛区，是广州塔的实际所在地，还有中山大学、琶洲会展中心。',
    color: '#080b12',
    points: [[-2, -4], [0, -4], [2, -4], [2, -6], [-1, -6]],
    center: [0, -5] as [number, number],
  },
  {
    id: 'panyu',
    name: '番禺区',
    description: '历史悠久的岭南水乡，包含长隆旅游度假区、广州南站。',
    color: '#080b12',
    points: [[-1, -6], [2, -6], [2, -10], [0, -10], [-2, -8]],
    center: [0.5, -8] as [number, number],
  },
  {
    id: 'nansha',
    name: '南沙区',
    description: '广州的城市副中心，拥有南沙港和自贸区，面向粤港澳大湾区。',
    color: '#080b12',
    points: [[0, -10], [2, -10], [3, -15], [1, -16], [-1, -12]],
    center: [1, -12.5] as [number, number],
  }
];

const rawPois = [
  { name: '广州塔', lon: 113.324521, lat: 23.106428 },
  { name: '海珠湿地', lon: 113.345678, lat: 23.098765 },
  { name: '云台花园', lon: 113.223456, lat: 23.167890 },
  { name: '白云山', lon: 113.298765, lat: 23.165432 }
];

function pointInPolygon(point: number[], vs: number[][]) {
  let x = point[0], y = point[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    let xi = vs[i][0], yi = vs[i][1];
    let xj = vs[j][0], yj = vs[j][1];
    let intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

const mappedPois = rawPois.map(poi => {
  const x = (poi.lon - 113.22) / 0.13 * 10 - 5;
  const y = (poi.lat - 23.09) / 0.07 * 13 - 8;
  const district = districtsData.find(d => pointInPolygon([x, y], d.points));
  return {
    ...poi,
    x,
    y,
    districtId: district?.id
  };
});

function CameraRig({ selectedId }: { selectedId: string | null }) {
  const { camera, controls } = useThree();
  const targetRef = useRef<{pos: THREE.Vector3, look: THREE.Vector3} | null>(null);
  
  useEffect(() => {
    if (selectedId) {
      const district = districtsData.find(d => d.id === selectedId);
      if (district) {
        const cx = district.center[0];
        const cy = -district.center[1]; // -y because of group rotation
        targetRef.current = {
          pos: new THREE.Vector3(cx, 4, cy + 8),
          look: new THREE.Vector3(cx, 0, cy)
        };
      }
    } else {
      // Reduced Y and Z by ~40% for better global view
      targetRef.current = {
        pos: new THREE.Vector3(12, 18, 21),
        look: new THREE.Vector3(0, 0, 0)
      };
    }
  }, [selectedId]);

  useFrame((state, delta) => {
    if (!controls || !targetRef.current) return;
    
    const target = targetRef.current;
    const posDist = camera.position.distanceTo(target.pos);
    // @ts-ignore
    const lookDist = controls.target.distanceTo(target.look);
    
    if (posDist > 0.1 || lookDist > 0.1) {
      camera.position.lerp(target.pos, delta * 4);
      // @ts-ignore
      controls.target.lerp(target.look, delta * 4);
      // @ts-ignore
      controls.update();
    } else {
      // Animation finished, stop lerping to allow OrbitControls full control
      targetRef.current = null;
    }
  });
  return null;
}

interface MapSceneProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onPoiSelect: (id: string) => void;
}

export function MapScene({ selectedId, onSelect, onPoiSelect }: MapSceneProps) {
  return (
    <div className="w-full h-full absolute inset-0 bg-[#0a1024]">
      <Canvas
        camera={{ position: [12, 18, 21], fov: 45 }}
        onPointerMissed={() => onSelect(null)}
      >
        <color attach="background" args={['#0a1024']} />
        <fogExp2 attach="fog" args={['#1a2035', 0.04]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1.5}
          color="#ffffff"
        />
        <directionalLight
          position={[-10, 10, -10]}
          intensity={0.8}
          color="#38bdf8"
        />

        <CameraRig selectedId={selectedId} />
        
        <group position={[0, 0, 0]}>
          {/* Solid Base */}
          <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[50, 50]} />
            <meshPhysicalMaterial color="#0a0f1e" roughness={0.2} metalness={0.8} clearcoat={1.0} clearcoatRoughness={0.1} />
          </mesh>

          {/* Center the map roughly */}
          <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            {districtsData.map((district) => {
              let landmark = null;
              if (district.id === 'tianhe') {
                landmark = (
                  <group>
                    <group position={[-0.4, 0, 0]}><EastTower /></group>
                    <group position={[0.4, 0, 0]}><WestTower /></group>
                  </group>
                );
              } else if (district.id === 'haizhu') {
                landmark = <CantonTower />;
              } else if (district.id === 'yuexiu') {
                landmark = <MemorialHall />;
              } else if (district.id === 'liwan') {
                landmark = <EuropeanBuilding />;
              }

              return (
                <District
                  key={district.id}
                  id={district.id}
                  name={district.name}
                  color={district.color}
                  points={district.points}
                  center={district.center}
                  isSelected={selectedId === district.id}
                  onClick={(id) => onSelect(id)}
                  onPoiClick={(id) => onPoiSelect(id)}
                >
                  {landmark}
                </District>
              );
            })}

            {/* Real-world mapped POIs */}
            {mappedPois.map((poi, i) => {
              const isVisible = !selectedId || selectedId === poi.districtId;
              if (!isVisible) return null;
              
              return (
                <group key={i} position={[poi.x, poi.y, 0.7]}>
                  <mesh>
                    <sphereGeometry args={[0.06, 16, 16]} />
                    <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2} />
                  </mesh>
                  <Html position={[0, 0, 0.2]} center distanceFactor={15} zIndexRange={[100, 0]}>
                    <div className="text-[10px] text-white/90 whitespace-nowrap bg-slate-900/60 px-1.5 py-0.5 rounded border border-cyan-500/30 backdrop-blur-sm pointer-events-none">
                      {poi.name}
                    </div>
                  </Html>
                </group>
              );
            })}
          </group>
        </group>
        
        <Particles count={200} />
        <LightRain count={5000} />
        
        {/* Glowing GridHelper */}
        <gridHelper args={[60, 60, '#22d3ee', '#1e293b']} position={[0, -0.1, 0]} />

        <OrbitControls
          enableDamping={true}
          dampingFactor={0.05}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          autoRotate={!selectedId}
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.1}
          minDistance={5}
          maxDistance={60}
          makeDefault
        />
        
        <EffectComposer>
          <Bloom luminanceThreshold={0.5} mipmapBlur={true} intensity={1.5} />
        </EffectComposer>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
