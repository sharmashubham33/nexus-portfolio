# SHUBHAM // NEXUS

An immersive, interactive **3D WebGL portfolio** — a living infrastructure cosmos you fly through as you scroll. Built as a companion to the terminal portfolio, this one trades retro CRT for deep space: a pulsing AI-accelerator core, a draggable skill constellation, a glowing experience trajectory, and a belt of 31 orbiting credentials — all behind a holographic glass HUD.

> _"I keep production alive. Then I automate myself out of the job — and find a bigger one."_

## ✦ Highlights

- **Decoupled architecture** — a fixed full-screen `<Canvas>` cosmos sits behind normal, accessible, scrolling HTML. The 3D reads a module-level scroll/pointer store inside `useFrame` (no React re-renders), so text stays crisp, selectable, and SEO-friendly.
- **Cinematic camera flight** — the camera orbits the core through seven scroll-driven vantage points with idle float + mouse parallax.
- **Interactive constellation** — grab the cosmos in open space to spin the skill neural-net; hover a node for its stack.
- **Experience trajectory** — a CatmullRom flight path with clickable mission waypoints.
- **Bloom postprocessing** so every emissive surface glows.
- **Graceful degradation** — respects `prefers-reduced-motion`, clamps DPR `[1, 2]`, and if WebGL is unavailable the canvas is dropped while the HUD stays fully readable.

## 🛠 Stack

React 19 · TypeScript · Vite 6 · Three.js · @react-three/fiber · @react-three/drei · @react-three/postprocessing

## 🚀 Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle → dist/
npm run preview  # preview the production build
```

## ☁ Deploy

Builds to a static `dist/`. Deploy to **Vercel** (zero config — framework preset: Vite) or any static host. `base` is `/` for root domains; for a GitHub Pages *project* page, set `base: "/<repo-name>/"` in `vite.config.ts`.

## 📁 Structure

```
src/
├── data/profile.ts      # single source of truth (career data)
├── store/scroll.ts      # module-level scroll + pointer store
├── three/               # the cosmos: Core, Starfield, Constellation,
│                        #   Trajectory, CertSwarm, CameraRig, Effects
├── components/          # Nav, Cursor, Loader, Ticker + sections/
└── styles/              # global.css + hud.css (glassmorphism)
```

---

© Shubham Sharma · Mississauga, ON
