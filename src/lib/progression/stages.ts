export const STAGE_THRESHOLDS = [0, 100, 400, 1500, 5000, 15000, 50000];

export const STAGE_NAMES = ['Dust Cloud', 'Core', 'Protoplanet', 'Planet', 'System', 'Constellation', 'Galaxy'];

export type Stage = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export function stageFromStardust(stardust: number): Stage {
  let stage: Stage = 0;
  for (let i = STAGE_THRESHOLDS.length - 1; i >= 0; i--) {
    if (stardust >= STAGE_THRESHOLDS[i]) {
      stage = i as Stage;
      break;
    }
  }
  return stage;
}

export const STAR_SIZE_BY_STAGE: Record<number, number> = {
  0: 0,
  1: 8,
  2: 12,
  3: 16,
  4: 18,
  5: 20,
  6: 22,
};

export function progressToNextStage(stardust: number, stage: Stage): { current: number; needed: number; pct: number } {
  if (stage >= 6) return { current: stardust, needed: STAGE_THRESHOLDS[6], pct: 1 };
  const base = STAGE_THRESHOLDS[stage];
  const next = STAGE_THRESHOLDS[stage + 1];
  const current = stardust - base;
  const needed = next - base;
  return { current, needed, pct: Math.min(1, current / needed) };
}
