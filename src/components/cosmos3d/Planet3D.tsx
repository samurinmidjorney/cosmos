import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitalVariant } from '../../lib/catalogs/orbital';
import { useMotionTime } from './useMotionTime';
import { TEX } from '../../textures';

interface Props {
  variant: OrbitalVariant;
  size: number;
  spinSpeed: number;
}

// Map game variants to real Solar-System textures (or special procedural treatments).
type PlanetSpec =
  | { kind: 'textured'; texture: string; emissive?: number; tint?: [number, number, number]; roughness?: number; }
  | { kind: 'rocky'; tint: [number, number, number]; }
  | { kind: 'star-like'; tint: [number, number, number]; intensity: number; };

const PLANET_SPECS: Record<string, PlanetSpec> = {
  // Habitable → Earth (with separate cloud + atmosphere layers wrapping this body)
  'habitable-world':         { kind: 'textured', texture: TEX.earth, roughness: 0.95 },
  // Gas giants → Jupiter / Saturn / Uranus / Neptune
  'gas-giant':               { kind: 'textured', texture: TEX.jupiter, roughness: 1.0 },
  'planet-banded':           { kind: 'textured', texture: TEX.jupiter, roughness: 1.0, tint: [0.85, 0.78, 0.65] },
  'ring-system':             { kind: 'textured', texture: TEX.saturn, roughness: 1.0 },
  // Ice → Neptune (deep blue, icy)
  'planet-ice':              { kind: 'textured', texture: TEX.neptune, roughness: 0.85 },
  // Volcanic → Venus or Mars-tinted
  'planet-volcanic':         { kind: 'textured', texture: TEX.venus, roughness: 0.95, tint: [1.0, 0.45, 0.25] },
  // Protoplanet → glowing molten Mars
  'protoplanet':             { kind: 'textured', texture: TEX.mars, emissive: 0.4, tint: [1.4, 0.7, 0.3], roughness: 0.9 },
  // Moons → Moon texture
  'moon-small':              { kind: 'textured', texture: TEX.moon, roughness: 1.0 },
  'moon-large':              { kind: 'textured', texture: TEX.moon, roughness: 1.0 },
  // Rogue → very dark Mercury
  'rogue-planet':            { kind: 'textured', texture: TEX.mercury, tint: [0.3, 0.3, 0.32], roughness: 1.0 },
  // Binary companions → Sun-tinted
  'binary-companion-dim':    { kind: 'star-like', tint: [1.0, 0.7, 0.4], intensity: 1.5 },
  'binary-companion-bright': { kind: 'star-like', tint: [1.0, 0.9, 0.65], intensity: 2.5 },
  // Asteroids and small things → rocky (no texture, lit material)
  'asteroid':                { kind: 'rocky', tint: [0.4, 0.36, 0.3] },
  'dust-mote':               { kind: 'rocky', tint: [0.7, 0.7, 0.75] },
};

const FALLBACK: PlanetSpec = { kind: 'textured', texture: TEX.moon, roughness: 1.0 };

export function Planet3D({ variant, size, spinSpeed }: Props) {
  const ref = useRef<THREE.Mesh>(null);
  const spec = PLANET_SPECS[variant] ?? FALLBACK;

  if (spec.kind === 'star-like') {
    return <StarLikeBody size={size} tint={spec.tint} intensity={spec.intensity} spinSpeed={spinSpeed} />;
  }

  if (spec.kind === 'rocky') {
    return (
      <mesh ref={ref} castShadow receiveShadow>
        <icosahedronGeometry args={[size, 1]} />
        <meshStandardMaterial color={new THREE.Color(...spec.tint)} roughness={1.0} flatShading />
      </mesh>
    );
  }

  return <TexturedBody spec={spec} size={size} spinSpeed={spinSpeed} />;
}

function TexturedBody({ spec, size, spinSpeed }: { spec: Extract<PlanetSpec, { kind: 'textured' }>; size: number; spinSpeed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, spec.texture);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
  }, [texture]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = motionTime(state) * spinSpeed;
  });

  const tint = spec.tint ? new THREE.Color(...spec.tint) : new THREE.Color(1, 1, 1);
  const emissive = spec.emissive ?? 0;

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <sphereGeometry args={[size, 64, 64]} />
      <meshStandardMaterial
        map={texture}
        color={tint}
        emissive={emissive > 0 ? tint : undefined}
        emissiveIntensity={emissive}
        emissiveMap={emissive > 0 ? texture : undefined}
        roughness={spec.roughness ?? 1.0}
        metalness={0}
      />
    </mesh>
  );
}

function StarLikeBody({ size, tint, intensity, spinSpeed }: { size: number; tint: [number, number, number]; intensity: number; spinSpeed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const sunTex = useLoader(THREE.TextureLoader, TEX.sun);

  useMemo(() => {
    sunTex.colorSpace = THREE.SRGBColorSpace;
    sunTex.anisotropy = 4;
  }, [sunTex]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = motionTime(state) * spinSpeed * 0.5;
  });

  const color = new THREE.Color(...tint);
  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[size, 48, 48]} />
        <meshBasicMaterial map={sunTex} color={color} toneMapped={false} />
      </mesh>
      <pointLight color={color} intensity={intensity} distance={20} decay={2} />
    </group>
  );
}
