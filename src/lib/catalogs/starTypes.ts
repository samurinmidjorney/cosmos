export type StarTypeId =
  | 'yellow-dwarf'
  | 'red-giant'
  | 'white-dwarf'
  | 'blue-giant'
  | 'neutron-star'
  | 'binary-system'
  | 'black-hole';

export interface StarType {
  id: StarTypeId;
  name: string;
  unlockLevel: number;
  buyCost: number;
  description: string;
  requires?: string[];
}

export const STAR_TYPES: StarType[] = [
  { id: 'yellow-dwarf', name: 'Yellow Dwarf', unlockLevel: 1, buyCost: 0, description: 'Stable, sun-like. Default star.' },
  { id: 'red-giant', name: 'Red Giant', unlockLevel: 5, buyCost: 1500, description: 'Vast and gentle. Slow pulse, warm halo.' },
  { id: 'white-dwarf', name: 'White Dwarf', unlockLevel: 10, buyCost: 3500, description: 'Dense and brilliant. Sharp halo, rapid pulse.' },
  { id: 'blue-giant', name: 'Blue Giant', unlockLevel: 18, buyCost: 6000, description: 'Energetic and hot. Visible corona.' },
  { id: 'neutron-star', name: 'Neutron Star', unlockLevel: 28, buyCost: 12000, description: 'Pulsar with rotating beams.' },
  { id: 'binary-system', name: 'Binary System', unlockLevel: 40, buyCost: 22000, description: 'Two stars orbiting common center.' },
  {
    id: 'black-hole',
    name: 'Black Hole',
    unlockLevel: 60,
    buyCost: 50000,
    description: 'Accretion disk with bright jets.',
    requires: ['gas-giant-massive', 'ring-system', 'pulsar', 'wormhole', 'binary-companion-bright'],
  },
];

export function getStarType(id: StarTypeId): StarType {
  return STAR_TYPES.find(s => s.id === id) ?? STAR_TYPES[0];
}
