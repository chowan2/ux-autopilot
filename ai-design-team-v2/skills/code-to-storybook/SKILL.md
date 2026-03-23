---
name: code-to-storybook
description: >
  Reads a React codebase and generates or updates Storybook stories for
  existing components. Use when starting Phase 1 of the AI Design Team
  pipeline, when DS Manager needs to inventory real components before screen
  generation, when a new component has been added to the codebase and needs
  a story, or when a user asks to "set up Storybook", "generate stories",
  "document components", or "build the component library". Also used by
  UX Designer Agent in Phase 2 to understand which Storybook components are
  available before generating HTML/CSS screens.
metadata:
  author: AI Design Team
  version: 1.0.0
  category: design-system
  tags: [storybook, components, react, tokens, phase-1]
user-invocable: true
---

# Code to Storybook Skill

Reads the project codebase and generates Storybook stories that document
real components with real token usage. This is the bridge between the
codebase and the screen generation phase — UX Agent reads Storybook to
understand what components exist before generating any screens.

Always reads `tech-stack.md` and `ds-scan.md` before scanning the codebase.
Never invents components or tokens — only documents what exists.

---

## Before You Start

Read these files first:

```
1. projects/{project}/tech-stack.md     ← framework, file structure, conventions
2. projects/{project}/ds-scan.md        ← known tokens and components
```

Then scan the codebase component directory (from tech-stack.md file structure).

---

## Step 1 — Inventory Existing Components

Scan `src/components/` (or equivalent from tech-stack.md):

For each component file, extract:
- Component name
- Props interface (TypeScript types)
- Available variants / states (from props or existing usage)
- Token usage (CSS custom properties used in the component)
- Dependencies (other components it imports)

Build a component inventory:

```markdown
## Component Inventory
| Component | File | Props | Variants | Tokens used |
|---|---|---|---|---|
| Button | common/Button.tsx | label, variant, size, disabled | primary/secondary, sm/md/lg | --color-brand-picton-blue, --spacing-16 |
```

Report inventory to DS Manager before generating stories.

---

## Step 2 — Diff Against ds-scan.md

Compare component inventory against ds-scan.md:

```
For each component in ds-scan.md (from Figma scan):
  → Does it exist in codebase? Yes / No / Partial
  → Do variants match? Yes / No (flag differences)
  → Do token values match Figma variables? Yes / No (flag drift)

For each component in codebase:
  → Is it documented in ds-scan.md? Yes / No (flag gap)
```

Output a diff report:

```markdown
## DS Diff Report
### In Figma but not in codebase (need to build):
- [Component name]: [description]

### In codebase but not in Figma (need to document):
- [Component name]: [description]

### Token drift (value mismatch):
- [Token name]: Figma = [value], Code = [value]

### Variant mismatch:
- [Component]: Figma has [variants], Code has [variants]
```

Pass diff to DS Manager. DS Manager decides which gaps to resolve before Phase 2.

---

## Step 3 — Generate Storybook Stories

For each component in the inventory, generate a `.stories.tsx` file.

**Story file structure:**

```tsx
// src/components/{folder}/{ComponentName}.stories.tsx

import type { Meta, StoryObj } from '@storybook/react'
import { {ComponentName} } from './{ComponentName}'

const meta: Meta<typeof {ComponentName}> = {
  title: '{Category}/{ComponentName}',
  component: {ComponentName},
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '{One-line description of what this component does}'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    // Map each prop to a Storybook control
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
      description: 'Visual variant'
    },
    // ... etc
  }
}

export default meta
type Story = StoryObj<typeof {ComponentName}>

// Default / happy path story
export const Default: Story = {
  args: {
    // Real content — not placeholder
  }
}

// One story per meaningful variant or state
export const Disabled: Story = {
  args: {
    disabled: true
  }
}

// Always include a story for each state from user-stories.md:
// Default, Loading, Error, Empty (where applicable)
export const Loading: Story = {
  args: {
    isLoading: true
  }
}
```

**Naming convention:**
- Story title: `{Category}/{ComponentName}` matching ds-scan.md categories
  e.g. `Buttons/CTA`, `Navigation/NavDesktop`, `Gambit/StakeSelector`
- Feature-specific components: `{Task}/{ComponentName}`
  e.g. `Gambit/StakeSelector`, `Gambit/MatchFound`

**Story rules:**
- Use real content — Anichess copy, real amounts, real names
- Cover all states from the component's props
- Never use Lorem ipsum or placeholder values
- Include a story for every state in user-stories.md acceptance criteria
- Document token usage in story description

---

## Step 4 — Verify Stories Run

After generating stories:

```bash
# Start Storybook
npx storybook dev -p 6006

# Verify each story renders without errors
# Check: no missing token warnings, no prop type errors
```

Report any stories that fail to render to FE Developer.

---

## Step 5 — Export Component Index

After stories are verified, write a component index for UX Agent to use
in Phase 2 screen generation:

```markdown
## Storybook Component Index
Generated: {date}
Storybook URL: http://localhost:6006

### Available for screen generation:
| Component | Story path | Variants | Import |
|---|---|---|---|
| CTA Button | Buttons/CTA | primary/secondary, lg/sm | `import { CTA } from '@/components/common/CTA'` |
| Nav Desktop | Navigation/NavDesktop | connected/disconnected | `import { NavDesktop } from '@/components/common/NavDesktop'` |
| Stake Card | Gambit/StakeCard | default/selected/disabled | `import { StakeCard } from '@/components/gambit/StakeCard'` |

### Gaps (components needed but not yet built):
| Needed for | Component | Priority |
|---|---|---|
| Gambit / Stake Selection | StakeTierCard | High |
| Gambit / Matchmaking | MatchmakingLoader | High |
```

Write index to: `projects/{project}/tasks/{task}/storybook-index.md`

Report to DS Manager and PM Agent when complete.

---

## References

- `references/story-template.tsx` — Storybook story boilerplate
- `references/storybook-setup.md` — Storybook installation and config guide
