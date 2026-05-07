# Cosmodoro — handoff notes

Quick brief for picking up the project in a new Claude session. **Always also consult the project knowledge base at `/Users/romansamurin/cosmodoro-kb/`** — `CLAUDE.md` there is the entry point.

## What this is

A Pomodoro focus timer where each completed session contributes mass to a 3D cosmic system. Internally still called COSMOS in code identifiers (don't rename — it would wipe user progress); publicly **Cosmodoro**.

## Tech

- React 18 + TypeScript + Vite
- Zustand v5 for state (persisted in `localStorage` as `cosmos-state` — keep the key)
- @react-three/fiber **v8** + @react-three/drei v9 + @react-three/postprocessing v2 (locked — v9/10 of R3F require React 19)
- three v0.184
- Tone.js (lazy-loaded for soundscape) + raw Web Audio for one-shots (chime, click, effects)
- vite-plugin-pwa, vite-plugin-singlefile

## Build targets

```bash
npm run dev              # local dev — http://127.0.0.1:5173
npm run build            # standard PWA → dist/  (used for Beget deploy)
npm run build:standalone # single HTML file → dist-standalone/index.html (~10 MB with textures inlined)
npm run build:extension  # Chrome extension → dist-extension/ + cosmos-extension.zip
```

## Deployment

Hosted on **Beget shared hosting** at https://cosmodoro.app.
- Account: `samurin88`, server `samurin88.beget.tech`
- Site folder: `~/cosmodoro.app/public_html/`
- Domain registered through Beget, Let's Encrypt SSL auto-issued
- Also owned (parked / for redirect): `cosmodoro.ru`
- Deploy: `npm run build` → zip `dist/` → upload via Beget File Manager → extract into `public_html/`

Full deploy guide: `/Users/romansamurin/cosmodoro-kb/wiki/build-and-deploy.md`

## Project structure

```
src/
  App.tsx                            # root; wires hooks, modals, global click sound, status-change cues
  state/
    useCosmosStore.ts                # PERSISTED: stardust, particles, owned items, settings, language, etc.
    useSessionStore.ts               # VOLATILE: timer state, status (idle | work | break | paused)
  hooks/
    useSessionTimer.ts               # tick + complete handler; awards rewards, fires chime/notification, auto-start break
  components/
    layout/                          # Header (5 round buttons: Rules, About, Archive, Settings, Sound), Footer
    panel/                           # TimerCard, TabsCard (Status/Missions/Shop with segmented control)
    modals/                          # Modal (shared), GalaxyArchive, RulesModal, AboutModal, SettingsModal
    cosmos3d/                        # 3D Three.js scene (only renderer)
      CosmicScene3D.tsx              # Suspense + HUD wrapper around Scene3D
      Scene3D.tsx                    # Canvas, OrbitControls, simple Bloom + Vignette postFX, system bodies
      Star3D.tsx                     # Plasma-shader central star, 7 type variants + black hole + binary
      Planet3D.tsx                   # Generic planet variants with NASA textures
      EarthBody.tsx, SaturnBody.tsx  # Special composites (atmosphere, rings)
      Stars3D.tsx                    # Background point cloud
      Skybox3D.tsx                   # Milky Way panorama sphere
      Phenomena3D.tsx                # Comets, shooting stars
      backgrounds3d.ts               # Per-background config (skybox, ambient, fog, star density)
    sound/SoundToggle.tsx            # Sound dropdown in header
  lib/
    catalogs/                        # Game data: gravitational, orbital, phenomena, backgrounds, starTypes, missions, achievements
    progression/                     # Stage thresholds, maturity-level math
    i18n/                            # EN/RU translation dicts + helpers
    soundscape/
      SoundscapeManager.ts           # Tone.js preset orchestrator (singleton)
      chime.ts                       # Session-end chime (Web Audio, Tone-independent)
      click.ts                       # UI click sound
      effects.ts                     # Session start swell + purchase + level-up bells
    storage/
      indexedDB.ts                   # ArchivedGalaxy CRUD (save / list / delete / clearAll)
    drops/randomDrop.ts              # Post-session drop roller
  styles/
    tokens.css                       # CSS variables: colors, spacing scale, radii, fonts
    base.css, animations.css, cosmic-effects.css
  textures/                          # NASA / Solar System Scope CC-BY-4.0 (sun, earth, jupiter, etc.)
```

## State of the 3D scene (as of 2026-05-07)

Currently kept simple — basic Bloom + Vignette postprocessing only. There **was** experimentation with:
- LensFlare + GodRays + GravitationalLensing (custom Effect)
- Particle-cloud Nebula3D
- 3D-volume DustRing + cylinder PoleJet
- Kepler-elliptical orbits with eccentricity/inclination

…all rolled back because of compounding problems (some star types not rendering, lensing breaking the chain, scene going dark). If revisiting visual upgrades, do them **one at a time**, test each star type after each change.

## Important behaviour decisions

1. **Distraction detection (Page Visibility) is REMOVED**. App is a clean timer; tab switching does nothing. Some legacy translation strings still mention it.

2. **Session-end chime** plays Web Audio bell when timer hits 0 (Focus = ascending major triad, Orbit = descending two-tone). Volume tied to soundscape slider with 35% min so audible even at vol=0.

3. **Three meditative one-shots** (`lib/soundscape/effects.ts`) bypass Tone.Destination so they play even on Silent preset:
   - `playSessionStartSound()` — low gong on idle→work/break transition
   - `playPurchaseSound()` — bell tap on successful shop purchase
   - `playLevelUpSound()` — ascending fifth on stage change OR maturityLevel rise

4. **Click sound on every button** — global `pointerdown` listener in App.tsx, toggleable via `uiClicksEnabled` setting.

5. **Galaxy Archive snapshots use `canvas.toDataURL`** to capture PNGs of the 3D scene. `Scene3D.tsx` Canvas needs `gl={{ ..., preserveDrawingBuffer: true }}` for this to work.

6. **Settings modal** — gear icon in header. Sections: Preferences (language, reduced motion, 3D auto-rotate, auto-start break, click sound, notifications) and Danger zone (wipe archive, reset all progress).

7. **Bilingual EN/RU** — auto-detected, toggleable in Settings → Language. All catalog item names + descriptions translated. Author name `Roman Samurin` / `Роман Самурин` is also a translation key.

8. **Spacing system** — strict 8px grid via `--space-*` tokens in `tokens.css`. Half-step 4px allowed only for very tight micro-gaps. Pre-deploy audit:
   ```bash
   grep -rEn "(padding|margin|gap)[^:;]*:[^;{]*\b(2|3|5|6|7|9|10|11|13|14|15|17|18|19|20|21|22|23)px" src/
   ```
   Should return zero hits.

9. **Dev tools** in Status tab (only `import.meta.env.DEV`): `+100 / +500 / +5000 Stardust`, `+2000 ◇ Particles`, `Reset`. Not visible in production. (TODO in roadmap: `?dev=1` URL flag for prod.)

## Common gotchas

- **Zustand v5** uses `Object.is` comparison. Selectors returning a new object every render → infinite loop. Always select primitives or stable refs.
- **R3F v8** required because we're on React 18 — don't upgrade R3F to v9/v10 without React 19.
- **vite-plugin-singlefile** with `assetsInlineLimit: 100_000_000` inlines all imports as base64 → standalone HTML is ~10 MB with textures.
- **Solar System Scope textures** licensed CC-BY-4.0 — attribution is in About modal, don't remove.
- **Service worker / PWA** disabled in standalone and extension configs (only standard `vite build` produces SW). Update flow: users see old version once after redeploy, then refresh shows new.
- **Beget WHOIS lag** — fresh `.app` registration takes 30 min – 4 h before DNS propagates. Don't panic if external WHOIS shows the domain "free" right after registration.
- After heavy refactors HMR may show stale code → `pkill -f vite && rm -rf node_modules/.vite && npx vite --host 127.0.0.1 --port 5173`.

## Quick verification when picking up

```bash
cd /Users/romansamurin/COSMOS
npx tsc --noEmit       # should pass with no errors
npm run dev            # dev server on :5173
```

Russian locale users get RU by default. Toggle via Settings → Language.

## Open follow-ups

The full living roadmap is at `/Users/romansamurin/cosmodoro-kb/wiki/roadmap.md`. Short version:

- **Backgrounds need real visual differentiation** — currently they all look very similar to the user. Differentiate via star density, color tint, optional decorative layers.
- **Constellation Sky** — preserved galaxies as a constellation graph
- **Real-time astronomy events** — morning star buff, full moon, etc.
- **Sound mixer** — layer 2–3 presets simultaneously
- **NASA / nature sound samples** — ocean, rain, whale song, plasma recordings
- **`?dev=1` URL flag** for accessing dev tools on production
- **PWA update banner** — "new version available" toast
