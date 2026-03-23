---
name: figma-design-system
description: >
  A full design workflow skill for working with any project's Figma design
  system. Handles auditing, token management, component creation, vibe design,
  wireframe polishing, full user flows, and applying feedback. Supports both
  plain language and slash commands. In the v2 code-first pipeline, this skill
  is used for: (1) scanning and syncing Figma tokens against the codebase in
  Phase 1, (2) auditing token compliance after screen generation in Phase 2,
  (3) recreating coded screens as Figma frames via the figma-mirror skill in
  Phase 3, and (4) applying iteration changes to Figma frames in Phase 4.
  Always auto-scans at session start. Requires Figma MCP connection.
compatibility: Requires Figma MCP connection.
metadata:
  author: AI Design Team
  version: 2.0.0
  category: design-system
  tags: [figma, design-system, tokens, components, ux, ui, v2]
user-invocable: true
---

# Figma Design System Skill

Project-agnostic skill for all Figma design system operations.
In the v2 pipeline, Figma is the communication layer — not the generation layer.
This skill reads from and writes to Figma, but screens are generated in code first.

---

## ⚠️ Mandatory: Auto-scan on session start

Before any other command, run Phase 0 — Foundation.
Check ds-scan.md timestamp. If stale (≥24h) or missing, run /scan.
Only after ds-scan.md is current can other commands proceed.

---

## Phase role in v2 pipeline

| Phase | Command | What it does |
|---|---|---|
| Phase 1 | `/scan` | Scan Figma → diff against codebase tokens → sync Figma variables |
| Phase 1 | `/audit` | Full token compliance check of existing DS components |
| Phase 2 | `/audit` | Token compliance check on generated HTML/CSS screens |
| Phase 3 | `/flow` | Used by figma-mirror skill to create Figma frames from code |
| Phase 4 | `/apply` | Apply structured iteration changes to existing Figma frames |
| Any | `/create` | Build new DS components when gaps are found |
| Any | `/style-guide` | Generate visual token reference |
| Any | `/vibe` | Explore visual directions (draft only, never auto-pushed) |
| Any | `/polish` | Apply DS styles to a wireframe or rough layout |

---

## Slash commands

| Command | Phase | What it does |
|---|---|---|
| `/scan` | Phase 0/1 | Scan Figma file → update ds-scan.md |
| `/audit` | Phase 1/2 | Token violations check + auto-fix |
| `/style-guide` | Phase 1 | Generate visual token reference |
| `/create` | Phase 1 | Build new token-compliant DS component |
| `/vibe` | Any | Explore 2–3 look-and-feel directions (draft only) |
| `/polish` | Phase 2 | Apply DS styles to rough layout |
| `/flow` | Phase 3 | Generate screen frames (used by figma-mirror) |
| `/apply` | Phase 4 | Apply feedback changes to Figma frames |

---

## v2 sync rule (Phase 1)

When DS Manager runs `/scan` in Phase 1, an additional step runs:

```
After scanning Figma:
1. Read codebase token file (e.g. tokens.css, design-tokens.json)
2. Diff Figma variable values against codebase token values
3. For each mismatch:
   a. If codebase is authoritative → update Figma variable to match code
   b. If Figma has a token code doesn't → flag as gap in ds-scan.md
4. Report diff to PM Agent before making any Figma changes
5. Wait for confirmation, then apply Figma variable updates
```

Codebase is always the authority in the v2 pipeline.
Figma variables sync TO match code — never the other way around.

---

## Ground rules (always apply)

- Never assume tokens — always read from ds-scan.md
- Vibe designs are drafts — never push to Figma without designer confirmation
- Always confirm before writing to Figma
- Codebase is the source of truth — Figma syncs to code, not vice versa
- If Figma MCP unavailable → ask for token file upload, work from that

---

## Phase reference

→ `phase-0-foundation.md` — Scan, store, change detection
→ `phase-1-understand.md` — `/audit`, `/style-guide`
→ `phase-2-create.md` — `/create`, `/vibe`, `/polish`
→ `phase-3-ship.md` — `/flow`, `/apply`
