import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { GuangzhouMapEmbed } from './components/GuangzhouMapEmbed.tsx';
import { AttractionDetailModal } from './components/AttractionDetailModal.tsx';
import { attractions, type Attraction } from './data/attractions.ts';
import { districtsData } from './components/MapScene.tsx';

function AttractionCarousel({ attraction }: { attraction: Attraction }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [attraction.id]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % attraction.images.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [attraction.images.length, attraction.id]);

  return (
    <div className="relative h-48 overflow-hidden rounded-[1.35rem] bg-slate-100">
      {attraction.images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`${attraction.name}-${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
            index === activeIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent px-4 pb-4 pt-10">
        <div className="flex gap-1.5">
          {attraction.images.map((image, index) => (
            <button
              key={`${image}-dot`}
              type="button"
              aria-label={`切换到第 ${index + 1} 张图片`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === activeIndex ? 'w-7 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-[0.24em] text-white backdrop-blur-sm">
          AUTO
        </div>
      </div>
    </div>
  );
}

function App() {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(null);
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const selectedDistrict = useMemo(() => {
    if (!selectedDistrictId) return null;
    return districtsData.find((district) => district.id === selectedDistrictId) ?? null;
  }, [selectedDistrictId]);

  const visibleAttractions = useMemo(() => {
    if (!selectedDistrict) return [];
    return attractions.filter((attraction) => attraction.district === selectedDistrict.name);
  }, [selectedDistrict]);

  const handleDistrictChange = (districtId: string | null) => {
    setSelectedDistrictId(districtId);
    setIsSidebarOpen(Boolean(districtId));
  };

  const handleAttractionOpen = (attraction: Attraction) => {
    const district = districtsData.find((item) => item.name === attraction.district);
    if (district) {
      setSelectedDistrictId(district.id);
      setIsSidebarOpen(true);
    }
    setSelectedAttraction(attraction);
    setIsDetailModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsDetailModalOpen(false);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950 font-sans text-white">
      <div className="fixed inset-0 z-0 h-screen w-screen">
        <GuangzhouMapEmbed
          selectedDistrictId={selectedDistrictId}
          onDistrictChange={handleDistrictChange}
          onAttractionSelect={handleAttractionOpen}
        />
      </div>

      <div className="pointer-events-none fixed inset-0 z-20 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_bottom,rgba(14,165,233,0.18),transparent_28%)]" />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-4 p-4 md:p-6">
        <div className="pointer-events-auto max-w-xl rounded-[1.75rem] border border-white/10 bg-slate-950/35 px-5 py-4 shadow-2xl backdrop-blur-xl md:px-6 md:py-5">
          <p className="text-[11px] font-semibold tracking-[0.42em] text-cyan-300/85">IMMERSIVE GUANGZHOU</p>
          <h1 className="mt-3 text-2xl font-black tracking-[0.08em] text-white md:text-4xl">广州市 3D 沉浸式地图</h1>
          <p className="mt-3 text-sm leading-7 text-slate-200/90 md:text-base">
            点击行政区聚焦城市片区，拖拽与平移视角探索空间层级；当选中区域后，左侧悬浮面板将展示对应景点卡片。
          </p>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-[10px] font-semibold tracking-[0.38em] text-cyan-300/70">快速导航</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { id: 'yuexiu', name: '越秀区' },
                { id: 'liwan', name: '荔湾区' },
                { id: 'tianhe', name: '天河区' },
                { id: 'haizhu', name: '海珠区' },
                { id: 'baiyun', name: '白云区' },
              ].map((district) => (
                <button
                  key={district.id}
                  type="button"
                  onClick={() => handleDistrictChange(district.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold tracking-[0.2em] transition ${
                    selectedDistrictId === district.id
                      ? 'border-cyan-300/60 bg-cyan-400/20 text-cyan-100'
                      : 'border-white/15 bg-white/10 text-white hover:border-cyan-300/40 hover:bg-white/15'
                  }`}
                >
                  {district.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen transition-transform duration-500 ease-out ${
          selectedDistrict && isSidebarOpen ? 'translate-x-0' : '-translate-x-[calc(100%-3.5rem)]'
        }`}
      >
        <div className="pointer-events-auto mt-24 flex h-[calc(100vh-7rem)] w-[min(28rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-r-[2rem] border border-white/10 border-l-0 bg-slate-950/45 shadow-[0_30px_120px_rgba(2,6,23,0.55)] backdrop-blur-2xl">
          <div className="border-b border-white/10 px-5 py-5 md:px-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.38em] text-cyan-300/85">FLOATING EXPLORER</p>
                <h2 className="mt-3 text-2xl font-black text-white">
                  {selectedDistrict ? selectedDistrict.name : '等待选择区域'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsSidebarOpen((current) => !current)}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold tracking-[0.22em] text-white transition hover:border-cyan-300/60 hover:bg-white/15"
              >
                {isSidebarOpen ? '收起' : '展开'}
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-200/85">
              {selectedDistrict
                ? `${selectedDistrict.description} 当前共收录 ${visibleAttractions.length} 个代表性景点，点击卡片或地图浮标可查看长文详情。`
                : '从地图中点击任一行政区后，此处将动态显示对应景点，并保持毛玻璃悬浮体验。'}
            </p>

            {selectedDistrict && (
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleDistrictChange(null)}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-white transition hover:border-rose-300/60 hover:bg-white/15"
                >
                  清空选择
                </button>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-cyan-100">
                  景点 {visibleAttractions.length}
                </span>
              </div>
            )}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 md:px-5 md:py-5">
            {selectedDistrict ? (
              visibleAttractions.length > 0 ? (
                <div className="space-y-4">
                  {visibleAttractions.map((attraction) => (
                    <article
                      key={attraction.id}
                      onClick={() => handleAttractionOpen(attraction)}
                      className="group cursor-pointer overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/8 p-3 shadow-lg transition duration-300 hover:scale-[1.02] hover:border-cyan-300/30 hover:bg-white/12 hover:shadow-2xl"
                    >
                      <div className="pointer-events-none">
                        <AttractionCarousel attraction={attraction} />
                      </div>

                      <div className="px-1 pb-1 pt-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-bold text-white">{attraction.name}</h3>
                            <p className="mt-1 text-xs font-medium tracking-[0.28em] text-cyan-300/85">{attraction.district}</p>
                          </div>
                          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-slate-100">
                            #{attraction.images.length}
                          </span>
                        </div>

                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-200/85">{attraction.description}</p>

                        <div className="mt-5 flex items-center justify-between gap-3">
                          <div className="text-xs tracking-[0.26em] text-slate-300">点击卡片查看详情</div>
                          <div className="rounded-full border border-cyan-300/25 bg-cyan-400/12 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-cyan-100 transition group-hover:bg-cyan-300/20">
                            打开详情
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[1.75rem] border border-dashed border-white/15 bg-white/5 px-6 py-12 text-center text-sm leading-7 text-slate-300">
                  当前区域暂无可展示景点。
                </div>
              )
            ) : (
              <div className="flex h-full min-h-[18rem] items-center justify-center rounded-[1.75rem] border border-dashed border-white/15 bg-white/5 px-6 text-center text-sm leading-7 text-slate-300">
                请选择地图中的行政区，左侧悬浮侧边栏将自动显示对应景点内容。
              </div>
            )}
          </div>
        </div>

        <div className="pointer-events-auto mt-32 ml-3 flex items-start">
          <button
            type="button"
            onClick={() => setIsSidebarOpen((current) => !current)}
            className="rounded-full border border-white/15 bg-slate-950/55 px-3 py-4 text-[11px] font-semibold tracking-[0.28em] text-white shadow-xl backdrop-blur-xl transition hover:border-cyan-300/60 hover:bg-slate-900/80"
          >
            {isSidebarOpen ? '◀' : '▶'}
          </button>
        </div>
      </aside>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 p-4 md:p-6">
        <div className="pointer-events-auto ml-auto max-w-md rounded-[1.75rem] border border-white/10 bg-slate-950/35 px-5 py-4 shadow-2xl backdrop-blur-xl">
          <p className="text-[11px] font-semibold tracking-[0.36em] text-cyan-300/85">CONTROL HINTS</p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-200/85">
            <li>· 左键拖拽旋转视角</li>
            <li>· 右键或双指拖拽平移地图</li>
            <li>· 滚轮缩放观察宏观与微观层级</li>
          </ul>
        </div>
      </div>

      <AttractionDetailModal
        attraction={selectedAttraction}
        open={isDetailModalOpen && Boolean(selectedAttraction)}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
