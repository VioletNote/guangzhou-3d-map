import { AnimatePresence, motion } from 'framer-motion';
import type { Attraction } from '../data/attractions.ts';

interface AttractionDetailModalProps {
  attraction: Attraction | null;
  open: boolean;
  onClose: () => void;
}

const bodyFontStyle = {
  fontFamily: '"SimSun", "KaiTi", serif',
};

export function AttractionDetailModal({ attraction, open, onClose }: AttractionDetailModalProps) {
  const sections = attraction?.detailedContent
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split('\n');
      return {
        title: lines[0]?.trim() ?? '',
        content: lines.slice(1).join('\n').trim(),
      };
    }) ?? [];

  return (
    <AnimatePresence>
      {open && attraction && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/35 px-4 py-6 backdrop-blur-sm md:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          onClick={onClose}
        >
          <motion.div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-white text-gray-800 shadow-[0_30px_120px_rgba(15,23,42,0.18)] md:min-h-[70vh] md:flex-row"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-bold tracking-[0.24em] text-gray-700 transition hover:border-black/20 hover:bg-gray-50"
            >
              关闭
            </button>

            <div className="relative hidden w-[40%] overflow-hidden bg-gray-100 md:block">
              <img src={attraction.images[0]} alt={attraction.name} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/88 to-transparent p-8">
                <p className="text-[11px] font-semibold tracking-[0.38em] text-gray-500">ATTRACTION FEATURE</p>
                <h2 className="mt-3 text-4xl font-black leading-tight text-gray-900">{attraction.name}</h2>
                <p className="mt-4 inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700">
                  {attraction.district}
                </p>
              </div>
            </div>

            <div className="flex min-h-[70vh] flex-1 flex-col bg-white text-gray-800">
              <div className="border-b border-gray-100 px-6 pb-6 pt-16 md:hidden">
                <p className="text-[11px] font-semibold tracking-[0.38em] text-gray-500">ATTRACTION FEATURE</p>
                <h2 className="mt-3 text-3xl font-black leading-tight text-gray-900">{attraction.name}</h2>
                <p className="mt-4 inline-flex rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700">
                  {attraction.district}
                </p>
                <div className="mt-6 overflow-hidden rounded-[1.75rem] bg-gray-100">
                  <img src={attraction.images[0]} alt={attraction.name} className="h-56 w-full object-cover" />
                </div>
              </div>

              <div className="flex items-start justify-between gap-6 border-b border-gray-100 px-6 py-6 md:px-8 md:py-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.34em] text-gray-500">MAGAZINE INTRO</p>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-gray-700" style={bodyFontStyle}>
                    {attraction.description}
                  </p>
                </div>
                <div className="hidden shrink-0 rounded-[1.5rem] border border-gray-200 bg-gray-50 px-5 py-4 text-right md:block">
                  <p className="text-[11px] font-semibold tracking-[0.26em] text-gray-500">图集数量</p>
                  <p className="mt-2 text-3xl font-black text-gray-900">{attraction.images.length}</p>
                </div>
              </div>

              <div className="grid min-h-0 flex-1 gap-0 md:grid-cols-[minmax(0,1fr)_240px]">
                <div className="min-h-0 overflow-y-auto px-6 py-6 md:px-8 md:py-8">
                  <div className="space-y-8">
                    {sections.map((section, index) => (
                      <section key={`${attraction.id}-section-${index}`} className="border-b border-gray-100 pb-8 last:border-b-0 last:pb-0">
                        <p className="text-[11px] font-semibold tracking-[0.3em] text-gray-400">SECTION {String(index + 1).padStart(2, '0')}</p>
                        <h3 className="mt-3 text-2xl font-black text-gray-900">{section.title}</h3>
                        <p className="mt-4 text-[17px] leading-9 text-gray-700" style={bodyFontStyle}>
                          {section.content}
                        </p>
                      </section>
                    ))}
                  </div>
                </div>

                <aside className="border-t border-gray-100 bg-gray-50/70 px-6 py-6 md:border-t-0 md:border-l md:border-gray-100 md:px-5">
                  <p className="text-[11px] font-semibold tracking-[0.32em] text-gray-500">PHOTO ESSAY</p>
                  <div className="mt-4 space-y-4">
                    {attraction.images.map((image, index) => (
                      <div key={`${attraction.id}-gallery-${index}`} className="overflow-hidden rounded-[1.4rem] bg-white shadow-sm ring-1 ring-black/5">
                        <img
                          src={image}
                          alt={`${attraction.name}-${index + 1}`}
                          className="h-28 w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
