import { getBackground } from '../../lib/catalogs/backgrounds';

export function BackgroundLayer({ backgroundId }: { backgroundId: string }) {
  const bg = getBackground(backgroundId);
  const tint = bg.tint;
  const tintFill = tint
    ? `rgba(${tint.r}, ${tint.g}, ${tint.b}, ${bg.nebulaIntensity})`
    : 'rgba(180,200,255,0.05)';

  return (
    <g id="background-layer">
      <rect width="1000" height="700" fill="#000000" />
      <rect width="1000" height="700" fill="url(#sky-radial-glow)" />
      <radialGradient id={`bg-tint-${backgroundId}`} cx="20%" cy="80%">
        <stop offset="0%" stopColor={tintFill} />
        <stop offset="60%" stopColor={tintFill.replace(/[\d.]+\)$/, '0.01)')} />
        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
      </radialGradient>
      <rect width="1000" height="700" fill={`url(#bg-tint-${backgroundId})`} />
    </g>
  );
}
