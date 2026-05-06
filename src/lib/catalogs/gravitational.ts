export interface GravitationalUpgrade {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4 | 5;
  cost: number;
  effect: string;
  requires?: string[];
}

export const GRAVITATIONAL: GravitationalUpgrade[] = [
  { id: 'gravity-well-1', name: 'Gravity Well I', tier: 1, cost: 80, effect: '+10% Stardust rate' },
  { id: 'dense-core-1', name: 'Dense Core I', tier: 1, cost: 150, effect: '+1 Stardust per session minute' },
  { id: 'dust-collector-1', name: 'Dust Collector I', tier: 1, cost: 200, effect: '+2 Particles/hour idle' },
  { id: 'magnetic-field-1', name: 'Magnetic Field I', tier: 2, cost: 400, effect: '-20% damage from flares' },
  { id: 'gravity-well-2', name: 'Gravity Well II', tier: 2, cost: 600, effect: '+25% Stardust rate', requires: ['gravity-well-1'] },
  { id: 'mass-converter', name: 'Mass Converter', tier: 2, cost: 800, effect: '+50% Stardust from imperfect sessions' },
  { id: 'quantum-anchor-1', name: 'Quantum Anchor I', tier: 2, cost: 1000, effect: 'Eclipse recovery 35% faster' },
  { id: 'magnetic-field-2', name: 'Magnetic Field II', tier: 3, cost: 1800, effect: '-45% damage from flares', requires: ['magnetic-field-1'] },
  { id: 'dense-core-2', name: 'Dense Core II', tier: 3, cost: 2200, effect: '+2.5 Stardust per minute', requires: ['dense-core-1'] },
  { id: 'dust-collector-2', name: 'Dust Collector II', tier: 3, cost: 2800, effect: '+5 Particles/hour idle', requires: ['dust-collector-1'] },
  { id: 'gravity-well-3', name: 'Gravity Well III', tier: 3, cost: 3500, effect: '+45% Stardust rate', requires: ['gravity-well-2'] },
  { id: 'magnetic-field-3', name: 'Magnetic Field III', tier: 4, cost: 6000, effect: '-70% damage from flares', requires: ['magnetic-field-2'] },
  { id: 'quantum-anchor-2', name: 'Quantum Anchor II', tier: 4, cost: 7500, effect: 'Eclipse recovery 70% faster', requires: ['quantum-anchor-1'] },
  { id: 'mass-singularity', name: 'Mass Singularity', tier: 4, cost: 10000, effect: '+100% imperfect bonus', requires: ['mass-converter'] },
  { id: 'cosmic-anchor', name: 'Cosmic Anchor', tier: 5, cost: 18000, effect: '+10 Particles/hour even offline' },
  { id: 'reality-stabilizer', name: 'Reality Stabilizer', tier: 5, cost: 25000, effect: '-90% damage from disturbances' },
];
