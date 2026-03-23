# AI Design Team — Framework Logic v2
Version: 2.0.0
Pipeline: Code-first (HTML/CSS → Figma mirror)

Read this before reading any agent prompt or skill file.
All agents follow this logic. No exceptions.

---

## 1. Core Principle — Two Sources of Truth

```
SOURCE A                           SOURCE B
Codebase + Storybook      ⇄       Figma Design System
(generates screens)               (stakeholder review)
```

**Code is where screens are built.** HTML/CSS generated from real Storybook
components is the primary output of Phase 2.

**Figma is where stakeholders review.** After code is built, UI Agent mirrors
the screens into Figma. Figma reflects what was coded — not the other way around.

**DS Manager keeps both in sync.** At Phase 1, tokens and components are
reconciled across codebase, Storybook, and Figma before any generation begins.

---

## 2. File Structure

```
ai-design-team/
├── LOGIC.md                          ← this file
├── PIPELINE-V2.md                    ← pipeline phase reference
├── README.md                         ← repo entry point
│
├── skills/                           ← reusable, project-agnostic
│   ├── figma-design-system/          ← DS scan, audit, create, ship (Figma write)
│   ├── design-to-code/               ← Figma → code via get_design_context
│   ├── brief-digest/                 ← brief → IA + user stories + user flow
│   ├── feedback-parse/               ← Figma comments → structured iteration brief
│   ├── code-to-storybook/            ← codebase → Storybook stories
│   └── figma-mirror/                 ← HTML/CSS screens → Figma frames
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
    │           ├── brief.md
    │           ├── problem-definition.md
    │           ├── ia.md
    │           ├── user-stories.md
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
                ├── brief.md
                ├── problem-definition.md
                ├── ia.md
                ├── user-stories.md
                ├── user-flow.md
                └── feedback/
                    └── round-N.md
```

### File ownership

| File | Written by | Read by | Frequency |
|---|---|---|---|
| `project-overview.md` | Human / BA Agent | All agents | Every session |
| `persona.md` | BA Agent | BA, UX, PM | Every session |
| `ux-rules.md` | Human + UX Agent | UX, UI, DS Manager | Every session |
| `tech-stack.md` | Human | FE Developer | Phase 5 |
| `ds-scan.md` | DS Manager (auto) | UX, UI, DS Manager, FE | Every session |
| `brief.md` | Human | BA Agent | Phase 0 |
| `problem-definition.md` | BA Agent | PM, UX, BA | Phase 0 output |
| `ia.md` | BA Agent | UX Designer | Phase 2 input |
| `user-stories.md` | BA Agent | UX Designer | Phase 2 input |
| `user-flow.md` | BA Agent | UX, FE, PM | Gates Phase 1 |
| `feedback/round-N.md` | BA Agent | UX, UI, PM | Phase 4 |

---

## 3. Session Lifecycle — Every Session

Run this sequence at the start of every session, regardless of phase.

```
1. PM Agent identifies: project + task
2. PM Agent loads project layer:
   → project-overview.md
   → persona.md
   → ux-rules.md
   → ds-scan.md
3. DS Manager checks ds-scan.md freshness:
   → < 24h: load cached, skip rescan
   → ≥ 24h or missing: run code-to-storybook + figma-design-system /scan
   → write updated ds-scan.md
   → report "DS ready" to PM
4. PM Agent determines current phase from task files:
   → brief.md exists but problem-definition.md missing → Phase 0
   → user-flow.md DRAFT → Phase 0 not complete, gate Phase 1
   → user-flow.md CONFIRMED → Phase 1+ available
   → feedback/round-N.md exists → Phase 4 active
   → human sign-off recorded → Phase 5 available
5. PM Agent reports status + asks what to work on (or proceeds if clear)
```

---

## 4. Phase Gates

PM Agent enforces all gates. No agent bypasses them.

| Gate | Condition | Blocked action |
|---|---|---|
| Phase 0 → Phase 1 | `user-flow.md` confirmed by human | DS sync cannot start |
| Phase 1 → Phase 2 | DS Manager reports "DS ready" | Screen generation cannot start |
| Phase 2 → Phase 3 | UX screens built + DS audit passed + UI visual review passed | Figma mirror cannot start |
| Phase 3 → Phase 4 | Stakeholder feedback received | Iteration cannot start |
| Phase 4 → Phase 4 | Human not signed off | Loop back to Phase 3 |
| Phase 4 → Phase 5 | Human explicitly signs off | Code refactor cannot start |
| Phase 5 → done | PR opened | Session closes |

---

## 5. Pipeline Phases

### Phase 0 — Brief Intake & Discovery
**Agents**: PM, BA, Human
**Skill**: `brief-digest`
**Output**: problem-definition.md, ia.md, user-stories.md, user-flow.md (DRAFT)
**Gate to next**: human confirms user-flow.md

### Phase 1 — DS Sync (Code ↔ Storybook ↔ Figma)
**Agents**: DS Manager, FE Developer, PM
**Skills**: `code-to-storybook`, `figma-design-system` (/scan, /audit)
**Logic**:
```
1. DS Manager reads codebase → extracts tokens + components
2. FE Developer generates/updates Storybook stories from real components
3. DS Manager runs Figma /scan → diffs against codebase tokens
4. DS Manager syncs Figma variable values to match codebase
5. DS Manager writes updated ds-scan.md
6. Reports: "DS ready — code, Storybook, Figma aligned"
```
**Output**: Updated ds-scan.md, Storybook stories, Figma tokens synced
**Gate to next**: DS Manager confirms "DS ready"

### Phase 2 — Screen Generation (HTML/CSS → Localhost)
**Agents**: UX Designer, UI Designer, DS Manager, PM
**Skills**: `code-to-storybook` (read), `figma-design-system` (/audit)
**Logic**:
```
1. UX Designer reads ia.md + user-stories.md + ds-scan.md
2. For each screen: generate HTML/CSS using Storybook component imports
3. All tokens via CSS custom properties — zero hardcoded values
4. All states: default, loading, empty, error
5. Serve on localhost for visual review
6. DS Manager audits token compliance
7. UI Designer does visual review on localhost
8. Iterate until audit passes + visual review passes
```
**Output**: HTML/CSS screens on localhost, all states covered
**Gate to next**: DS audit passed + UI visual review passed

### Phase 3 — Figma Mirror → Stakeholder Review
**Agents**: UI Designer, DS Manager, PM, Stakeholders
**Skills**: `figma-mirror`, `figma-design-system` (/flow, /polish)
**Logic**:
```
1. UI Designer reads built HTML/CSS screens
2. For each screen: recreate as Figma frame using DS components
   (uses figma-mirror skill — NOT design-to-code, direction is reversed)
3. Figma frames named to match HTML screen names exactly
4. PM shares Figma link with stakeholders
5. Stakeholders review + leave structured comments
```
**Output**: Figma frames mirrored from code, stakeholder feedback
**Gate to next**: Feedback received and structured

### Phase 4 — Iteration (Feedback → Code → Re-mirror)
**Agents**: BA, UX Designer, UI Designer, DS Manager, PM, Human Designer
**Skills**: `feedback-parse`, `figma-design-system` (/apply), `figma-mirror`
**Logic**:
```
1. BA reads Figma comments → writes feedback/round-N.md
2. UX Designer applies changes directly to HTML/CSS (no Figma-to-code)
3. DS Manager re-audits token compliance
4. UI Designer re-mirrors updated screens to Figma
5. Human designer does manual polish if needed
6. PM asks human: sign off or another round?
7. If another round → loop to Phase 3
8. If sign-off → proceed to Phase 5
```
**Loop termination**: Human explicit sign-off only
**Gate to next**: Human explicit sign-off

### Phase 5 — Refactor → PR → Handoff
**Agents**: FE Developer, PM, Dev team
**Skills**: `design-to-code` (for spec reference), `figma-design-system` (read)
**Logic**:
```
1. FE Developer reads confirmed HTML/CSS screens
2. Refactors into React components per tech-stack.md conventions
3. Maps all CSS custom properties → proper token imports
4. Runs self-review checklist
5. Creates branch: design/{task}
6. Commits + opens PR with screen → component mapping
7. PM shares PR link, closes session
```
**Output**: React components, feature branch, PR
**Note**: design-to-code skill used here only for reading Figma DS component
specs if exact measurements are needed — not for generating screens

---

## 6. Skill-to-Phase Mapping

| Skill | Phase used | Direction | Agent |
|---|---|---|---|
| `brief-digest` | Phase 0 | — | BA |
| `code-to-storybook` | Phase 1 + Phase 2 | Code → Storybook | DS Manager, FE |
| `figma-design-system` /scan | Phase 1 | Figma → ds-scan.md | DS Manager |
| `figma-design-system` /audit | Phase 1, 2, 4 | Figma check | DS Manager |
| `figma-design-system` /create | Phase 1 | Figma write | DS Manager |
| `design-to-code` | Phase 1, 5 | Figma → code (read specs) | DS Manager, FE |
| `figma-mirror` | Phase 3, 4 | Code → Figma frames | UI Designer |
| `figma-design-system` /apply | Phase 4 | Figma write | UX Designer |
| `feedback-parse` | Phase 4 | Figma comments → brief | BA |

---

## 7. Agent Reading Rules

Every agent loads files in this order at session start:

### All agents (always)
```
1. LOGIC.md
2. projects/{project}/project-overview.md
3. projects/{project}/persona.md
4. projects/{project}/ux-rules.md
5. projects/{project}/ds-scan.md
```

### Phase-specific additions

| Agent | Additional files | When |
|---|---|---|
| BA | brief.md | Phase 0 |
| BA | ia.md, user-flow.md, feedback/ | Phase 4 |
| UX Designer | ia.md, user-stories.md, user-flow.md | Phase 2 |
| UX Designer | feedback/round-N.md | Phase 4 |
| UI Designer | Figma frames (via MCP) | Phase 3, 4 |
| FE Developer | tech-stack.md | Phase 5 |
| DS Manager | codebase tokens (via code scan) | Phase 1 |

---

## 8. Human Touchpoints

| # | When | What human does | PM waits for |
|---|---|---|---|
| 1 | Phase 0 | Answer BA's clarifying questions | All blocking questions answered |
| 2 | Phase 0 → 1 | Confirm user-flow.md | "flow confirmed" |
| 3 | Phase 3 | Review Figma screens, leave comments | Feedback ready signal |
| 4 | Phase 4 | Manual Figma polish (optional) | "ready for re-mirror" |
| 5 | Phase 4 → 5 | Sign off on screens | "sign off" |
| 6 | Phase 5 | Dev team reviews PR | PR merged or commented |

---

## 9. Iteration Loop

```
Phase 2: HTML/CSS screens built
    ↓
DS Manager: token audit passes
    ↓
UI Designer: visual review passes
    ↓
UI Designer: mirrors screens to Figma
    ↓
Stakeholders: review in Figma → leave comments
    ↓
Phase 4: BA parses comments → round-N.md
    ↓
UX Designer: updates HTML/CSS directly
    ↓
DS Manager: re-audits
    ↓
UI Designer: re-mirrors to Figma
    ↓
Human: approves OR requests another round
    ↓ (another round)
    └── Loop (increment N, back to stakeholder review)
    ↓ (approved)
Phase 5: FE refactors → PR
```

---

## 10. New Project Onboarding

```
1. cp -r projects/_template projects/{project}
2. Fill in: project-overview.md, persona.md, ux-rules.md, tech-stack.md
3. Connect Figma file (get file key)
4. DS Manager runs Phase 1: code scan + Storybook + Figma sync
5. ds-scan.md auto-generated
6. Start first task: cp -r projects/{project}/tasks/_template projects/{project}/tasks/{task}
7. Write brief.md → start Phase 0
```

---

## 11. New Task Onboarding

```
1. cp -r projects/{project}/tasks/_template projects/{project}/tasks/{task}
2. Write brief.md (human or PM Agent from dictation)
3. PM Agent starts Phase 0 → delegates to BA Agent
4. BA runs brief-digest → outputs Phase 0 files
5. Human confirms user-flow.md → Phase 1 unlocked
```

Project-layer files never change when a new task starts.
Only task-layer files are created and modified.

---

## 12. Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Project folder | kebab-case | `anichess` |
| Task folder | kebab-case | `gambit` |
| KB files | kebab-case.md | `project-overview.md` |
| HTML screen files | kebab-case.html | `stake-selection.html` |
| Figma frames | Task / Screen Name | `Gambit / Stake Selection` |
| Feedback rounds | round-N.md | `round-1.md` |
| Git branches | design/{task} | `design/gambit` |
| PR title | [Design] Task: summary | `[Design] Gambit: stake selection flow` |
| Storybook stories | ComponentName.stories.tsx | `StakeSelector.stories.tsx` |

---

## 13. What This Framework Does Not Handle

- Copywriting or content strategy
- Brand strategy or visual identity creation
- Backend / API / smart contract development
- Stakeholder presentation decks
- NFT or blockchain mechanics design
- Figma file page organisation (DS Manager manages components only)
