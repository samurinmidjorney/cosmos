import { StarTypeId } from '../../lib/catalogs/starTypes';
import { Stage, STAR_SIZE_BY_STAGE } from '../../lib/progression/stages';

interface Props {
  stage: Stage;
  starType: StarTypeId;
  isEclipsed: boolean;
}

export function CentralStar({ stage, starType, isEclipsed }: Props) {
  if (stage === 0) return null;
  const baseSize = STAR_SIZE_BY_STAGE[stage] || 8;
  const className = `central-star ${isEclipsed ? 'eclipsed' : ''}`;

  switch (starType) {
    case 'red-giant':
      return <RedGiant size={baseSize * 1.7} className={className} />;
    case 'white-dwarf':
      return <WhiteDwarf size={Math.max(4, baseSize * 0.5)} className={className} />;
    case 'blue-giant':
      return <BlueGiant size={baseSize * 1.3} className={className} />;
    case 'neutron-star':
      return <NeutronStar size={Math.max(3, baseSize * 0.35)} className={className} />;
    case 'binary-system':
      return <BinarySystem size={baseSize} className={className} />;
    case 'black-hole':
      return <BlackHole size={baseSize} className={className} />;
    default:
      return <YellowDwarf size={baseSize} className={className} />;
  }
}

function YellowDwarf({ size, className }: { size: number; className: string }) {
  return (
    <g className={className}>
      <circle r={size * 8} fill="url(#star-halo-outer)" className="halo-outer" />
      <circle r={size * 4} fill="url(#star-halo-mid)" className="halo-mid" />
      <circle r={size * 2} fill="url(#star-halo-inner)" className="halo-inner" />
      <circle r={size} fill="white" className="star-core" />
      <Rays count={8} inner={size * 1.5} outer={size * 3} opacity={0.4} />
    </g>
  );
}

function RedGiant({ size, className }: { size: number; className: string }) {
  return (
    <g className={className} style={{ animationDuration: '6s' }}>
      <circle r={size * 7} fill="url(#star-halo-warm)" className="halo-outer" style={{ animationDuration: '10s' }} />
      <circle r={size * 4} fill="url(#star-halo-warm)" className="halo-mid" style={{ animationDuration: '8s' }} />
      <circle r={size * 2} fill="url(#star-halo-warm)" className="halo-inner" style={{ animationDuration: '6s' }} />
      <circle r={size} fill="rgba(255, 220, 200, 0.9)" className="star-core" style={{ animationDuration: '6s' }} />
      <Rays count={8} inner={size * 1.5} outer={size * 4} opacity={0.5} stroke="rgba(255, 220, 200, 0.9)" />
    </g>
  );
}

function WhiteDwarf({ size, className }: { size: number; className: string }) {
  return (
    <g className={className}>
      <circle r={size * 6} fill="url(#star-halo-cool)" className="halo-outer" />
      <circle r={size * 3} fill="url(#star-halo-cool)" className="halo-mid" />
      <circle r={size * 1.6} fill="url(#star-halo-inner)" className="halo-inner" />
      <circle r={size} fill="white" className="star-core" style={{ animationDuration: '2s' }} />
      <Rays count={12} inner={size * 1.5} outer={size * 5} opacity={0.5} />
    </g>
  );
}

function BlueGiant({ size, className }: { size: number; className: string }) {
  return (
    <g className={className}>
      <circle r={size * 6} fill="url(#star-halo-cool)" className="halo-outer" />
      <circle r={size * 3} fill="url(#star-halo-cool)" className="halo-mid" />
      <circle r={size * 1.6} fill="url(#star-halo-cool)" className="halo-inner" />
      <circle r={size} fill="rgba(220, 235, 255, 1)" className="star-core" style={{ animationDuration: '3s' }} />
      <CoronaRays size={size} />
    </g>
  );
}

function NeutronStar({ size, className }: { size: number; className: string }) {
  return (
    <g className={className}>
      <circle r={size * 5} fill="url(#star-halo-cool)" className="halo-mid" />
      <circle r={size * 2} fill="url(#star-halo-inner)" className="halo-inner" />
      <circle r={size} fill="white" className="star-core" />
      {/* pulsar beams */}
      <g style={{ animation: 'rays-rotate 1.5s linear infinite', transformBox: 'fill-box', transformOrigin: 'center' }}>
        <line x1={-size * 30} y1="0" x2={size * 30} y2="0" stroke="rgba(220, 235, 255, 0.5)" strokeWidth="1.5" />
      </g>
      {/* magnetic arcs */}
      {[0, 60, 120, 180].map(angle => (
        <path
          key={angle}
          d={`M ${-size * 8} 0 Q 0 ${-size * 12}, ${size * 8} 0`}
          fill="none"
          stroke="rgba(180, 220, 255, 0.2)"
          strokeWidth="0.5"
          transform={`rotate(${angle})`}
        />
      ))}
    </g>
  );
}

function BinarySystem({ size, className }: { size: number; className: string }) {
  return (
    <g className={className}>
      <g style={{ animation: 'rays-rotate 8s linear infinite', transformBox: 'fill-box', transformOrigin: 'center' }}>
        <g transform={`translate(${size * 2}, 0)`}>
          <circle r={size * 4} fill="url(#star-halo-warm)" opacity={0.4} />
          <circle r={size * 1.5} fill="rgba(255, 220, 180, 0.95)" />
        </g>
        <g transform={`translate(${-size * 2}, 0)`}>
          <circle r={size * 3} fill="url(#star-halo-cool)" opacity={0.4} />
          <circle r={size * 0.8} fill="white" />
        </g>
      </g>
      <circle r={size * 6} fill="url(#star-halo-outer)" opacity={0.3} />
    </g>
  );
}

function BlackHole({ size, className }: { size: number; className: string }) {
  return (
    <g className={className}>
      <circle r={size * 6} fill="url(#black-hole-gradient)" />
      {/* accretion disk */}
      <ellipse
        cx={0} cy={0}
        rx={size * 4.5} ry={size * 1.2}
        stroke="rgba(255, 200, 140, 0.7)"
        strokeWidth="1"
        fill="none"
        style={{ animation: 'rays-rotate 8s linear infinite', transformBox: 'fill-box', transformOrigin: 'center' }}
      />
      <ellipse
        cx={0} cy={0}
        rx={size * 6} ry={size * 1.5}
        stroke="rgba(255, 220, 180, 0.3)"
        strokeWidth="0.5"
        fill="none"
        style={{ animation: 'rays-rotate 12s linear infinite', transformBox: 'fill-box', transformOrigin: 'center' }}
      />
      {/* event horizon */}
      <circle r={size * 1.4} fill="black" />
      {/* jets */}
      <line x1={0} y1={-size * 12} x2={0} y2={-size * 4} stroke="rgba(220, 240, 255, 0.6)" strokeWidth="1.5" />
      <line x1={0} y1={size * 4} x2={0} y2={size * 12} stroke="rgba(220, 240, 255, 0.6)" strokeWidth="1.5" />
    </g>
  );
}

function Rays({ count, inner, outer, opacity, stroke = 'white' }: { count: number; inner: number; outer: number; opacity: number; stroke?: string }) {
  return (
    <g className="star-rays" opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i * Math.PI * 2) / count;
        const x1 = Math.cos(angle) * inner;
        const y1 = Math.sin(angle) * inner;
        const x2 = Math.cos(angle) * outer;
        const y2 = Math.sin(angle) * outer;
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={stroke}
            strokeWidth="0.5"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function CoronaRays({ size }: { size: number }) {
  return (
    <g className="star-rays" opacity={0.45} style={{ animationDuration: '40s' }}>
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <path
          key={angle}
          d={`M 0 ${-size * 1.8} Q ${size * 2} ${-size * 4}, 0 ${-size * 7}`}
          fill="none"
          stroke="rgba(200, 220, 255, 0.7)"
          strokeWidth="0.6"
          strokeLinecap="round"
          transform={`rotate(${angle})`}
        />
      ))}
    </g>
  );
}
