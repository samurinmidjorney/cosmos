import { useEffect, useRef, useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CosmicScene3D } from './components/cosmos3d/CosmicScene3D';
import { TimerCard } from './components/panel/TimerCard';
import { TabsCard } from './components/panel/TabsCard';
import { GalaxyArchive } from './components/modals/GalaxyArchive';
import { RulesModal } from './components/modals/RulesModal';
import { AboutModal } from './components/modals/AboutModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { useSessionTimer } from './hooks/useSessionTimer';
import { useSessionStore } from './state/useSessionStore';
import { useCosmosStore } from './state/useCosmosStore';
import { soundscape } from './lib/soundscape/SoundscapeManager';
import { playClickSound } from './lib/soundscape/click';
import { playLevelUpSound, playSessionStartSound } from './lib/soundscape/effects';
import { Drop } from './lib/drops/randomDrop';

export function App() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [drop, setDrop] = useState<Drop | null>(null);

  useSessionTimer({
    onSessionComplete: (d) => {
      if (d) {
        setDrop(d);
        setTimeout(() => setDrop(null), 4000);
      }
    },
    onStageChange: () => playLevelUpSound(),
  });

  // Maturity level rise — same sound as stage change, deduped against stage callback.
  const maturityLevel = useCosmosStore(s => s.maturityLevel);
  const prevMaturity = useRef(maturityLevel);
  useEffect(() => {
    if (maturityLevel > prevMaturity.current) {
      playLevelUpSound();
    }
    prevMaturity.current = maturityLevel;
  }, [maturityLevel]);

  const sessionStatus = useSessionStore(s => s.status);
  const reducedMotion = useCosmosStore(s => s.reducedMotion);
  const reducedMotionPreference = useCosmosStore(s => s.reducedMotionPreference);
  const setReducedMotion = useCosmosStore(s => s.setReducedMotion);

  // Sync sound scene
  useEffect(() => {
    if (sessionStatus === 'work') soundscape.applyScene('work');
    else if (sessionStatus === 'break') soundscape.applyScene('break');
    else soundscape.applyScene('idle');
  }, [sessionStatus]);

  // Session start cue — only on idle → work/break (not on resume from paused).
  const prevStatus = useRef(sessionStatus);
  useEffect(() => {
    if (prevStatus.current === 'idle' && (sessionStatus === 'work' || sessionStatus === 'break')) {
      playSessionStartSound();
    }
    prevStatus.current = sessionStatus;
  }, [sessionStatus]);

  // Global UI click sound — fires on any <button>, range slider, or [role="button"]
  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!useCosmosStore.getState().uiClicksEnabled) return;
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const btn = t.closest('button, [role="button"], input[type="range"]');
      if (!btn) return;
      if ((btn as HTMLButtonElement).disabled) return;
      playClickSound();
    }
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, []);

  // Reduced-motion: combine preference with system pref
  useEffect(() => {
    if (reducedMotionPreference === 'on') { setReducedMotion(true); return; }
    if (reducedMotionPreference === 'off') { setReducedMotion(false); return; }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, [setReducedMotion, reducedMotionPreference]);

  return (
    <div className="app-layout" data-reduced-motion={reducedMotion}>
      <Header
        onOpenArchive={() => setArchiveOpen(true)}
        onOpenRules={() => setRulesOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />
      <CosmicScene3D drop={drop} />
      <div className="right-panel">
        <TimerCard />
        <TabsCard />
      </div>
      <Footer />
      <GalaxyArchive open={archiveOpen} onClose={() => setArchiveOpen(false)} />
      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
