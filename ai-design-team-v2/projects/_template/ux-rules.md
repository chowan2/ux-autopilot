# ux-rules.md — [Project Name]
Last updated: [YYYY-MM-DD]
Maintained by: Human + UX Designer Agent

---

## 1. Visual Language

**Theme**: [Dark / Light / System]
**Primary background**: [token name + hex]
**Background hierarchy**: [describe surface layering]

**Accent colours**:
- Primary action: [token + hex]
- Success: [token + hex]
- Warning / error: [token + hex]

**Typography**: [Describe font family, weights available, any restrictions]

---

## 2. Layout & Spacing

**Grid**: [Base-X spacing system. All spacing must snap to DS tokens.]
**Breakpoints**: [List: Desktop / Tablet / Mobile widths]
**Border radius**: [Snap values available]

---

## 3. Navigation Rules

[Describe nav structure. Any state-based visibility rules (e.g. logged in vs out).]

---

## 4. Interaction & Transaction UX

[If the product has async actions, on-chain transactions, or multi-step flows,
describe the required states: idle, pending, success, failed.]

**Always show [costs / fees / consequences] before user commits to an action.**

---

## 5. Feedback & Status

**Loading states**: [What to use — Skeleton / Spinner / custom]
**Empty states**: [Required on all lists/tables?]
**Error states**: [Inline vs toast? Colour token?]
**Success states**: [Toast? Inline? Modal?]

---

## 6. Component Usage Rules

[List specific rules for how DS components should be used. Reference component
names from ds-scan.md.]

**Buttons**:
- Primary CTA: use [component name]
- Secondary: use [component name]

**Modals**:
- Desktop: use [component name]
- Mobile: use [component name]

---

## 7. Content & Copy Rules

- [Rule 1 — e.g. always spell out currency on first mention]
- [Rule 2 — e.g. use plain language for non-technical users]
- [Rule 3 — e.g. probability tables must show exact percentages]

---

## 8. What Not To Do

- ❌ [Anti-pattern 1]
- ❌ [Anti-pattern 2]
- ❌ [Anti-pattern 3]
- ❌ Never hardcode colours — always use DS tokens
- ❌ Never design a feature without its empty state and error state
