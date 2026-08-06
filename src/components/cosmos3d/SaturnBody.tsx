import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionTime } from './useMotionTime';
import { TEX } from '../../textures';

interface Props { size: number; }

// Saturn ring shader: samples the linear ring texture along radial UV, applies
// per-pixel light shading from the central star (shadow at the back of the ring).
const RING_VERT = /* glsl */`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const RING_FRAG = /* glsl */`
  precision highp float;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  uniform sampler2D uMap;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform vec3 uLightPos;

  void main() {
    // The ring plane spans 0..1 across the radial direction in vUv.x
    // (we map ringGeometry uvs so x = inner..outer)
    vec4 sample = texture2D(uMap, vec2(vUv.x, 0.5));

    // Light intensity — approximate by checking if line from fragment to light passes through the planet
    vec3 toLight = uLightPos - vWorldPos;
    vec3 toCenter = uPlanetCenter - vWorldPos;
    vec3 dir = normalize(toLight);
    float t = dot(toCenter, dir);
    vec3 closest = vWorldPos + dir * t;
    float distToAxis = length(closest - uPlanetCenter);

    float shadow = 1.0;
    if (t > 0.0 && distToAxis < uPlanetRadius) {
      // ring point is in the planet's shadow
      shadow = 0.15;
    }

    vec3 col = sample.rgb * shadow;
    float alpha = sample.a;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function SaturnBody({ size }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);

  const saturnMap = useLoader(THREE.TextureLoader, TEX.saturn);
  const ringMap = useLoader(THREE.TextureLoader, TEX.saturnRing);

  useMemo(() => {
    saturnMap.colorSpace = THREE.SRGBColorSpace;
    saturnMap.anisotropy = 8;
    ringMap.colorSpace = THREE.SRGBColorSpace;
    ringMap.anisotropy = 8;
    ringMap.minFilter = THREE.LinearFilter;
    ringMap.magFilter = THREE.LinearFilter;
  }, [saturnMap, ringMap]);

  const ringUniforms = useMemo(() => ({
    uMap: { value: ringMap },
    uPlanetCenter: { value: new THREE.Vector3() },
    uPlanetRadius: { value: size },
    uLightPos: { value: new THREE.Vector3() },
  }), [ringMap, size]);

  const [ringGeo, setRingGeo] = useState<THREE.RingGeometry | null>(null);

  // Build ring geometry with radial UVs (UV.x maps along inner→outer)
  useEffect(() => {
    const inner = size * 1.3;
    const outer = size * 2.2;
    const segments = 128;
    const g = new THREE.RingGeometry(inner, outer, segments, 8);
    // Re-map UVs so that X goes 0..1 along the radius
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const r = Math.sqrt(x * x + y * y);
      const u = (r - inner) / (outer - inner);
      uv.setXY(i, u, 0.5);
    }
    uv.needsUpdate = true;
    setRingGeo(g);

    return () => {
      g.dispose();
    };
  }, [size]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    const t = motionTime(state);
    if (planetRef.current) planetRef.current.rotation.y = t * 0.04;
    if (groupRef.current) {
      const wp = groupRef.current.getWorldPosition(new THREE.Vector3());
      ringUniforms.uPlanetCenter.value.copy(wp);
      // Light source at world origin (the central star)
      ringUniforms.uLightPos.value.set(0, 0, 0);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={planetRef} rotation={[0.4, 0, 0]} castShadow receiveShadow>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial map={saturnMap} roughness={1.0} metalness={0} />
      </mesh>
      {ringGeo && (
        <mesh rotation={[Math.PI / 2 + 0.4, 0, 0]}>
          <primitive object={ringGeo} attach="geometry" />
          <shaderMaterial
            vertexShader={RING_VERT}
            fragmentShader={RING_FRAG}
            uniforms={ringUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}
