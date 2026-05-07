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
import { Nebula3D } from './Nebula3D';
import { Phenomena3D } from './Phenomena3D';
import { getBackground3D } from './backgrounds3d';
import { useCosmosStore } from '../../state/useCosmosStore';
import { ORBITAL, OrbitalItem, OrbitalVariant } from '../../lib/catalogs/orbital';
import { Stage } from '../../lib/progression/stages';
import { StarTypeId } from '../../lib/catalogs/starTypes';

const ORBIT_3D_RADII = [4, 7, 11, 16, 22];

export function Scene3D() {
  const stage = useCosmosStore(s => s.currentSystem.stage);
  const starType = useCosmosStore(s => s.activeStarType);
  const ownedOrbital = useCosmosStore(s => s.ownedOrbital);
  const ownedPhenomena = useCosmosStore(s => s.ownedPhenomena);
  const activeBg = useCosmosStore(s => s.activeBackground);
  const auto3DRotate = useCosmosStore(s => s.auto3DRotate);
  const cfg = getBackground3D(activeBg);

  return (
    <Canvas
      className="cosmic-scene-canvas"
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
        <Nebula3D seed={`nebula-${activeBg}`} />
        <Stars3D count={cfg.starDensity} tint={cfg.starTint} seed={`stars-${activeBg}`} />
        <Star3D starType={starType as StarTypeId} />
        <SystemBodies stage={stage} ownedOrbital={ownedOrbital} />
        <Phenomena3D ownedPhenomena={ownedPhenomena} />
      </Suspense>

      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.5}
        minDistance={5}
        maxDistance={120}
        autoRotate={auto3DRotate}
        autoRotateSpeed={0.12}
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
}

function SystemBodies({ stage, ownedOrbital }: SystemBodiesProps) {
  const items = useMemo(() => {
    const bought = ORBITAL.filter(o => ownedOrbital.includes(o.id));
    const defaults = stageDefaults(stage);
    return [...defaults, ...bought];
  }, [stage, ownedOrbital]);

  return (
    <>
      {items.map((item, i) => (
        <OrbitingPlanet key={item.id || `d-${i}`} item={item} />
      ))}
    </>
  );
}

function OrbitingPlanet({ item }: { item: OrbitalItem }) {
  const groupRef = useRef<THREE.Group>(null);
  const radius = ORBIT_3D_RADII[item.orbitIndex];
  const ry = radius * 0.92;
  const initialPhase = (item.initialAngle * Math.PI) / 180;
  const angularSpeed = (Math.PI * 2) / Math.max(8, item.period);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const angle = initialPhase + t * angularSpeed;
    groupRef.current.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * ry);
  });

  // Visual-only collections
  if (item.variant === 'asteroid-belt' || item.variant === 'asteroid-field-dense') {
    return <AsteroidRing radius={radius} dense={item.variant === 'asteroid-field-dense'} />;
  }
  if (item.variant === 'dust-ring') {
    return <DustRing radius={radius} />;
  }

  if (item.variant === 'comet-cluster' || item.variant === 'meteor-trail' || item.variant === 'comet') {
    return (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <Planet3D variant="asteroid" size={Math.max(0.15, item.size * 0.07)} spinSpeed={0.6} />
        </group>
      </>
    );
  }
  if (item.variant === 'twin-moons' || item.variant === 'trojans') {
    return (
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
  }
  if (item.variant === 'pulsar' || item.variant === 'wormhole' || item.variant === 'dyson-fragment') {
    return (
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
  }

  const planetSize = clamp(item.size * 0.18, 0.25, 2.2);
  const variant = item.variant as OrbitalVariant;

  // Special composites for textured Earth & Saturn
  if (variant === 'habitable-world') {
    return (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <EarthBody size={planetSize} />
        </group>
      </>
    );
  }
  if (variant === 'ring-system') {
    return (
      <>
        <OrbitLine radius={radius} ry={ry} />
        <group ref={groupRef}>
          <SaturnBody size={planetSize} />
        </group>
      </>
    );
  }

  return (
    <>
      <OrbitLine radius={radius} ry={ry} />
      <group ref={groupRef}>
        <Planet3D variant={variant} size={planetSize} spinSpeed={0.2 + Math.random() * 0.15} />
      </group>
    </>
  );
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
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.4, radius + 0.4, 96]} />
      <meshBasicMaterial color="#665568" transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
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

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.05;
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
