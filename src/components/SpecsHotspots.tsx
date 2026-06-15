import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, X } from 'lucide-react';
import { TECH_SPECS } from '../data';
import { TechSpecPoint } from '../types';

interface SpecsHotspotsProps {
  accentHex: string;
}

export default function SpecsHotspots({ accentHex }: SpecsHotspotsProps) {
  const [activeSpec, setActiveSpec] = useState<TechSpecPoint | null>(null);

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {/* Interactive Pulsing Hotspots */}
      {TECH_SPECS.map((spec) => (
        <div
          key={spec.id}
          className="absolute pointer-events-auto"
          style={{ left: `${spec.x}%`, top: `${spec.y}%` }}
        >
          <button
            id={`hotspot-${spec.id}`}
            onClick={() => setActiveSpec(activeSpec?.id === spec.id ? null : spec)}
            className="relative flex items-center justify-center w-8 h-8 rounded-full focus:outline-none group"
            title={spec.name}
          >
            {/* Pulsing rings */}
            <span
              className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping"
              style={{ backgroundColor: accentHex }}
            />
            <span
              className="absolute inline-flex w-5 h-5 rounded-full opacity-40"
              style={{ backgroundColor: accentHex }}
            />
            {/* Center dot */}
            <div
              className="relative w-3.5 h-3.5 rounded-full border border-white flex items-center justify-center shadow-md transition-transform group-hover:scale-125"
              style={{ backgroundColor: accentHex }}
            >
              <div className="w-1 h-1 bg-white rounded-full" />
            </div>
          </button>

          {/* Individual Hotspot tooltip overlay */}
          <AnimatePresence>
            {activeSpec?.id === spec.id && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute z-50 w-64 p-4 mt-2 bg-neutral-900/95 backdrop-blur-md rounded-xl border border-neutral-800 text-white shadow-2xl -translate-x-1/2 left-1/2 md:translate-x-0 md:left-4"
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <Info className="w-4 h-4" style={{ color: accentHex }} />
                    <h4 className="text-xs font-mono tracking-wider text-neutral-400 uppercase">
                      {spec.title}
                    </h4>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSpec(null);
                    }}
                    className="p-0.5 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="text-sm font-semibold mb-1 text-white">{spec.name}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                  {spec.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
