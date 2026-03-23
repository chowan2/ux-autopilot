# IA Template — Information Architecture

Use this template when writing ia.md for any task.
BA Agent fills this in during Phase 0.

---

## Screen Map

Build the screen map as an ASCII tree. Every node is either:
- A **screen** (full page or modal — something the user sees)
- A **section** within a screen (a group of related elements)
- A **CTA or action** (a trigger that moves the user somewhere)

```
[Entry point — nav item, button, or URL]
        │
        ▼
[Screen Name]                          ← full page or modal
  · [Section: Section Name]
  │   ├── [Element: what it shows]
  │   ├── [Element: what it shows]
  │   └── [CTA: label → destination]
  · [Section: Section Name]
  │   └── [Element: what it shows]
  └── [CTA: Primary action → next screen]
        │
        ▼
[Next Screen Name]
  └── ...
```

Rules:
- Every screen must have at least one exit (CTA or back action)
- Every screen must note which DS components it uses
- Account for: loading state, empty state, error state on every screen
- Account for: wallet connected vs disconnected where relevant
- Account for: access-gated states (NFT ownership, whitelist, etc.)

---

## Navigation Integration

Always describe how this feature integrates with the existing nav.
Use exact nav item labels from the project's existing navigation component.

```
### Disconnected state
[Nav items visible — no wallet connected]

### Connected state
[Nav items visible — wallet connected, include new feature nav item]
```

---

## Day 1 vs Future Table

| Screen | Day 1 | Future | Notes |
|---|---|---|---|
| [Screen] | ✅ | — | [Any notes] |
| [Screen] | ❌ | ✅ | [What's needed before this ships] |

---

## Component Mapping Table

For every major UI element, map to a real DS component from ds-scan.md.
If no matching component exists, flag it — do not invent one.

| Screen element | DS component | Notes / variant |
|---|---|---|
| [Element description] | [Component name] | [Variant or state needed] |
| [Element description] | [Component name] | — |
| [Element description] | ⚠️ No DS match — flag to DS Manager | [Description of what's needed] |
