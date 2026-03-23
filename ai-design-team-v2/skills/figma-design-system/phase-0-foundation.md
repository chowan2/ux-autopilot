# Phase 0 — Foundation: Scan & Store Design System

Runs automatically at the start of every session. Reads the connected Figma
file, extracts all design tokens and components, and writes the findings to
the project DS file in `.claude/projects/`. Every other phase reads from
this file — it is the single source of truth.

Also triggered manually via `/scan`.

---

## When this runs

- **Automatically** at the start of every session, before any other command
- **Manually** when the designer runs `/scan` or says "rescan", "refresh tokens",
  "re-read the file", "something changed in Figma"
- **Automatically** when a Figma change notification is detected mid-session

### Blocking behavior

No other command may run until Phase 0 completes. Always inform the designer:

> "⚠️ Before we start, I need to scan your Figma file to make sure I'm working
> with your latest tokens and components. This is required before anything else —
> I'll let you know as soon as it's done."

---

## Step 1 — Connect to Figma

Use the Figma MCP to access the connected file.

If no file is connected, ask:
> "Can you share the Figma file link or open it with the Figma plugin connected?"

If Figma MCP is unavailable entirely:
> "I can't reach Figma right now. Can you upload your token file (JSON or CSS
> variables) or paste your styles here? I'll work from that instead."

In fallback mode, extract what's available and store it in the project DS file
with a note: `Source: manual upload (Figma MCP unavailable)`.

---

## Step 2 — Determine project DS file path

Derive the filename from the Figma file name:
- Lowercase, spaces → hyphens, strip special characters
- Example: "New PVP Style Guide" → `new-pvp-style-guide.md`

Full path: `.claude/projects/[derived-name].md`

Check if the file already exists:
- **Exists** → load it, note the `Last scanned` timestamp, proceed to Step 3
  (change detection mode)
- **Does not exist** → full fresh scan, create the file after scanning

---

## Step 3 — Scan the Figma file

### Colors
- List all color styles and variables: name, hex/rgba value, collection
- Identify semantic tokens (e.g. `textPrimary`, `bgCard`) vs primitives (e.g. `blue-500`)
- Note any raw/hardcoded colors found inside components (not bound to a variable)

### Typography
- List all text styles: name, font family, size, weight, line height
- Note which styles map to headings, body, labels, captions, mono/accent

### Spacing & sizing
- List spacing tokens or describe the grid pattern used (base-4, base-8, etc.)
- Note component width standards if present (e.g. Desktop=382px, Mobile=393px)

### Border radius
- List all radius tokens: name and pixel value
- Note the snap values (e.g. 0, 4, 8, 12, 16, 20, 1000)

### Effects
- List shadow and blur styles: name and value

### Grids & layout
- Note layout grids: column count, margin, gutter, breakpoints

### Components
- List all component sets: name, variants available (size, state, style)
- Note which use library styles correctly vs which have hardcoded values
- Flag missing common states (hover, disabled, error, loading, empty)

### Gaps & inconsistencies
- Components using raw values instead of styles
- Inconsistent naming between similar components
- Tokens defined but not used anywhere
- Missing components that would be expected (e.g. no tooltip, no empty state)

---

## Step 4 — Change detection (if file already existed)

Compare the fresh scan against the existing project DS file.

Build a diff:
```
CHANGES DETECTED — New PVP Style Guide
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🆕 Added
  · Color: bgOverlay → rgba(0,0,0,0.4)
  · Component: Tooltip (3 variants)

✏️  Updated
  · Color: textPrimary → was #1A1A1A, now #111111
  · Text style: Desktop/base → line height was 24px, now 22px

🗑️  Removed
  · Color: deprecated-gray (no longer in file)

No changes in: Typography scale, Spacing, Border radius, Effects
```

If no changes:
> "Your design system is up to date — no changes since the last scan."

If changes detected:
> "I found some changes in your Figma file since the last scan. Here's what's
> new: [diff summary above]. I've updated the project DS file. You're good to go."

Always auto-update the file. Never ask for confirmation to write the DS file.

---

## Step 5 — Write the project DS file

Write (or overwrite) `.claude/projects/[project-name].md` using this structure:

```markdown
# [Figma File Name] — Design System
Last scanned: [ISO date + time]
Source: Figma MCP / manual upload
File key: [figma file key]
Active page: [current page name]

---

## Colors
| Token name | Value | Collection | Usage |
|---|---|---|---|
| textPrimary | #111111 | Design Tokens | Primary text |
| bgCard | #FFFFFF | Design Tokens | Card backgrounds |
| border | #E5E5E5 | Design Tokens | Borders / dividers |
| ... | | | |

⚠️ Raw colors found in components (not bound to variables):
- [component name]: rgb(X,Y,Z) on [layer name]

---

## Typography
| Style name | Font | Size | Weight | Line height | Usage |
|---|---|---|---|---|---|
| Desktop/base | Suisse Int'l | 16px | Regular | 22px | Body text |
| Desktop/base Medium | Suisse Int'l | 16px | Medium | 22px | Emphasis |
| ... | | | | | |

Brand font: [font family name]
Mono/accent font: [font family name, if any]

---

## Spacing
Pattern: [base-X grid / list of named tokens]

| Token | Value |
|---|---|
| xs | 4px |
| sm | 8px |
| ... | |

Component widths: Desktop=[X]px · Mobile=[X]px

---

## Border Radius
| Token | Value |
|---|---|
| none | 0px |
| sm | 4px |
| default | 8px |
| ... | |

---

## Effects
| Name | Value |
|---|---|
| shadow-sm | 0 1px 3px rgba(0,0,0,0.1) |
| ... | |

---

## Grids & Layout
| Breakpoint | Columns | Margin | Gutter |
|---|---|---|---|
| Desktop (1920px) | 12 | 80px | 24px |
| ... | | | |

---

## Components
| Component | Variants | Token compliant | Notes |
|---|---|---|---|
| Button | Size=Desktop/Mobile · State=Default/Hover/Disabled | ✅ | |
| Input | Size=Desktop/Mobile · State=Default/Focus/Error | ⚠️ | hardcoded border |
| ... | | | |

---

## Gaps & Notes
- [Gap or inconsistency found during scan]
- [Missing component or state]
- [Token defined but unused]
```

---

## Step 6 — Confirm with the designer

After writing the file, always share a friendly summary:

> "✅ Scan complete — [Figma file name]
>
> Here's what I found:
> · [X] color tokens · [Y] text styles · [Z] components
> · [1–2 notable things, e.g. 'Your button is fully token-compliant' or
>   'I noticed 3 components with hardcoded colors']
>
> Your design system is saved and ready. What would you like to work on?
> You can use a slash command (`/audit`, `/create`, `/vibe`…) or just tell
> me what you need."

Keep it conversational — don't dump every token in the summary.

---

## Figma API patterns for scanning

```js
// Get all local variable collections (tokens)
const collections = await figma.variables.getLocalVariableCollectionsAsync();

// Get all variables in a collection
const variables = await figma.variables.getLocalVariablesAsync();

// Get all local text styles
const textStyles = await figma.getLocalTextStylesAsync();

// Get all local effect styles
const effectStyles = await figma.getLocalEffectStylesAsync();

// Walk the component tree
const componentSets = figma.currentPage.findAll(n => n.type === 'COMPONENT_SET');

// Check for hardcoded fills (not bound to variable)
function hasHardcodedFill(node) {
  if (!node.fills || node.fills === figma.mixed) return false;
  return node.fills.some(f => f.type === 'SOLID' && !f.boundVariables?.color);
}
```
