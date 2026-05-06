import { useMemo } from 'react';
import { hashString, seededRandom } from '../../lib/utils/seededRandom';

export function CosmicDust() {
  const particles = useMemo(() => {
    const rng = seededRandom(hashString('dust'));
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      initialAngle: rng() * 360,
      initialRadius: 200 + rng() * 400,
      spiralPeriod: 80 + rng() * 60,
      size: 0.5 + rng() * 1.5,
      opacity: 0.2 + rng() * 0.4,
      delay: -rng() * 80,
    }));
  }, []);

  return (
    <g id="cosmic-dust">
      {particles.map(p => (
        <circle
          key={p.id}
          cx={500}
          cy={380}
          r={p.size}
          fill="white"
          className="dust-particle"
          style={{
            ['--initial-angle' as any]: `${p.initialAngle}deg`,
            ['--initial-radius' as any]: `${p.initialRadius}px`,
            ['--spiral-period' as any]: `${p.spiralPeriod}s`,
            ['--start-opacity' as any]: p.opacity,
            ['--delay' as any]: `${p.delay}s`,
          }}
        />
      ))}
    </g>
  );
}
