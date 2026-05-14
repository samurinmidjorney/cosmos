import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { hashString, seededRandom } from '../../lib/utils/seededRandom';
import { useMotionTime } from './useMotionTime';

interface Props {
  count?: number;
  tint?: [number, number, number];
  seed?: string;
}

export function Stars3D({ count = 4000, tint = [1, 1, 1], seed = 'stars3d' }: Props) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const rng = seededRandom(hashString(seed));
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 80 + rng() * 40;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(rng() * 2 - 1);
      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const variant = rng();
      let cr: number, cg: number, cb: number;
      if (variant < 0.7) {
        cr = 1.0; cg = 1.0; cb = 1.0;
      } else if (variant < 0.85) {
        cr = 0.7 + rng() * 0.3; cg = 0.85; cb = 1.0;
      } else {
        cr = 1.0; cg = 0.85; cb = 0.65 + rng() * 0.25;
      }
      colors[i * 3 + 0] = cr * tint[0];
      colors[i * 3 + 1] = cg * tint[1];
      colors[i * 3 + 2] = cb * tint[2];

      sizes[i] = 0.5 + rng() * 1.8;
    }
    return { positions, colors, sizes };
  }, [count, tint, seed]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = motionTime(state) * 0.005;
  });

  return (
    <points ref={ref} key={`${count}-${tint.join(',')}`}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        vertexColors
        uniforms={{ uTime: { value: 0 } }}
        vertexShader={/* glsl */`
          attribute float size;
          varying vec3 vColor;
          varying float vTwinkle;
          uniform float uTime;
          void main() {
            vColor = color;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float seed = position.x * 0.13 + position.y * 0.27 + position.z * 0.41;
            vTwinkle = sin(uTime * 1.2 + seed) * 0.4 + 0.6;
            gl_PointSize = size * (300.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }
        `}
        fragmentShader={/* glsl */`
          precision highp float;
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = length(c);
            float a = smoothstep(0.5, 0.0, d) * vTwinkle;
            gl_FragColor = vec4(vColor, a);
          }
        `}
      />
    </points>
  );
}
