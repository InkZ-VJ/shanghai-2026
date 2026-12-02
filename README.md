# Shanghai & Hangzhou, 6–12 Dec 2026

Trip planner site, built with [Astro](https://astro.build) and published to GitHub Pages.

- Content: `src/data/trip.ts` (itinerary, food, checklist, packing, phrases)
- Layout: `src/pages/index.astro`, styles in `src/styles/global.css`

```sh
npm install
npm run dev       # http://localhost:4321/shanghai-2026/
npm run build     # outputs to dist/
```

Pushing to `main` deploys via `.github/workflows/deploy.yml`
(repo Settings → Pages → Source: **GitHub Actions**).

This repo is public: keep names, passport numbers, booking codes and hotel
addresses out of it. `*.pdf` and `*.zip` are git-ignored.
