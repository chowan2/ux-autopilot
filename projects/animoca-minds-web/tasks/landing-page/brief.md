# Task: Landing Page
Project: animoca-minds-web
Status: In progress (Step 3 — UI generation active)

## Goal
Build the public-facing marketing landing page for Animoca Minds — a decentralised AI platform by Animoca Brands that lets non-technical users deploy AI agents ("Minds") without code.

## Target Audience
Mass public — zero technical background assumed. Users are everyday people, not developers or crypto natives. All copy must be plain language.

## Layouts Under Exploration
Two parallel layout explorations (both live):
- **v1** — dark editorial (`/`) — see `layouts/v1-dark-editorial.md`
- **v2** — bold color blocks (`/v2`) — see `layouts/v2-bold-blocks.md`

## Sections (v1)
1. Nav — fixed, scroll-aware, theme toggle, hamburger on mobile
2. Hero — headline + stats + integrations strip + mascot
3. WhatIsAMind — plain-language explainer, feature grid
4. HowItWorks — 3 steps: Name it / Connect it / Just ask
5. UseCases — drag-scroll feature cards + persona/skills carousel
6. FAQ — accordion
7. Footer

## Key Decisions Made
- Target: non-technical mass public, avoid jargon
- Mascot: 3D chrome sphere robot (`/public/mascot.png`)
- Custom cursor: foam finger (`/public/mouse-cursor.png`)
- Theme: dark mode default, light mode toggle
- Light mode palette: cream bg `#F0EEE8`, navy text `#1E3070`, navy cards
- Responsive: JS `isMobile` state (Tailwind v4 responsive classes unreliable)

## Confirmation Pending
- Human has not yet confirmed final layout direction (v1 vs v2)
- No feedback rounds started
