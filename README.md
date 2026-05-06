# COSMOS

A minimalist Pomodoro timer where every focus session builds your own cosmic system. Formation of dust → core → protoplanet → planet → system → constellation → galaxy. Local-first, no servers, no tracking.

## Features

- Pomodoro timer with 25 / 50 / 90-minute focus sessions
- 7-stage cosmic system progression with 7 unlockable star types (Yellow Dwarf → Black Hole)
- Shop with ~466 000-particle catalog of upgrades, orbital bodies, phenomena, backgrounds
- Daily / weekly / monthly missions + 16 lifetime achievements
- Random drops including rare legendaries
- 5 generative ambient soundscapes (Tone.js, lazy-loaded)
- Session-end chime via Web Audio API
- Galaxy archive with SVG snapshots (IndexedDB)
- Bilingual UI: English / Russian
- Privacy: localStorage only, no servers, no analytics, no permissions

## Distribution

Three build targets:

```bash
npm run dev               # local dev server
npm run build             # standard PWA build (dist/)
npm run build:standalone  # single-file HTML (dist-standalone/index.html)
npm run build:extension   # Chrome extension package (dist-extension/ + zip)
```

- **Standalone**: one self-contained HTML file. Open with double-click.
- **Extension**: load unpacked from `chrome://extensions` (Developer mode) or distribute via Chrome Web Store.
- **PWA**: deploy `dist/` to any static host. Installable as a browser app.

## Tech

React 18 · TypeScript · Vite · Zustand · Tone.js · Lucide · vite-plugin-pwa · vite-plugin-singlefile

No backend. ~165 KB gzipped.
