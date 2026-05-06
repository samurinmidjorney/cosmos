import { OrbitalItem, OrbitalVariant } from '../../lib/catalogs/orbital';

export const ORBIT_RADII = [
  { rx: 100, ry: 65 },
  { rx: 180, ry: 120 },
  { rx: 280, ry: 190 },
  { rx: 400, ry: 270 },
  { rx: 540, ry: 365 },
];

export const SCENE_CX = 500;
export const SCENE_CY = 380;

export function OrbitalBody({ item }: { item: OrbitalItem }) {
  const orbit = ORBIT_RADII[item.orbitIndex];
  const yScale = orbit.ry / orbit.rx;
  const invY = orbit.rx / orbit.ry;
  const period = `${item.period}s`;
  const initialAngle = `${item.initialAngle}deg`;

  return (
    <g transform={`translate(${SCENE_CX} ${SCENE_CY}) scale(1 ${yScale}) translate(${-SCENE_CX} ${-SCENE_CY})`}>
      <g
        className="orbital-track"
        style={{
          ['--orbital-period' as any]: period,
          ['--initial-angle' as any]: initialAngle,
        }}
      >
        <g transform={`translate(${SCENE_CX + orbit.rx} ${SCENE_CY}) scale(1 ${invY})`}>
          <BodyVisual variant={item.variant} size={item.size} />
        </g>
      </g>
    </g>
  );
}

function BodyVisual({ variant, size }: { variant: OrbitalVariant; size: number }) {
  switch (variant) {
    case 'asteroid':
      return <polygon points="-2,-1 1,-2 3,0 1,2 -2,1" fill="white" opacity="0.6" />;
    case 'moon-small':
      return <circle r={size} fill="white" opacity="0.7" />;
    case 'moon-large':
      return <circle r={size} fill="white" opacity="0.85" />;
    case 'dust-mote':
      return <circle r={size} fill="rgba(255,255,255,0.55)" />;
    case 'meteor-trail':
      return (
        <g>
          <circle r={size} fill="white" />
          <line x1="0" y1="0" x2={-size * 6} y2="0" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
        </g>
      );
    case 'comet':
      return (
        <g>
          <circle r={size} fill="white" />
          <line x1="0" y1="0" x2={-size * 8} y2="0" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6" />
        </g>
      );
    case 'protoplanet':
      return (
        <g>
          <circle r={size + 2} fill="rgba(255,220,200,0.15)" />
          <circle r={size} fill="rgba(255,230,200,0.85)" />
        </g>
      );
    case 'planet-banded':
      return (
        <g>
          <circle r={size} fill="rgba(220,210,200,0.85)" />
          <line x1={-size + 1} y1="0" x2={size - 1} y2="0" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
          <line x1={-size + 2} y1={-size / 2} x2={size - 2} y2={-size / 2} stroke="rgba(0,0,0,0.2)" strokeWidth="0.4" />
        </g>
      );
    case 'planet-ice':
      return (
        <g>
          <circle r={size} fill="rgba(200,225,240,0.9)" />
          <circle r={size * 0.6} fill="rgba(255,255,255,0.3)" cx={-size * 0.3} cy={-size * 0.3} />
        </g>
      );
    case 'planet-volcanic':
      return (
        <g>
          <circle r={size} fill="rgba(200,140,100,0.85)" />
          <circle r={size * 0.3} fill="rgba(255,180,120,0.9)" cx={size * 0.3} cy={-size * 0.2} />
        </g>
      );
    case 'binary-companion-dim':
      return (
        <g>
          <circle r={size + 2} fill="url(#star-halo-warm)" opacity="0.3" />
          <circle r={size} fill="rgba(255,220,180,0.9)" />
        </g>
      );
    case 'binary-companion-bright':
      return (
        <g>
          <circle r={size + 4} fill="url(#star-halo-warm)" opacity="0.6" />
          <circle r={size} fill="rgba(255,240,210,1)" />
        </g>
      );
    case 'gas-giant':
      return (
        <g>
          <circle r={size} fill="rgba(220,200,180,0.9)" />
          <line x1={-size + 1} y1={-size / 3} x2={size - 1} y2={-size / 3} stroke="rgba(0,0,0,0.25)" strokeWidth="0.6" />
          <line x1={-size + 1} y1={0} x2={size - 1} y2={0} stroke="rgba(0,0,0,0.3)" strokeWidth="0.7" />
          <line x1={-size + 1} y1={size / 3} x2={size - 1} y2={size / 3} stroke="rgba(0,0,0,0.25)" strokeWidth="0.6" />
        </g>
      );
    case 'ring-system':
      return (
        <g>
          <circle r={size} fill="rgba(220,210,190,0.9)" />
          <ellipse cx="0" cy="0" rx={size * 1.6} ry={size * 0.4} stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" fill="none" />
          <ellipse cx="0" cy="0" rx={size * 1.9} ry={size * 0.5} stroke="rgba(255,255,255,0.2)" strokeWidth="0.4" fill="none" />
        </g>
      );
    case 'habitable-world':
      return (
        <g>
          <circle r={size} fill="rgba(140,180,200,0.9)" />
          <ellipse cx={size * 0.2} cy={-size * 0.2} rx={size * 0.4} ry={size * 0.25} fill="rgba(180,200,160,0.8)" />
          <circle r={size + 1} fill="none" stroke="rgba(180,220,255,0.3)" strokeWidth="0.4" />
        </g>
      );
    case 'rogue-planet':
      return <circle r={size} fill="rgba(80,80,90,0.7)" />;
    case 'pulsar':
      return (
        <g>
          <circle r={size} fill="white" />
          <g style={{ animation: 'rays-rotate 1.2s linear infinite', transformBox: 'fill-box', transformOrigin: 'center' }}>
            <line x1={-size * 8} y1="0" x2={size * 8} y2="0" stroke="rgba(220,235,255,0.5)" strokeWidth="0.6" />
          </g>
        </g>
      );
    case 'wormhole':
      return (
        <g>
          <circle r={size} fill="none" stroke="rgba(180,200,255,0.5)" strokeWidth="0.5" />
          <circle r={size * 0.7} fill="none" stroke="rgba(180,200,255,0.3)" strokeWidth="0.5" />
          <circle r={size * 0.4} fill="rgba(20,20,30,0.9)" />
        </g>
      );
    case 'dyson-fragment':
      return (
        <g>
          <polygon
            points={`0,${-size} ${size * 0.9},${-size * 0.3} ${size * 0.6},${size * 0.8} ${-size * 0.6},${size * 0.8} ${-size * 0.9},${-size * 0.3}`}
            fill="none"
            stroke="rgba(220,220,240,0.7)"
            strokeWidth="0.6"
          />
        </g>
      );
    case 'asteroid-belt':
    case 'asteroid-field-dense':
    case 'twin-moons':
    case 'comet-cluster':
    case 'trojans':
    case 'dust-ring':
      return null;
    default:
      return <circle r={size} fill="white" opacity="0.85" />;
  }
}
