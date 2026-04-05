import { useMemo } from 'react';
import type { Attraction } from '../data/attractions.ts';
import { MapScene, districtsData } from './MapScene.tsx';

interface GuangzhouMapEmbedProps {
  selectedDistrictId: string | null;
  onDistrictChange: (districtId: string | null) => void;
  onAttractionSelect: (attraction: Attraction) => void;
}

export function GuangzhouMapEmbed({ selectedDistrictId, onDistrictChange, onAttractionSelect }: GuangzhouMapEmbedProps) {
  const selectedDistrict = useMemo(() => {
    if (!selectedDistrictId) return null;
    return districtsData.find((district) => district.id === selectedDistrictId) ?? null;
  }, [selectedDistrictId]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a1024]">
      <MapScene
        selectedId={selectedDistrictId}
        onSelect={onDistrictChange}
        onAttractionSelect={onAttractionSelect}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 p-6 md:p-8">
        <p className="text-sm font-medium tracking-[0.35em] text-cyan-300/80">GUANGZHOU 3D MAP</p>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300/90 md:text-base">
          当前场景已升级为沉浸式全屏浏览模式：支持宏观缩放、顺滑平移与行政区聚焦，景点详情通过悬浮 UI 与动态弹窗呈现。
        </p>
      </div>

      {selectedDistrict && (
        <div className="pointer-events-none absolute bottom-6 right-6 z-10 hidden max-w-sm rounded-3xl border border-cyan-400/20 bg-slate-950/55 p-5 text-left shadow-2xl backdrop-blur-md lg:block">
          <p className="text-xs tracking-[0.3em] text-cyan-300/80">SELECTED DISTRICT</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{selectedDistrict.name}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{selectedDistrict.description}</p>
        </div>
      )}
    </div>
  );
}
