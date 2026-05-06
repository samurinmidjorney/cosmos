export interface BackgroundOption {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4 | 5;
  cost: number;
  description: string;
  starDensity: number;
  nebulaIntensity: number;
  tint?: { r: number; g: number; b: number };
  requires?: string[];
}

export const BACKGROUNDS: BackgroundOption[] = [
  { id: 'deep-void', name: 'Deep Void', tier: 1, cost: 0, description: 'Sparse stars, pure black', starDensity: 200, nebulaIntensity: 0.05 },
  { id: 'void-between', name: 'Void Between', tier: 2, cost: 800, description: 'Almost no stars, isolation', starDensity: 70, nebulaIntensity: 0 },
  { id: 'star-nursery', name: 'Star Nursery', tier: 3, cost: 2500, description: 'Dense bright star field', starDensity: 500, nebulaIntensity: 0.08 },
  { id: 'nebula-cradle', name: 'Nebula Cradle', tier: 3, cost: 3000, description: 'Subtle gas tints', starDensity: 250, nebulaIntensity: 0.18, tint: { r: 200, g: 150, b: 220 } },
  { id: 'galactic-edge', name: 'Galactic Edge', tier: 4, cost: 6000, description: 'Spiral galaxy in distance', starDensity: 350, nebulaIntensity: 0.12, tint: { r: 180, g: 200, b: 240 } },
  { id: 'cosmic-dawn', name: 'Cosmic Dawn', tier: 4, cost: 8500, description: 'Warm gradient, early universe', starDensity: 220, nebulaIntensity: 0.16, tint: { r: 240, g: 200, b: 160 } },
  { id: 'local-cluster', name: 'Local Cluster', tier: 5, cost: 13000, description: 'View of nearby galaxies', starDensity: 400, nebulaIntensity: 0.1, tint: { r: 200, g: 220, b: 240 } },
  { id: 'event-horizon', name: 'Event Horizon', tier: 5, cost: 25000, description: 'Lensing distortion', starDensity: 300, nebulaIntensity: 0.2, requires: ['black-hole'] },
  { id: 'edge-of-universe', name: 'Edge of Universe', tier: 5, cost: 40000, description: 'Mythical, ultimate', starDensity: 600, nebulaIntensity: 0.25, tint: { r: 220, g: 200, b: 240 } },
];

export function getBackground(id: string): BackgroundOption {
  return BACKGROUNDS.find(b => b.id === id) ?? BACKGROUNDS[0];
}
