# ux-rules.md — Animoca Minds
Last updated: 2026-03-25
Maintained by: Human + UX Designer Agent

---

## 1. Visual Language

**Theme**: Light/neutral base with bold brand color blocks (not dark — brand uses cream/beige neutral + deep blue + orange)
**Primary background**: Cream / warm neutral (neutral base layer)
**Background hierarchy**:
1. Cream/off-white — default canvas (lifestyle sections, readable content)
2. Deep Blue — dominant brand surface (~70% of brand color usage); headers, feature sections
3. Orange — accent/highlight blocks (~30% of brand color usage); CTAs, callouts

**Accent colours**:
- Primary action / CTA: Orange
- Brand dominant: Deep Blue
- Neutral canvas: Cream / off-white

**Typography**:
- Font: **Manrope** (confirmed)
- Bold, oversized — editorial / Swiss design style
- Very large headlines, tight letter-spacing
- Typography is a primary visual element, not just support
- Typography-as-pattern: repeating brand words layered with opacity shifts (blue / white / orange alternating)
- Body: clean, minimal, small relative to headlines

**Mascot**: Blue 3D glossy character "Abby" — rounded, slightly metallic, multi-armed in compositions. Signature identity element. Use in hero and feature sections.

---

## 2. Layout & Spacing

**Grid**: Modular, editorial-style. Poster-like full-bleed sections. Grid-based but expressive.
**Breakpoints**: Desktop primary, Mobile secondary
**Border radius**: Rounded cards and containers (consistent with mascot's soft geometry)
**Composition style**: Mix of full-bleed color blocks, editorial typography-dominant layouts, and lifestyle photography with Abby 3D overlay

---

## 3. Navigation Rules

- Unauthenticated: landing/marketing view + CTA to sign up / get early access
- Authenticated: agent dashboard (active Minds, status, quick actions)
- On-chain features gated behind wallet connection
- Do not expose technical infrastructure terms (e.g. "Ethoswarm nodes") in primary nav or copy

---

## 4. Interaction & Transaction UX

On-chain actions (wallet ops, trades, asset management) require explicit confirmation:

| State | Behaviour |
|---|---|
| Idle | Agent status shown; action prompts available |
| Pending | Clear loading indicator; action locked to prevent double-submit |
| Success | Confirmation with transaction summary |
| Failed | Plain-language error with next-step guidance |

**Always show asset amounts, fees, and consequences before the user confirms any on-chain action.**

For agent deployment: show a clear summary of what the agent will do and what access it needs before activation.

---

## 5. Feedback & Status

**Loading states**: Skeleton loaders for agent lists/dashboards; spinner for quick async actions
**Empty states**: Required — especially "no active agents" and "no recent activity"
**Error states**: Inline for form/field errors; toast for system-level errors
**Success states**: Toast for quick confirmations; inline summary for on-chain transactions

---

## 6. Component Usage Rules

> ⚠️ Component library TBC — populate once design system is confirmed.

**Buttons**:
- Primary CTA (e.g. "Awaken Mind", "Confirm"): one per view, prominent
- Secondary: less critical actions
- Destructive: explicit warning style for irreversible actions (e.g. deactivating an agent)

**Modals**:
- Use for on-chain confirmations and agent configuration
- Mobile: full-screen sheet preferred over centred modal

---

## 7. Content & Copy Rules

- Use plain language — primary audience is non-technical; avoid "deploy", "node", "CLI"
- Use the product's own language: agents are "Minds", activating is "awakening"
- Always spell out token/asset names on first mention
- On-chain action copy must include: what will happen, what it costs, that it cannot be undone
- Empty states should be encouraging and action-oriented, not just "nothing here"
- Landing page: lead with outcome/benefit, not technology
- Hero CTA: **"Awaken My Mind"** (confirmed)
- Key landing page messages (confirmed): "Set up in under 2 minutes." · "Just chat with it like a friend." · "No tech skills needed."
- Tone: confident, warm, approachable — fashion/editorial confidence meets everyday relatability

---

## 8. What Not To Do

- ❌ Never expose raw technical infrastructure details to non-technical users
- ❌ Never allow an on-chain action to proceed without an explicit confirmation step
- ❌ Never design a feature without its empty state and error state
- ❌ Never use jargon ("deploy", "spawn", "node") in user-facing copy — use "awaken", "activate", "Mind"
- ❌ Never hardcode colours — always use DS tokens
- ❌ Don't treat the app as the primary interaction surface — agents live in Telegram/email; the app is the management/config layer
- ❌ Don't use dark mode as default — brand palette is neutral base (cream) + deep blue + orange, not dark UI
- ❌ Don't use photography without the Abby 3D mascot — hybrid human + Abby compositions are the brand signature
- ❌ Don't use thin or light typography weights — brand is bold, oversized, tight
