export type OrbitalVariant =
  | 'asteroid'
  | 'moon-small'
  | 'moon-large'
  | 'dust-mote'
  | 'asteroid-belt'
  | 'meteor-trail'
  | 'dust-ring'
  | 'comet'
  | 'protoplanet'
  | 'twin-moons'
  | 'planet-banded'
  | 'planet-ice'
  | 'planet-volcanic'
  | 'binary-companion-dim'
  | 'asteroid-field-dense'
  | 'gas-giant'
  | 'ring-system'
  | 'comet-cluster'
  | 'trojans'
  | 'binary-companion-bright'
  | 'habitable-world'
  | 'rogue-planet'
  | 'pulsar'
  | 'wormhole'
  | 'dyson-fragment';

export interface OrbitalItem {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4 | 5;
  cost: number;
  variant: OrbitalVariant;
  orbitIndex: 0 | 1 | 2 | 3 | 4;
  size: number;
  period: number;
  initialAngle: number;
  requires?: string[];
}

export const ORBITAL: OrbitalItem[] = [
  { id: 'lone-asteroid', name: 'Lone Asteroid', tier: 1, cost: 60, variant: 'asteroid', orbitIndex: 4, size: 2, period: 200, initialAngle: 30 },
  { id: 'inner-moon', name: 'Inner Moon', tier: 1, cost: 150, variant: 'moon-small', orbitIndex: 0, size: 2, period: 30, initialAngle: 90 },
  { id: 'dust-mote', name: 'Dust Mote', tier: 1, cost: 80, variant: 'dust-mote', orbitIndex: 2, size: 1, period: 90, initialAngle: 200 },
  { id: 'outer-moon', name: 'Outer Moon', tier: 2, cost: 350, variant: 'moon-large', orbitIndex: 3, size: 3, period: 120, initialAngle: 160 },
  { id: 'asteroid-belt', name: 'Asteroid Belt', tier: 2, cost: 600, variant: 'asteroid-belt', orbitIndex: 3, size: 1, period: 180, initialAngle: 0 },
  { id: 'meteor-trail', name: 'Meteor Trail', tier: 2, cost: 450, variant: 'meteor-trail', orbitIndex: 2, size: 2, period: 60, initialAngle: 50 },
  { id: 'dust-ring', name: 'Dust Ring', tier: 2, cost: 800, variant: 'dust-ring', orbitIndex: 1, size: 1, period: 100, initialAngle: 0 },
  { id: 'comet-halley', name: "Halley's Comet", tier: 2, cost: 900, variant: 'comet', orbitIndex: 4, size: 2, period: 150, initialAngle: 280 },
  { id: 'protoplanet', name: 'Protoplanet', tier: 2, cost: 1100, variant: 'protoplanet', orbitIndex: 1, size: 4, period: 75, initialAngle: 120 },
  { id: 'twin-moons', name: 'Twin Moons', tier: 3, cost: 1800, variant: 'twin-moons', orbitIndex: 1, size: 2, period: 50, initialAngle: 220 },
  { id: 'gas-giant-small', name: 'Small Gas Giant', tier: 3, cost: 2400, variant: 'planet-banded', orbitIndex: 2, size: 6, period: 110, initialAngle: 45 },
  { id: 'ice-planet', name: 'Ice Planet', tier: 3, cost: 2800, variant: 'planet-ice', orbitIndex: 3, size: 5, period: 140, initialAngle: 300 },
  { id: 'volcanic-planet', name: 'Volcanic Planet', tier: 3, cost: 3000, variant: 'planet-volcanic', orbitIndex: 0, size: 4, period: 35, initialAngle: 270 },
  { id: 'binary-companion-dim', name: 'Dim Companion', tier: 3, cost: 3500, variant: 'binary-companion-dim', orbitIndex: 4, size: 4, period: 240, initialAngle: 0 },
  { id: 'asteroid-field-dense', name: 'Dense Asteroid Field', tier: 3, cost: 4000, variant: 'asteroid-field-dense', orbitIndex: 4, size: 1, period: 220, initialAngle: 0 },
  { id: 'gas-giant-massive', name: 'Massive Gas Giant', tier: 4, cost: 5500, variant: 'gas-giant', orbitIndex: 2, size: 9, period: 130, initialAngle: 100 },
  { id: 'ring-system', name: 'Ring System', tier: 4, cost: 6500, variant: 'ring-system', orbitIndex: 3, size: 7, period: 160, initialAngle: 75 },
  { id: 'comet-cluster', name: 'Comet Cluster', tier: 4, cost: 7000, variant: 'comet-cluster', orbitIndex: 4, size: 2, period: 200, initialAngle: 30, requires: ['comet-halley'] },
  { id: 'trojan-asteroids', name: 'Trojan Asteroids', tier: 4, cost: 8000, variant: 'trojans', orbitIndex: 2, size: 1, period: 130, initialAngle: 0 },
  { id: 'binary-companion-bright', name: 'Bright Companion', tier: 4, cost: 9500, variant: 'binary-companion-bright', orbitIndex: 4, size: 6, period: 280, initialAngle: 180 },
  { id: 'habitable-world', name: 'Habitable World', tier: 4, cost: 11000, variant: 'habitable-world', orbitIndex: 1, size: 5, period: 80, initialAngle: 60, requires: ['magnetic-field-2'] },
  { id: 'rogue-planet', name: 'Rogue Planet', tier: 5, cost: 14000, variant: 'rogue-planet', orbitIndex: 4, size: 5, period: 999, initialAngle: 0 },
  { id: 'pulsar', name: 'Pulsar', tier: 5, cost: 17000, variant: 'pulsar', orbitIndex: 4, size: 3, period: 200, initialAngle: 90 },
  { id: 'wormhole', name: 'Wormhole', tier: 5, cost: 22000, variant: 'wormhole', orbitIndex: 4, size: 8, period: 999, initialAngle: 0 },
  { id: 'dyson-fragment', name: 'Dyson Sphere Fragment', tier: 5, cost: 30000, variant: 'dyson-fragment', orbitIndex: 0, size: 6, period: 25, initialAngle: 0 },
];
