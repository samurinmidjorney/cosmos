# COSMOS — handoff notes

Quick brief for picking up the project in a new Claude session.

## What this is

Pomodoro focus timer where each session builds a cosmic system. Two view modes:
- **2D** (`src/components/cosmos/`) — original Endel-aesthetic SVG scene
- **3D** (`src/components/cosmos3d/`) — Three.js / R3F realistic scene with NASA textures

User toggles between modes via the `2D`/`3D` round button in the header.

## Tech

- React 18 + TypeScript + Vite
- Zustand v5 for state (persisted in localStorage as `cosmos-state`)
- @react-three/fiber v8 + @react-three/drei v9 + @react-three/postprocessing v2 (NOT v9/10 — those need React 19)
- three v0.184
- Tone.js (lazy-loaded for soundscape)
- vite-plugin-pwa, vite-plugin-singlefile

## Build targets

```bash
npm run dev              # local dev — http://127.0.0.1:5173
npm run build            # standard PWA → dist/
npm run build:standalone # one HTML file → dist-standalone/index.html (~10 MB with textures inlined)
npm run build:extension  # Chrome extension → dist-extension/ + cosmos-extension.zip
```

The 3D bundle is lazy-loaded (~1 MB chunk), so 2D-only users don't pay for Three.js.

Artefacts also copied to `~/Desktop/COSMOS.html` and `~/Desktop/COSMOS-extension.zip` after each build.

## Project structure

```
src/
  App.tsx                            # root, wires hooks + modals
  state/
    useCosmosStore.ts                # persisted: stardust, particles, owned items, language, viewMode
    useSessionStore.ts               # volatile: timer state, session status
  hooks/
    useSessionTimer.ts               # tick + chime + drop on completion
  components/
    layout/                          # Header (5 round buttons), Footer
    panel/                           # TimerCard, TabsCard (Status/Missions/Shop)
    modals/                          # GalaxyArchive, RulesModal, AboutModal
    cosmos/                          # 2D SVG scene (CosmicScene + sub-layers)
    cosmos3d/                        # 3D Three.js scene
    sound/SoundToggle.tsx
  cosmos3d/                          # ALL 3D code
    Scene3D.tsx                      # main Canvas, OrbitControls, postFX, system bodies wiring
    Star3D.tsx                       # central star — plasma shader + 7 type variants
    Planet3D.tsx                     # planets — meshStandardMaterial + texture per variant
    EarthBody.tsx                    # special: surface + clouds + atmosphere
    SaturnBody.tsx                   # special: planet + textured rings
    Stars3D.tsx                      # background point cloud
    Skybox3D.tsx                     # Milky Way panorama sphere
    Phenomena3D.tsx                  # shooting stars, comets in 3D
    backgrounds3d.ts                 # per-background config (skybox visibility, ambient, fog)
  lib/
    catalogs/                        # game data: gravitational, orbital, phenomena, backgrounds, starTypes, missions, achievements
    progression/                     # stages, maturity level math
    i18n/
      translations.ts                # ALL UI strings (en + ru)
      catalogs.ts                    # RU translations for catalog item names/descs
      index.ts                       # useT, useLang, getCatalogName, getCatalogDesc helpers
    soundscape/
      SoundscapeManager.ts           # Tone.js presets
      chime.ts                       # session-end Web Audio chime (no Tone dep)
    drops/randomDrop.ts
  textures/                          # NASA / Solar System Scope textures (CC-BY-4.0)
    2k_sun.jpg, 2k_earth_*.jpg, 2k_jupiter.jpg, 2k_saturn.jpg + ring, etc.
    index.ts                         # central re-export of texture imports
```

## Important behaviour decisions made along the way

1. **Distraction detection (Page Visibility) was REMOVED** — user disliked it. Now the app is just a clean timer; switching tabs doesn't trigger anything. Stability bar removed too.

2. **Session-end chime** plays a soft Web Audio bell when timer hits 0 (Focus = ascending major triad, Orbit = descending two-tone). Volume tied to soundscape slider but min 35% so audible even with sound off.

3. **Galaxy Archive** captures SVG snapshot via `XMLSerializer` of the cosmic-scene-svg. 3D mode doesn't snapshot yet (would need canvas.toDataURL). 

4. **Bilingual EN/RU** — toggle in header. Auto-detects from `navigator.language`. All catalog item names + descriptions translated. Translations in `lib/i18n/translations.ts` (UI) and `lib/i18n/catalogs.ts` (catalog items).

5. **Dev tools** in Status tab (only `import.meta.env.DEV`): `+100 / +500 / +5000 Stardust`, `+2000 ◇ Particles`, `Reset` (clears localStorage and reloads).

## 3D scene specifics — current state of last iteration

User wanted realistic textured planets + alive plasma star + electric magnetic field arcs.

**Star3D.tsx** — central star uses a plasma shader (`PLASMA_VERT`/`PLASMA_FRAG`):
- Multi-layer animated texture sampling with domain-warped UVs
- 3D-position-based FBM noise overlay for surface variation
- Per-type colour ramp (Yellow/Red Giant/White/Blue Giant/Neutron/Binary/Black Hole) — colour comes from ramp NOT texture tint, so types are visually very different
- Pulsing hot spots
- Soft annular `Glare` sprite around (not on the sphere)

**Neutron star special** — body uses plasma shader with cyan ramp; magnetic field rendered as 10 dipole field lines (`r = L·sin²(θ)`, parametric `DipoleFieldCurve`). Each line is 3 stacked tubes (bright HDR core + cyan halo + wide soft halo) with custom `ARC_VERT`/`ARC_FRAG` shaders that:
- **Vertex displacement** in real time via layered sines (uTime uniform) — line wiggles like a live electric arc
- Endpoints anchored via `sin(along·π)` taper
- Per-line random seed so all 10 arcs move independently
- Fragment-side gap modulation `sin(along·18 + t·9)` for crackling intermittent look
- Slow base pulse + sharp spikes for flickering opacity

Pole jets are crossed planes with vertical alpha-gradient texture (`makeBeamTexture`).

**Planet variants** map to textures:
- habitable-world → Earth (with separate cloud sphere + atmospheric Fresnel rim)
- ring-system → Saturn with ring shader (samples linear ring tex along radial UV, computes shadow from planet)
- gas-giant / planet-banded → Jupiter
- planet-ice → Neptune
- planet-volcanic → Venus tinted red
- protoplanet → Mars with emissive
- moon-* → Moon
- rogue-planet → Mercury darkened
- binary-companion-* → sun-textured small spheres (star-like)

**Backgrounds reactive in 3D** via `getBackground3D(id)` → `{ starDensity, milkyWayVisibility, milkyWayTint, ambientIntensity, ambientColor, fogColor, starTint }`. Buying / equipping different backgrounds in the shop ACTUALLY changes the 3D scene now (skybox visibility, star count, ambient tint, optional fog).

**Postprocessing**: Bloom (threshold 1.0, intensity 0.55) + Vignette (darkness 0.55). HDR colours feed bloom for the glow. ACES tone mapping.

## What works / known issues

- 3D mode renders correctly. Star types visually distinct.
- Magnetic field arcs animate in real time as electric discharges (last iteration).
- 2D mode unchanged from earlier — still working.
- Distraction-related code is gone — searches for `flare`, `eclipsed`, `useDistractionDetection` won't find game-relevant uses.
- `useSessionStore` no longer has stability/flare fields.

Open follow-ups the user might want next:
- 3D galaxy snapshot (currently only 2D snapshots in archive)
- Github Actions to auto-build standalone+extension on push to main and publish as Releases
- Maybe tone down or tune neutron-star arc displacement strength if too chaotic
- Could add `time-of-day` scene tint based on actual hour
- The user has Telegram channel `t.me/samurin_talk` linked in About modal

## Common gotchas

- **Zustand v5** uses Object.is comparison. Selectors returning a NEW object every render → infinite loop. Always select primitives or stable refs.
- **R3F v8** required because we're on React 18 — don't upgrade R3F to v9/v10 without React 19.
- **vite-plugin-singlefile** with `assetsInlineLimit: 100_000_000` inlines all imports as base64 → standalone HTML is ~10 MB with textures.
- **Solar System Scope textures** licensed CC-BY-4.0 — attribution is in About modal, don't remove it.
- **Service worker / PWA** disabled in standalone and extension configs (only standard `vite build` produces SW).
- After heavy refactors HMR may show stale code → restart dev with `pkill -f vite && rm -rf node_modules/.vite && npx vite --host 127.0.0.1 --port 5173`.

## Quick verification when picking up

```bash
cd /Users/romansamurin/COSMOS
npx tsc --noEmit       # should pass with no errors
npm run dev            # dev server on :5173
```

User has Russian locale, so UI defaults to RU. Toggle via "EN" button in header.
