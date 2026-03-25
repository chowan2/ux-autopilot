# AI Design Team — v4

A multi-agent framework that runs the full design-to-development pipeline autonomously.
Code is the source of truth. Figma is the review layer. Human involvement is intentional and minimal.

---

## How it works

```
Codebase + Design System  ⇄  Figma
(generates React UI)          (stakeholder review)
```

**Five steps:**

| Step | What happens | Agent |
|---|---|---|
| 1 | PRD → IA (screen map) + user flow | UX |
| 2 | Design System establish / sync: code ↔ Figma tokens aligned | DS Manager |
| 3 | React component generation from IA + DS tokens | UX + DS Manager |
| 4 | Figma import → stakeholder review → feedback → update code → repeat | UX + DS Manager |
| 5 | Storybook stories → feature branch → PR | DS Manager + FE Developer |

**Four agents:**

| Agent | Role | Active steps |
|---|---|---|
| PM | Orchestrates all agents. Single human contact point. Enforces step gates. | All |
| UX | PRD analysis, IA, React UI generation, Figma import, feedback application. | 1, 3, 4 |
| DS Manager | Design system tokens, Figma sync, token audit, Storybook. | 2, 3, 4, 5 |
| FE Developer | Self-review checklist, git branch, PR. Dark/light theme + responsive compliance. | 5 only |

---

## What's new in v4

- **Mid-session file sync** — agents update project `.md` files immediately when new requirements arrive, no manual tracking needed
- **Dark / light theme** — FE Developer knows the full ThemeProvider pattern, CSS variable structure, and light mode palette rules
- **Responsive without Tailwind** — JS `isMobile` pattern baked into FE Developer agent (Tailwind v4 responsive classes unreliable)
- **Branding context** — projects can include a `references/` folder with moodboard images and design language docs; agents read these at session start
- **Auto-update rule** — `LOGIC.md` Section 14: agents update relevant `.md` files the moment new project info is received

---

## Repo structure

```
ai-design-team/
├── agent.ts                    ← entry point — runs the full pipeline
├── LOGIC.md                    ← framework rules, all agents follow this
├── PIPELINE-V4.md              ← step-by-step pipeline reference
│
├── lib/
│   ├── context.ts              ← read/write project files at runtime
│   ├── gates.ts                ← step progression enforcement
│   └── human.ts                ← human-in-the-loop readline touchpoints
│
├── agents/                     ← 4 system prompts (injected at runtime)
│   ├── pm.md
│   ├── ux.md
│   ├── ds-manager.md
│   └── fe-developer.md         ← v4.1.0: theme + responsive patterns added
│
├── skills/                     ← how-to guides injected into agent prompts
│   ├── brief-digest/           ← Step 1: PRD → IA + user flow
│   ├── figma-design-system/    ← Step 2, 4: DS scan, audit, sync
│   ├── figma-mirror/           ← Step 4: React → Figma frames
│   ├── feedback-parse/         ← Step 4: Figma comments → round-N.md
│   └── code-to-storybook/      ← Step 5: components → Storybook stories
│
└── projects/
    ├── _template/              ← copy to start a new project
    │   └── tasks/_template/    ← copy to start a new task
    ├── anichess/               ← live project
    └── animoca-minds-web/      ← live project (landing page, Step 3 active)
        ├── references/         ← branding PDF, design language, moodboard images
        └── tasks/landing-page/
            └── layouts/        ← v1 dark editorial + v2 bold blocks
```

---

## Getting started

```bash
cp .env.example .env
# Add your ANTHROPIC_API_KEY

npm install
npm start -- --project=animoca-minds-web --task=landing-page
```

The SDK auto-detects which step you're on from the task files and resumes from there.

---

## Starting a new project

```bash
cp -r projects/_template projects/{your-project}
# Fill in: project-overview.md, persona.md, ux-rules.md, tech-stack.md
# Optional: add references/ folder with branding assets
```

## Starting a new task

```bash
cp -r projects/{project}/tasks/_template projects/{project}/tasks/{task}
# Write brief.md (the PRD)
npm start -- --project={project} --task={task}
```

---

## Human touchpoints (only 5)

1. Answer UX Agent's clarifying questions (Step 1)
2. Confirm IA and user flow (gates Step 2)
3. Confirm DS diff before it's applied (gates Step 3)
4. Review in Figma, leave comments (Step 4 loop)
5. Confirm all changes done → triggers publish (gates Step 5)

---

## Requirements

- Node.js 18+
- `ANTHROPIC_API_KEY` in `.env`
- Figma MCP connected (for DS sync + Figma import)
- GitHub MCP connected (for PR creation in Step 5)

---

## Current projects

| Project | Status | Active task |
|---|---|---|
| anichess | 🟡 Step 1 complete | gambit |
| animoca-minds-web | 🟡 Step 3 active | landing-page |
