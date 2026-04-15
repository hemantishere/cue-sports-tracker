# 🎱 Cue Sports Tracker

Snooker & 8-Ball Pool score tracker — PWA enabled, works offline, installable on iPhone/Android.

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Deploy to Vercel (Free)

```bash
# Option A — Drag & Drop
# Run npm run build → upload the dist/ folder at vercel.com/new

# Option B — CLI
npm i -g vercel
vercel
```

## Install as App (PWA)

**iPhone:**
1. Open site in Safari
2. Tap Share button → "Add to Home Screen"
3. Done — launches fullscreen like a native app!

**Android:**
1. Open in Chrome
2. Tap ⋮ menu → "Add to Home Screen" or "Install App"

## Build Size (approx)
- JS bundle: ~180–220 KB (gzipped: ~65 KB)
- CSS: minimal (all inline styles)
- Total install size on device: < 1 MB

## Tech Stack
- React 18 + Vite
- vite-plugin-pwa (Workbox)
- Zero external UI dependencies
