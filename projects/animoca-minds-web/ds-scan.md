# Design System Scan — Animoca Minds Web
Last scanned: 2026-03-25

## Canvas
- Dark default: `#07090F`
- Light: `#F0EEE8` (cream)

## Color Tokens (CSS custom properties)

### Background
| Token | Dark | Light |
|---|---|---|
| `--bg` | `#07090F` | `#F0EEE8` |
| `--bg-nav` | `rgba(7,9,15,0.85)` | `rgba(240,238,232,0.92)` |
| `--bg-card` | `rgba(255,255,255,0.03)` | `#1E3070` |
| `--bg-card-hover` | `rgba(255,255,255,0.06)` | `#253d8a` |

### Border
| Token | Dark | Light |
|---|---|---|
| `--border` | `rgba(255,255,255,0.07)` | `rgba(30,48,112,0.15)` |
| `--border-nav` | `rgba(255,255,255,0.06)` | `rgba(30,48,112,0.1)` |
| `--border-hover` | `rgba(255,255,255,0.14)` | `rgba(30,48,112,0.3)` |

### Text
| Token | Dark | Light |
|---|---|---|
| `--text-primary` | `#ffffff` | `#1E3070` |
| `--text-secondary` | `rgba(255,255,255,0.55)` | `rgba(30,48,112,0.65)` |
| `--text-muted` | `rgba(255,255,255,0.35)` | `rgba(30,48,112,0.45)` |
| `--text-faint` | `rgba(255,255,255,0.2)` | `rgba(30,48,112,0.3)` |
| `--text-body` | `rgba(255,255,255,0.5)` | `rgba(30,48,112,0.6)` |
| `--card-text` | `#ffffff` | `#ffffff` |
| `--card-text-body` | `rgba(255,255,255,0.5)` | `rgba(255,255,255,0.7)` |

## Brand Colors (hardcoded, not tokenised)
- Navy / Deep Blue: `#1E3070` — primary, ~70% usage
- Orange: `#F07020` — accent, ~30% usage (CTAs, highlights)
- Cream / Neutral: `#F0EEE8` — base layer (light mode bg, lifestyle canvas)
- Purple accent: `#7B5EA7`
- Teal accent: `#4ECDC4`

## Mascot
- Name: Abby
- Style: Blue glossy 3D rounded character — signature brand identity
- Variants: blue (primary), orange, hands-only, head+hands
- Files: `/public/mascot.png` (currently used in Hero)

## Typography
- Font family: system default (no custom font loaded yet)
- Display: `clamp(40px, 6vw, 80px)`, weight 900, letter-spacing -0.03em
- Heading: `clamp(32px, 5vw, 64px)`, weight 800
- Body: 16–18px
- Small: 13–14px

## Spacing
- Section padding: `clamp(80px, 10vw, 140px)`
- Container max-width: 1280px (v1), 1400px (v2)
- Container horizontal padding: `clamp(20px, 4vw, 80px)`

## Components
- `Nav.tsx` — theme-aware, hamburger, scroll-blur
- `Hero.tsx` — mascot + integrations + stats
- `ThemeProvider.tsx` — dark/light context
- `Providers.tsx` — cursor glow + scroll reveal + ThemeProvider
- `WhatIsAMind.tsx`, `HowItWorks.tsx`, `UseCases.tsx`, `FAQ.tsx`, `Footer.tsx`

## Assets
- `/public/mascot.png` — 3D chrome sphere robot
- `/public/mouse-cursor.png` — foam finger cursor, 80px tall

## Figma
Not yet connected. DS variables not synced to Figma.
