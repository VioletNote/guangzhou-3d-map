import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InfoCardProps {
  district: {
    name: string;
    description: string;
  } | null;
  onClose: () => void;
}

export function InfoCard({ district, onClose }: InfoCardProps) {
  return (
    <AnimatePresence>
      {district && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 md:bottom-8 w-80 bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(6,182,212,0.15)] text-slate-100 z-10"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-6 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
            <h2 className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {district.name}
            </h2>
          </div>
          
          <p className="text-slate-300 leading-relaxed text-sm">
            {district.description}
          </p>
          
          <div className="mt-5 pt-4 border-t border-slate-700/50 flex flex-col gap-3">
            <a 
              href="#" 
              className="w-full py-2.5 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/50 rounded-lg text-cyan-300 flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              onClick={(e) => {
                e.preventDefault();
                window.open('https://www.google.com/search?q=' + encodeURIComponent(district.name + ' 核心景点'), '_blank');
              }}
            >
              进入传送门 <ExternalLink size={16} />
            </a>
            <div className="flex justify-end gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


