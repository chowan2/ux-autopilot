# ux-rules.md — Anichess
Last updated: 2026-03-23
Maintained by: Human + UX Designer Agent

---

## 1. Visual Language

**Theme**: Dark primary. All screens default to dark mode.
Background hierarchy: `Brand/Darkest Blue (#030016)` → `Brand/Darker Blue (#0D1017)`
→ `Brand/Dark Blue (#101932)`.

**Accent colours**: Use sparingly and with intent.
- Primary action: `Brand/Picton Blue (#00AEFA)`
- Success / positive: `Brand/Cyan (#00FFFB)`
- Premium / special: `Brand/Lavender (#B07FF7)` or `Brand/Fuchsia (#FF5FF4)`
- Warning / error: `State/Red (#FF43A0)` — note: this is hot pink, not red

**Typography**: Three weights only — Thin (100), Regular (400), Bold (800).
Never use medium or semibold. Use the responsive font variable system
(h1–h5 for headings, p1–p4 for body). Font sizes are breakpoint-aware.

**Gradients**: Use the existing gradient library for hero sections and
overlays. Never create ad-hoc gradients — always pick from the DS library.

---

## 2. Layout & Spacing

**Grid**: Base-4 spacing system. All spacing must snap to DS spacing tokens
(4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 120, 160px).

**Breakpoints**: Every screen must be designed for all three:
- Desktop (primary) — 1440px+
- Tablet / iPad — handled via responsive components
- Mobile — 375–390px

**Border radius**: Snap to DS radius tokens (4, 8, 12, 16, 24, 40, 999px).
Use 999px for pill shapes (tags, badges, stake tier pills).

**Cards and panels**: Use `Components/Table Row` token for table rows.
Use `Brand/Dark Blue` or `Brand/Darker Blue` for card backgrounds.
Always add a visible border using `Cool Grey/Grey 70` at low opacity.

---

## 3. Navigation Rules

**Wallet connection state drives nav visibility**:
- Disconnected: show Logo, Home, Game, Leaderboard, News, Community,
  Connect Wallet button
- Connected: add Airdrop, Staking, Rewards links + $C balance, M8 balance,
  user address / profile

**Never show wallet-gated features to disconnected users without a clear
connect prompt.** Don't hide them — show them with a locked state and a
CTA to connect.

**Active state**: Current page tab must always be visually active.
Use `Brand/Picton Blue` underline or fill for active nav items.

---

## 4. Blockchain & Transaction UX

**Transaction states** — every on-chain action must show all four states:
1. **Idle** — action available, show cost/fee clearly before interaction
2. **Pending** — spinner or loader, disable the action button, show
   "Transaction in progress" message
3. **Success** — confirmation with transaction hash link (Polygonscan)
4. **Failed** — clear error message + retry CTA

**Always show fees before confirmation.** Never surprise users with costs.
Display: buy-in amount, platform fee, net payout clearly on stake selection.

**Wallet balance**: $C and M8 balances must be visible in the nav whenever
a wallet is connected. Keep them updated in real-time.

**Early access / gating**: If a feature requires a Gambit Pass or whitelist,
show the gate clearly with an explanation — not a generic error.

---

## 5. Feedback & Status

**Loading states**: Use Skeleton components for content loading.
Never show empty containers — always skeleton or loader.

**Empty states**: Every list, leaderboard, or history view must have a
designed empty state. Never show a blank area.

**Error states**: Form inputs use `State/Red (#FF43A0)` for validation
errors. Always show the error message below the field, never as a toast.

**Toasts / notifications**: Use for non-blocking success messages only
(e.g. "Reward claimed"). Errors go inline, never as toasts.

---

## 6. Rank & Tier Visual System

Gambit leaderboard tiers must use the Rank colour system:

| Tier | Colour token |
|---|---|
| Bronze | Warm brown — no DS token yet, flag for DS Manager |
| Silver | `Cool Grey/Grey 30` |
| Gold | `Brand/Jonquil (#EDC729)` |
| Platinum | `Brand/Cyan (#00FFFB)` |
| Diamond | `Brand/Picton Blue (#00AEFA)` |
| Master | `Brand/Lavender (#B07FF7)` |
| Grandmaster | `Brand/Fuchsia (#FF5FF4)` |

Legend / special ranks use `Rank/Legend (#FF9CEE)` through `Rank/King`.

Always pair rank colours with the corresponding rank badge component.
Never show just a colour without a label.

---

## 7. Component Usage Rules

**Buttons**:
- Primary CTA: use `CTA` or `button-blue-login` component
- Secondary action: use `secondary-game-button` variants
- Destructive / cancel: use text link or ghost button, never red fill

**Modals**:
- Desktop: use `standard-desktop-modal` or `game-desktop-modal`
- Mobile: use `standard-mobile-modal`
- Always include a clear close action (X icon + click outside to dismiss)

**Leaderboards**:
- 2-col layout: use `Leaderboard 2-cols` component
- 3-col layout: use `Leaderboard 3-cols` component
- Mobile: use mobile-specific leaderboard components

**Tabs**: Use `tabs-component-desktop` / `tabs-component-mobile`.
Never build custom tab UI.

**Timers**: Use existing Timer components. Never custom-build countdowns.

---

## 8. Content & Copy Rules

- Use plain language. Avoid DeFi jargon for casual-facing screens.
- Always spell out currency symbols on first mention: "5 USDC.e" not "5"
- Show both token symbols clearly: "$C" and "M8" — not "tokens" generically
- Probability tables (lootboxes, fragments) must always show exact percentages
- Leaderboard tier thresholds must be shown explicitly — never vague ranges

---

## 9. What Not To Do

- ❌ Never use light backgrounds on primary screens
- ❌ Never hardcode colours — always use DS tokens
- ❌ Never show fees after the user has committed to an action
- ❌ Never use a generic loading spinner — use Skeleton or the DS Loader
- ❌ Never design a feature without its empty state and error state
- ❌ Never create a new navigation pattern — extend the existing nav components
- ❌ Never use font weights other than Thin, Regular, or Bold
