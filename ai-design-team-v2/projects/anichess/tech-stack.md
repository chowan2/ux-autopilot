# tech-stack.md — Anichess
Last updated: 2026-03-23
Maintained by: Human / FE Developer Agent

---

## Framework

| Property | Value |
|---|---|
| Framework | React (Next.js) |
| Language | TypeScript |
| Styling | CSS Modules / Tailwind (confirm with team) |
| Component library | Chakra UI (inferred from DS component names) |
| Blockchain | Polygon network |
| Wallet integration | Web3 wallet (MetaMask, WalletConnect) |
| Payment | USDC.e on Polygon |

---

## File Structure Convention

```
src/
├── components/          ← reusable UI components
│   ├── common/          ← shared across features (Button, Modal, Nav)
│   ├── gambit/          ← feature-specific components
│   ├── staking/
│   └── leaderboard/
├── pages/               ← Next.js page routes
├── hooks/               ← custom React hooks
├── store/               ← state management
├── utils/               ← helpers and formatters
├── styles/              ← global styles and tokens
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

Design tokens from `ds-scan.md` map to CSS custom properties.
FE Developer must use token variables — never hardcode hex or px values.

```css
/* Example token mapping */
--color-brand-picton-blue: #00AEFA;
--color-brand-darkest-blue: #030016;
--spacing-4: 4px;
--spacing-16: 16px;
--radius-8: 8px;
--radius-999: 999px;
```

```tsx
// Correct — using token
style={{ backgroundColor: 'var(--color-brand-dark-blue)' }}

// Wrong — hardcoded value
style={{ backgroundColor: '#101932' }}
```

---

## Component Generation Rules

When FE Developer generates a component from a Figma screen:

1. Check if the component already exists in `src/components/common/`
2. If it exists — import and use it, don't recreate
3. If it doesn't exist — generate it following the naming convention above
4. Every component must have:
   - TypeScript props interface
   - Default prop values where appropriate
   - Responsive behaviour matching DS breakpoints
   - Accessible markup (semantic HTML, aria attributes)

---

## Accessibility Standards

- All interactive elements must be keyboard-navigable
- All images must have `alt` text
- Colour contrast must meet WCAG AA (4.5:1 for text)
- Focus states must be visible — use DS focus ring tokens
- Screen reader support for transaction status messages

---

## Git Workflow

| Branch type | Naming | Example |
|---|---|---|
| Design handoff | `design/{task}` | `design/gambit` |
| Feature dev | `feature/{task}` | `feature/gambit` |
| Bug fix | `fix/{description}` | `fix/stake-tier-display` |

FE Developer always pushes to `design/{task}` branch.
Dev team picks up from there and moves to `feature/{task}` for implementation.

PR title format: `[Design] {Task}: {one-line summary}`
Example: `[Design] Gambit: Stake selection and match flow screens`

---

## Known Dependencies to Confirm with Team

- [ ] Exact styling solution (CSS Modules vs Tailwind vs Chakra sx prop)
- [ ] State management library (Redux, Zustand, Jotai?)
- [ ] Web3 library (ethers.js, wagmi, viem?)
- [ ] Existing component library version (Chakra UI v2 or v3?)
- [ ] Token file format (CSS variables, JS object, or both?)
