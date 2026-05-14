import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { Star3D } from './Star3D';
import { Planet3D } from './Planet3D';
import { EarthBody } from './EarthBody';
import { SaturnBody } from './SaturnBody';
import { Stars3D } from './Stars3D';
import { Skybox3D } from './Skybox3D';
import { Phenomena3D } from './Phenomena3D';
import { getBackground3D } from './backgrounds3d';
import { useMotionTime } from './useMotionTime';
import { useCosmosStore } from '../../state/useCosmosStore';
import { ORBITAL, OrbitalItem, OrbitalVariant } from '../../lib/catalogs/orbital';
import { Stage } from '../../lib/progression/stages';
import { StarTypeId } from '../../lib/catalogs/starTypes';

// Visual radii of the central star per type (mirrors STAR_SPECS in Star3D.tsx).
// Used to keep first orbit safely outside the star's surface.
const STAR_RADIUS: Record<StarTypeId, number> = {
  'yellow-dwarf': 1.6,
  'red-giant': 3.4,
  'white-dwarf': 0.85,
  'blue-giant': 2.6,
  'neutron-star': 0.55,
  'binary-system': 1.4,
  'black-hole': 1.0,
};

interface PlacedOrbit {
  radius: number;
  ry: number;
  inclination: number; // radians, tilt around X
}

// Compute a per-item orbit so no two items share a radius and the first item
// never lands inside the star. Items are zoned by `orbitIndex`; within a zone,
// dust-ring claims the first slot and other items pack outside it.
function computeOrbitalLayout(items: OrbitalItem[], starRadius: number): Map<string, PlacedOrbit> {
  const innerR = starRadius + 2.0 + 1.0; // star surface + safety + max planet half-size
  const minStep = 1.8;                   // radial gap between any two adjacent slots
  const ringSlot = 1.4;                  // dust-ring half-width + post-ring gap
  const interZoneGap = 0.6;              // gap between adjacent orbit-index zones

  const groups: Record<number, OrbitalItem[]> = { 0: [], 1: [], 2: [], 3: [], 4: [] };
  for (const item of items) groups[item.orbitIndex].push(item);

  const layout = new Map<string, PlacedOrbit>();
  let cursor = innerR;
  let inclinationCounter = 0;

  for (let z = 0; z <= 4; z++) {
    const grp = groups[z];
    if (grp.length === 0) continue;

    // Ring first (if any), then everyone else past the ring.
    const ring = grp.find(g => g.variant === 'dust-ring');
    const others = grp.filter(g => g.variant !== 'dust-ring');

    if (ring) {
      layout.set(ring.id, { radius: cursor, ry: cursor * 0.92, inclination: 0 });
      cursor += ringSlot + minStep;
    }

    for (const item of others) {
      const sign = inclinationCounter % 2 === 0 ? 1 : -1;
      const degrees = 5 + (inclinationCounter % 3) * 2;  // 5°, 7°, 9°, alternating sign
      const inclination = sign * (degrees * Math.PI) / 180;
      layout.set(item.id, { radius: cursor, ry: cursor * 0.92, inclination });
      cursor += minStep;
      inclinationCounter += 1;
    }

    cursor += interZoneGap;
  }

  return layout;
}

export function Scene3D() {
  const stage = useCosmosStore(s => s.currentSystem.stage);
  const starType = useCosmosStore(s => s.activeStarType);
  const ownedOrbital = useCosmosStore(s => s.ownedOrbital);
  const ownedPhenomena = useCosmosStore(s => s.ownedPhenomena);
  const activeBg = useCosmosStore(s => s.activeBackground);
  const auto3DRotate = useCosmosStore(s => s.auto3DRotate);
  const reducedMotion = useCosmosStore(s => s.reducedMotion);
  const cfg = getBackground3D(activeBg);

  return (
    <Canvas
      className="cosmic-scene-canvas"
      shadows
      camera={{ position: [0, 9, 34], fov: 45, near: 0.1, far: 500 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, preserveDrawingBuffer: true }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#020207']} />
      {cfg.fogColor && <fog attach="fog" args={[cfg.fogColor, cfg.fogNear ?? 60, cfg.fogFar ?? 200]} />}
      {/* Subtle ambient so the night side of planets doesn't fall to pure black */}
      <ambientLight intensity={Math.max(0.18, cfg.ambientIntensity)} color={cfg.ambientColor} />
      {/* Hemisphere fill — lifts darks with sky tint, doesn't flatten lit side */}
      <hemisphereLight args={[cfg.ambientColor, '#040408', 0.25]} />

      <Suspense fallback={null}>
        <Skybox3D milkyWayVisibility={cfg.milkyWayVisibility} tint={cfg.milkyWayTint} />
        <Stars3D count={cfg.starDensity} tint={cfg.starTint} seed={`stars-${activeBg}`} />
        <Star3D starType={starType as StarTypeId} />
        <SystemBodies stage={stage} ownedOrbital={ownedOrbital} starType={starType as StarTypeId} />
        <Phenomena3D ownedPhenomena={ownedPhenomena} />
      </Suspense>

      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.5}
        minDistance={5}
        maxDistance={120}
        autoRotate={auto3DRotate && !reducedMotion}
        autoRotateSpeed={reducedMotion ? 0 : 0.12}
        target={[0, 0, 0]}
      />

      <EffectComposer multisampling={2}>
        <Bloom intensity={0.55} luminanceThreshold={1.0} luminanceSmoothing={0.3} mipmapBlur radius={0.85} />
        <Vignette eskil={false} offset={0.3} darkness={0.55} />
      </EffectComposer>
    </Canvas>
  );
}

interface SystemBodiesProps {
  stage: Stage;
  ownedOrbital: string[];
  starType: StarTypeId;
}

function SystemBodies({ stage, ownedOrbital, starType }: SystemBodiesProps) {
  const { items, layout } = useMemo(() => {
    const bought = ORBITAL.filter(o => ownedOrbital.includes(o.id));
    const defaults = stageDefaults(stage);
    const all = [...defaults, ...bought];
    return {
      items: all,
      layout: computeOrbitalLayout(all, STAR_RADIUS[starType] ?? 1.6),
    };
  }, [stage, ownedOrbital, starType]);

  return (
    <>
      {items.map((item, i) => {
        const placed = layout.get(item.id) ?? { radius: 4, ry: 4 * 0.92, inclination: 0 };
        return (
          <OrbitingPlanet
            key={item.id || `d-${i}`}
            item={item}
            radius={placed.radius}
            ry={placed.ry}
            inclination={placed.inclination}
          />
        );
      })}
    </>
  );
}

function OrbitingPlanet({ item, radius, ry, inclination }: { item: OrbitalItem; radius: number; ry: number; inclination: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const initialPhase = (item.initialAngle * Math.PI) / 180;
  const angularSpeed = (Math.PI * 2) / Math.max(8, item.period);
  const motionTime = useMotionTime();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = motionTime(state);
    const angle = initialPhase + t * angularSpeed;
    groupRef.current.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * ry);
  });

  const planetSize = clamp(item.size * 0.18, 0.25, 2.2);
  const variant = item.variant as OrbitalVariant;

  let body: JSX.Element;
  if (item.variant === 'asteroid-belt' || item.variant === 'asteroid-field-dense') {
    body = <AsteroidRing radius={radius} dense={item.variant === 'asteroid-field-dense'} />;
  } else if (item.variant === 'dust-ring') {
    body = <DustRing radius={radius} />;
  } else if (item.variant === 'comet-cluster' || item.variant === 'meteor-trail' || item.variant === 'comet') {
    body = (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <Planet3D variant="asteroid" size={Math.max(0.15, item.size * 0.07)} spinSpeed={0.6} />
        </group>
      </>
    );
  } else if (item.variant === 'twin-moons' || item.variant === 'trojans') {
    body = (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <group position={[-0.4, 0, 0]}>
            <Planet3D variant="moon-small" size={Math.max(0.2, item.size * 0.1)} spinSpeed={0.4} />
          </group>
          <group position={[0.4, 0, 0]}>
            <Planet3D variant="moon-small" size={Math.max(0.2, item.size * 0.1)} spinSpeed={0.4} />
          </group>
        </group>
      </>
    );
  } else if (item.variant === 'pulsar' || item.variant === 'wormhole' || item.variant === 'dyson-fragment') {
    body = (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <mesh>
            <sphereGeometry args={[Math.max(0.3, item.size * 0.12), 32, 32]} />
            <meshBasicMaterial color="#dde8ff" toneMapped={false} />
          </mesh>
          <pointLight color="#aabfff" intensity={0.6} distance={6} decay={2} />
        </group>
      </>
    );
  } else if (variant === 'habitable-world') {
    body = (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <EarthBody size={planetSize} />
        </group>
      </>
    );
  } else if (variant === 'ring-system') {
    body = (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <SaturnBody size={planetSize} />
        </group>
      </>
    );
  } else {
    body = (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <Planet3D variant={variant} size={planetSize} spinSpeed={0.2 + Math.random() * 0.15} />
        </group>
      </>
    );
  }

  return <group rotation={[inclination, 0, 0]}>{body}</group>;
}

function OrbitLine({ radius, ry }: { radius: number; ry: number }) {
  const geometry = useMemo(() => {
    const segments = 128;
    const positions = new Float32Array((segments + 1) * 3);
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      positions[i * 3 + 0] = Math.cos(a) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(a) * ry;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [radius, ry]);
  return (
    // @ts-ignore line ref typing
    <line>
      <primitive object={geometry} attach="geometry" />
      <lineBasicMaterial color="#3a4258" transparent opacity={0.35} />
    </line>
  );
}

function DustRing({ radius }: { radius: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, sizes } = useMemo(() => {
    const count = 80000;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      // Triangular radial distribution — denser near the centerline
      const rOff = ((Math.random() - 0.5) + (Math.random() - 0.5)) * 1.2;
      const yOff = ((Math.random() - 0.5) + (Math.random() - 0.5)) * 0.3;
      const r = radius + rOff;
      positions[i * 3 + 0] = Math.cos(a) * r;
      positions[i * 3 + 1] = yOff;
      positions[i * 3 + 2] = Math.sin(a) * r;
      sizes[i] = 0.05 + Math.random() * 0.1;
    }
    return { positions, sizes };
  }, [radius]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = motionTime(state) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        uniforms={{ uColor: { value: new THREE.Color('#bda996') } }}
        vertexShader={/* glsl */`
          attribute float size;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (200.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }
        `}
        fragmentShader={/* glsl */`
          precision highp float;
          uniform vec3 uColor;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = length(c);
            float a = smoothstep(0.5, 0.0, d) * 0.25;
            gl_FragColor = vec4(uColor, a);
          }
        `}
      />
    </points>
  );
}

function AsteroidRing({ radius, dense }: { radius: number; dense?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = dense ? 600 : 250;
  const tempObj = useMemo(() => new THREE.Object3D(), []);
  const seed = useMemo(() => Array.from({ length: count }, () => ({
    angle: Math.random() * Math.PI * 2,
    radiusOffset: (Math.random() - 0.5) * 1.5,
    height: (Math.random() - 0.5) * 0.6,
    scale: 0.05 + Math.random() * 0.15,
    rotSeed: Math.random() * Math.PI * 2,
  })), [count]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    if (!ref.current) return;
    const t = motionTime(state) * 0.05;
    seed.forEach((a, i) => {
      const ang = a.angle + t;
      tempObj.position.set(
        Math.cos(ang) * (radius + a.radiusOffset),
        a.height,
        Math.sin(ang) * (radius + a.radiusOffset),
      );
      tempObj.rotation.set(a.rotSeed, a.rotSeed * 1.7, 0);
      tempObj.scale.setScalar(a.scale);
      tempObj.updateMatrix();
      ref.current!.setMatrixAt(i, tempObj.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#52483a" roughness={0.95} />
    </instancedMesh>
  );
}

function stageDefaults(stage: Stage): OrbitalItem[] {
  if (stage < 2) return [];
  const list: OrbitalItem[] = [];
  if (stage >= 2) list.push(makeDefault('moon-small', 0, 30, 90, 2));
  if (stage >= 3) {
    list.push(makeDefault('planet-banded', 1, 65, 200, 4));
    list.push(makeDefault('moon-large', 2, 110, 60, 3));
  }
  if (stage >= 4) list.push(makeDefault('gas-giant', 3, 150, 320, 6));
  if (stage >= 5) list.push(makeDefault('planet-ice', 4, 220, 140, 4));
  return list;
}

function makeDefault(variant: OrbitalVariant, orbitIndex: number, period: number, angle: number, size: number): OrbitalItem {
  return {
    id: `__d-${variant}-${orbitIndex}`,
    name: '', tier: 1, cost: 0,
    variant,
    orbitIndex: orbitIndex as 0 | 1 | 2 | 3 | 4,
    size, period, initialAngle: angle,
  };
}

function clamp(v: number, lo: number, hi: number) { return Math.min(hi, Math.max(lo, v)); }
