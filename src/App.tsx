import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Play, Sliders, Info, ShieldCheck } from 'lucide-react';
import { COLORWAYS } from './data';
import { PreOrder } from './types';
import SpecsHotspots from './components/SpecsHotspots';
import WatchPreviewModal from './components/WatchPreviewModal';
import CustomizeDrawer from './components/CustomizeDrawer';
import PreOrderModal from './components/PreOrderModal';

export default function App() {
  const [activeFragrance, setActiveFragrance] = useState(COLORWAYS[0]);
  
  // Modals & Panels State
  const [previewOpen, setPreviewOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [preOrderOpen, setPreOrderOpen] = useState(false);
  
  // Customizer Fine-tuning State
  const [hueRotate, setHueRotate] = useState(0);
  const [capColor, setCapColor] = useState('default'); // Bouchon du flacon
  const [engravedText, setEngravedText] = useState('');
  
  // App-wide pre-order tracker
  const [ordersCount, setOrdersCount] = useState(0);

  // Sync pre-order counts
  const syncOrders = () => {
    try {
      const stored = localStorage.getItem('roger_perfume_preorders');
      if (stored) {
        const parsed = JSON.parse(stored) as PreOrder[];
        setOrdersCount(parsed.length);
      } else {
        setOrdersCount(0);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    syncOrders();
    const interval = setInterval(syncOrders, 1000);
    return () => clearInterval(interval);
  }, []);

  const resetCustomizer = () => {
    setHueRotate(0);
    setCapColor('default');
    setEngravedText('');
  };

  const selectFragrance = (fId: string) => {
    const f = COLORWAYS.find((c) => c.id === fId);
    if (f) {
      setActiveFragrance(f);
      resetCustomizer();
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020203] text-white flex flex-col justify-between overflow-x-hidden font-sans selection:bg-neutral-800">
      
      {/* 1. BRAND RADIAL GLOW CANVAS & CINEMATIC VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Fullscreen Looping Video Background tailored to each perfume's vibe */}
        {activeFragrance.videoUrl && (
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <video
              key={activeFragrance.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-100 transition-all duration-1000 scale-100"
              style={{
                filter: hueRotate ? `hue-rotate(${hueRotate}deg) contrast(1.15) brightness(0.95)` : 'contrast(1.15) brightness(0.95)',
              }}
            >
              <source src={activeFragrance.videoUrl} type="video/mp4" />
            </video>
            {/* Ultra-soft elegant vignette. Completely eliminated opaque backplanes as requested to let the loop shine */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
          </div>
        )}

        {/* Layer 1: Ambient deep glow */}
        <motion.div 
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.18, 0.28, 0.18],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={`absolute top-1/2 left-1/2 md:left-2/3 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full filter blur-[150px] transition-all duration-1000 bg-gradient-to-r ${activeFragrance.bgGlow}`}
          style={hueRotate ? { filter: `blur(150px) hue-rotate(${hueRotate}deg)` } : undefined}
        />

        {/* Layer 2: Dynamic bright core halo that rotates slowly */}
        <motion.div 
          animate={{
            scale: [1.1, 0.9, 1.1],
            opacity: [0.12, 0.22, 0.12],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 25, repeat: Infinity, ease: "linear" }
          }}
          className={`absolute top-1/2 left-1/2 md:left-2/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full filter blur-[120px] transition-all duration-1000 bg-gradient-to-tr ${activeFragrance.bgGlow}`}
          style={hueRotate ? { filter: `blur(120px) hue-rotate(${hueRotate}deg)` } : undefined}
        />

        {/* Layer 3: High-frequency accent shimmer halo */}
        <motion.div 
          animate={{
            y: [-35, 35, -35],
            x: [-20, 20, -20],
            scale: [1, 1.08, 1],
            opacity: [0.06, 0.14, 0.06]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 md:left-2/3 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full filter blur-[90px] transition-all duration-1000 bg-white/5"
        />

        {/* Subtle high contrast micro-grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* 2. LE HEADER NAVIGATION */}
      <header className="relative z-30 w-full px-6 py-6 md:px-12 flex items-center justify-between">
        {/* Left Side: ROGER SHOP minimalist geometric monogram logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => selectFragrance('sunset')}>
          <div className="w-9 h-9 rounded-lg border border-neutral-800 flex items-center justify-center bg-black/60 shadow-lg tracking-widest font-display font-black text-sm hover:border-neutral-500 transition-colors">
            R
          </div>
          <span className="font-display text-sm font-bold tracking-[0.3em] text-white uppercase hidden sm:block">
            ROGER<span className="text-neutral-500 font-light">.SHOP</span>
          </span>
        </div>

        {/* Middle: Interactive Links */}
        <nav className="hidden md:flex items-center gap-9 text-[10px] font-display font-bold tracking-[0.2em] text-neutral-400">
          <button onClick={() => selectFragrance('sunset')} className={`hover:text-white transition-colors cursor-pointer uppercase ${activeFragrance.id === 'sunset' ? 'text-white' : ''}`}>Black Amber</button>
          <button onClick={() => selectFragrance('blue')} className={`hover:text-white transition-colors cursor-pointer uppercase ${activeFragrance.id === 'blue' ? 'text-white' : ''}`}>Midnight Ocean</button>
          <button onClick={() => selectFragrance('volt')} className={`hover:text-white transition-colors cursor-pointer uppercase ${activeFragrance.id === 'volt' ? 'text-white' : ''}`}>Vert Émeraude</button>
          <button 
            onClick={() => setCustomizerOpen(true)}
            className="hover:text-white text-[#FF6B00] font-bold flex items-center gap-1.5 transition-colors cursor-pointer uppercase"
            id="nav-customize"
            style={{ color: activeFragrance.accentHex }}
          >
            <Sliders className="w-3.5 h-3.5" />
            Atelier Gravure
          </button>
          <button onClick={() => setPreviewOpen(true)} className="hover:text-white transition-colors cursor-pointer uppercase">Découverte</button>
        </nav>

        {/* Right Side Controls */}
        <div className="flex items-center gap-5">
          <button className="p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer" title="Recherche de notes">
            <Search className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setPreOrderOpen(true)}
            className="p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer relative" 
            title="Historique de coffrets"
            id="nav-cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {ordersCount > 0 && (
              <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 text-white rounded-full text-[8px] font-bold flex items-center justify-center animate-bounce">
                {ordersCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* 3. CORE HERO LAYOUT */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 items-center">
        
        {/* Left column information and controls */}
        <div className="space-y-6 md:space-y-8 text-left max-w-lg">
          <div className="space-y-2">
            {/* Elegant subheader */}
            <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-500 uppercase block font-semibold">
              HAUTE PARFUMERIE D'EXCEPTION
            </span>

            {/* Main Brand Title */}
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white uppercase leading-none"
            >
              ROGER SHOP
            </motion.h1>
            
            {/* Fragrance Name */}
            <motion.h2 
              key={activeFragrance.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase"
            >
              <span className={`bg-gradient-to-r ${activeFragrance.accentGradient} bg-clip-text text-transparent`}>
                {activeFragrance.subTitle}
              </span>
            </motion.h2>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase block" style={{ color: activeFragrance.accentHex }}>
              LE CORPS DE LA SÈVE
            </span>
            <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-sans font-light">
              {activeFragrance.description}
            </p>
          </div>

          {/* Fragrance selector buttons */}
          <div className="space-y-2.5">
            <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase block font-semibold">
              CHOISISSEZ VOTRE FRAGRANCE
            </span>
            <div className="flex items-center gap-3">
              {COLORWAYS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => selectFragrance(c.id)}
                  className={`w-8 h-8 rounded-full border transition-all flex items-center justify-center p-0.5 ${
                    activeFragrance.id === c.id
                      ? 'border-white scale-110 ring-2 ring-neutral-900 shadow-[0_0_15px_rgba(255,255,255,0.15)]'
                      : 'border-transparent hover:scale-105'
                  }`}
                  title={c.name}
                  id={`select-colorway-${c.id}`}
                >
                  <div 
                    className="w-full h-full rounded-full"
                    style={{ backgroundColor: c.accentHex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Purchase actions & dynamic pricing display */}
          <div className="flex items-center gap-6 pt-3">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block">Flacon 100 ml</span>
              <span className="text-2xl md:text-3xl font-mono font-bold text-white tracking-wide">
                {activeFragrance.price.toLocaleString('fr-FR', {
                  style: 'currency',
                  currency: 'EUR',
                })}
              </span>
            </div>
            
            {/* Purchase CTA */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setPreOrderOpen(true)}
              className={`px-8 py-4 text-xs font-bold font-display uppercase tracking-widest rounded-lg shadow-lg cursor-pointer transition-all duration-300 leading-none flex items-center gap-2 ${activeFragrance.buttonClass || 'bg-white text-black hover:bg-neutral-200'}`}
              id="cta-preorder"
              style={!activeFragrance.buttonClass ? { backgroundColor: activeFragrance.accentHex, color: '#000000' } : undefined}
            >
              Commander le coffret
            </motion.button>
          </div>
        </div>

        {/* Right column: Sleek perfume glass stage with interactive overlay fog mapping / hotspots */}
        <div className="relative flex items-center justify-center py-6 lg:py-0">
          
          {/* Shadows and glowing mist ring base */}
          <div className="absolute bottom-4 w-[60%] h-5 bg-black/70 rounded-full filter blur-xl opacity-90" />
          <div className="absolute w-[50%] h-44 rounded-full filter blur-[70px] opacity-20 pointer-events-none" style={{ backgroundColor: activeFragrance.accentHex }} />

          {/* Sillage/Vapor info active state tag */}
          <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5 bg-neutral-900/70 backdrop-blur-md border border-neutral-800/40 rounded-full py-1.5 px-3">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" style={{ backgroundColor: activeFragrance.accentHex }} />
            <span className="text-[9px] font-mono text-neutral-300 tracking-wider uppercase">Hotspots olfactifs actifs</span>
          </div>

          {/* Diamond engraving active show badge */}
          {engravedText && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute bottom-8 left-4 z-20 bg-black/90 border border-neutral-800 rounded-lg p-2.5 font-mono text-[9px] text-neutral-400 flex flex-col uppercase shadow-xl"
            >
              <span className="text-[8px] text-neutral-500">Gravure plaque</span>
              <strong className="text-white tracking-widest text-[11px] font-bold mt-0.5">{engravedText}</strong>
            </motion.div>
          )}

          {/* Floating interactive hotspot mapper */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative z-10 w-full max-w-sm md:max-w-md aspect-square flex items-center justify-center p-4"
          >
            {/* Elegant visual scan-ring to trace the essence sillage field in the video */}
            <div className="absolute inset-4 rounded-full border border-dashed border-white/10 animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute inset-12 rounded-full border border-neutral-800/40 animate-[spin_20s_linear_infinite_reverse] pointer-events-none" />
            <div className="absolute w-24 h-24 rounded-full bg-white/[0.02] border border-white/5 animate-pulse pointer-events-none" />

            {/* Interactive Hotspots showing exact component locations */}
            <SpecsHotspots accentHex={activeFragrance.accentHex} />
          </motion.div>
        </div>
      </main>

      {/* 4. FOOTER PREVIEW AND TRIVIA (As requested to keep layout completely congruent) */}
      <footer className="relative z-20 w-full py-8 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-900/60 bg-neutral-950/20 backdrop-blur-xs">
        <div className="hidden sm:block text-left">
          <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-semibold">Distillation d'Élite</p>
          <p className="text-xs text-neutral-400 font-sans mt-0.5 flex items-center gap-1.5">
            <ShieldCheck className="w-4.5 h-4.5 text-neutral-500" style={{ color: activeFragrance.accentHex }} />
            Concentré en Absolu durable 12h+.
          </p>
        </div>

        {/* Dynamic Watch Preview Trigger Button aligned in center */}
        <div className="flex justify-center flex-1">
          <button
            onClick={() => setPreviewOpen(true)}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
            id="footer-play-preview"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 group-hover:border-white group-hover:text-white transition-colors bg-black/40"
            >
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </motion.div>
            <div className="text-left font-display">
              <span className="text-[9px] font-bold tracking-widest text-neutral-400 block uppercase group-hover:text-white transition-colors">TESTER LE</span>
              <span className="text-[10px] font-bold tracking-widest block uppercase leading-none" style={{ color: activeFragrance.accentHex }}>VAPORISATEUR</span>
            </div>
          </button>
        </div>

        <div className="hidden sm:block text-right text-[10px] font-mono text-neutral-500 tracking-wider">
          ROGER PARFUMS D'EXCEPTION — COLL. 2026
        </div>
      </footer>

      {/* 5. MODALS & SLIDE PANELS */}
      {/* Heritage & Simulation info modal */}
      <WatchPreviewModal 
        isOpen={previewOpen} 
        onClose={() => setPreviewOpen(false)} 
        accentHex={activeFragrance.accentHex} 
      />

      {/* Customizer drawer (engraving, cap, intensity) */}
      <CustomizeDrawer
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        accentHex={activeFragrance.accentHex}
        hueRotate={hueRotate}
        setHueRotate={setHueRotate}
        laceColor={capColor}
        setLaceColor={setCapColor}
        engravedText={engravedText}
        setEngravedText={setEngravedText}
        resetCustomizer={resetCustomizer}
      />

      {/* Instant checkout/Pre-order panel */}
      <PreOrderModal
        isOpen={preOrderOpen}
        onClose={() => setPreOrderOpen(false)}
        fragrance={activeFragrance}
        hueRotate={hueRotate}
        laceColor={capColor}
        engravedText={engravedText}
        accentHex={activeFragrance.accentHex}
      />

    </div>
  );
}
