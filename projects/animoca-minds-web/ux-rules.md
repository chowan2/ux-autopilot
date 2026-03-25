# UX Rules — Animoca Minds Web
Last updated: 2026-03-25

## Audience Rules
- Write for zero-tech users. No jargon, no crypto terms, no developer speak.
- Every feature must be explained like you're talking to someone who has never used AI.
- Plain language: "your AI that does work for you" not "autonomous agent deployment"

## Visual Rules
- Dark mode is default. Light mode must be equally readable — test both.
- Light mode: navy `#1E3070` for text (not black). Cream `#F0EEE8` background.
- Cards in light mode: navy background with white text (inverted, not the same as dark mode cards).
- Never hardcode hex/rgba values inline — always use CSS custom properties (`var(--token)`).

## Responsive Rules
- Three breakpoints: mobile < 768px, tablet 768–1199px, desktop ≥ 1200px
- Tailwind responsive classes BROKEN in v4 — use JS `isMobile` state with resize listener
- Nav: hamburger menu on mobile, full links on desktop
- Grids: 1-col mobile → 2-col tablet → max 4-col desktop
- Typography: use `clamp()` for fluid sizes
- Minimum touch target: 44×44px

## Component Rules
- Every React component must have a TypeScript props interface
- No `any` types
- No `console.log` statements in production components
- Semantic HTML: `<button>` not `<div onClick>`, `<nav>` not `<div>`
- All images need alt text
- All interactive elements must be keyboard-navigable

## Section Pattern (v1)
Every section uses the vertical label + Japanese subtitle pattern:
- Vertical rotated label (e.g. "SKILLS", "About", "Steps", "Help")
- Japanese subtitle (e.g. `スキル`, `マインドとは？`, `使い方`, `よくある質問`)
- Large bold English heading

## Animation Rules
- Carousels pause on hover
- Scroll-reveal: elements fade in when entering viewport (IntersectionObserver)
- Transitions: `background-color 0.4s ease, color 0.4s ease` for theme changes
- No janky repaints — use `transform` and `opacity` for animations, not layout properties

## Custom Cursor
- All elements use foam finger cursor: `url('/mouse-cursor.png') 24 0, auto`
- Applied with `!important` to prevent browser overrides on `a`, `button`, `input`
