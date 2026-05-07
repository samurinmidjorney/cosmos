import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { hashString, seededRandom } from '../../lib/utils/seededRandom';

interface PuffConfig {
  position: [number, number, number];
  scale: number;
  color: [number, number, number];
  seed: number;
}

function makePuffs(seed: string, count: number): PuffConfig[] {
  const rng = seededRandom(hashString(seed));
  // Cool nebula palette — deep blues, purples, magenta, occasional warm ember
  const palette: [number, number, number][] = [
    [0.42, 0.18, 0.55], // deep violet
    [0.18, 0.28, 0.62], // royal blue
    [0.55, 0.22, 0.42], // magenta dust
    [0.18, 0.40, 0.52], // teal-cyan
    [0.50, 0.30, 0.18], // warm ember (rare)
    [0.30, 0.18, 0.50], // indigo
  ];
  const puffs: PuffConfig[] = [];
  for (let i = 0; i < count; i++) {
    const r = 90 + rng() * 90;
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(rng() * 2 - 1);
    puffs.push({
      position: [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.6,
        r * Math.cos(phi),
      ],
      scale: 70 + rng() * 60,
      color: palette[Math.floor(rng() * palette.length)],
      seed: rng() * 100,
    });
  }
  return puffs;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.07;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Soft circular falloff so the quad edges never show
    float radial = 1.0 - smoothstep(0.0, 0.5, dist);
    radial = pow(radial, 1.6);

    // Domain-warped FBM gives wispy, filament-like structure
    vec2 q = uv * 2.6 + vec2(uSeed, uSeed * 1.7);
    vec2 warp = vec2(
      fbm(q + vec2(uTime * 0.015, 0.0)),
      fbm(q + vec2(0.0, uTime * 0.012))
    );
    float n1 = fbm(q + warp * 1.4);
    float n2 = fbm(q * 2.3 - warp);
    float n = n1 * 0.65 + n2 * 0.35;
    n = pow(max(n, 0.0), 1.7);

    float intensity = radial * n;

    // Subtle hue variation across the cloud for less flat color
    vec3 col = uColor + vec3(n2 * 0.18, n1 * 0.10, n * 0.12) * 0.4;

    gl_FragColor = vec4(col * intensity, intensity * uOpacity);
  }
`;

function Puff({ config }: { config: PuffConfig }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera } = useThree();

  useFrame((state) => {
    if (!meshRef.current || !matRef.current) return;
    // Billboard — always face camera
    meshRef.current.lookAt(camera.position);

    // Opacity scales with camera distance: invisible at near, full at far
    const dist = camera.position.length();
    const t = Math.max(0, Math.min(1, (dist - 28) / 80));
    matRef.current.uniforms.uOpacity.value = t * 0.7;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={meshRef} position={config.position} scale={config.scale}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uColor: { value: new THREE.Color(...config.color) },
          uOpacity: { value: 0 },
          uSeed: { value: config.seed },
          uTime: { value: 0 },
        }}
      />
    </mesh>
  );
}

interface Props {
  seed?: string;
  count?: number;
}

export function Nebula3D({ seed = 'nebula', count = 8 }: Props) {
  const puffs = useMemo(() => makePuffs(seed, count), [seed, count]);
  return (
    <group>
      {puffs.map((p, i) => <Puff key={i} config={p} />)}
    </group>
  );
}
