# Tech Stack — Animoca Minds Web
Last updated: 2026-03-25

## Framework
- **Next.js 16.2.1** — App Router, Turbopack
- **TypeScript** — strict mode
- **React** (latest bundled with Next.js)

## Styling
- **Tailwind CSS v4** — utility classes only
  - ⚠️ Responsive classes (`hidden md:flex`, `md:hidden`) are UNRELIABLE in v4
  - Use JS `isMobile` state + resize listener for all responsive logic
- **CSS custom properties** — theming via `:root` and `[data-theme="light"]`
- **Inline styles** — used in most components for dynamic values
- **globals.css** — global tokens, reset, animations, cursor, grain effect

## Theming
- Dark mode default (`:root` vars on `<html>`)
- Light mode via `[data-theme="light"]` attribute on `<html>`
- `ThemeProvider.tsx` — React context, persists to `localStorage`
- `useTheme()` hook — consumed in Nav for toggle

## Key CSS Variables
```css
/* Dark (default) */
--bg: #07090F
--bg-nav: rgba(7,9,15,0.85)
--bg-card: rgba(255,255,255,0.03)
--text-primary: #ffffff
--text-secondary: rgba(255,255,255,0.55)
--card-text: #ffffff

/* Light */
--bg: #F0EEE8
--bg-nav: rgba(240,238,232,0.92)
--bg-card: #1E3070
--text-primary: #1E3070
--text-secondary: rgba(30,48,112,0.65)
--card-text: #ffffff
```

## Assets
- `/public/mascot.png` — 3D chrome sphere robot mascot
- `/public/mouse-cursor.png` — foam finger cursor (80px tall, max 128px for browser CSS cursors)

## Image handling
- `next/image` for mascot (priority, objectFit: contain)

## Routing
- `/` — v1 dark editorial layout
- `/v2` — v2 bold color blocks layout (self-contained, no shared components with v1)

## Animations
- CSS `@keyframes` for carousel scroll, ring spin, orb pulse
- IntersectionObserver for scroll-reveal (`.fade-up` → `.visible`)
- `useEffect` + ref for parallax, mouse tilt

## No external UI library
All components hand-built. No shadcn, no Radix, no MUI.
