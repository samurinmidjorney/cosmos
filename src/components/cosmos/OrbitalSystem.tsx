import { useMemo, ReactNode } from 'react';
import { ORBITAL, OrbitalItem } from '../../lib/catalogs/orbital';
import { OrbitalBody, ORBIT_RADII, SCENE_CX, SCENE_CY } from './OrbitalBody';
import { Stage } from '../../lib/progression/stages';
import { hashString, seededRandom } from '../../lib/utils/seededRandom';

interface Props {
  ownedOrbital: string[];
  stage: Stage;
}

export function OrbitalSystem({ ownedOrbital, stage }: Props) {
  const items = useMemo(() => ORBITAL.filter(o => ownedOrbital.includes(o.id)), [ownedOrbital]);
  const stageDefaults = useMemo(() => getStageDefaults(stage), [stage]);

  return (
    <g id="orbital-system">
      {stageDefaults.map((item, i) => (
        <OrbitalBody key={`d-${i}`} item={item} />
      ))}
      {items.map(item => {
        if (item.variant === 'asteroid-belt' || item.variant === 'asteroid-field-dense') {
          return <AsteroidBelt key={item.id} orbitIndex={item.orbitIndex} dense={item.variant === 'asteroid-field-dense'} />;
        }
        if (item.variant === 'twin-moons') return <TwinMoons key={item.id} item={item} />;
        if (item.variant === 'dust-ring') return <DustRing key={item.id} orbitIndex={item.orbitIndex} />;
        if (item.variant === 'comet-cluster') return <CometCluster key={item.id} item={item} />;
        if (item.variant === 'trojans') return <Trojans key={item.id} item={item} />;
        return <OrbitalBody key={item.id} item={item} />;
      })}
    </g>
  );
}

function getStageDefaults(stage: Stage): OrbitalItem[] {
  if (stage < 2) return [];
  const list: OrbitalItem[] = [];
  if (stage >= 2) list.push({
    id: '__d1', name: '', tier: 1, cost: 0, variant: 'moon-small',
    orbitIndex: 0, size: 2, period: 30, initialAngle: 90,
  });
  if (stage >= 3) {
    list.push({
      id: '__d2', name: '', tier: 1, cost: 0, variant: 'planet-banded',
      orbitIndex: 1, size: 4, period: 65, initialAngle: 200,
    });
    list.push({
      id: '__d3', name: '', tier: 1, cost: 0, variant: 'moon-large',
      orbitIndex: 2, size: 3, period: 110, initialAngle: 60,
    });
  }
  if (stage >= 4) list.push({
    id: '__d4', name: '', tier: 1, cost: 0, variant: 'gas-giant',
    orbitIndex: 3, size: 6, period: 150, initialAngle: 320,
  });
  if (stage >= 5) list.push({
    id: '__d5', name: '', tier: 1, cost: 0, variant: 'planet-ice',
    orbitIndex: 4, size: 4, period: 220, initialAngle: 140,
  });
  return list;
}

function ScaledFrame({ orbitIndex, children }: { orbitIndex: 0|1|2|3|4; children: ReactNode }) {
  const orbit = ORBIT_RADII[orbitIndex];
  const yScale = orbit.ry / orbit.rx;
  return (
    <g transform={`translate(${SCENE_CX} ${SCENE_CY}) scale(1 ${yScale}) translate(${-SCENE_CX} ${-SCENE_CY})`}>
      {children}
    </g>
  );
}

function AsteroidBelt({ orbitIndex, dense }: { orbitIndex: 0 | 1 | 2 | 3 | 4; dense?: boolean }) {
  const orbit = ORBIT_RADII[orbitIndex];
  const invY = orbit.rx / orbit.ry;
  const count = dense ? 60 : 25;
  const asteroids = useMemo(() => {
    const rng = seededRandom(hashString(`belt-${orbitIndex}-${count}`));
    return Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * 360 + (rng() - 0.5) * 10,
      radiusOffset: (rng() - 0.5) * 20,
      size: 0.5 + rng() * 1,
      delay: -rng() * 180,
    }));
  }, [orbitIndex, count]);

  return (
    <ScaledFrame orbitIndex={orbitIndex}>
      {asteroids.map((a, i) => (
        <g
          key={i}
          className="orbital-track"
          style={{
            ['--orbital-period' as any]: '180s',
            ['--initial-angle' as any]: `${a.angle}deg`,
            animationDelay: `${a.delay}s`,
          }}
        >
          <g transform={`translate(${SCENE_CX + orbit.rx + a.radiusOffset} ${SCENE_CY}) scale(1 ${invY})`}>
            <circle r={a.size} fill="white" opacity="0.5" />
          </g>
        </g>
      ))}
    </ScaledFrame>
  );
}

function TwinMoons({ item }: { item: OrbitalItem }) {
  const orbit = ORBIT_RADII[item.orbitIndex];
  const invY = orbit.rx / orbit.ry;
  return (
    <ScaledFrame orbitIndex={item.orbitIndex}>
      <g
        className="orbital-track"
        style={{
          ['--orbital-period' as any]: `${item.period}s`,
          ['--initial-angle' as any]: `${item.initialAngle}deg`,
        }}
      >
        <g transform={`translate(${SCENE_CX + orbit.rx} ${SCENE_CY}) scale(1 ${invY})`}>
          <circle r={2} fill="white" opacity="0.7" cx={-4} />
          <circle r={2} fill="white" opacity="0.7" cx={4} />
        </g>
      </g>
    </ScaledFrame>
  );
}

function DustRing({ orbitIndex }: { orbitIndex: 0 | 1 | 2 | 3 | 4 }) {
  const orbit = ORBIT_RADII[orbitIndex];
  return (
    <ellipse
      cx={SCENE_CX} cy={SCENE_CY}
      rx={orbit.rx} ry={orbit.ry}
      fill="none"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="2.5"
      strokeDasharray="0.8 1"
    />
  );
}

function CometCluster({ item }: { item: OrbitalItem }) {
  const orbit = ORBIT_RADII[item.orbitIndex];
  const invY = orbit.rx / orbit.ry;
  return (
    <ScaledFrame orbitIndex={item.orbitIndex}>
      {[0, 80, 160].map(offset => (
        <g
          key={offset}
          className="orbital-track"
          style={{
            ['--orbital-period' as any]: `${item.period + offset}s`,
            ['--initial-angle' as any]: `${item.initialAngle + offset * 2}deg`,
          }}
        >
          <g transform={`translate(${SCENE_CX + orbit.rx} ${SCENE_CY}) scale(1 ${invY})`}>
            <circle r={2} fill="white" />
            <line x1="0" y1="0" x2={-15} y2="0" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
          </g>
        </g>
      ))}
    </ScaledFrame>
  );
}

function Trojans({ item }: { item: OrbitalItem }) {
  const orbit = ORBIT_RADII[item.orbitIndex];
  const invY = orbit.rx / orbit.ry;
  return (
    <ScaledFrame orbitIndex={item.orbitIndex}>
      {[60, -60].map(angleOffset => (
        <g
          key={angleOffset}
          className="orbital-track"
          style={{
            ['--orbital-period' as any]: `${item.period}s`,
            ['--initial-angle' as any]: `${item.initialAngle + angleOffset}deg`,
          }}
        >
          <g transform={`translate(${SCENE_CX + orbit.rx} ${SCENE_CY}) scale(1 ${invY})`}>
            {[-3, 0, 3].map(dx => (
              <circle key={dx} r={1} cx={dx} fill="white" opacity="0.5" />
            ))}
          </g>
        </g>
      ))}
    </ScaledFrame>
  );
}
