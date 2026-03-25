# AI Design Team — Framework Logic v4
Version: 4.0.0
Pipeline: Code-first (React UI → Figma mirror)
Agents: PM · UX · DS Manager · FE Developer

Read this before reading any agent prompt or skill file.
All agents follow this logic. No exceptions.

---

## 1. Core Principle — Code is the Source of Truth

```
SOURCE A                           SOURCE B
Codebase + Design System  ⇄       Figma
(generates UI)                     (review layer)
```

**Code is where UI is built.** React components generated from the design system
are the primary output of Step 3.

**Figma is where stakeholders review.** After code is built, UI Agent imports
the pages into Figma. Figma reflects what was coded — not the other way around.

**DS sync always goes Code → Figma.** Before every Figma import, code tokens
and components are automatically synced to Figma. Never the reverse.

---

## 2. File Structure

```
ai-design-team/
├── LOGIC.md                          ← this file
├── PIPELINE-V2.md                    ← pipeline step reference
├── README.md                         ← repo entry point
│
├── skills/                           ← reusable, project-agnostic
│   ├── figma-design-system/          ← DS scan, audit, create, ship (Figma write)
│   ├── design-to-code/               ← Figma → code via get_design_context
│   ├── brief-digest/                 ← PRD → IA + user flow
│   ├── feedback-parse/               ← Figma comments → structured change list
│   ├── code-to-storybook/            ← codebase → Storybook stories
│   └── figma-mirror/                 ← React UI pages → Figma frames
│
├── agents/                           ← agent system prompts
│   ├── pm-agent.md
│   ├── ba-agent.md
│   ├── ds-manager-agent.md
│   ├── ux-designer-agent.md
│   ├── ui-designer-agent.md
│   └── fe-developer-agent.md
│
└── projects/
    ├── _template/
    │   ├── project-overview.md
    │   ├── persona.md
    │   ├── ux-rules.md
    │   ├── tech-stack.md
    │   ├── ds-scan.md
    │   └── tasks/
    │       └── _template/
    │           ├── prd.md
    │           ├── ia.md
    │           ├── user-flow.md
    │           └── feedback/
    └── {project}/
        ├── project-overview.md
        ├── persona.md
        ├── ux-rules.md
        ├── tech-stack.md
        ├── ds-scan.md
        └── tasks/
            └── {task}/
                ├── prd.md
                ├── ia.md
                ├── user-flow.md        ← optional (see Step 1)
                └── feedback/
                    └── round-N.md
```

### File ownership

| File | Written by | Read by | Frequency |
|---|---|---|---|
| `project-overview.md` | Human / UX Researcher | All agents | Every session |
| `persona.md` | UX Researcher | UX Researcher, UX, PM | Every session |
| `ux-rules.md` | Human + UX Agent | UX, UI, DS Manager | Every session |
| `tech-stack.md` | Human | FE Developer, DS Manager | Steps 2, 5 |
| `ds-scan.md` | DS Manager (auto) | UX, UI, DS Manager, FE | Every session |
| `prd.md` | Human | UX Researcher | Step 1 |
| `ia.md` | UX Researcher | UX Designer | Step 3 input |
| `user-flow.md` | UX Researcher | UX, FE, PM | Step 3 input (if exists) |
| `feedback/round-N.md` | UX Researcher | UX, UI, PM | Step 4 |

---

## 3. Session Lifecycle — Every Session

Run this sequence at the start of every session, regardless of step.

```
1. PM Agent identifies: project + task
2. PM Agent loads project layer:
   → project-overview.md
   → persona.md
   → ux-rules.md
   → ds-scan.md
3. DS Manager checks ds-scan.md freshness:
   → < 24h: load cached, skip rescan
   → ≥ 24h or missing: run code scan + figma-design-system /scan
   → write updated ds-scan.md
   → report "DS ready" to PM
4. PM Agent determines current step from task files:
   → prd.md exists but ia.md missing → Step 1
   → ia.md exists, user-flow.md DRAFT → Step 1 not complete
   → ia.md confirmed → Step 2/3 available
   → React components exist, no Figma frames → Step 4
   → feedback/round-N.md exists → Step 4 active
   → user confirms all done → Step 5
5. PM Agent reports status + asks what to work on (or proceeds if clear)
```

---

## 4. Step Progression Rules

PM Agent enforces all progression rules. No agent bypasses them.

| Transition | Condition | What PM says to human |
|---|---|---|
| Step 1 → 2 | IA confirmed + user flow confirmed (if needed) | "Can you confirm the IA and user flow?" |
| Step 2 → 3 | User confirms DS diff | "Here's what changed in the DS — does this look right?" |
| Step 3 → 4 | DS audit passes (auto) | "UI is generated — importing to Figma for your review" |
| Step 4 loop | Changes applied, re-imported to Figma | "Updated. Please review and let me know if there's anything else." |
| Step 4 → 5 | User confirms all changes done | "Are you happy with all the changes? I'll publish once you confirm." |
| Step 5 → done | PR opened + Storybook published | "All done — here's the PR link for your dev team." |

---

## 5. Pipeline Steps

### Step 1 — PRD Analysis
**Agents**: PM, UX
**Skill**: `brief-digest`
**Output**: `ia.md` (ascii tree), `user-flow.md` (if needed)
**Completion**: Human confirms IA and user flow

**User flow decision rule:**
- Multi-step interactions / state transitions / branching paths → user flow required
- Landing pages / single-purpose / informational → IA only

### Step 2 — Design System Establish / Sync
**Agents**: DS Manager, PM
**Skills**: `figma-design-system` (/scan, /create, /audit)
**Logic**:
```
New project:
  1. Build token file and base components in codebase
  2. Create matching Figma variables and components
  3. Write ds-scan.md

Existing project:
  1. Scan codebase tokens
  2. Diff: code tokens vs Figma variables
  3. Present diff to user before applying any changes
  4. On user confirmation: sync Figma to match code (code wins)
  5. Update ds-scan.md
```
**Output**: Code DS + Figma DS (aligned), `ds-scan.md`
**Completion**: User confirms diff and changes are applied

### Step 3 — Frontend UI Generation
**Agents**: UX, DS Manager, PM
**Skills**: `figma-design-system` (/audit)
**Logic**:
```
1. UX reads ia.md + user-flow.md (if exists) + ds-scan.md
2. For each screen in ia.md: generate React component
3. All values via DS tokens — zero hardcoded values
4. All states: default, loading, empty, error
5. If new tokens needed: DS Manager adds + updates ds-scan.md
6. DS Manager runs token audit — fix any violations
```
**Output**: React components + Design Tokens
**Completion**: Auto (audit passes, screens run)

### Step 4 — Figma Review & Iterate
**Agents**: UX, DS Manager, PM
**Skills**: `figma-mirror`, `figma-design-system` (/sync), `feedback-parse`
**Logic**:
```
Round start (and each iteration):
  1. [Auto DS sync] DS Manager: Code DS → Figma DS (silent)
  2. UX imports all pages to Figma as frames
  3. User + stakeholders review and leave comments
  4. UX parses comments → writes feedback/round-N.md
  5. UX applies all changes to React code
  6. [Auto DS sync] DS Manager: Code DS → Figma DS (silent)
  7. UX re-imports updated pages to Figma
  8. User reviews → confirms or requests another round
```
**Auto DS sync rule**: Runs automatically before every Figma import. No user action needed.
**Output**: Confirmed frontend code + Figma design file
**Completion**: User confirms all changes done

### Step 5 — Publish
**Agents**: FE Developer, DS Manager, PM
**Skills**: `code-to-storybook`
**Logic**:
```
1. DS Manager generates Storybook stories for all components
2. FE Developer runs self-review checklist
3. FE Developer creates branch: design/{task}
4. FE Developer commits + opens PR
5. PM shares PR link with user
```
**Output**: Storybook, Git branch, PR

---

## 6. Skill-to-Step Mapping

| Skill | Step used | Direction | Agent |
|---|---|---|---|
| `brief-digest` | Step 1 | — | UX |
| `figma-design-system` /scan | Step 2, 4 | Figma read | DS Manager |
| `figma-design-system` /create | Step 2 | Figma write | DS Manager |
| `figma-design-system` /audit | Step 2, 3, 4 | Check compliance | DS Manager |
| `figma-design-system` /sync | Step 4 (auto) | Code → Figma | DS Manager |
| `figma-mirror` | Step 4 | Code → Figma frames | UX |
| `feedback-parse` | Step 4 | Figma comments → brief | UX |
| `code-to-storybook` | Step 5 | Code → Storybook | DS Manager |
| `design-to-code` | Step 5 | Figma → code (read specs) | FE Developer |

---

## 7. Agent Context Rules

Context is injected by agent.ts at runtime — agents do not load files themselves.

### All agents (always injected)
- projects/{project}/project-overview.md
- projects/{project}/persona.md
- projects/{project}/ux-rules.md
- projects/{project}/ds-scan.md

### Step-specific additions

| Agent | Additional context | When |
|---|---|---|
| UX | `prd.md` | Step 1 |
| UX | `ia.md`, `user-flow.md`, `feedback/round-N.md` | Steps 3, 4 |
| UX Designer | `ia.md`, `user-flow.md` (if exists) | Step 3 |
| UX Designer | `feedback/round-N.md` | Step 4 |
| UI Designer | Figma frames (via MCP) | Step 4 |
| FE Developer | `tech-stack.md` | Step 5 |
| DS Manager | Codebase tokens (via code scan) | Step 2 |

---

## 8. Human Touchpoints

| # | When | What human does | PM waits for |
|---|---|---|---|
| 1 | Step 1 | Answer UX Researcher's clarifying questions | All blocking questions answered |
| 2 | Step 1 → 2 | Confirm IA and user flow | "confirmed" |
| 3 | Step 2 | Confirm DS diff | "looks good" / "approved" |
| 4 | Step 4 | Review Figma pages, leave comments | Feedback ready signal |
| 5 | Step 4 → 5 | Confirm all changes done | "all done" / "publish it" |
| 6 | Step 5 | Dev team reviews PR | PR merged or commented |

---

## 9. DS Sync Rule

DS sync is a background action. It runs automatically before every Figma import.
Direction is always Code → Figma. Never Figma → Code.

| When | Triggered by | User confirmation needed? |
|---|---|---|
| Step 2 (initial) | PM / DS Manager | Yes — user must confirm diff |
| Step 3 (new tokens during generation) | DS Manager | No |
| Step 4 (before first Figma import) | UI Designer trigger | No |
| Step 4 (before re-import after changes) | UI Designer trigger | No |

---

## 10. Iteration Loop

```
Step 3: React components built
    ↓
DS Manager: token audit passes
    ↓
[Auto DS sync]
    ↓
UI Designer: imports pages to Figma
    ↓
User + stakeholders: review in Figma → leave comments
    ↓
Step 4: UX Researcher parses comments → round-N.md
    ↓
UX Designer: updates React components directly
    ↓
[Auto DS sync]
    ↓
UI Designer: re-imports updated pages to Figma
    ↓
User: approves OR requests another round
    ↓ (another round)
    └── Loop (increment N, back to review)
    ↓ (approved)
Step 5: Publish Storybook + open PR
```

---

## 11. New Project Onboarding

```
1. cp -r projects/_template projects/{project}
2. Fill in: project-overview.md, persona.md, ux-rules.md, tech-stack.md
3. Connect Figma file (get file key)
4. Start first task: cp -r projects/{project}/tasks/_template projects/{project}/tasks/{task}
5. Write prd.md → start Step 1
```

---

## 12. New Task Onboarding

```
1. cp -r projects/{project}/tasks/_template projects/{project}/tasks/{task}
2. Write prd.md (human or PM Agent from dictation)
3. PM Agent starts Step 1 → delegates to UX Researcher
4. UX Researcher runs brief-digest → outputs ia.md + user-flow.md (if needed)
5. Human confirms → Step 2 unlocked
```

Project-layer files never change when a new task starts.
Only task-layer files are created and modified.

---

## 13. Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Project folder | kebab-case | `anichess` |
| Task folder | kebab-case | `gambit` |
| KB files | kebab-case.md | `project-overview.md` |
| React component files | PascalCase.tsx | `StakeSelection.tsx` |
| Figma frames | Task / Screen Name | `Gambit / Stake Selection` |
| Feedback rounds | round-N.md | `round-1.md` |
| Git branches | design/{task} | `design/gambit` |
| PR title | [Design] Task: summary | `[Design] Gambit: stake selection flow` |
| Storybook stories | ComponentName.stories.tsx | `StakeSelector.stories.tsx` |

---

## 14. Mid-Session File Update Rule

**Standing instruction — applies to all agents in all sessions.**

When the user provides new information about the project mid-session — including product requirements, brand decisions, tech stack details, audience changes, design direction, or scope updates — immediately update the relevant project `.md` files before continuing.

```
On receiving new project info:
  1. Identify which file(s) are affected:
     → Product/audience/scope → project-overview.md
     → Brand/visual rules → ux-rules.md
     → Tech decisions → tech-stack.md
     → Token/component changes → ds-scan.md
     → New screen or layout → tasks/{task}/ia.md or layouts/
  2. Write the update immediately (do not defer to end of session)
  3. Continue with the user's request
```

Do not wait until "end of session." Update files as you learn.

---

## 15. What This Framework Does Not Handle

- Copywriting or content strategy
- Brand strategy or visual identity creation
- Backend / API / smart contract development
- Stakeholder presentation decks
- NFT or blockchain mechanics design
- Figma file page organisation (DS Manager manages components only)
