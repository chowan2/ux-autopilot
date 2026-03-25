# Layout: v2 — Bold Color Blocks
Route: `/v2`
Status: Active

## Visual Direction
Inspired by Instagram moodboard. Bold editorial color blocks — alternating cream, navy, orange full-width sections. Brutalist typography, no dark mode.

## Palette
- Cream: `#F0EEE8`
- Navy: `#1E3070`
- Orange: `#F07020`
- White: `#ffffff`

## Typography
- Display: extra-bold, tight letter-spacing, large scale
- Section labels: all-caps, small
- No fluid clamp — fixed breakpoint sizing

## Structure
1. NavV2 — cream, no theme toggle, hamburger on mobile (JS isMobile)
2. HeroV2 — 2-col: bold headline left, editorial orange+navy blocks right
3. IntegrationsV2 — full-width navy bar with integration chips
4. WhatV2 — alternating 4-col feature tiles (navy / orange)
5. UseCasesV2 — navy section, persona grid
6. HowV2 — cream section, editorial row layout
7. CTAv2 — full orange CTA section
8. FooterV2 — navy footer

## Components (all in `app/v2/`)
- `page.tsx` — layout root
- `components/NavV2.tsx`
- `components/HeroV2.tsx`
- `components/IntegrationsV2.tsx`
- `components/WhatV2.tsx`
- `components/UseCasesV2.tsx`
- `components/HowV2.tsx`
- `components/CTAv2.tsx`
- `components/FooterV2.tsx`

## Notes
- All components require `"use client"` — added after build errors
- No shared dependencies with v1 — fully self-contained
- No ThemeProvider (light-mode-only design)
- Tailwind responsive classes not used — JS isMobile for hamburger
