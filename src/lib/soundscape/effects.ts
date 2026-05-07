// Short meditative one-shots for in-app events (purchase, level up).
// Web Audio API, independent from soundscape preset — same family as chime.ts.

import { useCosmosStore } from '../../state/useCosmosStore';

let cachedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (cachedCtx) return cachedCtx;
  const Ctor = window.AudioContext || (window as any).webkitAudioContext;
  if (!Ctor) return null;
  try { cachedCtx = new Ctor(); } catch { return null; }
  return cachedCtx;
}

function effectGainScale(): number {
  const volumePct = useCosmosStore.getState().soundVolume;
  const norm = Math.pow(Math.max(0, volumePct) / 100, 2);
  // Pedestal so it stays audible at low volumes, capped to user volume otherwise
  return Math.max(0.30, norm);
}

function playBellNote(
  ctx: AudioContext,
  when: number,
  freq: number,
  duration: number,
  peak: number,
) {
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, when);
  out.gain.exponentialRampToValueAtTime(peak, when + 0.04);
  out.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  out.connect(ctx.destination);

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3200;
  lp.Q.value = 0.7;
  lp.connect(out);

  const partials = [
    { mult: 1.0, gain: 1.0 },
    { mult: 2.0, gain: 0.32 },
    { mult: 3.0, gain: 0.10 },
  ];

  for (const p of partials) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq * p.mult;
    const g = ctx.createGain();
    g.gain.value = p.gain;
    o.connect(g).connect(lp);
    o.start(when);
    o.stop(when + duration + 0.1);
  }
}

let lastPurchase = 0;
export function playPurchaseSound() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const nowMs = performance.now();
  if (nowMs - lastPurchase < 120) return;
  lastPurchase = nowMs;

  const scale = effectGainScale();
  const t0 = ctx.currentTime;

  // Single soft bell tap — singing-bowl feel. G5 ≈ 783.99
  playBellNote(ctx, t0, 783.99, 1.2, 0.18 * scale);
  // Faint sub-octave for body
  playBellNote(ctx, t0, 392.00, 1.0, 0.06 * scale);
}

let lastStart = 0;
export function playSessionStartSound() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const nowMs = performance.now();
  if (nowMs - lastStart < 200) return;
  lastStart = nowMs;

  const scale = effectGainScale();
  const t0 = ctx.currentTime;

  // Low gong-like swell — slow attack, long decay. Different family from bell taps.
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, t0);
  // Slow swell-in (~100ms) so it feels like an inhale, not a strike
  out.gain.exponentialRampToValueAtTime(0.16 * scale, t0 + 0.1);
  out.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.8);
  out.connect(ctx.destination);

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 1800;
  lp.Q.value = 0.6;
  lp.connect(out);

  // A3 fundamental + 5th + octave — open, calm, slightly rising in pitch over attack
  const partials = [
    { mult: 1.0, gain: 1.0 },
    { mult: 1.5, gain: 0.30 }, // perfect 5th
    { mult: 2.0, gain: 0.22 },
  ];
  const root = 220.0; // A3

  for (const p of partials) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    // Subtle upward glide ~3% during attack — feels like opening up
    o.frequency.setValueAtTime(root * p.mult * 0.97, t0);
    o.frequency.exponentialRampToValueAtTime(root * p.mult, t0 + 0.15);
    const g = ctx.createGain();
    g.gain.value = p.gain;
    o.connect(g).connect(lp);
    o.start(t0);
    o.stop(t0 + 1.9);
  }
}

let lastLevelUp = 0;
export function playLevelUpSound() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const nowMs = performance.now();
  if (nowMs - lastLevelUp < 200) return;
  lastLevelUp = nowMs;

  const scale = effectGainScale();
  const t0 = ctx.currentTime;

  // Ascending perfect fifth: C5 → G5. Brief, contemplative.
  playBellNote(ctx, t0, 523.25, 1.4, 0.18 * scale);
  playBellNote(ctx, t0 + 0.18, 783.99, 1.6, 0.20 * scale);
  // High shimmer on top — just a hint
  playBellNote(ctx, t0 + 0.18, 1567.98, 1.0, 0.06 * scale);
}
