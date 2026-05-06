import { useEffect, useState } from 'react';

interface ShootingStar {
  id: number;
  x1: number; y1: number;
  x2: number; y2: number;
  born: number;
}

interface Props {
  ownedPhenomena: string[];
  active: boolean; // active during work session
}

export function PhenomenaLayer({ ownedPhenomena, active }: Props) {
  const [stars, setStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    if (!active || !ownedPhenomena.includes('shooting-star')) return;
    let nextId = 1;
    const spawn = () => {
      const startX = Math.random() * 1000;
      const startY = Math.random() * 300;
      const dx = 200 + Math.random() * 200;
      const dy = 100 + Math.random() * 150;
      const star: ShootingStar = {
        id: nextId++,
        x1: startX, y1: startY,
        x2: startX + dx, y2: startY + dy,
        born: Date.now(),
      };
      setStars(prev => [...prev.filter(s => Date.now() - s.born < 2000), star]);
    };
    const interval = window.setInterval(() => {
      if (Math.random() > 0.5) spawn();
    }, 30000);
    spawn();
    return () => clearInterval(interval);
  }, [active, ownedPhenomena]);

  return (
    <g id="phenomena-layer">
      {stars.map(s => (
        <line
          key={s.id}
          x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0"
          style={{ animation: 'flare-fade 1.6s ease-out forwards' }}
        />
      ))}
    </g>
  );
}
