import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ShoppingBag, Truck, History } from 'lucide-react';
import { Fragrance, PreOrder } from '../types';

interface PreOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  fragrance: Fragrance;
  hueRotate: number;
  laceColor: string;
  engravedText: string;
  accentHex: string;
}

const BOTTLE_VOLUMES = ['30 ml', '50 ml', '100 ml', '200 ml'];

export default function PreOrderModal({
  isOpen,
  onClose,
  fragrance,
  hueRotate,
  laceColor,
  engravedText,
  accentHex,
}: PreOrderModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Size/Review, 2: Form/Specs, 3: Success
  const [selectedVolume, setSelectedVolume] = useState<string>('100 ml');
  const [email, setEmail] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [preOrdersLog, setPreOrdersLog] = useState<PreOrder[]>([]);
  const [showLogView, setShowLogView] = useState<boolean>(false);

  // Load history from Local Storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('roger_perfume_preorders');
      if (stored) {
        setPreOrdersLog(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, [isOpen]);

  const handleSubmitPreOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !address) return;

    const newOrder: PreOrder = {
      id: `ROG-${Math.floor(100000 + Math.random() * 900000)}`,
      fragranceId: fragrance.id,
      volume: selectedVolume,
      email,
      name,
      address,
      date: new Date().toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      status: 'confirmed',
    };

    const updated = [newOrder, ...preOrdersLog];
    setPreOrdersLog(updated);
    try {
      localStorage.setItem('roger_perfume_preorders', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    setStep(3);
  };

  const cleanOrderHistory = () => {
    setPreOrdersLog([]);
    try {
      localStorage.removeItem('roger_perfume_preorders');
    } catch (err) {
      console.error(err);
    }
  };

  const handleClose = () => {
    setStep(1);
    setShowLogView(false);
    onClose();
  };

  // Adjust price dynamically by size factor
  const getDynamicPrice = () => {
    let basePrice = fragrance.price;
    if (selectedVolume === '30 ml') return basePrice * 0.65;
    if (selectedVolume === '50 ml') return basePrice * 0.8;
    if (selectedVolume === '200 ml') return basePrice * 1.6;
    return basePrice; // 100 ml is default
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          {/* Backdrop dismiss */}
          <div className="absolute inset-0 block" onClick={handleClose} />

          {/* Dialog Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl z-10 text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-neutral-900 bg-neutral-900/40">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-neutral-400" style={{ color: accentHex }} />
                <h2 className="font-display text-base font-bold uppercase tracking-wider">
                  {showLogView ? 'Vos Commandes ROGER' : `Coffret : ${fragrance.name}`}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {preOrdersLog.length > 0 && (
                  <button
                    onClick={() => setShowLogView(!showLogView)}
                    className="p-1 px-3 text-[10px] font-mono tracking-wider rounded-md border border-neutral-800 hover:bg-neutral-900 text-neutral-400 hover:text-white transition-colors flex items-center gap-1"
                    title="Voir Historique"
                  >
                    <History className="w-3 h-3" />
                    {showLogView ? "Formulaire" : `Logs (${preOrdersLog.length})`}
                  </button>
                )}
                <button
                  onClick={handleClose}
                  className="p-1.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* If Show Order History Log */}
            {showLogView ? (
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {preOrdersLog.length === 0 ? (
                  <p className="text-center text-xs text-neutral-500 py-8 font-sans">
                    Aucune réservation enregistrée localement.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {preOrdersLog.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 bg-neutral-900/50 rounded-xl border border-neutral-900 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono font-bold text-white uppercase tracking-wider">
                              {order.id}
                            </span>
                            <span className="bg-emerald-950 text-emerald-400 border border-emerald-900/40 font-mono text-[9px] px-1.5 py-0.5 rounded-full uppercase font-bold">
                              {order.status}
                            </span>
                          </div>
                          <p className="text-neutral-400 font-sans">
                            Destinataire : <span className="text-white font-medium">{order.name}</span>
                          </p>
                          <p className="text-neutral-500 font-sans text-[11px] mt-0.5">
                            Parfum : {order.fragranceId === 'sunset' ? 'Black Amber' : order.fragranceId === 'blue' ? 'Midnight Ocean' : 'Vert Émeraude'} — Volume : {order.volume}
                          </p>
                        </div>
                        <div className="text-left md:text-right border-t md:border-t-0 pt-2 md:pt-0 border-neutral-800/40">
                          <span className="text-neutral-400 font-mono block">Commandé le</span>
                          <span className="text-neutral-500 text-[11px] font-sans">{order.date}</span>
                        </div>
                      </div>
                    ))}
                    <div className="pt-2 text-center">
                      <button
                        onClick={cleanOrderHistory}
                        className="text-red-400 hover:text-red-300 font-mono text-[10px] uppercase hover:underline"
                      >
                        Vider l'historique de commandes
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Wizard Steps */
              <div className="p-6">
                {/* Step 1: Volume & Review Configuration */}
                {step === 1 && (
                  <div className="space-y-6">
                    {/* Size Selector */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                          Sélectionnez le Volume du Flacon
                        </span>
                        <span className="text-xs text-neutral-500">Intensité préservée</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2.5">
                        {BOTTLE_VOLUMES.map((volume) => (
                          <button
                            key={volume}
                            onClick={() => setSelectedVolume(volume)}
                            className={`py-2 rounded-xl text-xs font-mono tracking-wider font-semibold border transition-all ${
                              selectedVolume === volume
                                ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.1)] scale-[1.03]'
                                : 'bg-neutral-900 border-neutral-900 hover:border-neutral-800 hover:bg-neutral-800 text-neutral-300'
                            }`}
                          >
                            {volume}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Review customized configuration specs */}
                    <div className="p-4 bg-neutral-900/30 rounded-xl border border-neutral-900/60 text-xs space-y-2.5">
                      <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-500 block mb-1">
                        Configuration de votre flacon d'élite
                      </span>
                      <div className="flex items-center justify-between font-sans">
                        <span className="text-neutral-400">Parfum sélectionné :</span>
                        <span className="font-semibold text-white">{fragrance.name}</span>
                      </div>
                      <div className="flex items-center justify-between font-sans">
                        <span className="text-neutral-400">Intensité sillage :</span>
                        <span className="font-mono text-neutral-300">
                          {hueRotate === 0 ? 'Calibrage d\'origine' : `Pivoté de +${hueRotate}°`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between font-sans">
                        <span className="text-neutral-400">Bouchon métallique :</span>
                        <span className="text-stone-300 capitalize">
                          {laceColor === 'default'
                            ? 'Acier Sablé Noir'
                            : laceColor === 'white'
                            ? 'Platine Poli'
                            : laceColor === 'orange'
                            ? 'Sunset Ambré'
                            : laceColor === 'blue'
                            ? 'Bleu Cobalt'
                            : 'Or Émerillon'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between font-sans">
                        <span className="text-neutral-400">Gravure Initiale :</span>
                        <span className="font-mono font-bold tracking-widest text-white">
                          {engravedText || 'AUCUNE GRAVURE'}
                        </span>
                      </div>
                    </div>

                    {/* Pre-order Summary Banner */}
                    <div className="flex items-center justify-between border-t border-neutral-900 pt-5 mt-5">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-neutral-500 block">Total estimé</span>
                        <span className="text-xl font-mono font-bold text-white">
                          {getDynamicPrice().toLocaleString('fr-FR', {
                            style: 'currency',
                            currency: 'EUR',
                          })}
                        </span>
                      </div>
                      <button
                        onClick={() => setStep(2)}
                        className="py-3 px-6 text-xs font-bold font-display uppercase tracking-wider rounded-xl transition-all font-semibold"
                        style={{ backgroundColor: accentHex, color: '#000000' }}
                      >
                        Espace de Livraison
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Shipping Form */}
                {step === 2 && (
                  <form onSubmit={handleSubmitPreOrder} className="space-y-4">
                    <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-500 block mb-2">
                      Coordonnées & Adresse de Livraison
                    </span>
                    <div className="space-y-3.5">
                      <div>
                        <label className="text-[10px] font-mono text-neutral-500 uppercase block mb-1 font-semibold">Nom Complet</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex: Roger Merveille"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-700"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-neutral-500 uppercase block mb-1 font-semibold">Email d'expédition</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Ex: roger.m@domain.com"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-700"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-neutral-500 uppercase block mb-1 font-semibold">Adresse de Livraison</label>
                        <textarea
                          required
                          rows={2}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Rue, code postal, ville et pays"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-700 resize-none"
                        />
                      </div>
                    </div>

                    {/* Trust assurances block */}
                    <div className="flex gap-2.5 p-3.5 bg-neutral-900/20 border border-neutral-900 rounded-lg mt-4 text-[10px] text-neutral-400 font-sans">
                      <Truck className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                      <p>
                        <strong>Coffret Sceau Premium :</strong> Emballage antichoc isotherme doublé de soie avec ruban gravé. Expédié à température contrôlée sous 3 à 5 jours ouvrés.
                      </p>
                    </div>

                    {/* Pre-order Actions */}
                    <div className="flex items-center justify-between border-t border-neutral-900 pt-5 mt-5">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="py-2.5 px-4 text-xs font-semibold hover:bg-neutral-900 text-neutral-400 hover:text-white rounded-lg transition-all"
                      >
                        Retour
                      </button>
                      <button
                        type="submit"
                        className="py-3 px-6 text-xs font-bold font-display uppercase tracking-wider rounded-xl transition-all"
                        style={{ backgroundColor: accentHex, color: '#000000' }}
                      >
                        Confirmer mon parfum
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 3: Success Confirmation */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-5"
                  >
                    <div className="flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-900 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.2)]">
                        <Check className="w-8 h-8" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">
                        Réservation Enregistrée !
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed font-sans max-w-sm mx-auto">
                        Félicitations, <strong className="text-white">{name}</strong> ! Votre commande d'Extrait de parfum d'élite de la <strong>Maison ROGER</strong> est confirmée. Vos détails de suivi ont été envoyés à <strong className="text-white">{email}</strong>.
                      </p>
                    </div>

                    {/* Shipping stats summary */}
                    <div className="max-w-xs mx-auto grid grid-cols-2 gap-2 text-left">
                      <div className="p-3 bg-neutral-900/40 rounded-lg border border-neutral-900 text-[10px]">
                        <span className="text-neutral-500 font-mono block">Volume sélectionné</span>
                        <span className="text-white font-mono font-bold mt-0.5 block">{selectedVolume}</span>
                      </div>
                      <div className="p-3 bg-neutral-900/40 rounded-lg border border-neutral-900 text-[10px]">
                        <span className="text-neutral-500 font-mono block">Gravure</span>
                        <span className="text-white font-mono font-bold mt-0.5 block tracking-widest">{engravedText || 'Flacon Standard'}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-900">
                      <button
                        onClick={handleClose}
                        className="py-2.5 px-6 text-xs text-black font-semibold bg-white hover:bg-neutral-200 rounded-lg transition-colors font-display uppercase tracking-wider"
                      >
                        Retourner au salon
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
