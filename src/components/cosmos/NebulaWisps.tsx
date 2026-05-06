export function NebulaWisps() {
  const wisps = [
    { d: 'M -200 200 Q 400 300, 1200 100', duration: 120, opacity: 0.04 },
    { d: 'M -100 500 Q 500 400, 1100 600', duration: 140, opacity: 0.035 },
    { d: 'M 1200 250 Q 600 150, -200 400', duration: 160, opacity: 0.03 },
    { d: 'M 1100 600 Q 500 750, -100 500', duration: 180, opacity: 0.04 },
  ];
  return (
    <g id="nebula-wisps" filter="url(#wisp-blur)">
      {wisps.map((w, i) => (
        <path
          key={i}
          d={w.d}
          fill="none"
          stroke={`rgba(255,255,255,${w.opacity})`}
          strokeWidth="60"
          strokeLinecap="round"
          style={{
            animation: `wisp-drift-${i} ${w.duration}s linear infinite`,
            mixBlendMode: 'screen',
          }}
        />
      ))}
    </g>
  );
}
