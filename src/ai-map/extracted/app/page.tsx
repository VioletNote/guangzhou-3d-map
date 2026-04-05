'use client';

import React, { useState } from 'react';
import { MapScene, districtsData } from '../components/MapScene';
import { InfoCard } from '../components/InfoCard';

export default function Home() {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(null);

  const selectedDistrict = React.useMemo(() => {
    if (!selectedDistrictId) return null;
    return districtsData.find((d) => d.id === selectedDistrictId) || null;
  }, [selectedDistrictId]);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#0a1024]">
      {/* 3D Scene Background */}
      <MapScene 
        selectedId={selectedDistrictId} 
        onSelect={setSelectedDistrictId} 
        onPoiSelect={setSelectedDistrictId}
      />

      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 pointer-events-none z-10">
        <h1 className="text-3xl font-bold text-slate-100 tracking-wider">
          广州市行政区划 <span className="text-cyan-400 font-light">3D 概览</span>
        </h1>
        <p className="text-slate-400 mt-2 text-sm max-w-md">
          拖拽以旋转视角，滚动鼠标缩放。点击各个区块或景点查看详细信息。
        </p>
      </div>

      {/* UI Info Card */}
      <InfoCard 
        district={selectedDistrict} 
        onClose={() => setSelectedDistrictId(null)} 
      />
    </main>
  );
}


