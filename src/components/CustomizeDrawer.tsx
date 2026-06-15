import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sliders, Palette, Edit3, Trash2 } from 'lucide-react';

interface CustomizeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  accentHex: string;
  hueRotate: number;
  setHueRotate: (deg: number) => void;
  laceColor: string;
  setLaceColor: (color: string) => void;
  engravedText: string;
  setEngravedText: (text: string) => void;
  resetCustomizer: () => void;
}

const CAP_OPTIONS = [
  { id: 'default', name: 'Acier Sablé Noir', colorClass: 'bg-neutral-800 border border-neutral-700' },
  { id: 'white', name: 'Platine Poli', colorClass: 'bg-stone-300 border border-neutral-200 shadow-inner' },
  { id: 'orange', name: 'Sunset Ambré', colorClass: 'bg-[#FF6B00] border border-orange-400' },
  { id: 'blue', name: 'Bleu Cobalt', colorClass: 'bg-[#0070F3] border border-blue-400' },
  { id: 'volt', name: 'Or Émerillon', colorClass: 'bg-[#CCFF00] border border-lime-400' },
];

export default function CustomizeDrawer({
  isOpen,
  onClose,
  accentHex,
  hueRotate,
  setHueRotate,
  laceColor,
  setLaceColor,
  engravedText,
  setEngravedText,
  resetCustomizer,
}: CustomizeDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 flex">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

          {/* Drawer Inner Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="relative w-full max-w-sm md:max-w-md bg-neutral-950 border-l border-neutral-800 shadow-2xl p-6 md:p-8 flex flex-col z-10 text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-neutral-900 bg-neutral-950">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5" style={{ color: accentHex }} />
                <h2 className="font-display text-lg font-bold uppercase tracking-wider">
                  Configurateur ROGER
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-neutral-900 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customizer body */}
            <div className="flex-1 overflow-y-auto py-6 space-y-8 pr-1">
              {/* Option 1: Live Hue Shift */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                    Spectre & Énergie Olfactive
                  </span>
                  <span className="text-xs font-mono font-bold" style={{ color: accentHex }}>
                    {hueRotate}° Shift
                  </span>
                </div>
                <div className="p-4 bg-neutral-900/40 rounded-xl border border-neutral-900 space-y-4">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-neutral-400" />
                    <span className="text-xs text-neutral-400 font-sans">
                      Ajustez les harmoniques colorées de la brume aromatique entourant votre flacon en temps réel.
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={hueRotate}
                    onChange={(e) => setHueRotate(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
                    style={{ accentColor: accentHex }}
                  />
                  <div className="flex justify-between text-[10px] font-mono text-neutral-600">
                    <span>Doux</span>
                    <span>Aérien</span>
                    <span>Équilibré</span>
                    <span>Intense</span>
                    <span>Absolu</span>
                  </div>
                </div>
              </div>

              {/* Option 2: Cap Custom Finish */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                    Métal du Bouchon Scellé
                  </span>
                  <span className="text-xs font-mono font-semibold capitalize text-neutral-300">
                    {CAP_OPTIONS.find((l) => l.id === laceColor)?.name || 'Original'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5 p-4 bg-neutral-900/40 rounded-xl border border-neutral-900">
                  {CAP_OPTIONS.map((cap) => (
                    <button
                      key={cap.id}
                      onClick={() => setLaceColor(cap.id)}
                      className={`w-8 h-8 rounded-full transition-transform flex items-center justify-center ${
                        cap.colorClass
                      } ${
                        laceColor === cap.id
                          ? 'ring-2 ring-offset-2 ring-offset-neutral-950 scale-110'
                          : 'hover:scale-105'
                      }`}
                      style={
                        laceColor === cap.id
                          ? { '--tw-ring-color': accentHex } as React.CSSProperties
                          : undefined
                      }
                      title={cap.name}
                    >
                      {laceColor === cap.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-950" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 3: Engraving Custom text */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                    Gravure Fine Signature
                  </span>
                  <span className="text-xs font-mono text-neutral-500">Max 10 cars</span>
                </div>
                <div className="p-4 bg-neutral-900/40 rounded-xl border border-neutral-900 space-y-3">
                  <div className="relative">
                    <Edit3 className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                    <input
                      type="text"
                      maxLength={10}
                      value={engravedText}
                      onChange={(e) => setEngravedText(e.target.value.toUpperCase())}
                      placeholder="GRAVURE (EX: M.A 1998)"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-offset-1 text-white placeholder-neutral-600 font-mono tracking-wider"
                      style={{ '--tw-ring-color': accentHex } as React.CSSProperties}
                    />
                  </div>
                  <p className="text-[10px] text-neutral-500 leading-relaxed font-sans">
                    Vos initiales d'excellence seront délicatement gravées à l'acier diamanté sur l'anneau principal de la buse.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="pt-6 border-t border-neutral-900 bg-neutral-950 space-y-3">
              {(hueRotate !== 0 || laceColor !== 'default' || engravedText !== '') && (
                <button
                  onClick={resetCustomizer}
                  className="w-full py-2.5 text-xs text-red-400 hover:text-red-300 bg-red-950/10 hover:bg-red-950/20 border border-red-900/30 rounded-xl flex items-center justify-center gap-1.5 transition-colors font-mono uppercase"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Réinitialiser l'atelier
                </button>
              )}
              <button
                onClick={onClose}
                className="w-full py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all font-display text-center"
                style={{ backgroundColor: accentHex, color: '#000000' }}
              >
                Valider & Fermer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
