import { Fragrance, TechSpecPoint } from './types';

// Concrete assets generated in the sandbox environment representing luxury perfumes
export const COLORWAYS: Fragrance[] = [
  {
    id: 'sunset',
    name: 'Black Amber',
    title: 'ROGER SHOP',
    subTitle: 'Black Amber',
    description: "Un sillage mystérieux et impérial où la volupté de l'ambre noble s'unit aux notes sombres de tabac miellé et de bois d'oud précieux. Enveloppé d'une brume envoûtante de caractère, il incarne l'élégance absolue et masculine signée ROGER SHOP.",
    price: 185.00,
    image: '/src/assets/images/roger_black_amber_1781395372834.jpg',
    accentColor: 'orange-500',
    accentHex: '#FF6B00',
    bgGlow: 'from-orange-600/15 via-orange-900/5 to-transparent',
    accentGradient: 'from-[#FF6B00] to-[#FF4500]',
    textAccentClass: 'text-[#FF6B00]',
    buttonClass: 'bg-gradient-to-r from-[#FF6B00] to-[#E55A00] text-white hover:shadow-[0_0_20px_rgba(255,107,0,0.4)]',
    videoUrl: 'https://res.cloudinary.com/dpa4ocuzy/video/upload/v1781395234/Perfume_bottle_with_smoke_202606140053_edfpft.mp4',
    specs: [
      'Notes de tête : Ambre noir & Bergamote sauvage',
      "Notes de cœur : Tabac miellé & Bois d'oud impérial",
      'Notes de fond : Patchouli intense & Vanille noire',
      'Concentration : Extrait de Parfum (24% de sève)'
    ]
  },
  {
    id: 'blue',
    name: 'Midnight Ocean',
    title: 'ROGER SHOP',
    subTitle: 'Midnight Ocean',
    description: "Une fraîcheur magnétique inspirée des abysses marines nocturnes. La vivacité de la sauge sauvage et de la bergamote givrée s'entremêle aux accords profonds d'ambre gris et de musc de caractère. Un sillage frais à l'expression indomptable.",
    price: 165.00,
    image: '/src/assets/images/roger_midnight_ocean_1781395388292.jpg',
    accentColor: 'blue-500',
    accentHex: '#0070F3',
    bgGlow: 'from-blue-600/15 via-blue-900/5 to-transparent',
    accentGradient: 'from-[#0072FF] to-[#00C6FF]',
    textAccentClass: 'text-[#00C6FF]',
    buttonClass: 'bg-gradient-to-r from-[#0072FF] to-[#0054B4] text-white hover:shadow-[0_0_20px_rgba(0,114,255,0.4)]',
    videoUrl: 'https://res.cloudinary.com/dpa4ocuzy/video/upload/v1781395234/Perfume_bottle_with_smoke_202606140053_edfpft.mp4',
    specs: [
      'Notes de tête : Sel iodé, Algues marines & Citron givré',
      'Notes de cœur : Sauge sclarée & Ambre gris de lune',
      'Notes de fond : Musc de caractère & Bois de Santal de Mysore',
      'Concentration : Extrait de Parfum (22% de sève)'
    ]
  },
  {
    id: 'volt',
    name: 'Vert Émeraude',
    title: 'ROGER SHOP',
    subTitle: 'Vert Émeraude',
    description: "L'énergie pure de la nature à son apogée contemporaine. Un accord d'avant-garde où le vétiver brut fusionne avec la menthe ciselée, les accords fumés et le peps du yuzu sauvage. Un parfum fusant, dynamique et intensément addictif.",
    price: 175.00,
    image: '/src/assets/images/roger_vert_emeraude_1781395402729.jpg',
    accentColor: 'lime-400',
    accentHex: '#CCFF00',
    bgGlow: 'from-lime-600/15 via-lime-900/5 to-transparent',
    accentGradient: 'from-[#D2FF00] to-[#86E300]',
    textAccentClass: 'text-[#CCFF00]',
    buttonClass: 'bg-gradient-to-r from-[#CCFF00] to-[#A0D400] text-black hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] font-semibold',
    videoUrl: 'https://res.cloudinary.com/dpa4ocuzy/video/upload/v1781395234/Perfume_bottle_with_smoke_202606140053_edfpft.mp4',
    specs: [
      'Notes de tête : Accord yuzu sauvage & Rhubarbe croquante',
      'Notes de cœur : Menthe froissée & Gingembre de Malabar',
      'Notes de fond : Vétiver de Haïti & Enclive de cèdre fumé',
      'Concentration : Extrait de Parfum (23% de sève)'
    ]
  }
];

export const TECH_SPECS: TechSpecPoint[] = [
  {
    id: 'glass',
    name: 'Verre Massif Noir Mat',
    title: 'Lightproof Dark Vessel',
    description: "Un flacon d'exception en cristal massif noir mat traité, entièrement étanche aux rayonnements lumineux pour préserver la structure sensorielle intime de la fragrance.",
    x: 45,
    y: 52
  },
  {
    id: 'vapo',
    name: "Nébuliseur d'Élite",
    title: 'Precision Micro-Diffuser',
    description: "Une pompe de micro-atomisation sophistiquée qui libère un nuage de vapeur ultra-homogène de micro-gouttes pour une adhésion sensuelle prolongée sur la peau.",
    x: 50,
    y: 28
  },
  {
    id: 'essence',
    name: 'Essences Précieuses de Grasse',
    title: 'Noble Grasse Absolutes',
    description: "Une formule olfactive hautement concentrée intégrant des huiles de sève distillées en France et enrichies d'accords d'ambre et de musc de caractère.",
    x: 55,
    y: 72
  }
];

export const PERFUME_TRIVIA = [
  {
    title: "La Maison ROGER SHOP",
    detail: "Fondée sur l'exigence suprême de la haute parfumerie créative, la Maison ROGER SHOP dessine les contours d'une élégance moderne affranchie des conventions. Chaque vaporisation raconte une histoire rebelle et mémorable."
  },
  {
    title: "Nébulisation & Sillage 12h",
    detail: "Nos flacons intègrent un diffuseur calibré de pointe. Ce système breveté libère une fine brume de micro-gouttes homogènes sur vos points de pulsation (cou, poignets) pour un sillage persistant de plus de 12 heures."
  },
  {
    title: "L'Art de la Gravure Flacon",
    detail: "Chaque signature ROGER SHOP est personnalisable. Notre atelier grave vos initiales, dates marquantes ou messages confidentiels au diamant sur la bague d'acier du flacon, créant un flacon résolument unique au monde."
  }
];
