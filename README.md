# AI Design Team

A multi-agent framework that runs the full design-to-development pipeline autonomously using Claude.

**Code is the source of truth. Figma is the review layer. Human involvement is intentional and minimal.**

---

## What is this?

AI Design Team is an orchestration framework that coordinates four AI agents — PM, UX, DS Manager, and FE Developer — to take a product brief from raw requirements all the way to a reviewed, published pull request.

It is built for product teams that want to move fast without sacrificing design consistency or stakeholder visibility.

```
Brief (PRD) → IA + User Flow → Design System Sync → React UI → Figma Review → PR
```

The agents use [Claude](https://anthropic.com) via the Anthropic SDK. The Figma MCP enables bidirectional sync between code and design without manual exports.

---

## Use cases

- **New features** — give the agents a brief, get back a reviewed, production-ready React component set and PR
- **Design system maintenance** — keep code tokens and Figma variables in sync automatically
- **Rapid prototyping** — spin up structured IA, user flows, and Figma frames from a rough idea in minutes
- **Feedback loops** — parse Figma comments into structured changes, apply them, and re-import — all without manual effort

---

## How it works

### The pipeline (5 steps)

| Step | What happens | Agent(s) |
|---|---|---|
| 1 | Parse brief → IA (screen map) + user flow | UX |
| 2 | Establish or sync design system (code ↔ Figma) | DS Manager |
| 3 | Generate React components from IA + DS tokens | UX + DS Manager |
| 4 | Import to Figma → collect feedback → update code → repeat | UX + DS Manager |
| 5 | Storybook stories → feature branch → PR | DS Manager + FE Developer |

### The agents

| Agent | Role |
|---|---|
| **PM** | Orchestrates all agents. Single point of contact with the human. Enforces step gates. |
| **UX** | Parses briefs, produces IA and user flows, generates React UI, imports to Figma, applies feedback. |
| **DS Manager** | Owns design system tokens in code and Figma. Audits token compliance. Generates Storybook stories. |
| **FE Developer** | Runs self-review checklist, implements dark/light theme + responsive patterns, creates branch and PR. |

### Human touchpoints (only 5)

1. Answer UX Agent's clarifying questions (Step 1)
2. Confirm IA and user flow (gates Step 2)
3. Confirm design system diff before changes apply (gates Step 3)
4. Review in Figma, leave comments (Step 4 loop)
5. Confirm all changes done → triggers publish (gates Step 5)

Everything else is automated.

---

## Requirements

- Node.js 18+
- An `ANTHROPIC_API_KEY` (get one at [console.anthropic.com](https://console.anthropic.com))
- **Figma MCP** — for design system sync and Figma import (see below)
- **GitHub MCP** — for PR creation in Step 5 (optional)

---

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/chowan2/ux-autopilot.git
cd ux-autopilot
npm install
```

### 2. Add your API key

```bash
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

### 3. Connect the Figma MCP

The pipeline uses the official Figma remote MCP for all Figma operations — both read and write. No local Figma Desktop required.

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Add this to your project's `CLAUDE.md` for correct asset handling:

```markdown
## Figma MCP server rules
- If the Figma MCP server returns a localhost source for an image or SVG, use that source directly
- DO NOT import new icon packages — all assets come from the Figma payload
- DO NOT use placeholders if a localhost source is provided
```

| Capability | Tool |
|---|---|
| Read designs / get context | `get_design_context`, `get_screenshot`, `get_variable_defs` |
| Write to canvas (nodes, variables, components) | `use_figma` |
| Search design system | `search_design_system` |
| Create new files | `create_new_file` |

> **Note:** `use_figma` (write to canvas) is free during beta. Full rate limits require a Dev or Full seat on Professional, Organization, or Enterprise plan. Starter plan is capped at 6 MCP tool calls/month.

### 4. Set up your first project

```bash
cp -r projects/_template projects/my-project
```

Fill in the project files:

| File | What to write |
|---|---|
| `project-overview.md` | What the product is, who it's for, core features |
| `persona.md` | Primary user persona |
| `ux-rules.md` | Visual and UX constraints (tone, layout rules, etc.) |
| `tech-stack.md` | Framework, component library, CSS approach |

### 5. Start a task

```bash
cp -r projects/my-project/tasks/_template projects/my-project/tasks/my-feature
```

Write your brief in `projects/my-project/tasks/my-feature/brief.md` — rough is fine. Then run:

```bash
npm start -- --project=my-project --task=my-feature
```

The pipeline auto-detects which step you're on from the task files and resumes from there.

---

## Project structure

```
ai-design-team/
├── agent.ts                    ← entry point — orchestrates the full pipeline
├── LOGIC.md                    ← framework rules (all agents follow this)
├── PIPELINE.md              ← step-by-step pipeline reference
│
├── lib/
│   ├── context.ts              ← reads/writes project files at runtime
│   ├── gates.ts                ← enforces step progression rules
│   └── human.ts                ← human-in-the-loop readline prompts
│
├── agents/                     ← system prompts for each agent (injected at runtime)
│   ├── pm.md
│   ├── ux.md
│   ├── ds-manager.md
│   └── fe-developer.md
│
├── skills/                     ← reusable how-to guides injected into agent prompts
│   ├── brief-digest/           ← Step 1: PRD → IA + user flow
│   ├── figma-design-system/    ← Steps 2, 4: DS scan, create, audit, sync
│   ├── figma-mirror/           ← Step 4: React UI → Figma frames
│   ├── feedback-parse/         ← Step 4: Figma comments → structured round-N.md
│   └── code-to-storybook/      ← Step 5: components → Storybook stories
│
└── projects/
    └── _template/              ← copy this to start a new project
        └── tasks/
            └── _template/      ← copy this to start a new task
```

---

## Tips

- **Add a `references/` folder** to your project with moodboard images, branding PDFs, or design language docs. Agents read these at session start.
- **The DS Manager owns token compliance** — if you hardcode a value in a component, it will flag it.
- **Step 4 is a loop** — you can go as many rounds as you need. The agents track round numbers and keep feedback structured.
- **brief.md can be rough** — the UX Agent asks clarifying questions before generating anything. You don't need a perfect PRD.

---

## Tech stack used in generated projects

The framework is stack-agnostic for project configuration, but the agents are pre-tuned for:

- **React + TypeScript** (`.tsx`)
- **Next.js** (App Router)
- **Tailwind CSS v4** or **CSS custom properties**
- **Framer Motion** (optional animations)
- **Storybook** (Step 5)

You can update `tech-stack.md` and `agents/fe-developer.md` to adapt to your own stack.

---

## License

MIT
