# tech-stack.md — Animoca Minds
Last updated: 2026-03-25
Maintained by: Human / FE Developer Agent

---

## Framework

| Property | Value |
|---|---|
| Framework | Next.js 16.2.1 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Component library | Custom |
| State management | TBC |
| Other key libs | Framer Motion 12, React 19 |

> ⚠️ This is Next.js 16 — has breaking changes from earlier versions. Read `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.

---

## File Structure Convention

```
src/
├── components/
│   ├── common/          ← shared across features
│   └── {feature}/       ← feature-specific components
├── pages/               ← page routes
├── hooks/               ← custom hooks
├── store/               ← state management
├── utils/               ← helpers and formatters
├── styles/
│   └── tokens.css       ← design token CSS variables
└── types/               ← TypeScript type definitions
```

---

## Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Component files | PascalCase | `StakeSelector.tsx` |
| Component folders | PascalCase | `StakeSelector/` |
| Hook files | camelCase with use prefix | `useGambitMatch.ts` |
| Utility files | camelCase | `formatCurrency.ts` |
| CSS module files | PascalCase.module.css | `StakeSelector.module.css` |
| Page files | kebab-case | `gambit.tsx` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_STAKE_AMOUNT` |
| Types / Interfaces | PascalCase with I prefix | `IStakeTier` |

---

## Token Usage in Code

Design tokens map to CSS custom properties. FE Developer must use token
variables — never hardcode hex or px values.

```css
/* token mapping example */
--color-[token-name]: [hex];
--spacing-[value]: [px];
--radius-[value]: [px];
```

---

## Git Workflow

| Branch type | Naming | Example |
|---|---|---|
| Design handoff | `design/{task}` | `design/gambit` |
| Feature dev | `feature/{task}` | `feature/gambit` |
| Bug fix | `fix/{description}` | `fix/stake-display` |

PR title format: `[Design] {Task}: {one-line summary}`

---

## Accessibility Standards

- All interactive elements keyboard-navigable
- All images have alt text
- Colour contrast meets WCAG AA (4.5:1 for text)
- Focus states visible using DS focus tokens
- Screen reader support for async status messages

---

## Known Unknowns / To Confirm with Team

- [x] `projects/animoca-minds-web/` confirmed as implementation codebase
- [x] Framework: Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion 12, React 19
- [ ] Which wallet connection library (wagmi, RainbowKit, etc.)?
- [ ] What chains are supported for on-chain features?
- [ ] Are there existing components or pages in the codebase to build on?
