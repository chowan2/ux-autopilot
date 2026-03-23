# Pipeline v3 — Phase Reference  
A code-first design pipeline where UI is generated from code, and Figma serves as the review layer.

---

## At a Glance

| Step | Description | Completion Criteria |
|------|------------|---------------------|
| **1 — PRD Analysis** | Convert PRD into IA (ASCII tree) and user flows (if needed) | User confirms |
| **2 — DS Establish / Sync** | Build or synchronize the Design System between code and Figma | User confirms diff |
| **3 — UI Generation** | Generate React components from the Design System | Automatic (audit passes) |
| **4 — Figma Review** | Sync DS → import to Figma → collect feedback → update code → re-sync → repeat | User confirms completion |
| **5 — Publish** | Export Storybook, push to Git, and open a PR | PR created |

---

## Step 1 — PRD Analysis

**Owner**: UX Researcher (PM orchestrates, with human input)  
**Input**: PRD document  
**Outputs**: `ia.md` (ASCII tree), `user-flow.md` (if applicable)  
**Completion**: User confirms IA and user flows  

### When both IA and user flows are required
- Features involving multi-step interactions or state transitions  
- Authenticated flows (e.g., login, onboarding, checkout)  
- Flows with branching user paths  

### When IA alone is sufficient
- Simple landing pages or marketing sites  
- Single-purpose pages without branching logic  
- Purely informational content  

---

## Step 2 — Design System Establish / Sync

**Owner**: DS Manager  
**Input**: Codebase + Figma file  
**Outputs**: Aligned Design System in both code and Figma  
**Completion**: User confirms the diff before any changes are applied to Figma  

### New project
- Build the Design System in code (tokens, base components)  
- Create corresponding variables and components in Figma  
- Generate `ds-scan.md`  

### Existing project
- Scan codebase tokens and compare with Figma variables  
- Code is the source of truth — update Figma to match code (never the reverse)  
- Present the diff to the user before applying changes  
- Update `ds-scan.md`  

---

## Step 3 — Frontend UI Generation

**Owner**: UX Designer (audited by DS Manager)  
**Input**: `ia.md`, `user-flow.md` (if applicable), `ds-scan.md`  
**Outputs**: React components and design tokens  
**Completion**: Automatic (all screens build and run without errors)  

### Process
1. Generate React components for all screens defined in `ia.md`  
2. Use only Design System tokens — no hardcoded values  
3. Support all states: default, loading, empty, and error  
4. If new components or tokens are required:  
   - DS Manager adds them to the codebase and logs them in `ds-scan.md`  
5. DS Manager runs a token audit and resolves any violations before proceeding  

---

## Step 4 — Figma Review & Iteration

**Owner**: UI Designer (UX Researcher consolidates feedback, UX Researcher implements changes)  
**Input**: React components from Step 3  
**Outputs**: Finalized frontend code and Figma design file  
**Completion**: User confirms all changes are complete  

### Process

**Each iteration**
1. [Auto DS sync] Sync Design System from code to Figma before import  
2. Import all UI screens into Figma as frames  
3. Users and stakeholders review and leave comments  
4. UX Researcher consolidates feedback into `feedback/round-N.md`  
5. UX Designer applies updates directly in the React codebase  
6. [Auto DS sync] Re-sync and re-import updated screens into Figma  
7. User reviews and either approves or requests another iteration  

### Auto DS sync rule
Before every Figma import (initial and subsequent):  
- Automatically sync all new or updated tokens and components from code to Figma  
- No user action required  

### Large structural changes
If an iteration introduces significant layout or component changes, notify the PM before implementation  

---

## Step 5 — Publish

**Owner**: FE Developer + DS Manager  
**Input**: Approved React components from Step 4  
**Outputs**: Storybook and Git repository updates  
**Completion**: Storybook published and PR opened  

### Process
1. DS Manager exports Storybook stories for all components  
2. FE Developer completes a self-review checklist  
3. FE Developer creates branch `design/{task}` and commits changes  
4. FE Developer opens a PR with screen-to-component mapping  
5. PM shares the PR link with the user  

---

## DS Sync Rule (Summary)

Design System sync is a background process, not a user-facing step.

| When | Action | User Action Required |
|------|--------|---------------------|
| Step 2 | Initial full sync with diff review | Yes — confirm diff |
| Step 3 | New tokens/components added during generation | No |
| Step 4 (before first import) | Sync all additions from Step 3 to Figma | No |
| Step 4 (before re-import) | Sync new tokens/components from iteration | No |

---
