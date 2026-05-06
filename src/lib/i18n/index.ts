import { useCosmosStore } from '../../state/useCosmosStore';
import { Lang, STRINGS } from './translations';
import {
  GRAVITATIONAL_RU, ORBITAL_RU, PHENOMENA_RU, BACKGROUNDS_RU,
  STAR_TYPES_RU, MISSIONS_RU, ACHIEVEMENTS_RU,
} from './catalogs';

export type { Lang };

export function useLang(): Lang {
  return useCosmosStore(s => s.language);
}

export function useT() {
  const lang = useLang();
  return (key: string) => STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
}

type Cat = 'gravitational' | 'orbital' | 'phenomena' | 'background' | 'starType' | 'achievement';

const CAT_RU = {
  gravitational: GRAVITATIONAL_RU,
  orbital: ORBITAL_RU,
  phenomena: PHENOMENA_RU,
  background: BACKGROUNDS_RU,
  starType: STAR_TYPES_RU,
  achievement: ACHIEVEMENTS_RU,
} as const;

export function getCatalogName(lang: Lang, cat: Cat, id: string, fallback: string): string {
  if (lang === 'en') return fallback;
  return CAT_RU[cat][id]?.name ?? fallback;
}

export function getCatalogDesc(lang: Lang, cat: Cat, id: string, fallback: string): string {
  if (lang === 'en') return fallback;
  const tr = CAT_RU[cat][id];
  return tr?.desc ?? tr?.effect ?? fallback;
}

export function getMissionText(lang: Lang, id: string, fallback: string): string {
  if (lang === 'en') return fallback;
  return MISSIONS_RU[id] ?? fallback;
}
