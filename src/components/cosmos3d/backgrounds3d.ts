// Per-background 3D-scene configuration. Maps a catalog background id to visual
// parameters that the 3D renderer reads (skybox visibility, ambient light, fog).

export interface Background3D {
  starDensity: number;
  milkyWayVisibility: number;
  milkyWayTint?: [number, number, number];
  ambientIntensity: number;
  ambientColor: string;
  fogColor?: string;
  fogNear?: number;
  fogFar?: number;
  // Star color bias — slight tint applied to the star particle field
  starTint?: [number, number, number];
}

const CONFIGS: Record<string, Background3D> = {
  'deep-void': {
    starDensity: 3000, milkyWayVisibility: 0,
    ambientIntensity: 0.04, ambientColor: '#101218',
  },
  'void-between': {
    starDensity: 1200, milkyWayVisibility: 0,
    ambientIntensity: 0.03, ambientColor: '#0c0d12',
  },
  'star-nursery': {
    starDensity: 7000, milkyWayVisibility: 0.55,
    milkyWayTint: [1.05, 1.0, 0.95],
    ambientIntensity: 0.08, ambientColor: '#352b3b',
  },
  'nebula-cradle': {
    starDensity: 4500, milkyWayVisibility: 0.35,
    milkyWayTint: [1.1, 0.85, 1.15],
    ambientIntensity: 0.1, ambientColor: '#3a2542',
    starTint: [1.0, 0.92, 1.05],
  },
  'galactic-edge': {
    starDensity: 5500, milkyWayVisibility: 0.85,
    milkyWayTint: [0.95, 0.95, 1.05],
    ambientIntensity: 0.07, ambientColor: '#1a2540',
  },
  'cosmic-dawn': {
    starDensity: 4000, milkyWayVisibility: 0.5,
    milkyWayTint: [1.2, 0.95, 0.7],
    ambientIntensity: 0.12, ambientColor: '#3a2a1a',
    fogColor: '#2a1a10', fogNear: 60, fogFar: 200,
    starTint: [1.05, 0.92, 0.8],
  },
  'local-cluster': {
    starDensity: 6000, milkyWayVisibility: 0.65,
    milkyWayTint: [0.95, 1.0, 1.05],
    ambientIntensity: 0.08, ambientColor: '#1f2a3c',
  },
  'event-horizon': {
    starDensity: 3500, milkyWayVisibility: 0.7,
    milkyWayTint: [0.7, 0.85, 1.1],
    ambientIntensity: 0.06, ambientColor: '#181830',
    fogColor: '#0a0815', fogNear: 80, fogFar: 240,
  },
  'edge-of-universe': {
    starDensity: 8000, milkyWayVisibility: 1.0,
    milkyWayTint: [1.1, 1.0, 1.15],
    ambientIntensity: 0.14, ambientColor: '#3d2540',
    starTint: [1.05, 1.0, 1.05],
  },
};

const DEFAULT_CONFIG: Background3D = CONFIGS['deep-void'];

export function getBackground3D(id: string): Background3D {
  return CONFIGS[id] ?? DEFAULT_CONFIG;
}
