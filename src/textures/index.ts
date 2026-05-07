// Centralized texture URLs. Vite picks up these imports and either hashes them
// into dist/assets/ (normal/extension build) or inlines as base64 (standalone).
//
// All textures from Solar System Scope (https://www.solarsystemscope.com/textures/)
// licensed under CC BY 4.0. Required attribution lives in the About modal.

import sun from './2k_sun.jpg';
import mercury from './2k_mercury.jpg';
import venus from './2k_venus_atmosphere.jpg';
import earth from './2k_earth_daymap.jpg';
import earthClouds from './2k_earth_clouds.jpg';
import moon from './2k_moon.jpg';
import mars from './2k_mars.jpg';
import jupiter from './2k_jupiter.jpg';
import saturn from './2k_saturn.jpg';
import saturnRing from './2k_saturn_ring_alpha.png';
import uranus from './2k_uranus.jpg';
import neptune from './2k_neptune.jpg';
import milkyWay from './2k_stars_milky_way.jpg';

export const TEX = {
  sun,
  mercury,
  venus,
  earth,
  earthClouds,
  moon,
  mars,
  jupiter,
  saturn,
  saturnRing,
  uranus,
  neptune,
  milkyWay,
} as const;
