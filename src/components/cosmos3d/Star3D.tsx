import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { StarTypeId } from '../../lib/catalogs/starTypes';
import { useMotionTime } from './useMotionTime';
import { TEX } from '../../textures';

interface Props { starType: StarTypeId; }

interface StarSpec {
  radius: number;

  // Per-type colour ramp — final colour comes from these, NOT from texture's hue.
  colorLow:  [number, number, number];
  colorMid:  [number, number, number];
  colorHigh: [number, number, number];
  colorHot:  [number, number, number];

  // Plasma motion parameters
  textureFlow: number;     // UV drift speed (texture sample motion)
  plasmaScale: number;     // 3D noise frequency — bigger = more cells
  plasmaFlow: number;      // 3D noise evolution speed
  warpStrength: number;    // domain warp magnitude — how much UVs distort
  hotIntensity: number;    // brightness of pulsing hot spots
  hotFreq: number;         // how often hot spots pulse
  contrast: number;        // luminance contrast curve

  pulseSpeed: number;      // sphere scale pulsing
  spinSpeed: number;       // sphere rotation speed

  // Soft halo
  glareColor: [number, number, number];
  glareScale: number;

  // Light to planets
  lightColor: [number, number, number];
  lightIntensity: number;
}

const STAR_SPECS: Record<StarTypeId, StarSpec> = {
  // Sun-like — moderate, warm
  'yellow-dwarf': {
    radius: 1.6,
    colorLow:  [0.55, 0.15, 0.03],
    colorMid:  [1.20, 0.65, 0.22],
    colorHigh: [1.80, 1.55, 0.95],
    colorHot:  [2.20, 1.95, 1.30],
    textureFlow: 1.0, plasmaScale: 5.0, plasmaFlow: 1.0,
    warpStrength: 0.06, hotIntensity: 0.85, hotFreq: 1.0, contrast: 1.0,
    pulseSpeed: 0.4, spinSpeed: 0.04,
    glareColor: [1.0, 0.85, 0.55], glareScale: 4.0,
    lightColor: [1.0, 0.92, 0.78], lightIntensity: 1.6,
  },
  // Huge cells, very slow churn, deep red
  'red-giant': {
    radius: 3.4,
    colorLow:  [0.35, 0.03, 0.01],
    colorMid:  [1.10, 0.25, 0.10],
    colorHigh: [1.70, 0.65, 0.30],
    colorHot:  [2.10, 1.10, 0.50],
    textureFlow: 0.3, plasmaScale: 1.8, plasmaFlow: 0.3,
    warpStrength: 0.10, hotIntensity: 0.55, hotFreq: 0.4, contrast: 0.9,
    pulseSpeed: 0.22, spinSpeed: 0.02,
    glareColor: [1.0, 0.42, 0.22], glareScale: 5.0,
    lightColor: [1.0, 0.55, 0.32], lightIntensity: 1.5,
  },
  // Tight, fast, bleached blue-white
  'white-dwarf': {
    radius: 0.85,
    colorLow:  [0.55, 0.60, 0.80],
    colorMid:  [1.20, 1.30, 1.50],
    colorHigh: [1.75, 1.80, 1.95],
    colorHot:  [2.15, 2.20, 2.30],
    textureFlow: 2.5, plasmaScale: 12.0, plasmaFlow: 2.5,
    warpStrength: 0.04, hotIntensity: 0.6, hotFreq: 2.0, contrast: 1.4,
    pulseSpeed: 1.0, spinSpeed: 0.10,
    glareColor: [0.92, 0.95, 1.0], glareScale: 3.8,
    lightColor: [0.95, 0.97, 1.0], lightIntensity: 1.7,
  },
  // Hot, bright bursts, deep blue
  'blue-giant': {
    radius: 2.6,
    colorLow:  [0.04, 0.20, 0.55],
    colorMid:  [0.30, 0.65, 1.30],
    colorHigh: [0.95, 1.25, 1.90],
    colorHot:  [1.50, 1.70, 2.20],
    textureFlow: 1.6, plasmaScale: 6.0, plasmaFlow: 1.5,
    warpStrength: 0.08, hotIntensity: 1.1, hotFreq: 1.5, contrast: 1.25,
    pulseSpeed: 0.65, spinSpeed: 0.06,
    glareColor: [0.55, 0.78, 1.0], glareScale: 4.5,
    lightColor: [0.62, 0.78, 1.05], lightIntensity: 1.7,
  },
  // Handled separately
  'neutron-star': {
    radius: 0.55,
    // Deep blue darks (cracks) → bright cyan → near-white core
    colorLow:  [0.05, 0.22, 0.55],
    colorMid:  [0.40, 0.85, 1.45],
    colorHigh: [1.30, 1.75, 2.10],
    colorHot:  [1.90, 2.20, 2.45],
    textureFlow: 3.0, plasmaScale: 14.0, plasmaFlow: 3.0,
    warpStrength: 0.05, hotIntensity: 0.9, hotFreq: 3.0, contrast: 1.6,
    pulseSpeed: 1.5, spinSpeed: 0.5,
    glareColor: [0.6, 0.85, 1.0], glareScale: 3.5,
    lightColor: [0.65, 0.88, 1.0], lightIntensity: 2.0,
  },
  'binary-system': {
    radius: 1.4,
    colorLow:  [0.55, 0.15, 0.03], colorMid: [1.20, 0.65, 0.22], colorHigh: [1.80, 1.55, 0.95], colorHot: [2.20, 1.95, 1.30],
    textureFlow: 1.0, plasmaScale: 5.0, plasmaFlow: 1.0,
    warpStrength: 0.06, hotIntensity: 0.85, hotFreq: 1.0, contrast: 1.0,
    pulseSpeed: 0.5, spinSpeed: 0.05,
    glareColor: [1.0, 0.85, 0.55], glareScale: 4.0,
    lightColor: [1.0, 0.85, 0.6], lightIntensity: 1.5,
  },
  'black-hole': {
    radius: 1.0,
    colorLow: [0,0,0], colorMid: [0,0,0], colorHigh: [0,0,0], colorHot: [0,0,0],
    textureFlow: 0, plasmaScale: 1, plasmaFlow: 0,
    warpStrength: 0, hotIntensity: 0, hotFreq: 0, contrast: 1,
    pulseSpeed: 0.3, spinSpeed: 0,
    glareColor: [0, 0, 0], glareScale: 0,
    lightColor: [1.0, 0.7, 0.4], lightIntensity: 0.8,
  },
};

export function Star3D({ starType }: Props) {
  const spec = STAR_SPECS[starType];
  if (starType === 'black-hole') return <BlackHoleVisual radius={spec.radius} />;
  if (starType === 'binary-system') return <BinarySystem />;
  if (starType === 'neutron-star') return <NeutronStar spec={spec} key="neutron" />;
  return <SingleStar spec={spec} key={starType} />;
}

// --- Plasma shader ---
// Combines:
//   1. Multi-layered animated texture samples (gives realistic NASA-sun look)
//   2. Domain-warped UVs through 3D noise (cells flow & morph)
//   3. 3D-position-based FBM overlay (no UV seams or polar pinching)
//   4. Per-type colour ramp + pulsing hot spots
const PLASMA_VERT = /* glsl */`
  varying vec2 vUv;
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PLASMA_FRAG = /* glsl */`
  precision highp float;
  varying vec2 vUv;
  varying vec3 vPos;
  varying vec3 vNormal;

  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uTextureFlow;
  uniform float uPlasmaScale;
  uniform float uPlasmaFlow;
  uniform float uWarp;
  uniform float uHotIntensity;
  uniform float uHotFreq;
  uniform float uContrast;
  uniform vec3 uColorLow;
  uniform vec3 uColorMid;
  uniform vec3 uColorHigh;
  uniform vec3 uColorHot;

  // 3D value noise — used for both UV warping and surface plasma layer.
  float hash(vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.05; a *= 0.5; }
    return v;
  }

  void main() {
    float t = uTime;
    vec3 sp = normalize(vPos);

    // --- 1. Domain-warp the UV coordinates through 3D noise ---
    // Sampling noise based on 3D sphere position avoids UV-seam artifacts here.
    vec3 warpQ = sp * 2.5 + vec3(0.0, 0.0, t * 0.05 * uPlasmaFlow);
    vec2 warp = vec2(
      fbm(warpQ),
      fbm(warpQ + vec3(7.1, 1.7, 0.0))
    ) - 0.5;
    vec2 uv = vUv + warp * uWarp;

    // --- 2. Multi-layer texture sampling, each layer drifts differently ---
    vec2 flowA = vec2(t * 0.006 * uTextureFlow, t * 0.003 * uTextureFlow);
    vec2 flowB = vec2(-t * 0.004 * uTextureFlow, t * 0.005 * uTextureFlow);
    vec3 sampleA = texture2D(uMap, uv + flowA).rgb;
    vec3 sampleB = texture2D(uMap, uv * 1.7 + flowB).rgb;
    vec3 sampleC = texture2D(uMap, uv * 0.6 + flowA * 0.3).rgb;
    vec3 texSample = sampleA * 0.50 + sampleB * 0.30 + sampleC * 0.20;
    float texLum = max(max(texSample.r, texSample.g), texSample.b);

    // --- 3. Independent 3D plasma noise overlay (no seams, no polar pinch) ---
    vec3 nq = sp * uPlasmaScale + vec3(0.0, 0.0, t * 0.08 * uPlasmaFlow);
    // Domain warp the noise itself for organic billows
    vec3 warpN = vec3(
      fbm(nq + vec3(0.0, 1.7, 0.0)),
      fbm(nq + vec3(2.3, 0.0, 0.0)),
      fbm(nq + vec3(0.0, 0.0, 4.5))
    );
    float plasma = fbm(nq + warpN * 0.7);

    // Combine texture luminance with plasma noise — both contribute to brightness
    float lum = mix(texLum, plasma, 0.5);
    lum = pow(clamp(lum, 0.0, 1.0), uContrast);

    // --- 4. Per-type colour ramp ---
    vec3 col = mix(uColorLow, uColorMid, smoothstep(0.0, 0.5, lum));
    col = mix(col, uColorHigh, smoothstep(0.45, 0.85, lum));

    // --- 5. Pulsing hot spots — small bright bursts that flicker in/out ---
    vec3 hotQ = sp * (uPlasmaScale * 1.6) + vec3(0.0, 0.0, t * 0.2 * uHotFreq);
    float hotN = fbm(hotQ);
    float hotMask = pow(smoothstep(0.55, 0.78, hotN), 3.0);
    // Per-spot pulsing — modulate by sin with offset based on spatial seed
    float seed = sp.x * 1.7 + sp.y * 2.3 + sp.z * 1.1;
    float hotPulse = 0.5 + 0.5 * sin(t * 1.5 * uHotFreq + seed * 6.28);
    col += uColorHot * hotMask * hotPulse * uHotIntensity;

    // --- 6. Limb darkening for spherical depth ---
    vec3 viewDir = normalize(cameraPosition - vPos);
    float facing = max(dot(normalize(vNormal), viewDir), 0.0);
    col *= mix(0.55, 1.08, facing);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function SingleStar({ spec }: { spec: StarSpec }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const sunTex = useLoader(THREE.TextureLoader, TEX.sun);

  useMemo(() => {
    sunTex.colorSpace = THREE.SRGBColorSpace;
    sunTex.anisotropy = 8;
    sunTex.wrapS = THREE.RepeatWrapping;
    sunTex.wrapT = THREE.RepeatWrapping;
  }, [sunTex]);

  const uniforms = useMemo(() => ({
    uMap: { value: sunTex },
    uTime: { value: 0 },
    uTextureFlow: { value: spec.textureFlow },
    uPlasmaScale: { value: spec.plasmaScale },
    uPlasmaFlow: { value: spec.plasmaFlow },
    uWarp: { value: spec.warpStrength },
    uHotIntensity: { value: spec.hotIntensity },
    uHotFreq: { value: spec.hotFreq },
    uContrast: { value: spec.contrast },
    uColorLow:  { value: new THREE.Color(...spec.colorLow) },
    uColorMid:  { value: new THREE.Color(...spec.colorMid) },
    uColorHigh: { value: new THREE.Color(...spec.colorHigh) },
    uColorHot:  { value: new THREE.Color(...spec.colorHot) },
  }), [sunTex, spec]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    const t = motionTime(state);
    uniforms.uTime.value = t;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * spec.spinSpeed;
      const pulse = 1 + Math.sin(t * spec.pulseSpeed) * 0.012;
      meshRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[spec.radius, 96, 96]} />
        <shaderMaterial
          vertexShader={PLASMA_VERT}
          fragmentShader={PLASMA_FRAG}
          uniforms={uniforms}
          toneMapped={false}
        />
      </mesh>
      <Glare radius={spec.radius} scale={spec.glareScale} color={spec.glareColor} />
      <pointLight
        color={new THREE.Color(...spec.lightColor)}
        intensity={spec.lightIntensity}
        distance={200}
        decay={1.0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
        shadow-camera-near={0.5}
        shadow-camera-far={80}
      />
    </group>
  );
}

// --- Soft annular glare ---

function makeGlareTexture(annular: boolean): THREE.Texture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  if (annular) {
    grad.addColorStop(0.00, 'rgba(255,255,255,0.00)');
    grad.addColorStop(0.18, 'rgba(255,255,255,0.00)');
    grad.addColorStop(0.32, 'rgba(255,255,255,0.50)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.20)');
    grad.addColorStop(1.00, 'rgba(255,255,255,0.00)');
  } else {
    grad.addColorStop(0.00, 'rgba(255,255,255,0.40)');
    grad.addColorStop(0.40, 'rgba(255,255,255,0.15)');
    grad.addColorStop(1.00, 'rgba(255,255,255,0.00)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let GLARE_ANNULAR: THREE.Texture | null = null;
let GLARE_FALLOFF: THREE.Texture | null = null;
function getGlareAnnular() {
  if (!GLARE_ANNULAR && typeof document !== 'undefined') GLARE_ANNULAR = makeGlareTexture(true);
  return GLARE_ANNULAR;
}
function getGlareFalloff() {
  if (!GLARE_FALLOFF && typeof document !== 'undefined') GLARE_FALLOFF = makeGlareTexture(false);
  return GLARE_FALLOFF;
}

function Glare({ radius, scale, color }: { radius: number; scale: number; color: [number, number, number] }) {
  const annular = getGlareAnnular();
  const falloff = getGlareFalloff();
  const c = new THREE.Color(...color);
  const size = radius * scale;
  return (
    <>
      <sprite scale={[size, size, 1]}>
        <spriteMaterial
          map={annular ?? undefined}
          color={c}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
          opacity={0.55}
        />
      </sprite>
      <sprite scale={[size * 1.9, size * 1.9, 1]}>
        <spriteMaterial
          map={falloff ?? undefined}
          color={c}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
          opacity={0.16}
        />
      </sprite>
    </>
  );
}

// --- Special star types ---

function BinarySystem() {
  const groupRef = useRef<THREE.Group>(null);
  const motionTime = useMotionTime();
  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = motionTime(state) * 0.4;
  });
  const yellowSpec = STAR_SPECS['yellow-dwarf'];
  const whiteSpec = STAR_SPECS['white-dwarf'];
  return (
    <group ref={groupRef}>
      <group position={[2.0, 0, 0]}>
        <SingleStar spec={{ ...yellowSpec, radius: 1.0, glareScale: yellowSpec.glareScale * 0.7 }} key="bin-y" />
      </group>
      <group position={[-2.0, 0, 0]}>
        <SingleStar spec={{ ...whiteSpec, radius: 0.55, glareScale: whiteSpec.glareScale * 0.7 }} key="bin-w" />
      </group>
    </group>
  );
}

function makeBeamTexture(): THREE.Texture {
  // Vertical gradient: bright at the star end, fading to transparent at tip
  const w = 16, h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, h, 0, 0);
  grad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.2, 'rgba(255,255,255,0.5)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.18)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  // Soft horizontal falloff via a second pass
  for (let x = 0; x < w; x++) {
    const fx = 1 - Math.abs((x - w/2) / (w/2));
    ctx.globalAlpha = Math.pow(fx, 1.2);
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.globalAlpha = 1;
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let BEAM_TEX: THREE.Texture | null = null;
function getBeamTex() {
  if (!BEAM_TEX && typeof document !== 'undefined') BEAM_TEX = makeBeamTexture();
  return BEAM_TEX;
}

// Smooth dipole field line — base geometry. Live displacement happens in the shader.
class DipoleFieldCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private L: number) { super(); }
  getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    const theta = t * Math.PI;
    const s = Math.sin(theta);
    const c = Math.cos(theta);
    return target.set(this.L * s * s * s, this.L * s * s * c, 0);
  }
}

// --- Electric-arc shader: vertex displacement makes the line crackle in real time ---
const ARC_VERT = /* glsl */`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSeed;
  uniform float uDisplacement;

  // Layered sines give organic chaotic motion. Each axis uses different phases.
  float wig(float along, float t, float seed) {
    return sin(along *  8.0 + t * 3.2 + seed)         * 0.55
         + sin(along * 17.0 + t * 5.7 + seed * 2.3)   * 0.28
         + sin(along * 31.0 + t * 8.4 + seed * 0.7)   * 0.17;
  }

  void main() {
    vUv = uv;
    float along = uv.x;
    // Taper to zero at both endpoints so the line stays anchored to the poles
    float taper = sin(along * 3.14159);
    vec3 offset = vec3(
      wig(along, uTime, uSeed),
      wig(along, uTime, uSeed + 100.0),
      wig(along, uTime, uSeed + 200.0)
    ) * uDisplacement * taper;
    vec3 newPos = position + offset;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
  }
`;

const ARC_FRAG = /* glsl */`
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uSeed;

  void main() {
    // Time-based crackle on opacity — sharp spikes mixed with slow base
    float t = uTime;
    float slow = 0.7 + 0.3 * sin(t * 1.1 + uSeed);
    float spike = pow(0.5 + 0.5 * sin(t * 6.7 + uSeed * 3.0), 8.0);
    // Fast jitter along the line — random gaps as the discharge moves
    float along = vUv.x;
    float gap = sin(along * 18.0 + t * 9.0 + uSeed * 1.7) * 0.5 + 0.5;
    gap = mix(0.55, 1.0, gap);  // never fully transparent
    float a = uOpacity * (slow * 0.7 + spike * 0.3) * gap;
    gl_FragColor = vec4(uColor * a, a);
  }
`;

interface ArcLayer {
  /** Tube cross-section radius */
  radius: number;
  /** Color (HDR allowed for bloom) */
  color: THREE.Color;
  /** Base opacity */
  opacity: number;
}

function ArcLayerMesh({ curve, layer, seed, displacement }: {
  curve: DipoleFieldCurve;
  layer: ArcLayer;
  seed: number;
  displacement: number;
}) {
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSeed: { value: seed },
    uDisplacement: { value: displacement },
    uColor: { value: layer.color },
    uOpacity: { value: layer.opacity },
  }), [seed, displacement, layer.color, layer.opacity]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    uniforms.uTime.value = motionTime(state);
  });

  return (
    <mesh>
      <tubeGeometry args={[curve, 128, layer.radius, 8, false]} />
      <shaderMaterial
        vertexShader={ARC_VERT}
        fragmentShader={ARC_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

function ArcMesh({ curve, yaw, layers, seed, displacement }: {
  curve: DipoleFieldCurve;
  yaw: number;
  layers: ArcLayer[];
  seed: number;
  displacement: number;
}) {
  return (
    <group rotation={[0, yaw, 0]}>
      {layers.map((layer, i) => (
        <ArcLayerMesh key={i} curve={curve} layer={layer} seed={seed + i * 7.3} displacement={displacement} />
      ))}
    </group>
  );
}

function MagneticField({ starRadius }: { starRadius: number }) {
  const lines = useMemo(() => {
    const arr: { yaw: number; bulge: number; seed: number; displacement: number }[] = [];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const yaw = (i / count) * Math.PI * 2;
      const bulge = starRadius * (3.0 + Math.sin(i * 1.7) * 0.6);
      arr.push({
        yaw,
        bulge,
        seed: Math.random() * 100,
        // Displacement scaled by bulge so big arcs whip around more
        displacement: bulge * 0.10,
      });
    }
    return arr;
  }, [starRadius]);

  // Layered tubes — hot core + glow halos. HDR colors feed bloom.
  const layers: ArcLayer[] = useMemo(() => [
    { radius: 0.005, color: new THREE.Color(2.5, 2.8, 3.0), opacity: 1.0 },
    { radius: 0.018, color: new THREE.Color(0.65, 1.2, 1.8), opacity: 0.45 },
    { radius: 0.045, color: new THREE.Color(0.30, 0.65, 1.10), opacity: 0.18 },
  ], []);

  return (
    <>
      {lines.map((line, i) => (
        <ArcMesh
          key={i}
          curve={new DipoleFieldCurve(line.bulge)}
          yaw={line.yaw}
          layers={layers}
          seed={line.seed}
          displacement={line.displacement}
        />
      ))}
    </>
  );
}

function PoleJet({ length, baseRadius, color, intensity }: { length: number; baseRadius: number; color: string; intensity: number }) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const tex = getBeamTex();
  const motionTime = useMotionTime();
  useFrame((state) => {
    if (!matRef.current) return;
    const t = motionTime(state);
    // Pulse the jet brightness — sharp bursts every ~0.7s
    const pulse = 0.5 + 0.5 * Math.pow(Math.sin(t * 4.4) * 0.5 + 0.5, 6);
    matRef.current.opacity = intensity * pulse;
  });

  // Two crossed planes so the jet is visible from any angle
  return (
    <>
      <mesh position={[0, length / 2, 0]}>
        <planeGeometry args={[baseRadius, length]} />
        <meshBasicMaterial
          ref={matRef}
          map={tex ?? undefined}
          color={color}
          transparent
          opacity={intensity}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, length / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[baseRadius, length]} />
        <meshBasicMaterial
          map={tex ?? undefined}
          color={color}
          transparent
          opacity={intensity * 0.8}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

function NeutronStar({ spec }: { spec: StarSpec }) {
  // The whole magnetic apparatus (loops + jets) is tilted ~25° like real neutron stars.
  const magneticTilt = useMemo<[number, number, number]>(() => [0.25, 0.4, 0], []);

  return (
    <group>
      <SingleStar spec={spec} key="neutron-body" />
      <group rotation={magneticTilt}>
        <MagneticField starRadius={spec.radius} />
        {/* Two opposing jets along the magnetic axis */}
        <PoleJet length={spec.radius * 16} baseRadius={spec.radius * 1.8} color="#eaf4ff" intensity={1.2} />
        <group rotation={[Math.PI, 0, 0]}>
          <PoleJet length={spec.radius * 16} baseRadius={spec.radius * 1.8} color="#eaf4ff" intensity={1.2} />
        </group>
      </group>
    </group>
  );
}

function BlackHoleVisual({ radius }: { radius: number }) {
  const diskRef = useRef<THREE.Mesh>(null);
  const motionTime = useMotionTime();
  useFrame((state) => {
    if (diskRef.current) diskRef.current.rotation.z = motionTime(state) * 0.4;
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color="black" />
      </mesh>
      <mesh ref={diskRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <ringGeometry args={[radius * 1.5, radius * 4.5, 128]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          toneMapped={false}
          vertexShader={/* glsl */`
            varying vec2 vUv;
            void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
          `}
          fragmentShader={/* glsl */`
            precision highp float;
            varying vec2 vUv;
            void main(){
              float r = length(vUv - 0.5) * 2.0;
              float band = smoothstep(0.0, 0.4, r) * (1.0 - smoothstep(0.7, 1.0, r));
              vec3 col = mix(vec3(1.0, 0.7, 0.4), vec3(1.0, 0.95, 0.8), 1.0 - r);
              float ang = atan(vUv.y - 0.5, vUv.x - 0.5);
              float swirl = sin(ang * 14.0 + r * 22.0) * 0.5 + 0.5;
              float a = band * (0.5 + swirl * 0.5);
              gl_FragColor = vec4(col * a * 1.6, a);
            }
          `}
        />
      </mesh>
      <pointLight color="#ffb060" intensity={1.5} distance={60} decay={1.0} />
    </group>
  );
}
