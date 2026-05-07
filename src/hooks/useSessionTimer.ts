import { useEffect, useRef } from 'react';
import { useSessionStore } from '../state/useSessionStore';
import { useCosmosStore } from '../state/useCosmosStore';
import { rollSessionDrop, Drop } from '../lib/drops/randomDrop';
import { playSessionEndChime } from '../lib/soundscape/chime';

interface Props {
  onSessionComplete?: (drop: Drop | null) => void;
  onStageChange?: (newStage: number, oldStage: number) => void;
}

export function useSessionTimer({ onSessionComplete, onStageChange }: Props = {}) {
  const lastTickRef = useRef<number>(Date.now());
  const completedRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const s = useSessionStore.getState();
      if (s.status !== 'work' && s.status !== 'break') {
        lastTickRef.current = Date.now();
        return;
      }
      const now = Date.now();
      const delta = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;
      s.tick(delta);
      const after = useSessionStore.getState();
      if (after.remainingSeconds <= 0 && !completedRef.current) {
        completedRef.current = true;
        handleComplete();
        setTimeout(() => { completedRef.current = false; }, 1500);
      }
    }, 100);
    return () => clearInterval(interval);

    function handleComplete() {
      const s = useSessionStore.getState();
      const cosmos = useCosmosStore.getState();
      const oldStage = cosmos.currentSystem.stage;
      const completedMode = s.mode;

      // Play chime — fire-and-forget, non-blocking
      playSessionEndChime(s.mode);

      // Native notification when tab is hidden
      if (cosmos.notificationsEnabled && document.hidden && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('Cosmodoro', {
            body: completedMode === 'work' ? 'Focus complete' : 'Orbit complete',
            silent: false,
          });
        } catch {}
      }

      if (s.mode === 'work') {
        const drop = rollSessionDrop();
        cosmos.awardSessionRewards({
          minutes: s.totalMinutesPlanned,
          perfect: true,
          survivedFlare: false,
          durationKey: s.duration,
          startedHour: s.startedHourLocal,
          eclipsed: false,
        });
        if (drop) {
          if (drop.type === 'particles') {
            useCosmosStore.setState(state => ({ particles: state.particles + drop.amount }));
          } else if (drop.type === 'cosmetic') {
            cosmos.addCosmeticDrop(drop.id);
          } else if (drop.type === 'legendary') {
            cosmos.addLegendaryDrop(drop.id);
          }
        }
        const newStage = useCosmosStore.getState().currentSystem.stage;
        if (newStage !== oldStage) onStageChange?.(newStage, oldStage);
        onSessionComplete?.(drop);
      }
      s.complete();

      // Auto-start break after Focus
      if (completedMode === 'work' && cosmos.autoStartBreak) {
        const session = useSessionStore.getState();
        session.setMode('break');
        // setMode resets remainingSeconds; status is now 'idle' so start() will work
        useSessionStore.getState().start();
      }
    }
  }, [onSessionComplete, onStageChange]);
}
