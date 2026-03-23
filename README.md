# AI Design Team

A reusable multi-agent framework that runs the full design-to-development
pipeline autonomously. Code is the source of truth. Figma is the
communication and feedback layer. Human involvement is intentional and minimal.

---

## How it works

**Two sources of truth kept in sync:**

```
Codebase + Storybook  ⇄  Figma Design System
(generates screens)       (stakeholder review)
```

**Six phases:**

| Phase | What happens | Lane |
|---|---|---|
| 0 | Brief intake → problem definition → IA → user flow | Discovery |
| 1 | DS sync: codebase ↔ Storybook ↔ Figma tokens aligned | Sync |
| 2 | Screen generation as HTML/CSS → localhost preview | Code |
| 3 | Figma mirror: UI Agent recreates screens in Figma → stakeholder review | Figma |
| 4 | Feedback → update front-end directly → re-mirror → loop until sign-off | Iteration |
| 5 | Refactor HTML/CSS → React components → feature branch → PR | Handoff |

**Six agents:**

| Agent | Role |
|---|---|
| PM | Orchestrates all agents. Single human contact point. Enforces phase gates. |
| BA | Digests briefs, defines problems, structures feedback into iteration briefs. |
| DS Manager | Keeps codebase tokens, Storybook, and Figma DS in sync. Token compliance gatekeeper. |
| UX Designer | Generates HTML/CSS screens from Storybook components. Applies iteration changes. |
| UI Designer | Visual review on localhost. Mirrors built screens into Figma for stakeholder review. |
| FE Developer | Refactors final HTML/CSS into React components. Opens feature branch PR. |

---

## Repo structure

```
ai-design-team/
├── LOGIC.md                        ← read this first — full framework logic
├── PIPELINE-V2.md                  ← v2 pipeline reference (code-first)
│
├── skills/
│   ├── figma-design-system/        ← ✅ DS scan, audit, create, ship
│   ├── design-to-code/             ← ✅ Figma → code (Figma MCP)
│   ├── brief-digest/               ← Phase 0 — brief → IA + user stories
│   ├── feedback-parse/             ← Phase 4 — Figma comments → iteration brief
│   ├── code-to-storybook/          ← Phase 1 — codebase → Storybook stories
│   └── figma-mirror/               ← Phase 3 — HTML/CSS screens → Figma frames
│
├── agents/
│   ├── pm-agent.md
│   ├── ba-agent.md
│   ├── ds-manager-agent.md
│   ├── ux-designer-agent.md
│   ├── ui-designer-agent.md
│   └── fe-developer-agent.md
│
└── projects/
    ├── _template/                  ← copy to start any new project
    │   └── tasks/_template/        ← copy to start any new task
    └── anichess/                   ← first real project
        └── tasks/
            └── gambit/             ← first task — Phase 0 complete
```

---

## Starting a new project

```bash
cp -r projects/_template projects/{your-project}
# Fill in: project-overview.md, persona.md, ux-rules.md, tech-stack.md
# Connect Figma → DS Manager auto-generates ds-scan.md
# Then start your first task
```

## Starting a new task

```bash
cp -r projects/{project}/tasks/_template projects/{project}/tasks/{task}
# Write brief.md
# Tell PM Agent: "Start brief intake for {project} / {task}"
```

---

## Human touchpoints (only 5)

1. Answer BA's clarifying questions (Phase 0)
2. Confirm user flow (gates Phase 1)
3. Review screens in Figma, leave comments (Phase 3)
4. Manual designer polish (Phase 4)
5. Dev team PR review (Phase 5)

---

## Requirements

- Claude with Figma MCP connected
- GitHub MCP connected (Phase 5)
- Figma file with design system (tokens + components)
- React/Next.js codebase with existing components

---

## Current projects

| Project | Status | Active task |
|---|---|---|
| anichess | 🟡 Phase 0 complete | gambit |
