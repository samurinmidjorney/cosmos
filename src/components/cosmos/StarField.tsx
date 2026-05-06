import { useMemo } from 'react';
import { hashString, seededRandom } from '../../lib/utils/seededRandom';

export function StarField({ density = 200, seed = 'cosmos' }: { density?: number; seed?: string }) {
  const stars = useMemo(() => {
    const rng = seededRandom(hashString(seed + density));
    return Array.from({ length: density }, (_, i) => ({
      id: i,
      x: rng() * 1000,
      y: rng() * 700,
      size: 0.5 + rng() * 1.8,
      baseOpacity: 0.2 + rng() * 0.5,
      twinkleDelay: rng() * 6,
      twinkleDuration: 3 + rng() * 5,
    }));
  }, [density, seed]);

  return (
    <g id="star-field">
      {stars.map(s => (
        <circle
          key={s.id}
          cx={s.x}
          cy={s.y}
          r={s.size}
          fill="white"
          className="bg-star"
          style={{
            ['--base-opacity' as any]: s.baseOpacity,
            ['--twinkle-delay' as any]: `${s.twinkleDelay}s`,
            ['--twinkle-duration' as any]: `${s.twinkleDuration}s`,
          }}
        />
      ))}
    </g>
  );
}
