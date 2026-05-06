import { create } from 'zustand';

export type SessionMode = 'work' | 'break';
export type SessionDuration = 'standard' | 'long' | 'extended';
export type SessionStatus = 'idle' | 'work' | 'break' | 'paused';

export const DURATIONS = {
  work: { standard: 25, long: 50, extended: 90 },
  break: { standard: 5, long: 15, extended: 30 },
};

export interface SessionState {
  status: SessionStatus;
  mode: SessionMode;
  duration: SessionDuration;
  remainingSeconds: number;
  startedAt: number | null;
  pausedAt: number | null;
  startedHourLocal: number;
  totalMinutesPlanned: number;

  setMode: (m: SessionMode) => void;
  setDuration: (d: SessionDuration) => void;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  tick: (deltaSec: number) => void;
  complete: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  status: 'idle',
  mode: 'work',
  duration: 'standard',
  remainingSeconds: DURATIONS.work.standard * 60,
  startedAt: null,
  pausedAt: null,
  startedHourLocal: 0,
  totalMinutesPlanned: DURATIONS.work.standard,

  setMode: (m) => {
    const s = get();
    if (s.status !== 'idle') return;
    const minutes = DURATIONS[m][s.duration];
    set({ mode: m, remainingSeconds: minutes * 60, totalMinutesPlanned: minutes });
  },

  setDuration: (d) => {
    const s = get();
    if (s.status !== 'idle') return;
    const minutes = DURATIONS[s.mode][d];
    set({ duration: d, remainingSeconds: minutes * 60, totalMinutesPlanned: minutes });
  },

  start: () => {
    const s = get();
    if (s.status !== 'idle' && s.status !== 'paused') return;
    set({
      status: s.mode,
      startedAt: s.startedAt ?? Date.now(),
      startedHourLocal: new Date().getHours(),
      pausedAt: null,
    });
  },

  pause: () => {
    const s = get();
    if (s.status !== 'work' && s.status !== 'break') return;
    set({ status: 'paused', pausedAt: Date.now() });
  },

  resume: () => {
    const s = get();
    if (s.status !== 'paused') return;
    set({ status: s.mode, pausedAt: null });
  },

  reset: () => {
    const s = get();
    const minutes = DURATIONS[s.mode][s.duration];
    set({
      status: 'idle',
      remainingSeconds: minutes * 60,
      startedAt: null,
      pausedAt: null,
      totalMinutesPlanned: minutes,
    });
  },

  tick: (deltaSec) => {
    const s = get();
    if (s.status !== 'work' && s.status !== 'break') return;
    const remaining = Math.max(0, s.remainingSeconds - deltaSec);
    set({ remainingSeconds: remaining });
  },

  complete: () => {
    const s = get();
    const minutes = DURATIONS[s.mode][s.duration];
    set({
      status: 'idle',
      remainingSeconds: minutes * 60,
      startedAt: null,
      pausedAt: null,
    });
  },
}));
