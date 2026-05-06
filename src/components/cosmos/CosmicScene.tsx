import { useEffect, useState } from 'react';
import { Defs } from './Defs';
import { BackgroundLayer } from './BackgroundLayer';
import { StarField } from './StarField';
import { OrbitalGuides } from './OrbitalGuides';
import { NebulaWisps } from './NebulaWisps';
import { CosmicDust } from './CosmicDust';
import { CentralStar } from './CentralStar';
import { OrbitalSystem } from './OrbitalSystem';
import { PhenomenaLayer } from './PhenomenaLayer';
import { useCosmosStore } from '../../state/useCosmosStore';
import { useSessionStore } from '../../state/useSessionStore';
import { getBackground } from '../../lib/catalogs/backgrounds';
import { Drop, dropLabel } from '../../lib/drops/randomDrop';
import { useT, useLang } from '../../lib/i18n';

interface Props {
  flashKey: number;
  drop: Drop | null;
}

export function CosmicScene({ flashKey, drop }: Props) {
  const t = useT();
  const lang = useLang();
  const stage = useCosmosStore(s => s.currentSystem.stage);
  const starType = useCosmosStore(s => s.activeStarType);
  const ownedOrbital = useCosmosStore(s => s.ownedOrbital);
  const ownedPhenomena = useCosmosStore(s => s.ownedPhenomena);
  const activeBg = useCosmosStore(s => s.activeBackground);
  const status = useSessionStore(s => s.status);

  const isWorking = status === 'work';
  const bg = getBackground(activeBg);

  const [flashVisible, setFlashVisible] = useState(false);
  useEffect(() => {
    if (flashKey === 0) return;
    setFlashVisible(true);
    const t = setTimeout(() => setFlashVisible(false), 600);
    return () => clearTimeout(t);
  }, [flashKey]);

  return (
    <div className="cosmic-scene">
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid meet"
        className="cosmic-scene-svg"
      >
        <Defs />
        <BackgroundLayer backgroundId={activeBg} />
        <StarField density={bg.starDensity} seed={activeBg} />
        <OrbitalGuides />
        <NebulaWisps />
        <CosmicDust />
        <g transform="translate(500, 380)">
          <CentralStar stage={stage} starType={starType} isEclipsed={false} />
        </g>
        <OrbitalSystem ownedOrbital={ownedOrbital} stage={stage} />
        <PhenomenaLayer ownedPhenomena={ownedPhenomena} active={isWorking} />
      </svg>

      <div className="scene-corner-status">
        {status === 'idle' && t('scene.dormant')}
        {status === 'work' && t('scene.aligned')}
        {status === 'break' && t('scene.coast')}
        {status === 'paused' && t('scene.paused')}
      </div>

      {drop && (
        <div className="drop-banner" key={JSON.stringify(drop)}>
          <span>◇</span>
          <span>{dropLabel(drop, lang)}</span>
        </div>
      )}

      {flashVisible && <div className="stage-transition-flash" />}
    </div>
  );
}
