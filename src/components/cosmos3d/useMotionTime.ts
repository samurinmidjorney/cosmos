import { useCosmosStore } from '../../state/useCosmosStore';

// Clock time for useFrame animations, frozen to 0 when reduced-motion is on.
// Time-driven motion (rotation, orbit, shader uTime) collapses to a static pose.
export function useMotionTime() {
  const reducedMotion = useCosmosStore(s => s.reducedMotion);
  return (state: { clock: { elapsedTime: number } }) =>
    reducedMotion ? 0 : state.clock.elapsedTime;
}
