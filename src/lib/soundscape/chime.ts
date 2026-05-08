// Lightweight session-end chime built with Web Audio API.
// Independent from the soundscape preset — plays a gentle bell-like cluster.

import { useCosmosStore } from '../../state/useCosmosStore';

let cachedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (cachedCtx) return cachedCtx;
  const Ctor = window.AudioContext || (window as any).webkitAudioContext;
  if (!Ctor) return null;
  try {
    cachedCtx = new Ctor();
  } catch {
    return null;
  }
  return cachedCtx;
}

interface NoteSpec { freq: number; delay: number; duration: number; gain: number; }

const FOCUS_END_NOTES: NoteSpec[] = [
  // Gentle ascending chord — major triad, warm bell
  { freq: 587.33, delay: 0.00, duration: 2.4, gain: 0.18 }, // D5
  { freq: 739.99, delay: 0.18, duration: 2.4, gain: 0.16 }, // F#5
  { freq: 880.00, delay: 0.36, duration: 2.6, gain: 0.14 }, // A5
];

const BREAK_END_NOTES: NoteSpec[] = [
  // Two-tone descending — softer, nudging back to focus
  { freq: 659.25, delay: 0.00, duration: 1.6, gain: 0.16 }, // E5
  { freq: 523.25, delay: 0.18, duration: 2.0, gain: 0.16 }, // C5
];

export function playSessionEndChime(mode: 'work' | 'break') {
  const volumePct = useCosmosStore.getState().soundVolume;
  // Linear curve. Pedestal keeps the end-of-session cue audible even at very low volume.
  const linear = Math.max(0, volumePct) / 100;
  const gainScale = volumePct <= 0 ? 0 : Math.max(0.25, linear);

  const ctx = getCtx();
  if (!ctx) return;

  // Resume the context if needed (autoplay restrictions). Will succeed if there was
  // any user gesture during this page — which there will be if the user pressed Start.
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const notes = mode === 'work' ? FOCUS_END_NOTES : BREAK_END_NOTES;

  for (const n of notes) {
    playBellNote(ctx, now + n.delay, n.freq, n.duration, n.gain * gainScale);
  }
}

function playBellNote(ctx: AudioContext, when: number, freq: number, dur: number, peak: number) {
  // Bell = fundamental + a couple of detuned harmonics into a soft envelope.
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, when);
  out.gain.exponentialRampToValueAtTime(peak, when + 0.04);
  out.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  out.connect(ctx.destination);

  // Mild lowpass for warmth
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3500;
  lp.Q.value = 0.7;
  lp.connect(out);

  const partials = [
    { mult: 1.0, gain: 1.0, type: 'sine' as OscillatorType },
    { mult: 2.0, gain: 0.35, type: 'sine' as OscillatorType },
    { mult: 3.0, gain: 0.12, type: 'sine' as OscillatorType },
  ];

  for (const p of partials) {
    const o = ctx.createOscillator();
    o.type = p.type;
    o.frequency.value = freq * p.mult;
    const g = ctx.createGain();
    g.gain.value = p.gain;
    o.connect(g).connect(lp);
    o.start(when);
    o.stop(when + dur + 0.1);
  }
}
