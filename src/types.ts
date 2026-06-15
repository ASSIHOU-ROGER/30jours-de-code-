export interface TechSpecPoint {
  id: string;
  name: string;
  title: string;
  description: string;
  x: number; // percentage from left
  y: number; // percentage from top
}

export interface Fragrance {
  id: string;
  name: string;
  title: string;
  subTitle: string;
  description: string;
  price: number;
  image: string;
  accentColor: string; // Tailwind tint colour class, e.g., 'orange-500' or hex '#FF6B00'
  accentHex: string;
  bgGlow: string; // Tailwind radial glow gradient segment
  accentGradient: string; // Tailwind linear gradient from-to class
  textAccentClass: string; // text color classes for accent highlights
  buttonClass: string; // button classes
  specs: string[];
  videoUrl?: string; // Optional elegant looping video stream matching the perfume theme
}

export interface PreOrder {
  id: string;
  fragranceId: string;
  volume: string; // e.g. '50 ml', '100 ml'
  email: string;
  name: string;
  address: string;
  date: string;
  status: 'confirmed' | 'delivered';
}
