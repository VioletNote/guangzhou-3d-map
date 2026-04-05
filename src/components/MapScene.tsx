'use client';

import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { District } from './District.tsx';
import { Particles } from './Particles.tsx';
import { LightRain } from './LightRain.tsx';
import { CantonTower, EastTower, WestTower, MemorialHall, EuropeanBuilding } from './Landmarks.tsx';
import { attractions, type Attraction } from '../data/attractions.ts';

export interface DistrictData {
  id: string;
  name: string;
  description: string;
  color: string;
  points: number[][];
  center: [number, number];
}

export const districtsData: DistrictData[] = [
  {
    id: 'conghua',
    name: '从化区',
    description: '以温泉闻名，是广州的后花园，生态资源丰富。',
    color: '#080b12',
    points: [[-2, 10], [3, 10], [5, 6], [3, 3], [1, 2], [-2, 2], [-2, 5]],
    center: [1, 6],
  },
  {
    id: 'huadu',
    name: '花都区',
    description: '广州白云国际机场所在地，重要的交通枢纽。',
    color: '#080b12',
    points: [[-7, 5], [-2, 5], [-2, 2], [-4, 2], [-5, 0], [-7, 1]],
    center: [-4.5, 2.5],
  },
  {
    id: 'baiyun',
    name: '白云区',
    description: '白云山风景区所在地，人口众多，商贸发达。',
    color: '#080b12',
    points: [[-4, 2], [-2, 2], [1, 2], [1, -2], [0, -2], [-2, -2], [-4, -2], [-5, 0]],
    center: [-1.5, 0],
  },
  {
    id: 'huangpu',
    name: '黄埔区',
    description: '广州的工业和高新技术产业基地。',
    color: '#080b12',
    points: [[1, 2], [3, 3], [3, -4], [2, -4], [1, -2]],
    center: [2, -0.5],
  },
  {
    id: 'zengcheng',
    name: '增城区',
    description: '著名的荔枝之乡，生态环境优美，东部发展引擎。',
    color: '#080b12',
    points: [[3, 3], [5, 6], [7, 6], [8, 0], [3, -4]],
    center: [5, 2],
  },
  {
    id: 'tianhe',
    name: '天河区',
    description: '广州市的现代商业与金融中心，包含花城广场、天河体育中心等核心地标。',
    color: '#080b12',
    points: [[0, -2], [1, -2], [2, -4], [0, -4]],
    center: [1, -3],
  },
  {
    id: 'yuexiu',
    name: '越秀区',
    description: '广州的传统政治、文化和商业中心，拥有北京路步行街、越秀公园等。',
    color: '#080b12',
    points: [[-2, -2], [0, -2], [0, -4], [-2, -4]],
    center: [-1, -3],
  },
  {
    id: 'liwan',
    name: '荔湾区',
    description: '最具岭南特色的老城区，以西关大屋、上下九步行街闻名。',
    color: '#080b12',
    points: [[-4, -2], [-2, -2], [-2, -4], [-4, -4]],
    center: [-3, -3],
  },
  {
    id: 'haizhu',
    name: '海珠区',
    description: '四面环水的岛区，是广州塔的实际所在地，还有中山大学、琶洲会展中心。',
    color: '#080b12',
    points: [[-2, -4], [0, -4], [2, -4], [2, -6], [-1, -6]],
    center: [0, -5],
  },
  {
    id: 'panyu',
    name: '番禺区',
    description: '历史悠久的岭南水乡，包含长隆旅游度假区、广州南站。',
    color: '#080b12',
    points: [[-1, -6], [2, -6], [2, -10], [0, -10], [-2, -8]],
    center: [0.5, -8],
  },
  {
    id: 'nansha',
    name: '南沙区',
    description: '广州的城市副中心，拥有南沙港和自贸区，面向粤港澳大湾区。',
    color: '#080b12',
    points: [[0, -10], [2, -10], [3, -15], [1, -16], [-1, -12]],
    center: [1, -12.5],
  },
];

const districtNameToId: Record<string, string> = {
  从化区: 'conghua',
  花都区: 'huadu',
  白云区: 'baiyun',
  黄埔区: 'huangpu',
  增城区: 'zengcheng',
  天河区: 'tianhe',
  越秀区: 'yuexiu',
  荔湾区: 'liwan',
  海珠区: 'haizhu',
  番禺区: 'panyu',
  南沙区: 'nansha',
};

const attractionPositionMap: Record<string, [number, number]> = {
  'beijing-road-pedestrian-street': [-0.65, -3.25],
  'chen-clan-ancestral-hall': [-3.35, -3.15],
  dongshankou: [-0.25, -3.15],
  'ersha-island-art-park': [-0.1, -4.15],
  'guangxiao-temple': [-1.35, -3.05],
  'guangdong-museum': [1.1, -3.35],
  'canton-tower': [0.25, -5.15],
  'guangzhou-library': [1.55, -3.1],
  'guangzhou-cultural-park': [-3.3, -3.7],
  'haixinsha-asian-games-park': [0.65, -4.15],
  'haizhu-wetland-park': [1.05, -5.55],
  'huacheng-square': [0.75, -3.2],
  'liwan-lake-park': [-3.55, -2.7],
  'litchi-bay': [-3.65, -3.35],
  'liuhua-lake-park': [-1.75, -2.65],
  'liurong-temple': [-1.1, -3.2],
  'nanyue-palace-museum-site': [-0.85, -3.35],
  'shamian-island': [-3.55, -3.95],
  'museum-of-the-mausoleum-of-the-nanyue-king': [-1.15, -2.75],
  'yongqing-fang': [-3.25, -3.45],
  'cantonese-opera-art-museum': [-3.15, -3.55],
  'yuexiu-park': [-1.25, -2.95],
  'yuntai-garden': [-1.45, -0.2],
};

function CameraRig({ selectedId }: { selectedId: string | null }) {
  const { camera, controls } = useThree();
  const targetRef = useRef<{ pos: THREE.Vector3; look: THREE.Vector3 } | null>(null);

  useEffect(() => {
    if (selectedId) {
      const district = districtsData.find((item) => item.id === selectedId);
      if (district) {
        const cx = district.center[0];
        const cy = -district.center[1];
        targetRef.current = {
          pos: new THREE.Vector3(cx + 4.5, 9, cy + 10.5),
          look: new THREE.Vector3(cx, 0.2, cy),
        };
      }
    } else {
      // 退出聚焦时，确保 target 重置到真正的原点 [0, 0, 0]
      targetRef.current = {
        pos: new THREE.Vector3(14, 17, 23),
        look: new THREE.Vector3(0, 0, 0),
      };
    }
  }, [selectedId]);

  useFrame((_, delta) => {
    if (!controls || !targetRef.current) return;

    const target = targetRef.current;
    const posDist = camera.position.distanceTo(target.pos);
    // @ts-expect-error OrbitControls target is injected by makeDefault.
    const lookDist = controls.target.distanceTo(target.look);

    if (posDist > 0.08 || lookDist > 0.08) {
      camera.position.lerp(target.pos, delta * 2.6);
      // @ts-expect-error OrbitControls target is injected by makeDefault.
      controls.target.lerp(target.look, delta * 2.6);
      // @ts-expect-error OrbitControls update is available at runtime.
      controls.update();
    } else {
      // 动画结束后，显式确保 enablePan 处于激活状态
      targetRef.current = null;
      // @ts-expect-error OrbitControls enablePan is available at runtime.
      if (controls.enablePan !== undefined) controls.enablePan = true;
    }
  });

  return null;
}

function AttractionMarkers({
  selectedId,
  onDistrictSelect,
  onAttractionSelect,
}: {
  selectedId: string | null;
  onDistrictSelect: (id: string | null) => void;
  onAttractionSelect: (attraction: Attraction) => void;
}) {
  const markers = useMemo(() => {
    return attractions
      .map((attraction) => {
        const districtId = districtNameToId[attraction.district];
        const position = attractionPositionMap[attraction.id];
        if (!districtId || !position) return null;

        return {
          ...attraction,
          districtId,
          position,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, []);

  return (
    <>
      {markers.map((marker) => {
        const isVisible = !selectedId || selectedId === marker.districtId;
        if (!isVisible) return null;

        return (
          <group key={marker.id} position={[marker.position[0], marker.position[1], 1.1]}>
            <group
              onClick={(event) => {
                event.stopPropagation();
                onDistrictSelect(marker.districtId);
                onAttractionSelect(marker);
              }}
              onPointerOver={(event) => {
                event.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={(event) => {
                event.stopPropagation();
                document.body.style.cursor = 'auto';
              }}
            >
              <mesh position={[0, 0, 0.22]}>
                <sphereGeometry args={[0.08, 18, 18]} />
                <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={1.8} />
              </mesh>
              <mesh position={[0, 0, 0.07]}>
                <cylinderGeometry args={[0.018, 0.018, 0.28, 12]} />
                <meshStandardMaterial color="#f8fafc" metalness={0.4} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, -0.06]}>
                <coneGeometry args={[0.1, 0.18, 16]} />
                <meshStandardMaterial color="#fb7185" emissive="#be123c" emissiveIntensity={0.8} />
              </mesh>
            </group>

            <Html position={[0, 0, 0.48]} center distanceFactor={14} zIndexRange={[100, 0]}>
              <div className="pointer-events-none rounded-full border border-cyan-400/30 bg-slate-950/75 px-2 py-1 text-[10px] font-medium whitespace-nowrap text-white shadow-lg backdrop-blur-sm">
                {marker.name}
              </div>
            </Html>
          </group>
        );
      })}
    </>
  );
}

interface MapSceneProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAttractionSelect: (attraction: Attraction) => void;
}

export function MapScene({ selectedId, onSelect, onAttractionSelect }: MapSceneProps) {
  return (
    <div className="absolute inset-0 h-full w-full bg-[#0a1024]">
      <Canvas camera={{ position: [14, 17, 23], fov: 42 }} onPointerMissed={() => onSelect(null)}>
        <color attach="background" args={['#0a1024']} />
        <fogExp2 attach="fog" args={['#1a2035', 0.035]} />

        <ambientLight intensity={0.58} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, 10, -10]} intensity={0.8} color="#38bdf8" />

        <CameraRig selectedId={selectedId} />

        <group position={[0, 0, 0]}>
          <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[50, 50]} />
            <meshPhysicalMaterial
              color="#0a0f1e"
              roughness={0.2}
              metalness={0.8}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>

          <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            {districtsData.map((district) => {
              let landmark = null;
              if (district.id === 'tianhe') {
                landmark = (
                  <group>
                    <group position={[-0.4, 0, 0]}>
                      <EastTower />
                    </group>
                    <group position={[0.4, 0, 0]}>
                      <WestTower />
                    </group>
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
                  onClick={onSelect as (id: string) => void}
                  onPoiClick={onSelect as (id: string) => void}
                >
                  {landmark}
                </District>
              );
            })}

            <AttractionMarkers
              selectedId={selectedId}
              onDistrictSelect={onSelect}
              onAttractionSelect={onAttractionSelect}
            />
          </group>
        </group>

        <Particles count={200} />
        <LightRain count={5000} />
        <gridHelper args={[60, 60, '#22d3ee', '#1e293b']} position={[0, -0.1, 0]} />

        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          enablePan={true}
          panSpeed={1.35}
          screenSpacePanning={true}
          enableZoom={true}
          zoomSpeed={0.95}
          enableRotate={true}
          rotateSpeed={0.72}
          autoRotate={!selectedId}
          autoRotateSpeed={0.45}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.02}
          minDistance={6}
          maxDistance={85}
          target={[0, 0, 0]}
          makeDefault
        />

        <EffectComposer>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} />
        </EffectComposer>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
