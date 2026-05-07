import { useEffect, useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CosmicSceneSwitch } from './components/cosmos/CosmicSceneSwitch';
import { TimerCard } from './components/panel/TimerCard';
import { TabsCard } from './components/panel/TabsCard';
import { GalaxyArchive } from './components/modals/GalaxyArchive';
import { RulesModal } from './components/modals/RulesModal';
import { AboutModal } from './components/modals/AboutModal';
import { useSessionTimer } from './hooks/useSessionTimer';
import { useSessionStore } from './state/useSessionStore';
import { useCosmosStore } from './state/useCosmosStore';
import { soundscape } from './lib/soundscape/SoundscapeManager';
import { Drop } from './lib/drops/randomDrop';

export function App() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const [drop, setDrop] = useState<Drop | null>(null);

  useSessionTimer({
    onSessionComplete: (d) => {
      if (d) {
        setDrop(d);
        setTimeout(() => setDrop(null), 4000);
      }
    },
    onStageChange: () => setFlashKey(k => k + 1),
  });

  const sessionStatus = useSessionStore(s => s.status);
  const reducedMotion = useCosmosStore(s => s.reducedMotion);
  const setReducedMotion = useCosmosStore(s => s.setReducedMotion);

  // Sync sound scene
  useEffect(() => {
    if (sessionStatus === 'work') soundscape.applyScene('work');
    else if (sessionStatus === 'break') soundscape.applyScene('break');
    else soundscape.applyScene('idle');
  }, [sessionStatus]);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, [setReducedMotion]);

  return (
    <div className="app-layout" data-reduced-motion={reducedMotion}>
      <Header
        onOpenArchive={() => setArchiveOpen(true)}
        onOpenRules={() => setRulesOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
      />
      <CosmicSceneSwitch flashKey={flashKey} drop={drop} />
      <div className="right-panel">
        <TimerCard />
        <TabsCard />
      </div>
      <Footer />
      <GalaxyArchive open={archiveOpen} onClose={() => setArchiveOpen(false)} />
      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}
