# VendorMap Frontend

React + Vite frontend for VendorMap, the location-based marketplace for street vendors and local buyers. This package contains the Phase 1 homepage with a demonstration vendor dataset for Kozhikode, Kerala.

## Run locally

```bash
npm install
npm run dev
```

Open the printed URL (default <http://127.0.0.1:5173>).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## Stack

- React 19, Vite, JavaScript and JSX only
- Tailwind CSS v4 and shadcn/ui (JS configuration in `components.json`)
- React Router DOM
- React Leaflet with OpenStreetMap tiles
- Motion, Lucide React, Sonner, Fontsource (Space Grotesk and Inter)

No extra packages are needed for the theme toggle or circular reveal. They use Motion, the View Transitions API and the Web Animations API.

## Theme

- The first visit is always **light**. The sun/moon button in the navbar switches to dark and back.
- The choice is saved in `localStorage` under `vendormap-theme`. The inline script in `index.html` applies it before first paint.
- The switch plays a circular reveal from the click point with the View Transitions API. A Web Animations overlay covers browsers without it, and reduced-motion users get an instant switch.
- Change the primary scale with `--leaf-50` to `--leaf-950`, or change surfaces and accents in `:root` (light) and `[data-theme="dark"]` (dark) in `src/index.css`.

## Key files

- `src/index.css` — design tokens (primary scale, light/dark surfaces, shadows, radii, motion, layers), Tailwind theme, shadcn variables, theme reveal, map and marker styles
- `src/features/theme/ThemeProvider.jsx` — theme state, persistence and cross-tab sync
- `src/components/shared/ThemeToggle.jsx` — sun/moon button and circular reveal
- `src/pages/HomePage.jsx` — homepage state: search, category filter, map selection, geolocation
- `src/features/home/data/mockVendors.js` — demonstration categories and vendors
- `src/features/home/components/VendorMap.jsx` — Leaflet map, custom markers, popups, loading skeleton and error states
- `src/hooks/useGeolocation.js` — one-shot geolocation hook
- `public/images/` — local WebP images

## Environment

No API requests are made in this phase. For the future FastAPI integration, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL`. Do not put secrets in Vite environment variables.

For full project documentation, design tokens and asset attributions, see the [root README](../README.md).
