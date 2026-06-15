import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Wind, Radio } from 'lucide-react';
import { PERFUME_TRIVIA } from '../data';

interface WatchPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  accentHex: string;
}

export default function WatchPreviewModal({ isOpen, onClose, accentHex }: WatchPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<'heritage' | 'simulator'>('heritage');
  const [sprayPressure, setSprayPressure] = useState<number>(100); // 100% pressure inside nozzle
  const [isSpraying, setIsSpraying] = useState<boolean>(false);
  const [sprayCycles, setSprayCycles] = useState<number>(0);

  const triggerSpray = () => {
    if (isSpraying) return;
    setIsSpraying(true);
    setSprayPressure(25); // Drops during release
    setTimeout(() => {
      setSprayPressure(100); // Re-pressurizes
      setIsSpraying(false);
      setSprayCycles((prev) => prev + 1);
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          {/* Backdrop dismiss */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-3xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-neutral-900 bg-neutral-900/40">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: accentHex }}
                />
                <h2 className="font-display text-lg font-bold text-white tracking-wide uppercase">
                  Technologie Olfactive & Héritage
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                id="close-preview-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sub-tabs */}
            <div className="flex border-b border-neutral-900 bg-neutral-950 px-6">
              <button
                onClick={() => setActiveTab('heritage')}
                className={`py-3 px-4 font-display text-xs font-semibold uppercase tracking-wider relative transition-colors ${
                  activeTab === 'heritage' ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Héritage & Conception
                {activeTab === 'heritage' && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: accentHex }}
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab('simulator')}
                className={`py-3 px-4 font-display text-xs font-semibold uppercase tracking-wider relative transition-colors ${
                  activeTab === 'simulator' ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Simulateur de Nébulisation
                {activeTab === 'simulator' && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: accentHex }}
                  />
                )}
              </button>
            </div>

            {/* Core Content */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh]">
              {activeTab === 'heritage' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {PERFUME_TRIVIA.map((item, index) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-5 bg-neutral-900/50 rounded-xl border border-neutral-800"
                      >
                        <span
                          className="font-mono text-xs font-semibold uppercase block mb-1.5"
                          style={{ color: accentHex }}
                        >
                          Chapitre 0{index + 1}
                        </span>
                        <h3 className="text-sm font-display font-bold text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                          {item.detail}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="p-4 bg-neutral-900/20 border border-neutral-800 rounded-xl flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
                    <div
                      className="p-3 rounded-xl flex-shrink-0"
                      style={{ backgroundColor: `${accentHex}15` }}
                    >
                      <Play className="w-6 h-6" style={{ color: accentHex }} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Prêt à libérer la puissance de l'extrait ?</h4>
                      <p className="text-xs text-neutral-400 mt-0.5 font-sans">
                        Chaque fragrance de la Maison ROGER SHOP associe des absolus prestigieux de Grasse à une bouteille monolithique d'avant-garde. Testez la nébulisation dynamique dans l'onglet simulateur.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'simulator' && (
                <div className="text-center space-y-6">
                  <div className="max-w-md mx-auto">
                    <p className="text-xs text-neutral-400 mb-6 font-sans">
                      Cliquez sur la buse de l'atomiseur calibré ci-dessous pour déclencher une micro-goutte de parfum et visualiser la cinétique de sillage de la Maison ROGER.
                    </p>

                    {/* Interactive Spray Pod */}
                    <div className="relative flex items-center justify-center p-8 bg-neutral-900/30 border border-neutral-900 rounded-2xl mb-6">
                      <motion.div
                        animate={{
                          scale: isSpraying ? 0.92 : 1,
                          filter: isSpraying ? 'brightness(1.1)' : 'brightness(1)',
                        }}
                        onClick={triggerSpray}
                        className="w-44 h-24 rounded-full border-4 flex flex-col items-center justify-center cursor-pointer select-none transition-shadow relative overflow-hidden active:scale-95 group shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                        style={{
                          borderColor: accentHex,
                          backgroundColor: `${accentHex}15`,
                          boxShadow: isSpraying ? `0 0 35px ${accentHex}50` : `0 0 15px rgba(0,0,0,0.5)`,
                        }}
                      >
                        {/* Shimmer/Reflection */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />

                        {/* Interactive Spray Ring Vapors */}
                        <AnimatePresence>
                          {isSpraying && (
                            <motion.div
                              initial={{ scale: 0.8, opacity: 0.8 }}
                              animate={{ scale: 1.8, opacity: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.4 }}
                              className="absolute w-28 h-28 rounded-full border border-dashed pointer-events-none"
                              style={{ borderColor: accentHex }}
                            />
                          )}
                        </AnimatePresence>
                        
                        <Wind className="w-6 h-6 mb-1 text-white animate-pulse" />
                        <span className="text-xs font-mono font-bold tracking-widest text-white">
                          ATOMISER
                        </span>
                        
                        {/* Dynamic spray nozzle visual */}
                        <div className="w-5 h-1.5 bg-neutral-800 rounded-b-md mt-1" />
                      </motion.div>

                      {/* Hot indicator */}
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 border border-neutral-800 rounded-md px-2 py-0.5">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                        <span className="text-[9px] font-mono text-neutral-400">DIFFUSION LIVE</span>
                      </div>
                    </div>

                    {/* Simulation Telemetry */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-neutral-900/40 border border-neutral-900 rounded-lg">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">Pression Buse</span>
                        <span className="text-sm font-mono font-semibold text-white">
                          {sprayPressure.toFixed(0)}%
                        </span>
                      </div>
                      <div className="p-3 bg-neutral-900/40 border border-neutral-900 rounded-lg">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">Nuage / Brume</span>
                        <span className="text-sm font-mono font-semibold text-white">
                          {isSpraying ? 'Pulvérisé' : 'Prêt'}
                        </span>
                      </div>
                      <div className="p-3 bg-neutral-900/40 border border-neutral-900 rounded-lg">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">Pulvérisations</span>
                        <span className="text-sm font-mono font-semibold text-white">
                          {sprayCycles}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-neutral-500 mt-4 leading-relaxed font-sans">
                      Notre injecteur breveté répartit des micro-gouttes denses pour stabiliser les molécules d'essence sans mouiller le support, fixant les fragrances durablement.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer and dynamic actions */}
            <div className="p-5 border-t border-neutral-900 bg-neutral-950 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-neutral-500 tracking-wide font-sans">
                ROGER SHOP — Studio Parfumerie d'Élite — Édition Limitée 2026
              </span>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2 text-xs font-semibold bg-white text-black hover:bg-neutral-200 rounded-lg transition-colors font-display uppercase tracking-wider"
              >
                Fermer l'aperçu
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
