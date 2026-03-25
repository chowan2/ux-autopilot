# Layout: v1 — Dark Editorial
Route: `/`
Status: Active

## Visual Direction
Dark, editorial, premium. Black canvas with glassy cards, film grain, animated orbs, parallax mascot.

## Palette
- Canvas: `#07090F`
- Accent: `#7B5EA7` (purple), `#4ECDC4` (teal)
- Text: `#ffffff` (dark mode), `#1E3070` (light mode)
- Cards: `rgba(255,255,255,0.03)` dark / `#1E3070` light

## Typography
- Display: `clamp(40px, 6vw, 80px)`, weight 900, letter-spacing -0.03em
- Section headings: `clamp(32px, 5vw, 64px)`
- Body: 16–18px, `rgba(255,255,255,0.5)`

## Special Effects
- Film grain: `body::after` with SVG feTurbulence data URI
- Cursor glow: `#cursor-glow` div tracks mouse
- Parallax: mascot moves on scroll
- Carousel: auto-scrolling persona/skills rows (left + right)
- Scroll reveal: `.fade-up` + `.visible` via IntersectionObserver

## Components
- `Nav.tsx` — theme toggle, isMobile hamburger
- `Hero.tsx` — mascot.png, integrations strip, stats
- `WhatIsAMind.tsx` — feature grid
- `HowItWorks.tsx` — 3-step layout
- `UseCases.tsx` — drag-scroll cards + skills carousel
- `FAQ.tsx` — accordion
- `Footer.tsx`
- `ThemeProvider.tsx` — dark/light context
- `Providers.tsx` — wraps ThemeProvider + cursor glow + scroll reveal

## Section Header Pattern
Every section uses:
- Vertical rotated label (e.g. "SKILLS", "About", "Steps")
- Japanese subtitle (e.g. `スキル`, `マインドとは？`, `使い方`)
- Large bold English heading below
