// Soft UI click — Web Audio, independent from the soundscape preset.
// Mechanical micro-switch feel: short high-frequency noise burst, no tone.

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

let lastPlayedAt = 0;
let noiseBuf: AudioBuffer | null = null;

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuf) return noiseBuf;
  const len = Math.floor(ctx.sampleRate * 0.03);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  noiseBuf = buf;
  return buf;
}

export function playClickSound() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});

  const nowMs = performance.now();
  if (nowMs - lastPlayedAt < 40) return;
  lastPlayedAt = nowMs;

  const volumePct = useCosmosStore.getState().soundVolume;
  const userScale = Math.pow(Math.max(0, volumePct) / 100, 2);
  // Quiet pedestal so it stays subtle even at low volumes — never loud.
  const scale = 0.10 + userScale * 0.25;

  const now = ctx.currentTime;
  // Tiny pitch variance for a bit of life
  const centerFreq = 4200 + (Math.random() - 0.5) * 600;

  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  // Bandpass picks out the "tk" frequency range — skip body/lows
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = centerFreq;
  bp.Q.value = 1.8;

  // Highpass kills any rumble from the noise tail
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 2200;
  hp.Q.value = 0.7;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  // Sharp attack — that's the "tk"
  env.gain.exponentialRampToValueAtTime(0.6 * scale, now + 0.0008);
  // Very fast decay — micro-switch feel, ~12ms total
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

  src.connect(bp).connect(hp).connect(env).connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.04);
}
