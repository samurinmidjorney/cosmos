type ToneModule = typeof import('tone');

export type PresetId = 'silent' | 'cosmic-garden' | 'stellar-rain' | 'solar-wind' | 'deep-space' | 'stellar-chimes';
export type SessionScene = 'idle' | 'work' | 'break' | 'flare' | 'eclipsed';

interface PresetInstance {
  start: () => void;
  stop: () => void;
  setVolume: (db: number) => void;
  applyScene?: (scene: SessionScene) => void;
  dispose: () => void;
}

let TonePromise: Promise<ToneModule> | null = null;

async function loadTone(): Promise<ToneModule> {
  if (!TonePromise) TonePromise = import('tone');
  return TonePromise;
}

class Soundscape {
  private current: PresetInstance | null = null;
  private currentId: PresetId = 'silent';
  private volumePct = 50;
  private started = false;

  async setPreset(id: PresetId) {
    if (id === this.currentId) return;
    this.currentId = id;
    if (id === 'silent') {
      // Reverb/delay tails can ring out past dispose() — mute master immediately.
      try {
        const Tone = await loadTone();
        Tone.getDestination().mute = true;
      } catch {}
      this.disposeCurrent();
      return;
    }
    this.disposeCurrent();
    const Tone = await loadTone();
    Tone.getDestination().mute = false;
    if (!this.started) {
      try { await Tone.start(); } catch {}
      this.started = true;
    }
    this.current = await buildPreset(id, Tone);
    this.current.setVolume(this.percentToDb(this.volumePct));
    this.current.start();
  }

  setVolume(pct: number) {
    this.volumePct = pct;
    if (this.current) this.current.setVolume(this.percentToDb(pct));
  }

  applyScene(scene: SessionScene) {
    try {
      this.current?.applyScene?.(scene);
    } catch (err) {
      // Tone's exponentialRampTo can throw on edge values (e.g. ramp from 0).
      // Swallow so the React tree doesn't unmount; audio graph stays intact.
      if (import.meta.env.DEV) console.warn('[soundscape] applyScene failed:', err);
    }
  }

  private disposeCurrent() {
    try { this.current?.stop(); } catch {}
    try { this.current?.dispose(); } catch {}
    this.current = null;
  }

  private percentToDb(pct: number): number {
    if (pct <= 0) return -Infinity;
    // Linear in dB ≈ perceptually linear for the ear.
    // 0% → -40 dB (near-silent), 50% → -20 dB (clearly audible), 100% → 0 dB.
    return -40 + (pct / 100) * 40;
  }
}

export const soundscape = new Soundscape();

async function buildPreset(id: PresetId, Tone: ToneModule): Promise<PresetInstance> {
  if (id === 'cosmic-garden') return cosmicGarden(Tone);
  if (id === 'stellar-rain') return stellarRain(Tone);
  if (id === 'solar-wind') return solarWind(Tone);
  if (id === 'deep-space') return deepSpace(Tone);
  if (id === 'stellar-chimes') return stellarChimes(Tone);
  throw new Error(`unknown preset ${id}`);
}

function cosmicGarden(Tone: ToneModule): PresetInstance {
  const noise = new Tone.Noise('pink');
  const filter = new Tone.Filter(800, 'lowpass');
  const lfo = new Tone.LFO('0.1Hz', 600, 1000);
  const gain = new Tone.Gain(0.6);
  noise.chain(filter, gain, Tone.Destination);
  lfo.connect(filter.frequency);
  noise.volume.value = -28;

  const pingSynth = new Tone.Synth({
    oscillator: { type: 'sine' },
    envelope: { attack: 0.02, decay: 0.3, sustain: 0, release: 0.4 },
  });
  const reverb = new Tone.Reverb({ decay: 4, wet: 0.6 });
  pingSynth.chain(reverb, gain);
  pingSynth.volume.value = -22;

  const notes = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'E6'];
  let tid: any = null;
  function scheduleBird() {
    const n = notes[Math.floor(Math.random() * notes.length)];
    const dt = 4 + Math.random() * 8;
    tid = setTimeout(() => {
      try { pingSynth.triggerAttackRelease(n, '0.5'); } catch {}
      scheduleBird();
    }, dt * 1000);
  }

  return {
    start: () => { noise.start(); lfo.start(); scheduleBird(); },
    stop: () => { try { noise.stop(); lfo.stop(); } catch {} clearTimeout(tid); },
    setVolume: (db) => safeRamp(gain.gain, dbToGain(db), 0.5),
    applyScene: (scene) => {
      if (scene === 'flare') safeRamp(filter.frequency, 300, 1.5);
      else if (scene === 'eclipsed') safeRamp(filter.frequency, 150, 1.5);
      else safeRamp(filter.frequency, 800, 2);
    },
    dispose: () => { noise.dispose(); filter.dispose(); lfo.dispose(); pingSynth.dispose(); reverb.dispose(); gain.dispose(); },
  };
}

function stellarRain(Tone: ToneModule): PresetInstance {
  const noise = new Tone.Noise('white');
  const filter = new Tone.Filter(2000, 'highpass');
  const filter2 = new Tone.Filter(6000, 'lowpass');
  const gain = new Tone.Gain(0.5);
  noise.chain(filter, filter2, gain, Tone.Destination);
  noise.volume.value = -22;

  const drop = new Tone.MembraneSynth({ envelope: { attack: 0.001, decay: 0.4, sustain: 0, release: 0.4 } });
  const drev = new Tone.Reverb({ decay: 2, wet: 0.4 });
  drop.chain(drev, gain);
  drop.volume.value = -30;

  let tid: any;
  const scheduleDrop = () => {
    const dt = 1 + Math.random() * 4;
    tid = setTimeout(() => {
      try { drop.triggerAttackRelease(40 + Math.random() * 60, '8n'); } catch {}
      scheduleDrop();
    }, dt * 1000);
  };

  return {
    start: () => { noise.start(); scheduleDrop(); },
    stop: () => { try { noise.stop(); } catch {} clearTimeout(tid); },
    setVolume: (db) => safeRamp(gain.gain, dbToGain(db), 0.5),
    applyScene: (scene) => {
      if (scene === 'flare') safeRamp(filter.frequency, 800, 1);
      else if (scene === 'eclipsed') safeRamp(gain.gain, dbToGain(-30), 1);
      else safeRamp(filter.frequency, 2000, 1.5);
    },
    dispose: () => { noise.dispose(); filter.dispose(); filter2.dispose(); drop.dispose(); drev.dispose(); gain.dispose(); },
  };
}

function solarWind(Tone: ToneModule): PresetInstance {
  const noise = new Tone.Noise('brown');
  const filter = new Tone.Filter(400, 'lowpass');
  const lfo = new Tone.LFO('0.05Hz', 200, 800);
  const gain = new Tone.Gain(0.7);
  noise.chain(filter, gain, Tone.Destination);
  lfo.connect(filter.frequency);
  noise.volume.value = -20;

  return {
    start: () => { noise.start(); lfo.start(); },
    stop: () => { try { noise.stop(); lfo.stop(); } catch {} },
    setVolume: (db) => safeRamp(gain.gain, dbToGain(db), 0.5),
    applyScene: (scene) => {
      if (scene === 'flare') safeRamp(lfo.frequency, 0.3, 1);
      else if (scene === 'eclipsed') safeRamp(gain.gain, dbToGain(-30), 1);
      else safeRamp(lfo.frequency, 0.05, 2);
    },
    dispose: () => { noise.dispose(); filter.dispose(); lfo.dispose(); gain.dispose(); },
  };
}

function deepSpace(Tone: ToneModule): PresetInstance {
  const root = new Tone.Oscillator('A2', 'sine').start();
  const fifth = new Tone.Oscillator('E3', 'sine').start();
  const oct = new Tone.Oscillator('A3', 'sine').start();
  const gain = new Tone.Gain(0.4);
  root.connect(gain); fifth.connect(gain); oct.connect(gain);
  gain.connect(Tone.Destination);
  root.volume.value = -18; fifth.volume.value = -22; oct.volume.value = -28;

  // gentle detune drift
  const detuneLFO = new Tone.LFO(0.03, -8, 8).start();
  detuneLFO.connect(fifth.detune);

  return {
    start: () => {},
    stop: () => { try { root.stop(); fifth.stop(); oct.stop(); } catch {} },
    setVolume: (db) => safeRamp(gain.gain, dbToGain(db), 0.5),
    applyScene: (scene) => {
      // detune ramps to 0 must use safeRamp — exponential ramp from/to 0 throws.
      if (scene === 'flare') { safeRamp(root.detune, -30, 1); safeRamp(fifth.detune, 20, 1); }
      else if (scene === 'eclipsed') { safeRamp(root.detune, -50, 1.5); safeRamp(fifth.detune, -50, 1.5); }
      else { safeRamp(root.detune, 0, 2); safeRamp(fifth.detune, 0, 2); }
    },
    dispose: () => { root.dispose(); fifth.dispose(); oct.dispose(); detuneLFO.dispose(); gain.dispose(); },
  };
}

function stellarChimes(Tone: ToneModule): PresetInstance {
  const synth = new Tone.FMSynth({
    harmonicity: 3,
    modulationIndex: 5,
    envelope: { attack: 0.01, decay: 0.5, sustain: 0, release: 1.2 },
  });
  const reverb = new Tone.Reverb({ decay: 5, wet: 0.7 });
  const gain = new Tone.Gain(0.5);
  synth.chain(reverb, gain, Tone.Destination);
  synth.volume.value = -20;

  const drone = new Tone.Oscillator('A2', 'sine').start();
  drone.volume.value = -32;
  drone.connect(gain);

  const notes = ['C5', 'D5', 'F5', 'G5', 'A5', 'C6', 'D6', 'F6'];
  let tid: any;
  const schedule = () => {
    const n = notes[Math.floor(Math.random() * notes.length)];
    const dt = 3 + Math.random() * 5;
    tid = setTimeout(() => {
      try { synth.triggerAttackRelease(n, '1n'); } catch {}
      schedule();
    }, dt * 1000);
  };

  return {
    start: () => schedule(),
    stop: () => { clearTimeout(tid); try { drone.stop(); } catch {} },
    setVolume: (db) => safeRamp(gain.gain, dbToGain(db), 0.5),
    applyScene: (scene) => {
      if (scene === 'eclipsed') safeRamp(gain.gain, dbToGain(-30), 1);
      else if (scene === 'flare') safeRamp(gain.gain, dbToGain(-15), 0.5);
    },
    dispose: () => { synth.dispose(); reverb.dispose(); drone.dispose(); gain.dispose(); },
  };
}

function dbToGain(db: number): number {
  if (db <= -Infinity) return 0;
  return Math.pow(10, db / 20);
}

// Tone.Signal.rampTo defaults to an exponential approach, which is invalid
// when current or target value is 0 — it throws RangeError [0,0] : 1e-7.
// This wrapper floors both ends and falls back to a hard assignment.
// Tone's Frequency-typed signals expose value as `number | string`, so we
// type loosely and coerce numerically before the zero check.
interface RampParam {
  value: number | string;
  rampTo: (v: number, t: number) => void;
}
function safeRamp(param: RampParam, target: number, time: number) {
  const EPS = 1e-4;
  const current = typeof param.value === 'number' ? param.value : Number(param.value);
  if (current === 0 || !isFinite(current)) {
    try { param.value = EPS; } catch {}
  }
  const safeTarget = target === 0 ? EPS : target;
  try {
    param.rampTo(safeTarget, time);
  } catch {
    try { param.value = safeTarget; } catch {}
  }
}
