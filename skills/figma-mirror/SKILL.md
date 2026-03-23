---
name: figma-mirror
description: >
  Reads built HTML/CSS screens from the codebase and recreates them as
  Figma frames using real DS components. Use in Phase 3 of the AI Design
  Team pipeline when coded screens are ready for stakeholder review,
  when UI Designer needs to mirror localhost screens into Figma, or when
  a user asks to "push screens to Figma", "create Figma frames from code",
  "mirror the screens", or "prepare Figma for review". This skill goes
  code → Figma (opposite direction of design-to-code). Requires Figma MCP.
metadata:
  author: AI Design Team
  version: 1.0.0
  category: design-system
  tags: [figma, mirror, code-to-figma, phase-3, review]
user-invocable: true
---

# Figma Mirror Skill

Reads built HTML/CSS screens and recreates them as Figma frames using real
DS components. Figma becomes a stakeholder review surface — it reflects what
was built, not what was originally designed.

This skill is the reverse of `design-to-code`. Direction is code → Figma.

Always reads ds-scan.md before creating any Figma frames.
Always maps HTML elements to real DS components — never creates raw shapes.
Always names Figma frames to match HTML screen filenames.

---

## Before You Start

Read these files first:

```
1. projects/{project}/ds-scan.md              ← DS component library
2. projects/{project}/ux-rules.md             ← visual rules
3. projects/{project}/tasks/{task}/ia.md      ← screen names and structure
```

Then read each HTML/CSS screen file from the task output directory.

---

## Step 1 — Read Built Screens

For each `.html` screen file in the task output:

1. Parse the HTML structure — identify all elements and their hierarchy
2. Read computed styles from linked CSS — extract all token values
3. Note which states are present (default, loading, error, empty)
4. Note which components are used (map to ds-scan.md component names)

Build a screen map before touching Figma:

```markdown
## Screen Map for Mirroring
| Screen file | Figma frame name | Components used | States |
|---|---|---|---|
| stake-selection.html | Gambit / Stake Selection | CTA, StakeCard, NavDesktop | default, empty |
| matchmaking.html | Gambit / Matchmaking | Loader, NavDesktop | default, timeout |
```

---

## Step 2 — Create Figma Section

Create a dedicated Figma section for this task if it doesn't exist:

```js
// Check for existing section
let section = figma.currentPage.findOne(
  n => n.type === 'SECTION' && n.name === '{Task}'
)

// Create if missing
if (!section) {
  section = figma.createSection()
  section.name = '{Task}' // e.g. 'Gambit'
}
```

All frames for this task go inside this section.

---

## Step 3 — Mirror Each Screen

For each screen in the screen map:

**Frame setup:**
```js
const frame = figma.createFrame()
frame.name = '{Task} / {Screen Name}'  // e.g. 'Gambit / Stake Selection'
frame.resize(1440, 900)  // desktop default
// Background from ds-scan.md — Brand/Darkest Blue
frame.fills = [figma.variables.setBoundVariableForPaint(
  { type: 'SOLID', color: { r: 0.01, g: 0, b: 0.09 } },
  'color',
  darkestBlueVar
)]
section.appendChild(frame)
```

**Component placement:**
For each element in the HTML screen, find the matching DS component from
ds-scan.md and create an instance:

```js
// Map HTML element → DS component
const componentMap = {
  'nav': dsFile.components['nav-desktop'].id,
  '.stake-card': dsFile.components['StakeCard'].id,
  '.cta-button': dsFile.components['CTA'].id,
  // ... etc
}

// Create instances
for (const [selector, componentId] of Object.entries(componentMap)) {
  const component = await figma.getNodeByIdAsync(componentId)
  const instance = component.createInstance()
  frame.appendChild(instance)
  // Position based on HTML layout
}
```

**Layout matching:**
- Preserve the HTML layout structure (flex, grid, positioning)
- Match spacing values to DS spacing tokens
- Match the visual hierarchy from the HTML screen

**State handling:**
Create separate frames for each state:
- `Gambit / Stake Selection` — default
- `Gambit / Stake Selection — Empty` — no balance
- `Gambit / Stake Selection — Loading` — transaction pending

---

## Step 4 — Token Compliance Check

After creating all frames, run a quick compliance check:

- All fills must be bound to DS variables
- All text must use DS text styles
- All components must be instances (not detached)

If violations found → fix before reporting to PM Agent.

---

## Step 5 — Connect Frames (Prototype)

After all frames are created, add prototype connections matching user-flow.md:

```js
// Connect frames in the confirmed flow order
// source frame CTA → target frame
// This allows stakeholders to click through the flow
```

---

## Step 6 — Report to PM Agent

```
Figma mirror complete — {task}

Frames created: {N}
  · {list of frame names}
Section: {Task} on page {page name}
Figma link: {file URL}

All frames token-compliant.
Prototype connections follow user-flow.md.

Next step: PM Agent to share Figma link with stakeholders for review.
```

---

## Naming Rules

| HTML file | Figma frame name |
|---|---|
| `stake-selection.html` | `Gambit / Stake Selection` |
| `matchmaking.html` | `Gambit / Matchmaking` |
| `post-match.html` | `Gambit / Post-Match` |
| `stake-selection--empty.html` | `Gambit / Stake Selection — Empty` |
| `stake-selection--loading.html` | `Gambit / Stake Selection — Loading` |

Always use the exact task name and screen name from ia.md.
States use em-dash separator: `Screen Name — State`.

---

## What This Skill Does NOT Do

- Does not generate screens from scratch (that's Phase 2 / UX Designer)
- Does not apply feedback (that's /apply in figma-design-system)
- Does not redesign — it mirrors exactly what was coded
- Does not override layout decisions from Phase 2
- Does not create new DS components — uses existing instances only
