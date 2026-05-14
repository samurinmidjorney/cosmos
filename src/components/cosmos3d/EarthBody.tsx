import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionTime } from './useMotionTime';
import { TEX } from '../../textures';

interface Props { size: number; }

const ATMO_VERT = /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ATMO_FRAG = /* glsl */`
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform vec3 uLightDir;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fres = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.5);

    // Stronger glow on the day side
    float lit = max(dot(normalize(vNormal), normalize(uLightDir)), 0.0);
    float dayBoost = mix(0.4, 1.4, lit);

    vec3 col = vec3(0.4, 0.65, 1.0) * fres * dayBoost;
    float alpha = clamp(fres * dayBoost * 0.85, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`;

export function EarthBody({ size }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  const earthMap = useLoader(THREE.TextureLoader, TEX.earth);
  const cloudMap = useLoader(THREE.TextureLoader, TEX.earthClouds);

  useMemo(() => {
    earthMap.colorSpace = THREE.SRGBColorSpace;
    earthMap.anisotropy = 8;
    cloudMap.colorSpace = THREE.SRGBColorSpace;
    cloudMap.anisotropy = 8;
  }, [earthMap, cloudMap]);

  const atmoUniforms = useMemo(() => ({
    uLightDir: { value: new THREE.Vector3(1, 0, 0) },
  }), []);

  const motionTime = useMotionTime();
  useFrame((state) => {
    const t = motionTime(state);
    if (earthRef.current) earthRef.current.rotation.y = t * 0.05;
    if (cloudRef.current) cloudRef.current.rotation.y = t * 0.06;
    // Update light direction relative to the body's world position
    if (groupRef.current) {
      const wp = groupRef.current.getWorldPosition(new THREE.Vector3());
      atmoUniforms.uLightDir.value.copy(wp).multiplyScalar(-1).normalize();
    }
  });

  return (
    <group ref={groupRef}>
      {/* Earth surface */}
      <mesh ref={earthRef} castShadow receiveShadow>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial map={earthMap} roughness={0.85} metalness={0} />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudRef} scale={1.012}>
        <sphereGeometry args={[size, 48, 48]} />
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.55}
          alphaMap={cloudMap}
          depthWrite={false}
          roughness={1}
        />
      </mesh>

      {/* Atmospheric glow */}
      <mesh scale={1.06}>
        <sphereGeometry args={[size, 48, 48]} />
        <shaderMaterial
          vertexShader={ATMO_VERT}
          fragmentShader={ATMO_FRAG}
          uniforms={atmoUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}
