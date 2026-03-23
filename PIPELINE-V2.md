# Pipeline v2 — Phase Reference
Code-first design pipeline. Code generates screens. Figma mirrors code.

---

## At a glance

```
Brief → IA + User Flow
           ↓ (human confirms flow)
    DS Sync: Code ↔ Storybook ↔ Figma tokens
           ↓ (DS ready)
    HTML/CSS screens on localhost
           ↓ (DS audit + visual review pass)
    Mirror to Figma → stakeholder review
           ↓ (feedback received)
    Update HTML/CSS → re-mirror → repeat until sign-off
           ↓ (human sign-off)
    Refactor → React components → PR
```

---

## Phase 0 — Brief Intake
**Owner**: BA Agent (PM orchestrates, Human input)
**Gate in**: brief.md exists
**Gate out**: user-flow.md confirmed by human
**Outputs**: problem-definition.md, ia.md, user-stories.md, user-flow.md
**Skills**: `brief-digest`

---

## Phase 1 — DS Sync
**Owner**: DS Manager + FE Developer
**Gate in**: user-flow.md CONFIRMED
**Gate out**: DS Manager reports "DS ready"
**What happens**:
- Read codebase tokens → diff against Figma variables
- Update Figma variables to match code (code wins)
- Generate/update Storybook stories
- Write updated ds-scan.md
**Outputs**: ds-scan.md updated, Storybook stories, Figma tokens synced
**Skills**: `code-to-storybook`, `figma-design-system` /scan

---

## Phase 2 — Screen Generation
**Owner**: UX Designer (DS Manager audits, UI Designer reviews)
**Gate in**: DS Manager "DS ready"
**Gate out**: DS audit passed + UI visual review passed
**What happens**:
- UX Agent generates HTML/CSS screens using Storybook components
- All values via CSS custom properties (tokens only)
- All states: default, loading, empty, error
- Serve on localhost
- DS Manager: token compliance audit
- UI Designer: visual review
**Outputs**: HTML/CSS screen files, localhost preview
**Skills**: Storybook component imports

---

## Phase 3 — Figma Mirror
**Owner**: UI Designer (PM shares link, Stakeholders review)
**Gate in**: Phase 2 complete
**Gate out**: Stakeholder feedback received
**What happens**:
- UI Agent reads HTML/CSS → recreates as Figma frames
- Frames named to match HTML files exactly
- Prototype connections per user-flow.md
- PM shares Figma link
- Stakeholders review + comment
**Outputs**: Figma frames (mirrored from code), stakeholder comments
**Skills**: `figma-mirror`

---

## Phase 4 — Iteration
**Owner**: BA → UX Designer → UI Designer (loop)
**Gate in**: Feedback received
**Gate out**: Human explicit sign-off
**What happens**:
- BA parses Figma comments → round-N.md
- UX Agent applies changes to HTML/CSS directly
- DS Manager re-audits
- UI Agent re-mirrors updated screens to Figma
- Human reviews + signs off OR requests another round
**Outputs**: Updated HTML/CSS, updated Figma frames, round-N.md
**Skills**: `feedback-parse`, `figma-design-system` /apply, `figma-mirror`
**Loop**: Increments N until sign-off

---

## Phase 5 — Handoff
**Owner**: FE Developer (PM reports, Dev team reviews)
**Gate in**: Human explicit sign-off
**Gate out**: PR opened
**What happens**:
- FE Developer refactors HTML/CSS → React components
- All CSS custom properties preserved
- Follows tech-stack.md conventions
- Self-review checklist
- Creates branch: design/{task}
- Opens PR
**Outputs**: React components, feature branch, PR
**Skills**: `design-to-code` (spec reference only)

---

## Two sync points

```
Phase 1: Code tokens → Figma variables (before generation)
Phase 3: HTML/CSS screens → Figma frames (after generation)
```

---

## Human touchpoints

| # | When | What |
|---|---|---|
| 1 | Phase 0 | Answer clarifying questions |
| 2 | Phase 0→1 | Confirm user flow |
| 3 | Phase 3 | Review Figma, leave comments |
| 4 | Phase 4 | Optional manual polish |
| 5 | Phase 4→5 | Sign off |
| 6 | Phase 5 | Dev team merges PR |
