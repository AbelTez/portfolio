# Abel Tezare — Engineering Portfolio

Source for **[abeltezare.me](https://abeltezare.me)**, the portfolio of Abel
Tezare: a backend-focused full-stack developer and applied AI/ML engineer in
Addis Ababa, Ethiopia, working on production APIs, financial-integrity data
systems, and leakage-free machine learning pipelines.

![Abel Tezare — Backend-Focused Full-Stack Developer & Applied AI/ML Engineer](public/og-image.png)

## What's inside

A single-page site built around scroll choreography: every role and project
gets its own screenful and arrives from a seeded direction, so visitors read
one thing at a time instead of scanning a wall of cards.

- **Scroll-revealed sections** — seeded entry vectors, spring-damped drift, and
  idle wave motion (`src/components/ScrollStage.tsx`, `src/utils/stageMotion.ts`)
- **Damped scrolling** — wheel input eases toward a target offset so the page
  glides rather than jumps (`src/hooks/useSmoothScroll.ts`)
- **WebGL backdrop** — a drifting, twinkling starfield plus an interactive
  node-and-edge mesh behind the hero, both on Three.js
- **Immersive project dossiers** — the technical breakdown unfolds out of the
  exact card you clicked into a full-screen blueprint view
- **Prerendered content** — the build bakes the portfolio data into the HTML so
  search engines and AI crawlers read the full profile without running
  JavaScript (`scripts/prerender.mjs`)

## Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · Framer Motion · Three.js

## Running locally

```bash
npm install
npm run dev      # dev server on :5173
npm run build    # typecheck, bundle, then prerender into dist/
npm run preview  # serve the production build
```

`npm run build` runs `tsc --noEmit`, then `vite build`, then
`scripts/prerender.mjs`, which injects the rendered profile into
`dist/index.html`. Content lives in one place — `src/data/portfolio.ts` — and
both the React UI and the prerendered HTML are generated from it.

## Contact

- **Email:** abeltezare12@gmail.com
- **GitHub:** [@AbelTez](https://github.com/AbelTez)
- **LinkedIn:** [Abel Tezare](https://www.linkedin.com/in/abel-tezare-52a175321)
- **Resume:** [abeltezare.me/cv.pdf](https://abeltezare.me/cv.pdf)
