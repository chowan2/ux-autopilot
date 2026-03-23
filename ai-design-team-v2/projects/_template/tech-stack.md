# tech-stack.md — [Project Name]
Last updated: [YYYY-MM-DD]
Maintained by: Human / FE Developer Agent

---

## Framework

| Property | Value |
|---|---|
| Framework | [React / Vue / Next.js / etc.] |
| Language | [TypeScript / JavaScript] |
| Styling | [CSS Modules / Tailwind / Styled Components / etc.] |
| Component library | [Chakra UI / MUI / shadcn / custom / etc.] |
| State management | [Redux / Zustand / Jotai / etc.] |
| Other key libs | [e.g. ethers.js, wagmi, react-query] |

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

- [ ] [Open question 1]
- [ ] [Open question 2]
