export function Defs() {
  return (
    <defs>
      <radialGradient id="sky-radial-glow" cx="50%" cy="55%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.04)" />
        <stop offset="40%" stopColor="rgba(255,255,255,0.01)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
      </radialGradient>

      <radialGradient id="nebula-corner-gradient" cx="20%" cy="80%">
        <stop offset="0%" stopColor="rgba(180,200,255,0.05)" />
        <stop offset="40%" stopColor="rgba(180,200,255,0.015)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
      </radialGradient>

      <radialGradient id="star-halo-outer">
        <stop offset="0%" stopColor="white" stopOpacity="0.4" />
        <stop offset="50%" stopColor="white" stopOpacity="0.1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="star-halo-mid">
        <stop offset="0%" stopColor="white" stopOpacity="0.6" />
        <stop offset="60%" stopColor="white" stopOpacity="0.15" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="star-halo-inner">
        <stop offset="0%" stopColor="white" stopOpacity="1" />
        <stop offset="50%" stopColor="white" stopOpacity="0.5" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="star-halo-warm">
        <stop offset="0%" stopColor="rgba(255, 220, 190, 1)" stopOpacity="1" />
        <stop offset="50%" stopColor="rgba(255, 200, 160, 0.4)" stopOpacity="0.5" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="star-halo-cool">
        <stop offset="0%" stopColor="rgba(200, 220, 255, 1)" stopOpacity="1" />
        <stop offset="50%" stopColor="rgba(180, 200, 255, 0.4)" stopOpacity="0.5" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="black-hole-gradient">
        <stop offset="0%" stopColor="black" />
        <stop offset="60%" stopColor="black" />
        <stop offset="80%" stopColor="rgba(255, 180, 100, 0.7)" />
        <stop offset="100%" stopColor="rgba(255, 220, 180, 0)" />
      </radialGradient>

      <filter id="wisp-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="12" />
      </filter>

      <filter id="soft-blur">
        <feGaussianBlur stdDeviation="2" />
      </filter>

      <filter id="deep-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="38" />
      </filter>

      <filter id="grain-filter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
        <feColorMatrix
          values="0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 1.4 -0.1"
        />
      </filter>
    </defs>
  );
}
