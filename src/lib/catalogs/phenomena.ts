export interface Phenomenon {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4 | 5;
  cost: number;
  description: string;
}

export const PHENOMENA: Phenomenon[] = [
  { id: 'shooting-star', name: 'Shooting Star', tier: 1, cost: 100, description: '1-2x per session' },
  { id: 'aurora', name: 'Aurora', tier: 2, cost: 350, description: 'Subtle color shift on planet' },
  { id: 'solar-wind-cosmetic', name: 'Solar Wind', tier: 2, cost: 500, description: 'Streaming rays from star' },
  { id: 'passing-comet-major', name: 'Passing Comet', tier: 3, cost: 1500, description: 'Major comet crosses scene' },
  { id: 'cosmic-flare', name: 'Cosmic Flare', tier: 3, cost: 2000, description: 'Random brightening events' },
  { id: 'wandering-rogue', name: 'Wandering Rogue', tier: 4, cost: 5000, description: 'Rare drift-through planet' },
  { id: 'supernova-echo', name: 'Supernova Echo', tier: 4, cost: 7500, description: 'Distant nova flash, very rare' },
  { id: 'galactic-alignment', name: 'Galactic Alignment', tier: 5, cost: 15000, description: 'Rare cosmic event' },
];
