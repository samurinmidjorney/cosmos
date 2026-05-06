export interface Mission {
  id: string;
  text: string;
  reward: number;
  target: number;
  metric: MissionMetric;
  progress: number;
  completed: boolean;
  claimed: boolean;
}

export type MissionMetric =
  | 'sessions-today'
  | 'perfect-runs-today'
  | 'morning-minutes'
  | 'survived-flares'
  | 'star-switches-today'
  | 'stardust-today'
  | 'early-session'
  | 'late-session'
  | 'streak-no-distract'
  | 'next-stage'
  | 'sessions-week'
  | 'perfect-runs-week'
  | 'hours-week'
  | 'star-switches-week'
  | 'streak-7'
  | 'sessions-month'
  | 'perfect-runs-month'
  | 'hours-month'
  | 'reach-stage-month'
  | 'streak-28';

export interface MissionTemplate {
  id: string;
  text: string;
  reward: number;
  target: number;
  metric: MissionMetric;
}

export const DAILY_POOL: MissionTemplate[] = [
  { id: 'sessions-3', text: 'Complete 3 work sessions today', reward: 60, target: 3, metric: 'sessions-today' },
  { id: 'perfect-1', text: 'Achieve a perfect run today', reward: 40, target: 1, metric: 'perfect-runs-today' },
  { id: 'morning-2h', text: '2 hours of focus before noon', reward: 50, target: 120, metric: 'morning-minutes' },
  { id: 'survive-flare', text: 'Survive a flare without eclipsing', reward: 35, target: 1, metric: 'survived-flares' },
  { id: 'switch-star', text: 'Switch star type today', reward: 120, target: 1, metric: 'star-switches-today' },
  { id: 'stardust-100', text: 'Earn 100 Stardust today', reward: 45, target: 100, metric: 'stardust-today' },
  { id: 'early-7', text: 'Session before 7:00', reward: 45, target: 1, metric: 'early-session' },
  { id: 'late-21', text: 'Session after 21:00', reward: 40, target: 1, metric: 'late-session' },
  { id: 'no-distract-3', text: '3 sessions in a row without distraction', reward: 100, target: 3, metric: 'streak-no-distract' },
  { id: 'next-stage', text: 'Reach next System Stage', reward: 150, target: 1, metric: 'next-stage' },
];

export const WEEKLY_POOL: MissionTemplate[] = [
  { id: 'sessions-25', text: 'Stellar Architect: 25 sessions this week', reward: 700, target: 25, metric: 'sessions-week' },
  { id: 'perfect-6', text: 'Cosmic Pilgrim: 6 perfect runs in row', reward: 600, target: 6, metric: 'perfect-runs-week' },
  { id: 'hours-12', text: 'Marathon Runner: 12 hours focus this week', reward: 750, target: 720, metric: 'hours-week' },
  { id: 'switch-star-3', text: 'Form Diversity: switch star types 3 times', reward: 500, target: 3, metric: 'star-switches-week' },
  { id: 'streak-7', text: 'Patient Astronomer: 7-day streak', reward: 1000, target: 7, metric: 'streak-7' },
];

export const MONTHLY_POOL: MissionTemplate[] = [
  { id: 'sessions-80', text: 'Stellar Mastery: 80 sessions this month', reward: 4000, target: 80, metric: 'sessions-month' },
  { id: 'perfect-50', text: 'Cosmic Discipline: 50 perfect runs this month', reward: 5000, target: 50, metric: 'perfect-runs-month' },
  { id: 'hours-50', text: 'Time Devotee: 50 hours focus this month', reward: 4500, target: 3000, metric: 'hours-month' },
  { id: 'stage-4', text: 'System Architect: reach Stage 4 this month', reward: 6000, target: 4, metric: 'reach-stage-month' },
  { id: 'streak-28', text: 'Galactic Pilgrim: 28-day streak', reward: 8000, target: 28, metric: 'streak-28' },
];
