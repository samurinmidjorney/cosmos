export interface Achievement {
  id: string;
  text: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-light', text: 'First Light', description: 'First completed session' },
  { id: 'stable-orbit', text: 'Stable Orbit', description: 'Return tab within 3s during flare' },
  { id: 'cosmic-patience', text: 'Cosmic Patience', description: '7-day streak' },
  { id: 'old-star', text: 'Old Star', description: 'Reach Stage 5 with any system' },
  { id: 'galactic', text: 'Galactic', description: 'Reach Stage 6 (Galaxy)' },
  { id: 'constellation-master', text: 'Constellation Master', description: '5 different star types past Stage 4' },
  { id: 'untouchable', text: 'Untouchable', description: '50 perfect runs total' },
  { id: 'centurion', text: 'Centurion', description: '100 sessions completed' },
  { id: 'multi-system', text: 'Multi-System Architect', description: '3 galaxies in archive' },
  { id: 'cartographer', text: 'Cosmic Cartographer', description: '7 galaxies in archive' },
  { id: 'universe-builder', text: 'Universe Builder', description: '12 galaxies in archive' },
  { id: 'insomniac', text: 'Insomniac', description: 'Session after midnight' },
  { id: 'early-riser', text: 'Early Riser', description: 'Session before 6:00' },
  { id: 'marathoner', text: 'Marathoner', description: 'Complete extended (90m) session' },
  { id: 'mythic-tier', text: 'Mythic Tier', description: 'Own any Tier 5 upgrade' },
  { id: 'endgame', text: 'Endgame', description: 'Reach Maturity Level 60' },
];
