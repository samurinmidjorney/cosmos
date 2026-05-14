import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionTime } from './useMotionTime';
import { TEX } from '../../textures';

interface Props {
  // 0..1 — how visible the milky way panorama should be
  milkyWayVisibility: number;
  // tint multiplier for the panorama texture
  tint?: [number, number, number];
}

export function Skybox3D({ milkyWayVisibility, tint }: Props) {
  const ref = useRef<THREE.Mesh>(null);
  const tex = useLoader(THREE.TextureLoader, TEX.milkyWay);

  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.anisotropy = 4;
  }, [tex]);

  const motionTime = useMotionTime();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = motionTime(state) * 0.003;
  });

  if (milkyWayVisibility <= 0.001) return null;

  const tintColor = tint ? new THREE.Color(...tint) : new THREE.Color(1, 1, 1);

  return (
    <mesh ref={ref} scale={-1}>
      <sphereGeometry args={[180, 48, 48]} />
      <meshBasicMaterial
        map={tex}
        color={tintColor}
        side={THREE.BackSide}
        transparent
        opacity={milkyWayVisibility}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
