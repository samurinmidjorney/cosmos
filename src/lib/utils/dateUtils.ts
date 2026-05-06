export function todayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function weekKey(d: Date = new Date()): string {
  const start = new Date(d);
  const day = (start.getDay() + 6) % 7; // Mon = 0
  start.setDate(start.getDate() - day);
  return todayKey(start);
}

export function monthKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function isYesterday(prev: string, today: string): boolean {
  const p = new Date(prev);
  const t = new Date(today);
  const diff = (t.getTime() - p.getTime()) / 86400000;
  return Math.round(diff) === 1;
}
