# Phase 1 — Understand: /audit & /style-guide

Two commands live in this phase. Read the designer's intent and pick one.

**Always read the project DS file first** before doing anything:
`.claude/projects/[project-name].md` — this is the source of truth for all
tokens, styles, and known gaps. Never re-scan Figma for token data here;
use Phase 0 for that.

---

## /audit

Checks a component, screen, page, or the whole file for token violations,
inconsistencies, missing states, and hardcoded values. Auto-fixes everything
fixable. Flags what it can't fix and offers to run `/propose-token` for
missing tokens.

### Trigger words
"audit", "check", "review", "what's wrong", "is this right", "missing",
"inconsistent", "off", "broken", "check tokens", "token violations"

### Step 1 — Clarify scope (if not obvious)

If the designer hasn't specified what to audit, ask:
> "Sure! Should I look at the whole file, a specific page, a specific
> component, or something you've got selected right now?"

Scope options:
- **Current selection** — audit whatever is selected in Figma
- **Single component** — thorough check including all variants and states
- **Specific page** — deeper scan of one page
- **Whole file** — broad overview, high-level findings

### Step 2 — Load token data from project DS file

Read `.claude/projects/[project-name].md` to get:
- All valid color tokens and their variable IDs
- All valid text styles
- All valid radius token values
- Any known gaps already flagged

### Step 3 — Deep scan: collect all violations

```js
const tokenSizes = // read from project DS file
const tokenRadii = // read from project DS file
const violations = {
  interFont: [],        // wrong font family
  nonTokenSize: [],     // font size not in DS
  noTextStyle: [],      // text node with no style applied
  nonTokenRadius: [],   // corner radius not in DS
  hardcodedFill: [],    // fill not bound to a variable
};

function scan(node) {
  if (node.type === 'INSTANCE') return; // skip instance internals

  if (node.type === 'TEXT') {
    // Check font family against DS brand font
    if (typeof node.fontName !== 'symbol' &&
        node.fontName.family !== dsFile.brandFont &&
        node.fontName.family !== dsFile.monoFont)
      violations.interFont.push({ id: node.id, name: node.name, value: node.fontName });

    // Check font size against token list
    if (typeof node.fontSize === 'number' && !tokenSizes.includes(node.fontSize))
      violations.nonTokenSize.push({ id: node.id, name: node.name, value: node.fontSize });

    // Check text style is applied
    if (!node.textStyleId || node.textStyleId.length < 3)
      violations.noTextStyle.push({ id: node.id, name: node.name });
  }

  // Check corner radius
  if ('cornerRadius' in node &&
      typeof node.cornerRadius === 'number' &&
      !tokenRadii.includes(node.cornerRadius))
    violations.nonTokenRadius.push({ id: node.id, name: node.name, value: node.cornerRadius });

  // Check fills for hardcoded values
  if (node.fills && node.fills !== figma.mixed) {
    for (const fill of node.fills) {
      if (fill.type === 'SOLID' && !fill.boundVariables?.color)
        violations.hardcodedFill.push({
          id: node.id, name: node.name,
          color: {
            r: Math.round(fill.color.r * 255),
            g: Math.round(fill.color.g * 255),
            b: Math.round(fill.color.b * 255),
            a: fill.opacity ?? 1
          }
        });
    }
  }

  if ('children' in node) node.children.forEach(scan);
}
scan(targetNode);
```

Also run these consistency checks:
- Are similar elements visually consistent across the scope?
- Are component variants used correctly (right size, right state)?
- Are all required states present? (default, hover, focus, disabled, error)
- Are layers named meaningfully (not "Rectangle 42" or "Group 7")?

### Step 4 — Auto-fix all violations

**Font + text style fixes:**
Map font size to nearest DS text style (read mappings from project DS file):

```js
async function fixTextNode(node, styleMap, textPrimaryVar, textMuteVar) {
  const fs = typeof node.fontSize === 'number' ? node.fontSize : 16;

  // Map to nearest text style — read thresholds from project DS file
  let styleName = 'Desktop/base';
  if (fs <= 12) styleName = 'Desktop/xs';
  else if (fs <= 14) styleName = 'Desktop/small';
  else if (fs <= 16) styleName = 'Desktop/base';
  else if (fs <= 20) styleName = 'Desktop/large';
  else if (fs <= 24) styleName = 'Desktop/1xl';
  else if (fs <= 28) styleName = 'Desktop/2xl';
  else styleName = 'Desktop/4xl';

  if (styleMap[styleName]) await node.setTextStyleIdAsync(styleMap[styleName].id);

  // Bind fill to text color variable
  const fills = node.fills !== figma.mixed ? JSON.parse(JSON.stringify(node.fills)) : [];
  if (fills.length && fills[0].type === 'SOLID') {
    const variable = textPrimaryVar; // default; use textMuteVar if context is secondary
    node.fills = [figma.variables.setBoundVariableForPaint(fills[0], 'color', variable)];
  }
}
```

**Corner radius snap:**
```js
const snapRadius = r => {
  // Snap to nearest token — thresholds read from project DS file
  if (r <= 2) return 0;
  if (r <= 6) return 4;
  if (r <= 10) return 8;
  if (r <= 14) return 12;
  if (r <= 18) return 16;
  if (r <= 60) return 20;
  return 1000;
};
```

**Hardcoded fill fixes:**
Match colors to known tokens from the project DS file:
- Exact hex match → bind to that token's variable
- No match → flag as `⚠️ No matching token` — do NOT hardcode

For semi-transparent fills:
```js
// Variable values use {r,g,b,a} — alpha IS required
// Paint/stroke color objects must NOT have `a` field
const newFill = figma.variables.setBoundVariableForPaint(fills[0], 'color', variable);
newFill.opacity = 1; // clear separate opacity when variable has alpha
node.fills = [newFill];
```

**Critical API rules:**
- `await figma.getNodeByIdAsync()` — never sync `getNodeById()`
- Color objects for paints: `{ r, g, b }` — no `a` field
- `figma.variables.setBoundVariableForPaint(paint, 'color', variable)` — not `setBoundVariable`
- Guard `cornerRadius` against `figma.mixed`: `typeof n.cornerRadius === 'number'`
- Never edit instance children directly

### Step 5 — Report to designer

```
AUDIT RESULTS — [component / page name]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Fixed automatically:
  · Wrong font → [DS brand font] text styles   (N nodes)
  · Non-token font sizes snapped               (N nodes)
  · Hardcoded fills → DS variables             (N nodes)
  · Non-token corner radii snapped             (N nodes)

⚠️  Needs attention (no matching token):
  · rgb(X,Y,Z) on "[node-name]" — run /propose-token to add it

🔴 Issues to fix manually:
  · [Layer name]: [what's wrong] → [how to fix]

🟡 Worth improving:
  · [Layer name]: [suggestion]

🟢 Looking good:
  · [What's working well]

SUMMARY
  [X] violations fixed · [Y] flagged for /propose-token · [Z] manual fixes needed
  Biggest priority: [single most important thing]
```

### Step 6 — Offer next steps

> "Want me to run `/propose-token` to create tokens for the flagged colors?
> Or is there anything else you'd like to fix?"

If a style guide doesn't exist for the component yet, offer:
> "I can also generate a style guide for this component — just say `/style-guide`."

---

## /style-guide

Generates a visual reference document of the design system — or a documentation
frame for a specific component — for team alignment or handoff.

### Trigger words
"style guide", "token reference", "show me our styles", "document the system",
"visual reference", "doc frame", "document this component"

### Step 1 — Clarify what to document

If not obvious, ask one question:
> "Happy to! Should I document the whole design system (all tokens + components),
> or create a reference frame for a specific component you've got selected?"

Options:
- **Full DS style guide** — all colors, typography, spacing, components
- **Component style guide** — variants and states for one selected component

Also clarify output format:
> "And would you like this as a new page inside Figma, or as an HTML document
> you can share as a link?"

### Step 2 — Read tokens from project DS file

Pull everything from `.claude/projects/[project-name].md`:
- All color tokens (with names, values, usage)
- All text styles (with specs and usage)
- All spacing tokens
- All components and their variants

Never re-scan Figma for this — use the stored DS file.

### Step 3 — Generate the style guide

**For a full DS style guide**, include these sections:

1. **Color palette** — swatches with token name, hex, and usage note.
   Group by category: brand, neutral, feedback (success/warning/error/info)

2. **Typography scale** — each text style with a live sample, name, and specs.
   Use realistic UI copy, not "Lorem ipsum"

3. **Spacing scale** — visual row of boxes labelled with token names and values

4. **Border radius** — visual examples of each radius token

5. **Components overview** — each component with key variants
   (default, hover, disabled, error)

6. **Iconography** *(if icons exist)* — icon grid with names

7. **Do / Don't** *(if gaps were found in Phase 0)* — correct vs common mistake

**For a component style guide** (Figma frame), follow this exact structure:

```
Frame  name=[Component Name]  HORIZONTAL  pad=80  gap=80  cornerRadius=16  fill=white
  ├── sidebar  VERTICAL  gap=8
  │     ├── TEXT  emoji     fontSize=32
  │     └── TEXT  compName  fontSize=48  Medium  fill=black
  └── content  VERTICAL  gap=32
        ├── Section "STATES"    ← if component has State=* variants
        ├── Section "SIZES"     ← if component has Size=* variants
        └── Section "DEFAULT"   ← if only one variant
```

Each section:
```
Frame  VERTICAL  pad=[20,24,20,24]  gap=16  cornerRadius=12  fill=#F5F5F5
  ├── label row  TEXT  fontSize=9  Medium  fill=#9B9B9B
  └── row  HORIZONTAL  gap=24
        └── col  VERTICAL  gap=8
              ├── header  TEXT  fontSize=11  Medium  fill=#9B9B9B
              └── [component.createInstance()]
```

Placement: `x = componentSet.x + componentSet.width + 160`, same Y.

**Figma code boilerplate** for component style guide:
```js
await figma.loadFontAsync({ family: dsFile.brandFont, style: "Medium" });
await figma.loadFontAsync({ family: "Inter", style: "Regular" }); // emoji fallback

const componentSet = await figma.getNodeByIdAsync(nodeId);

// Outer frame
const outer = figma.createFrame();
outer.name = componentSet.name;
outer.layoutMode = 'HORIZONTAL';
outer.layoutSizingHorizontal = 'HUG';
outer.layoutSizingVertical = 'HUG';
outer.paddingTop = outer.paddingRight = outer.paddingBottom = outer.paddingLeft = 80;
outer.itemSpacing = 80;
outer.cornerRadius = 16;
outer.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
outer.x = componentSet.x + componentSet.width + 160;
outer.y = componentSet.y;
figma.currentPage.appendChild(outer);
```

### Step 4 — Confirm before writing to Figma

> "I'm ready to create the style guide for [name] in your Figma file.
> Shall I go ahead?"

Wait for "yes" before using any Figma MCP write tools.

### Step 5 — Screenshot and confirm

After creating:
1. Take a screenshot via Figma MCP
2. Report: "Style guide created: [Component/Project Name]"
