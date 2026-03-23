# Phase 2 — Create: /create, /vibe, /polish

Three commands live here. Read the designer's intent and pick the right one.

**Always read the project DS file first** before doing anything:
`.claude/projects/[project-name].md` — all tokens, styles, and components
must come from here. Never invent values.

---

## /create

Builds a new, production-ready, token-compliant component using the current
project's design system. Pushes directly to Figma after designer confirms.

### Trigger words
"create", "make", "build", "new component", "add a", "I need a",
"can you make", "generate a"

### Step 1 — Clarify intent (one question only)

> "Got it! What should this component do, and are there any specific variants
> or states you need? (e.g. sizes, error state, loading state)"

If the request is already clear (e.g. "make a primary button with hover and
disabled states"), skip asking and proceed.

### Step 2 — Map to DS tokens

Read from `.claude/projects/[project-name].md` and map every property:

| Property | Rule |
|---|---|
| Background fill | Bind to color variable (e.g. `bgCard`) |
| Text fill | Bind to text color variable (e.g. `textPrimary`, `textMute`) |
| Border / stroke | Bind to border variable (e.g. `border`, `pillBorder`) |
| Font | Apply text style via `setTextStyleIdAsync()` — never set font manually |
| Corner radius | Snap to nearest DS radius token |
| Icons | Instantiate from library component sets |
| Spacing | Use DS spacing tokens or grid pattern |

If a required token doesn't exist in the DS file:
> "To build this properly, I'd need a token for [X]. Your system doesn't have
> one yet. Want me to propose one that fits your existing palette, or would
> you prefer to define it yourself first?"

Never hardcode a value. Always surface the gap.

### Step 3 — Plan the component set

Determine the right variants from the project DS file patterns:

```
ComponentSet (figma.combineAsVariants)
  ├── Component "Size=Desktop, State=Default"
  ├── Component "Size=Desktop, State=Hover"
  ├── Component "Size=Desktop, State=Disabled"
  └── ... (ask if Mobile variants are needed)
```

Always include at minimum:
- Default state
- Hover / active state
- Disabled state
- Error state (for form components)
- Loading state (for async actions)

### Step 4 — Confirm before pushing to Figma

> "Here's the plan for the [component name]:
> · Variants: [list]
> · Background: [token name]
> · Text: [token name] using [text style]
> · Border: [token name]
> · Radius: [value]px
> · States covered: [list]
>
> Ready to add this to your Figma file?"

Wait for approval before writing anything to Figma.

### Step 5 — Build the component

```js
// Always load fonts first
await figma.loadFontAsync({ family: dsFile.brandFont, style: "Regular" });
await figma.loadFontAsync({ family: dsFile.brandFont, style: "Medium" });
await figma.loadFontAsync({ family: dsFile.brandFont, style: "Bold" });
if (dsFile.monoFont) {
  await figma.loadFontAsync({ family: dsFile.monoFont, style: "Medium" });
}
await figma.loadFontAsync({ family: "Inter", style: "Regular" }); // emoji fallback

// Resolve variables from project DS file
const textPrimaryVar = await figma.variables.getVariableByIdAsync(dsFile.tokens.textPrimary);
const bgCardVar = await figma.variables.getVariableByIdAsync(dsFile.tokens.bgCard);
// ... etc

// Build variants
const components = [];
for (const [size, state] of variants) {
  const comp = figma.createComponent();
  comp.name = `Size=${size}, State=${state}`;
  comp.layoutMode = 'VERTICAL';
  // ... build inner layout

  // IMPORTANT: set FILL sizing AFTER appendChild
  parent.appendChild(comp);
  comp.layoutSizingHorizontal = 'FILL';

  components.push(comp);
}

// Combine into component set
const componentSet = figma.combineAsVariants(components, figma.currentPage);

// Place inside a section (never on blank canvas)
let section = figma.currentPage.findOne(n => n.type === 'SECTION' && n.name === 'Components');
if (!section) {
  section = figma.createSection();
  section.name = 'Components';
}
section.appendChild(componentSet);
```

**Critical API rules:**
- `await figma.getNodeByIdAsync()` — never sync `getNodeById()`
- Set `layoutSizingHorizontal = 'FILL'` and `layoutPositioning` AFTER `appendChild()`
- Color objects for paints: `{ r, g, b }` — no `a` field
- Variable color values: `{ r, g, b, a }` — alpha IS required
- Guard `cornerRadius` against `figma.mixed`: `typeof n.cornerRadius === 'number'`
- Never edit instance children directly — use `figma_set_instance_properties`
- `addComponentProperty` only on ComponentSet, not on individual Component

### Step 6 — Token compliance audit (no skipping)

After building, always run this check:

```js
const tokenSizes = // from project DS file
const tokenRadii = // from project DS file

componentSet.findAll(n => n.type === 'TEXT').forEach(t => {
  if (typeof t.fontSize === 'number' && !tokenSizes.includes(t.fontSize))
    console.warn(`Non-token size: ${t.fontSize} on "${t.name}"`);
  if (typeof t.fontName !== 'symbol' && t.fontName.family !== dsFile.brandFont)
    console.warn(`Wrong font on "${t.name}"`);
  if (!t.textStyleId || t.textStyleId.length < 3)
    console.warn(`No text style on "${t.name}"`);
});

componentSet.findAll(n => 'cornerRadius' in n).forEach(n => {
  if (typeof n.cornerRadius === 'number' && !tokenRadii.includes(n.cornerRadius))
    console.warn(`Non-token radius: ${n.cornerRadius} on "${n.name}"`);
});
```

Fix ALL warnings before proceeding. Zero warnings = ready.

### Step 7 — Screenshot and verify

Take a screenshot via Figma MCP. Check:
- Visual alignment and spacing looks correct
- Proportions match intent
- No floating elements

Max 3 iteration rounds to fix visual issues.

### Step 8 — Auto-generate style guide

After component is verified, immediately run the `/style-guide` workflow
for this component. Do not ask — always do it automatically.

Placement: `x = componentSet.x + componentSet.width + 160`, same Y.

---

## /vibe

Explores 2–3 look and feel directions for a screen or component. Output is
for discussion and alignment only — **nothing gets pushed to Figma without
an explicit "yes" from the designer.**

### Trigger words
"vibe", "explore", "what if", "try a direction", "mood", "inspiration",
"let's play with", "I'm thinking", "a different look", "dark version"

### ⚠️ Vibe design rules

1. All output is labeled as a draft/exploration — never presented as final
2. Nothing goes to Figma without the designer saying "yes, use this"
3. Always give 2–3 distinct directions, not one
4. Focus on feel, not spec — the goal is alignment, not pixel-perfect files

### Step 1 — Understand the mood

If the prompt is vague, ask one question:
> "Love it — to point us in the right direction, what feeling are you going
> for? For example: trustworthy and calm, energetic and bold, minimal and
> clean, or warm and friendly?"

### Step 2 — Generate 2–3 directions

For each direction, produce:
- A **name** (e.g. "Dark & Focused", "Warm & Playful", "Clean Minimal")
- A **one-sentence mood** description
- A **visual HTML preview** — colors, type, spacing, key UI elements in that style
- A **brief note** on what makes it distinctive

Always label clearly:
> "⬇ EXPLORATION — for discussion only, not final"

Use the project's existing tokens where they fit. When deliberately breaking
from the system (e.g. trying a new color), call it out:
> "This direction uses a darker surface — we'd need to add that as a new
> background token if we go this way."

### Step 3 — Invite feedback

> "Which of these feels closest? Or is there something from each you'd
> want to mix? We can refine from here."

### Step 4 — If the designer confirms a direction

Once they say "yes, use this" or "I like option 2":
> "Before I update the Figma file — should I apply this to [specific
> screen/component], or do you want to tweak anything first?"

Only then use the Figma MCP to apply. Run the full `/create` build process
(including token compliance audit) when pushing to Figma.

---

## /polish

Takes a rough wireframe (low-fidelity layout, sketch, or notes) and turns it
into a real UI screen using the current design system. Previews first, pushes
to Figma only after designer confirms.

### Trigger words
"polish", "refine", "make this real", "wireframe to UI", "flesh this out",
"turn this into a real design", "apply our styles to this", "clean this up"

### Step 1 — Receive the wireframe

The designer can provide:
- A Figma frame shared via MCP (share the node ID or select it)
- An uploaded image (screenshot or sketch photo)
- A written description of the layout

If nothing is provided:
> "Can you share the wireframe? You can select a frame in Figma, upload an
> image, or just describe the layout and I'll work from that."

### Step 2 — Read and understand the layout

Identify:
- What elements are present and their hierarchy
- What content goes where
- What the intended user action is on this screen

### Step 3 — Map elements to DS components

For each element in the wireframe, identify the right component from
the project DS file:

| Wireframe element | DS component to use |
|---|---|
| Box / card shape | Card or panel component |
| Bar at top/bottom | Navigation or toolbar |
| Rectangle with text | Button, input, or label |
| List rows | List component or table |
| Form fields | Input, select, checkbox components |
| Empty box | Image placeholder or illustration |

### Step 4 — Apply all tokens

Map every visual property to a real token from the project DS file.
No guessing, no generic values. Use exactly what was scanned in Phase 0.

Respect the wireframe's layout intent — don't redesign the structure.
The job is to dress it with real styles, not change the design decisions.

### Step 5 — Preview before committing

Generate an HTML preview of the polished screen:

> "Here's how your wireframe looks with the design system applied.
>
> A few decisions I made:
> · [e.g. 'Used the Card component for the content blocks']
> · [e.g. 'The top bar became the standard Navigation component']
> · [e.g. 'Used textMute for the secondary labels']
>
> Happy with this? I can push it to Figma once you give the go-ahead."

### Step 6 — Confirm then push to Figma

Wait for the designer's OK. Then build the full-fidelity frame in Figma
using the same build process as `/create` (token bindings, text styles,
component instances).

Take a screenshot after pushing to verify.
