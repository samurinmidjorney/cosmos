export type Drop =
  | { type: 'particles'; amount: number; labelKey: 'particles' }
  | { type: 'cosmetic'; id: string; name: string; nameRu: string }
  | { type: 'legendary'; id: string; name: string; nameRu: string };

const MEDIUM_DROPS = [
  { id: 'rare-dust', name: 'Rare Cosmic Dust', nameRu: 'Редкая космическая пыль' },
  { id: 'micro-meteor', name: 'Micro-Meteor', nameRu: 'Микрометеор' },
  { id: 'auric-glow', name: 'Auric Glow', nameRu: 'Золотое сияние' },
];

const LEGENDARY_DROPS = [
  { id: 'ancient-artifact', name: 'Ancient Artifact', nameRu: 'Древний артефакт' },
  { id: 'cosmic-wisp', name: 'Cosmic Wisp', nameRu: 'Космический шёпот' },
  { id: 'time-anomaly', name: 'Time Anomaly', nameRu: 'Временная аномалия' },
  { id: 'lost-civilization', name: 'Lost Civilization', nameRu: 'Утерянная цивилизация' },
  { id: 'crystalline-asteroid', name: 'Crystalline Asteroid', nameRu: 'Кристаллический астероид' },
];

export function rollSessionDrop(): Drop | null {
  const r = Math.random();
  if (r < 0.65) return null;
  if (r < 0.92) {
    const amount = 15 + Math.floor(Math.random() * 25);
    return { type: 'particles', amount, labelKey: 'particles' };
  }
  if (r < 0.98) {
    const pick = MEDIUM_DROPS[Math.floor(Math.random() * MEDIUM_DROPS.length)];
    return { type: 'cosmetic', id: pick.id, name: pick.name, nameRu: pick.nameRu };
  }
  const pick = LEGENDARY_DROPS[Math.floor(Math.random() * LEGENDARY_DROPS.length)];
  return { type: 'legendary', id: pick.id, name: pick.name, nameRu: pick.nameRu };
}

export function dropLabel(drop: Drop, lang: 'en' | 'ru'): string {
  if (drop.type === 'particles') {
    return lang === 'ru' ? `+${drop.amount} частиц` : `+${drop.amount} Particles`;
  }
  const name = lang === 'ru' ? drop.nameRu : drop.name;
  if (drop.type === 'cosmetic') {
    return lang === 'ru' ? `Космическая находка: ${name}` : `Cosmic find: ${name}`;
  }
  return lang === 'ru' ? `Легендарное: ${name}` : `Legendary: ${name}`;
}
