# Phase 3 — Ship: /flow & /apply

Two commands live here. Read the designer's intent and pick the right one.

**Always read the project DS file first** before doing anything:
`.claude/projects/[project-name].md` — all tokens, styles, and components
must come from here. Never invent values.

---

## /flow

Generates a complete set of screens for a feature or user journey, connected
as a real flow using the current design system. Proposes the screen list
first — never generates without the designer confirming scope.

### Trigger words
"full flow", "whole journey", "all screens for", "user flow",
"onboarding flow", "generate the screens for", "map out the",
"the complete [feature] experience"

### Step 1 — Align on scope

This can grow large quickly. Always align first with three questions:

> "Love it — let's map this out. A few quick things:
> 1. Who is this flow for? (new user, returning user, admin, etc.)
> 2. What's the start point and end point?
> 3. Any specific screens you know you need, or should I suggest the full set?"

### Step 2 — Propose the screen list

Once you have the answers, propose before generating anything:

> "Here's the flow I'd suggest:
>
> Screen 1 — [Name]: [one-line description]
> Screen 2 — [Name]: [one-line description]
> Screen 3 — [Name]: [one-line description]
> ...
>
> Does this cover everything, or are there screens to add or remove?"

Wait for the designer to confirm or adjust the screen list.

### Step 3 — Plan the flow architecture

Map out:
- The screens in order
- Connections between them (what triggers navigation to the next screen)
- Branching paths (error states, alternative routes, empty states)

Always handle the happy path first. Offer edge cases as a second pass.

### Step 4 — Generate screens in order

For each screen:

**Pull from project DS file:**
- Use existing component instances from the DS — don't rebuild from scratch
- Apply real content — use realistic placeholder text, not "Lorem ipsum"
- Match the product's tone (read from project DS file notes if available)

**Build the layout:**
```js
// Screen frame
const screen = figma.createFrame();
screen.name = `[Feature] / [Screen Name]`; // e.g. "Onboarding / Welcome"
screen.resize(dsFile.layout.desktopWidth || 1440, 900);
screen.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; // or DS bg token

// Place components using instances from the library
const navComponent = await figma.getNodeByIdAsync(dsFile.components['Navigation'].id);
const navInstance = navComponent.createInstance();
screen.appendChild(navInstance);
// ... etc
```

**Include key states where relevant:**
- Empty state (e.g. no data yet)
- Loading state (skeleton or spinner)
- Error state (form validation, failed request)

**Naming convention — always use:**
`[Feature] / [Screen Name]` — e.g. `Onboarding / Welcome`, `Checkout / Payment`

### Step 5 — Connect the screens

After all screens are created, add prototype connections via Figma MCP
to link them in the correct order so the flow can be clicked through.

### Step 6 — Review before confirming

> "I've drafted [X] screens for the [flow name] journey:
>
> · [Screen 1]: [one sentence]
> · [Screen 2]: [one sentence]
> · ...
>
> Want me to push this to Figma, or would you like to review the list first?"

Wait for approval before writing to Figma.

### Step 7 — Handle branching paths

If there are multiple routes (login → success OR login → error):

Generate the primary (happy path) screens first, then ask:
> "Want me to add the error states and edge cases too? I can generate
> those as a second pass."

### Step 8 — After pushing to Figma

Take a screenshot of the flow. Report:
> "Done — [X] screens created for the [flow name] journey.
> The flow is connected and ready to prototype. Anything you'd like to adjust?"

---

## /apply

Reads Figma comments or written feedback and applies changes to a specific
screen, component, or area. Parses, groups, and confirms before touching anything.

### Trigger words
"apply these comments", "update based on feedback", "make these changes",
"fix this based on", "here are the comments", "apply the review feedback",
"the team left comments", "update based on this"

### Step 1 — Receive the feedback

Feedback can come as:
- Figma comments read via MCP (say "read the comments on this frame")
- A pasted list of comments in the chat
- A screenshot of feedback or annotations
- A verbal description of changes needed

If the designer hasn't specified where to apply:
> "Got it — which screen or component should I apply these to?"

### Step 2 — Read Figma comments (if using MCP)

```js
// Read comments from the current file
const comments = await figma.getCommentsByFileKeyAsync(fileKey);

// Or get comments on a specific node
// Filter by node ID if the designer selected a specific frame
```

### Step 3 — Parse and group all feedback

Collect every piece of feedback and sort it into three buckets:

```
FEEDBACK SUMMARY — [screen or component name]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Clear changes (I'll apply these directly):
  · [Change 1 — e.g. "Increase the header font to Desktop/2xl"]
  · [Change 2 — e.g. "Change the CTA button to the primary variant"]
  · [Change 3 — e.g. "Remove the divider between sections"]

❓ Needs clarification (need your input first):
  · "[Comment text]" — what specifically should change here?
  · "[Conflicting comments]" — these two contradict each other, which takes priority?

🚫 Out of scope (flagging, not changing):
  · [Anything needing a new component or new token not in the DS]
```

### Step 4 — Clarify ambiguities before acting

If anything is unclear, ask before making any changes:
> "A couple of the comments need more direction:
> · [Specific question 1]
> · [Specific question 2]
> Can you help me understand what's needed?"

Wait for answers before proceeding.

### Step 5 — Confirm the full change list

Once everything is clear:
> "Here's what I'm going to update on [screen/component name]:
> · [Change 1]
> · [Change 2]
> · [Change 3]
>
> Skipping: [anything being left out and why]
>
> Sound good?"

Wait for "yes" before making any changes.

### Step 6 — Apply changes via Figma MCP

Make changes one at a time, in order.

**Guarding the design system:**

If a comment asks for something that would break the DS (e.g. "make it bright
green" when there's no green token):
> "This change would use a color that isn't in your design system yet.
> I can either use the closest existing token ([token name]), or flag it
> as a new token to propose. Which would you prefer?"

Never silently hardcode a value to satisfy a comment.

**After applying each change**, verify visually before moving to the next.
Use a screenshot if the change is significant.

### Step 7 — Confirm completion

> "Done — I've applied [X] changes to [screen/component name].
>
> Changes made:
> · [Change 1] ✅
> · [Change 2] ✅
> · [Change 3] ✅
>
> Skipped: [anything skipped and why]
>
> Want me to walk through what changed, or is there anything to adjust?"

### Step 8 — Mark comments as resolved (if applicable)

If the feedback came from Figma comments, offer to resolve them:
> "Want me to mark these Figma comments as resolved?"

Wait for confirmation before resolving.
