export function calculateMaturityLevel(lifetimeStardust: number): number {
  if (lifetimeStardust <= 0) return 0;
  return Math.floor(Math.log2(lifetimeStardust / 100 + 1) * 5);
}
