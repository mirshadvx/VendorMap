# VendorMap

VendorMap is a location-based marketplace that connects mobile street vendors with local customers. Buyers can discover nearby vendors, see their products and prices, and find directions. Sellers can share where they are selling today so more neighbours can find them.

This repository contains:

- `frontend/` — React + Vite homepage (Phase 1)
- `backend/` — FastAPI service scaffold (not used by the Phase 1 homepage)

## Phase 1 status

Phase 1 implements the **responsive homepage only**. It uses a clearly labelled demonstration dataset for Kozhikode, Kerala. There is no authentication, no seller tools and no live vendor data yet.

The vendor data shape in `frontend/src/features/home/data/mockVendors.js` is ready to be replaced by a future FastAPI response.

## Tech stack (frontend)

- React 19 + Vite (JavaScript and JSX only)
- Tailwind CSS v4 with shadcn/ui (JS configuration)
- Lucide React icons
- Motion for subtle animations (respects `prefers-reduced-motion`)
- React Router DOM
- React Leaflet with OpenStreetMap tiles
- Sonner for toast notifications
- Fontsource: Space Grotesk (headings) and Inter (body)

## Design system and themes

The visual system lives in `frontend/src/index.css`. Components use semantic tokens such as `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border` and `text-primary`, so light and dark themes swap without component changes.

| Group | Tokens | Notes |
| --- | --- | --- |
| Primary scale | `--leaf-50` to `--leaf-950` | Deep leaf green in light mode (`--leaf-800`), Volt Lime (`--leaf-400`) in dark mode |
| Light surfaces | `--canvas`, `--surface`, `--surface-muted`, `--ink` | Warm porcelain canvas, soft off-black text; no pure black or white |
| Dark surfaces | Same names inside `[data-theme="dark"]` | Near-black canvas, graphite cards, off-white text |
| Accent | `--highlight`, `--success`, `--warning`, `--danger` | Prices, availability and status messages |
| Elevation | `--elevation-soft`, `--elevation-card`, `--elevation-float`, `--elevation-glow` | Layered, low-opacity shadows |
| Radii | `--radius` and `rounded-sm` to `rounded-4xl` | Cards use 12–28 px corners |
| Spacing | Tailwind's `--spacing` base (4 px) | Layouts and gaps use the 4 px / 8 px grid (4, 8, 12, 16, 20, 24 px, …) |
| Motion | `--ease-smooth`, `--duration-fast`, `--duration-base`, `--duration-slow` | `cubic-bezier(0.22, 1, 0.36, 1)` easing |
| Layers | `--z-sticky`, `--z-nav`, `--z-overlay`, `--z-map`, `--z-toast`, `--z-ripple` | Shared stacking scale |
| Typography | `--font-heading` (Space Grotesk), `--font-sans` (Inter) | Tight tracking on headings, 1.6–1.7 line height on body text |

### Theme toggle

- The **default theme is light** ("white"). The toggle is the sun/moon button in the navbar.
- A visitor's choice is saved in `localStorage` under `vendormap-theme`. An inline script in `frontend/index.html` applies it before first paint, so a saved dark theme does not flash light on reload.
- On first visit the page always starts light. It does not follow `prefers-color-scheme`, because the requested default is light. Native controls still match the active theme through `color-scheme`.
- Switching themes plays a **circular reveal from the click point**. Browsers with the View Transitions API use a `clip-path` transition on the page snapshot. Other browsers get an animated overlay, and browsers without the Web Animations API switch instantly.
- With `prefers-reduced-motion: reduce`, the theme switches immediately without a reveal or icon animation.
- To change the primary colour, edit the `--leaf-*` scale. To change surfaces or the accent, edit the semantic variables in `:root` (light) and `[data-theme="dark"]` (dark). Map tiles, markers, popups, toasts and focus rings follow the same tokens.

## Run the application

Requirements: Node.js 20+ (tested on Node 26) and npm.

```bash
cd frontend
npm install
npm run dev
```

Open the printed URL, by default <http://127.0.0.1:5173>.

Other scripts:

```bash
npm run lint     # Oxlint
npm run build    # Production build to dist/
npm run preview  # Preview the production build
```

## Folder structure

```
frontend/
├── public/
│   ├── favicon.svg
│   └── images/                      Local WebP illustrations and photos
├── src/
│   ├── app/App.jsx                  Router, ThemeProvider and Sonner Toaster
│   ├── components/
│   │   ├── layout/                  Logo, Navbar, Footer
│   │   ├── shared/                  Reveal, SectionHeading, ThemeToggle
│   │   └── ui/                      shadcn/ui primitives (Button, Card, Input,
│   │                                Badge, Accordion, Sheet, Skeleton, ...)
│   ├── features/
│   │   ├── home/
│   │   │   ├── components/          HeroSection, VendorMap, VendorCard,
│   │   │   │                        LocationSearch, CategoryFilter,
│   │   │   │                        NearbyVendors, HowItWorks,
│   │   │   │                        AudienceSection, CommunitySection,
│   │   │   │                        FaqSection, FinalCta, CategoryIcon
│   │   │   └── data/mockVendors.js  Sample categories and vendors
│   │   └── theme/                   theme.js, themeContext.js, ThemeProvider.jsx
│   ├── hooks/                       useGeolocation.js, useTheme.js
│   ├── lib/                         format.js, notify.js, utils.js
│   ├── pages/HomePage.jsx           Composes the homepage sections
│   ├── index.css                    Design tokens, Tailwind, theme reveal, map styles
│   └── main.jsx
├── components.json                  shadcn/ui configuration
├── vite.config.js
└── package.json
```