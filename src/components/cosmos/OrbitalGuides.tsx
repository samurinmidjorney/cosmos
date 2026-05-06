export function OrbitalGuides() {
  const guides = [
    { rx: 100, ry: 65, opacity: 0.05 },
    { rx: 180, ry: 120, opacity: 0.04 },
    { rx: 280, ry: 190, opacity: 0.03 },
    { rx: 400, ry: 270, opacity: 0.025 },
    { rx: 540, ry: 365, opacity: 0.02 },
  ];
  return (
    <g id="orbital-guides" className="orbital-guides-group">
      {guides.map((g, i) => (
        <ellipse
          key={i}
          cx="500"
          cy="380"
          rx={g.rx}
          ry={g.ry}
          stroke={`rgba(255,255,255,${g.opacity})`}
          strokeWidth="0.5"
          fill="none"
        />
      ))}
    </g>
  );
}
