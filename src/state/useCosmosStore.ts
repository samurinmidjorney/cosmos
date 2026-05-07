import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Stage, stageFromStardust } from '../lib/progression/stages';
import { calculateMaturityLevel } from '../lib/progression/maturityLevel';
import { StarTypeId } from '../lib/catalogs/starTypes';
import { Mission } from '../lib/catalogs/missions';
import { GRAVITATIONAL } from '../lib/catalogs/gravitational';
import { todayKey, weekKey, monthKey, isYesterday } from '../lib/utils/dateUtils';
import { DAILY_POOL, WEEKLY_POOL, MONTHLY_POOL } from '../lib/catalogs/missions';
import { hashString, seededRandom } from '../lib/utils/seededRandom';
import { Drop } from '../lib/drops/randomDrop';

interface CurrentSystem {
  stage: Stage;
  starType: StarTypeId;
  stardust: number;
  startedAt: number;
  sessionsCount: number;
  flaresWeathered: number;
  bodiesLostThisSystem: number;
}

export interface CosmosState {
  currentSystem: CurrentSystem;
  lifetimeStardust: number;
  maturityLevel: number;
  particles: number;

  unlockedStarTypes: StarTypeId[];
  ownedGravitational: string[];
  ownedOrbital: string[];
  ownedPhenomena: string[];
  ownedBackgrounds: string[];
  legendaryDrops: string[];
  cosmeticDrops: string[];
  activeBackground: string;
  activeStarType: StarTypeId;

  streakDays: number;
  lastSessionDate: string;
  freezeAvailable: boolean;

  dailyMissions: Mission[];
  dailyKey: string;
  weeklyMissions: Mission[];
  weeklyKey: string;
  monthlyMissions: Mission[];
  monthlyKey: string;

  unlockedAchievements: string[];

  totalSessions: number;
  totalPerfectRuns: number;
  totalFocusMinutes: number;
  starSwitches: number;

  reducedMotion: boolean;
  reducedMotionPreference: 'auto' | 'on' | 'off';
  soundPreset: string;
  soundVolume: number;
  language: 'en' | 'ru';
  notificationsEnabled: boolean;
  auto3DRotate: boolean;
  autoStartBreak: boolean;
  uiClicksEnabled: boolean;

  // actions
  awardSessionRewards: (args: {
    minutes: number;
    perfect: boolean;
    survivedFlare: boolean;
    durationKey: 'standard' | 'long' | 'extended';
    startedHour: number;
    eclipsed: boolean;
  }) => Drop | null;
  buyGravitational: (id: string) => boolean;
  buyOrbital: (id: string, cost: number) => boolean;
  buyPhenomenon: (id: string, cost: number) => boolean;
  buyBackground: (id: string, cost: number) => boolean;
  setActiveBackground: (id: string) => void;
  unlockStarType: (id: StarTypeId, cost: number) => boolean;
  setActiveStarType: (id: StarTypeId) => void;
  ensureMissionsFresh: () => void;
  claimMission: (id: string, scope: 'daily' | 'weekly' | 'monthly') => void;
  unlockAchievement: (id: string) => void;
  addLegendaryDrop: (id: string) => void;
  addCosmeticDrop: (id: string) => void;
  setReducedMotion: (v: boolean) => void;
  setReducedMotionPreference: (p: 'auto' | 'on' | 'off') => void;
  setSoundPreset: (id: string) => void;
  setSoundVolume: (v: number) => void;
  setLanguage: (l: 'en' | 'ru') => void;
  setNotificationsEnabled: (v: boolean) => void;
  setAuto3DRotate: (v: boolean) => void;
  setAutoStartBreak: (v: boolean) => void;
  setUiClicksEnabled: (v: boolean) => void;
  resetForNewGalaxy: () => void;
  resetAllProgress: () => void;
}

const initialSystem: CurrentSystem = {
  stage: 0,
  starType: 'yellow-dwarf',
  stardust: 0,
  startedAt: Date.now(),
  sessionsCount: 0,
  flaresWeathered: 0,
  bodiesLostThisSystem: 0,
};

function generateMissions(date: string, pool: typeof DAILY_POOL, count: number): Mission[] {
  const seed = hashString(date + pool[0].id);
  const rng = seededRandom(seed);
  const used = new Set<number>();
  const picked: Mission[] = [];
  while (picked.length < count && used.size < pool.length) {
    const idx = Math.floor(rng() * pool.length);
    if (!used.has(idx)) {
      used.add(idx);
      const t = pool[idx];
      picked.push({
        id: t.id,
        text: t.text,
        reward: t.reward,
        target: t.target,
        metric: t.metric,
        progress: 0,
        completed: false,
        claimed: false,
      });
    }
  }
  return picked;
}

const GRAV_BY_ID = Object.fromEntries(GRAVITATIONAL.map(g => [g.id, g]));

export const useCosmosStore = create<CosmosState>()(
  persist(
    (set, get) => ({
      currentSystem: initialSystem,
      lifetimeStardust: 0,
      maturityLevel: 0,
      particles: 0,

      unlockedStarTypes: ['yellow-dwarf'],
      ownedGravitational: [],
      ownedOrbital: [],
      ownedPhenomena: [],
      ownedBackgrounds: ['deep-void'],
      legendaryDrops: [],
      cosmeticDrops: [],
      activeBackground: 'deep-void',
      activeStarType: 'yellow-dwarf',

      streakDays: 0,
      lastSessionDate: '',
      freezeAvailable: false,

      dailyMissions: generateMissions(todayKey(), DAILY_POOL, 3),
      dailyKey: todayKey(),
      weeklyMissions: generateMissions(weekKey(), WEEKLY_POOL, 1),
      weeklyKey: weekKey(),
      monthlyMissions: generateMissions(monthKey(), MONTHLY_POOL, 1),
      monthlyKey: monthKey(),

      unlockedAchievements: [],

      totalSessions: 0,
      totalPerfectRuns: 0,
      totalFocusMinutes: 0,
      starSwitches: 0,

      reducedMotion: false,
      reducedMotionPreference: 'auto',
      soundPreset: 'silent',
      soundVolume: 50,
      language: (typeof navigator !== 'undefined' && navigator.language?.startsWith('ru') ? 'ru' : 'en'),
      notificationsEnabled: false,
      auto3DRotate: true,
      autoStartBreak: false,
      uiClicksEnabled: true,

      awardSessionRewards: ({ minutes, perfect, survivedFlare, durationKey, startedHour, eclipsed }) => {
        const owned = get().ownedGravitational;
        const has = (id: string) => owned.includes(id);

        let stardustMult = 1;
        if (has('gravity-well-3')) stardustMult = 1.45;
        else if (has('gravity-well-2')) stardustMult = 1.25;
        else if (has('gravity-well-1')) stardustMult = 1.10;

        let perMinBonus = 0;
        if (has('dense-core-2')) perMinBonus = 2.5;
        else if (has('dense-core-1')) perMinBonus = 1;

        if (eclipsed) {
          // no rewards, but session still counted
          set(s => ({
            currentSystem: { ...s.currentSystem, sessionsCount: s.currentSystem.sessionsCount + 1 },
            totalSessions: s.totalSessions + 1,
            totalFocusMinutes: s.totalFocusMinutes + minutes,
            lastSessionDate: todayKey(),
          }));
          return null;
        }

        let stardust = Math.round((minutes + perMinBonus * minutes) * stardustMult);
        let particles = minutes;

        const completionBonus = { standard: 25, long: 75, extended: 150 }[durationKey];
        stardust += completionBonus;
        particles += completionBonus;

        if (perfect) particles += 20;
        else if (survivedFlare) particles += 10;

        if (!perfect && has('mass-singularity')) stardust = Math.round(stardust * 2);
        else if (!perfect && has('mass-converter')) stardust = Math.round(stardust * 1.5);

        const today = todayKey();
        const lastDate = get().lastSessionDate;
        let streakDays = get().streakDays;
        if (lastDate === today) {
          // same day, streak unchanged
        } else if (lastDate && isYesterday(lastDate, today)) {
          streakDays += 1;
        } else if (!lastDate) {
          streakDays = 1;
        } else {
          streakDays = 1;
        }

        let drop: Drop | null = null;
        // drop rolled by caller via rollSessionDrop()

        set(s => {
          const newStardust = s.currentSystem.stardust + stardust;
          const newLifetime = s.lifetimeStardust + stardust;
          const newStage = stageFromStardust(newStardust);
          const newLevel = calculateMaturityLevel(newLifetime);
          const newAch = new Set(s.unlockedAchievements);
          if (s.totalSessions === 0) newAch.add('first-light');
          if (newStage >= 5) newAch.add('old-star');
          if (newStage >= 6) newAch.add('galactic');
          if (s.totalPerfectRuns + (perfect ? 1 : 0) >= 50) newAch.add('untouchable');
          if (s.totalSessions + 1 >= 100) newAch.add('centurion');
          if (startedHour < 6) newAch.add('early-riser');
          if (startedHour === 0 || startedHour === 23) newAch.add('insomniac');
          if (durationKey === 'extended') newAch.add('marathoner');
          if (newLevel >= 60) newAch.add('endgame');

          return {
            currentSystem: {
              ...s.currentSystem,
              stardust: newStardust,
              stage: newStage,
              sessionsCount: s.currentSystem.sessionsCount + 1,
            },
            lifetimeStardust: newLifetime,
            maturityLevel: newLevel,
            particles: s.particles + particles,
            totalSessions: s.totalSessions + 1,
            totalPerfectRuns: s.totalPerfectRuns + (perfect ? 1 : 0),
            totalFocusMinutes: s.totalFocusMinutes + minutes,
            streakDays,
            lastSessionDate: today,
            unlockedAchievements: Array.from(newAch),
          };
        });

        // missions update
        const inc = (metric: string, by: number) => {
          set(s => ({
            dailyMissions: s.dailyMissions.map(m => incMission(m, metric, by)),
            weeklyMissions: s.weeklyMissions.map(m => incMission(m, metric, by)),
            monthlyMissions: s.monthlyMissions.map(m => incMission(m, metric, by)),
          }));
        };
        inc('sessions-today', 1);
        inc('sessions-week', 1);
        inc('sessions-month', 1);
        inc('hours-week', minutes);
        inc('hours-month', minutes);
        inc('stardust-today', stardust);
        if (perfect) {
          inc('perfect-runs-today', 1);
          inc('perfect-runs-week', 1);
          inc('perfect-runs-month', 1);
        }
        if (survivedFlare && !eclipsed) inc('survived-flares', 1);
        if (startedHour < 7) inc('early-session', 1);
        if (startedHour >= 21) inc('late-session', 1);
        if (startedHour < 12) inc('morning-minutes', minutes);

        return drop;
      },

      buyGravitational: (id: string) => {
        const item = GRAV_BY_ID[id];
        if (!item) return false;
        const s = get();
        if (s.ownedGravitational.includes(id)) return false;
        if (item.requires && !item.requires.every(r => s.ownedGravitational.includes(r))) return false;
        if (s.particles < item.cost) return false;
        const newAch = new Set(s.unlockedAchievements);
        if (item.tier === 5) newAch.add('mythic-tier');
        set({
          particles: s.particles - item.cost,
          ownedGravitational: [...s.ownedGravitational, id],
          unlockedAchievements: Array.from(newAch),
        });
        return true;
      },

      buyOrbital: (id, cost) => {
        const s = get();
        if (s.ownedOrbital.includes(id)) return false;
        if (s.particles < cost) return false;
        set({ particles: s.particles - cost, ownedOrbital: [...s.ownedOrbital, id] });
        return true;
      },

      buyPhenomenon: (id, cost) => {
        const s = get();
        if (s.ownedPhenomena.includes(id)) return false;
        if (s.particles < cost) return false;
        set({ particles: s.particles - cost, ownedPhenomena: [...s.ownedPhenomena, id] });
        return true;
      },

      buyBackground: (id, cost) => {
        const s = get();
        if (s.ownedBackgrounds.includes(id)) return false;
        if (s.particles < cost) return false;
        set({
          particles: s.particles - cost,
          ownedBackgrounds: [...s.ownedBackgrounds, id],
          activeBackground: id,
        });
        return true;
      },

      setActiveBackground: (id) => {
        if (!get().ownedBackgrounds.includes(id)) return;
        set({ activeBackground: id });
      },

      unlockStarType: (id, cost) => {
        const s = get();
        if (s.unlockedStarTypes.includes(id)) return false;
        if (s.particles < cost) return false;
        set({
          particles: s.particles - cost,
          unlockedStarTypes: [...s.unlockedStarTypes, id],
        });
        return true;
      },

      setActiveStarType: (id) => {
        const s = get();
        if (!s.unlockedStarTypes.includes(id)) return;
        set({
          activeStarType: id,
          starSwitches: s.starSwitches + 1,
          currentSystem: { ...s.currentSystem, starType: id },
        });
        // mission counters
        set(state => ({
          dailyMissions: state.dailyMissions.map(m => incMission(m, 'star-switches-today', 1)),
          weeklyMissions: state.weeklyMissions.map(m => incMission(m, 'star-switches-week', 1)),
        }));
      },

      ensureMissionsFresh: () => {
        const today = todayKey();
        const week = weekKey();
        const month = monthKey();
        const s = get();
        const update: Partial<CosmosState> = {};
        if (s.dailyKey !== today) {
          update.dailyMissions = generateMissions(today, DAILY_POOL, 3);
          update.dailyKey = today;
        }
        if (s.weeklyKey !== week) {
          update.weeklyMissions = generateMissions(week, WEEKLY_POOL, 1);
          update.weeklyKey = week;
        }
        if (s.monthlyKey !== month) {
          update.monthlyMissions = generateMissions(month, MONTHLY_POOL, 1);
          update.monthlyKey = month;
        }
        if (Object.keys(update).length) set(update);
      },

      claimMission: (id, scope) => {
        const s = get();
        const list =
          scope === 'daily' ? s.dailyMissions :
          scope === 'weekly' ? s.weeklyMissions :
          s.monthlyMissions;
        const m = list.find(x => x.id === id);
        if (!m || !m.completed || m.claimed) return;
        const claim = (arr: Mission[]) =>
          arr.map(x => (x.id === id ? { ...x, claimed: true } : x));
        set({
          particles: s.particles + m.reward,
          dailyMissions: scope === 'daily' ? claim(s.dailyMissions) : s.dailyMissions,
          weeklyMissions: scope === 'weekly' ? claim(s.weeklyMissions) : s.weeklyMissions,
          monthlyMissions: scope === 'monthly' ? claim(s.monthlyMissions) : s.monthlyMissions,
        });
      },

      unlockAchievement: (id) => {
        const s = get();
        if (s.unlockedAchievements.includes(id)) return;
        set({ unlockedAchievements: [...s.unlockedAchievements, id] });
      },

      addLegendaryDrop: (id) => {
        const s = get();
        if (s.legendaryDrops.includes(id)) return;
        set({ legendaryDrops: [...s.legendaryDrops, id] });
      },

      addCosmeticDrop: (id) => {
        const s = get();
        if (s.cosmeticDrops.includes(id)) return;
        set({ cosmeticDrops: [...s.cosmeticDrops, id] });
      },

      setReducedMotion: (v) => set({ reducedMotion: v }),
      setReducedMotionPreference: (p) => set({ reducedMotionPreference: p }),
      setSoundPreset: (id) => set({ soundPreset: id }),
      setSoundVolume: (v) => set({ soundVolume: v }),
      setLanguage: (l) => set({ language: l }),
      setNotificationsEnabled: (v) => set({ notificationsEnabled: v }),
      setAuto3DRotate: (v) => set({ auto3DRotate: v }),
      setAutoStartBreak: (v) => set({ autoStartBreak: v }),
      setUiClicksEnabled: (v) => set({ uiClicksEnabled: v }),

      resetForNewGalaxy: () => {
        set(s => ({
          currentSystem: {
            ...initialSystem,
            starType: s.activeStarType,
            startedAt: Date.now(),
          },
        }));
      },

      resetAllProgress: () => {
        const s = get();
        const lang = s.language;
        const reducedMotionPreference = s.reducedMotionPreference;
        const soundPreset = s.soundPreset;
        const soundVolume = s.soundVolume;
        set({
          currentSystem: { ...initialSystem, startedAt: Date.now() },
          lifetimeStardust: 0,
          maturityLevel: 0,
          particles: 0,
          unlockedStarTypes: ['yellow-dwarf'],
          ownedGravitational: [],
          ownedOrbital: [],
          ownedPhenomena: [],
          ownedBackgrounds: ['deep-void'],
          legendaryDrops: [],
          cosmeticDrops: [],
          activeBackground: 'deep-void',
          activeStarType: 'yellow-dwarf',
          streakDays: 0,
          lastSessionDate: '',
          freezeAvailable: false,
          dailyMissions: generateMissions(todayKey(), DAILY_POOL, 3),
          dailyKey: todayKey(),
          weeklyMissions: generateMissions(weekKey(), WEEKLY_POOL, 1),
          weeklyKey: weekKey(),
          monthlyMissions: generateMissions(monthKey(), MONTHLY_POOL, 1),
          monthlyKey: monthKey(),
          unlockedAchievements: [],
          totalSessions: 0,
          totalPerfectRuns: 0,
          totalFocusMinutes: 0,
          starSwitches: 0,
          // preserve user preferences
          language: lang,
          reducedMotionPreference,
          soundPreset,
          soundVolume,
        });
      },
    }),
    {
      name: 'cosmos-state',
      version: 1,
    }
  )
);

function incMission(m: Mission, metric: string, by: number): Mission {
  if (m.metric !== metric || m.claimed) return m;
  const progress = Math.min(m.target, m.progress + by);
  return { ...m, progress, completed: progress >= m.target };
}
