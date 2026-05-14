import { useEffect, useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCosmosStore } from '../../state/useCosmosStore';
import { useMotionTime } from './useMotionTime';

interface Props { ownedPhenomena: string[]; }

interface ShootingStar {
  id: number;
  start: THREE.Vector3;
  end: THREE.Vector3;
  born: number;
  duration: number;
}

export function Phenomena3D({ ownedPhenomena }: Props) {
  const reducedMotion = useCosmosStore(s => s.reducedMotion);
  return (
    <>
      {ownedPhenomena.includes('shooting-star') && !reducedMotion && <ShootingStars />}
      {ownedPhenomena.includes('passing-comet-major') && !reducedMotion && <PassingComet />}
      {ownedPhenomena.includes('cosmic-flare') && <CosmicFlare reducedMotion={reducedMotion} />}
    </>
  );
}

function ShootingStars() {
  const [stars, setStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    let nextId = 1;
    const spawn = () => {
      const start = randomPointOnSphere(70);
      const end = start.clone().add(new THREE.Vector3((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30));
      const star: ShootingStar = {
        id: nextId++,
        start, end,
        born: performance.now(),
        duration: 1400 + Math.random() * 600,
      };
      setStars((prev) => [...prev.filter((s) => performance.now() - s.born < 2000), star]);
    };
    const i = setInterval(() => {
      if (Math.random() > 0.4) spawn();
    }, 18000);
    spawn();
    return () => clearInterval(i);
  }, []);

  return (
    <>
      {stars.map((s) => <ShootingStarLine key={s.id} {...s} />)}
    </>
  );
}

function ShootingStarLine({ start, end, born, duration }: ShootingStar) {
  const ref = useRef<THREE.Line>(null);
  const matRef = useRef<THREE.LineBasicMaterial>(null);
  useFrame(() => {
    const t = (performance.now() - born) / duration;
    if (matRef.current) matRef.current.opacity = Math.max(0, 1 - t) * 0.9;
  });

  const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);

  return (
    // @ts-ignore — ref typing on <line>
    <line ref={ref}>
      <primitive object={geometry} attach="geometry" />
      <lineBasicMaterial ref={matRef} color="white" transparent toneMapped={false} />
    </line>
  );
}

function PassingComet() {
  const groupRef = useRef<THREE.Group>(null);
  const startTime = useRef(performance.now());

  useFrame((state) => {
    if (!groupRef.current) return;
    const elapsed = (state.clock.elapsedTime % 60) / 60; // one full pass every 60s
    const t = elapsed * Math.PI * 2;
    const r = 50;
    groupRef.current.position.set(Math.cos(t) * r, Math.sin(t * 0.4) * 20, Math.sin(t) * r);
    groupRef.current.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshBasicMaterial color="#bcd2ff" toneMapped={false} />
      </mesh>
      <mesh position={[3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.4, 6, 16, 1, true]} />
        <meshBasicMaterial color="#aac0ff" transparent opacity={0.6} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CosmicFlare({ reducedMotion }: { reducedMotion: boolean }) {
  const lightRef = useRef<THREE.PointLight>(null);
  const motionTime = useMotionTime();
  useFrame((state) => {
    if (!lightRef.current) return;
    if (reducedMotion) {
      lightRef.current.intensity = 0.12;
      return;
    }
    // Slow brightening pulses
    const v = Math.pow(Math.sin(motionTime(state) * 0.18) * 0.5 + 0.5, 4);
    lightRef.current.intensity = v * 0.4;
  });
  return <pointLight ref={lightRef} color="#88ccff" position={[0, 0, 0]} distance={60} decay={2} intensity={0} />;
}

function randomPointOnSphere(r: number): THREE.Vector3 {
  const u = Math.random();
  const v = Math.random();
  const theta = u * Math.PI * 2;
  const phi = Math.acos(v * 2 - 1);
  return new THREE.Vector3(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi),
  );
}
