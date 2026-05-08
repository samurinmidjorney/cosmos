# Cosmodoro

A minimalist Pomodoro timer where every focus session builds your own cosmic system. Formation of dust → core → protoplanet → planet → system → constellation → galaxy. Local-first, no servers, no tracking.

Live at https://cosmodoro.ru.

## Features

- Pomodoro timer with 25 / 50 / 90-minute focus sessions
- 7-stage cosmic system progression with 7 unlockable star types (Yellow Dwarf → Black Hole)
- Shop with a deep catalog of upgrades, orbital bodies, phenomena, backgrounds
- Daily / weekly / monthly missions + 16 lifetime achievements
- Random drops including rare legendaries
- 5 generative ambient soundscapes (Tone.js, lazy-loaded)
- Session-end chime via Web Audio API
- Galaxy archive with PNG snapshots (IndexedDB)
- Bilingual UI: English / Russian
- Privacy: localStorage only, no servers, no analytics, no permissions

## Distribution

```bash
npm run dev    # local dev server
npm run build  # PWA build → dist/
```

Deploy `dist/` to any static host. Installable as a browser app.

## Tech

React 18 · TypeScript · Vite · Zustand · Tone.js · Lucide · vite-plugin-pwa

No backend. ~165 KB gzipped.
