---
name: feedback-parse
description: >
  Reads stakeholder feedback from Figma comments on mirrored screens and
  converts it into a structured iteration brief for the UX Designer Agent
  to apply directly to HTML/CSS code. Use when PM Agent initiates Phase 4,
  when a user says "parse the feedback", "read the Figma comments", "structure
  the feedback", or "prepare iteration brief". In the pipeline, feedback
  targets the codebase — not Figma. Changes are applied to HTML/CSS first,
  then Figma is re-mirrored. Groups feedback by screen, classifies change type,
  resolves conflicts, and writes round-N.md to the task feedback folder.
metadata:
  author: AI Design Team
  version: 2.0.0
  category: ux-workflow
  tags: [feedback, iteration, figma, comments, phase-4, code-first]
user-invocable: true
---

# Feedback Parse Skill

Converts Figma comments on mirrored screens into a clean, structured
iteration brief that UX Designer applies directly to HTML/CSS code.

In this pipeline, feedback never goes Figma → Figma. It always goes:
Figma comments → structured brief → HTML/CSS update → Figma re-mirror.

Never passes ambiguous feedback to UX Designer.
Always resolves conflicts with human before writing output.
Always increments round number from existing feedback/ files.

---

## Before You Start

```
1. projects/{project}/tasks/{task}/ia.md           ← screen names
2. projects/{project}/tasks/{task}/user-flow.md    ← confirmed flow
3. projects/{project}/tasks/{task}/feedback/       ← existing rounds
4. projects/{project}/ux-rules.md                  ← design constraints
5. projects/{project}/ds-scan.md                   ← available tokens
```

Determine round number: count existing round-N.md files + 1.

---

## Step 1 — Collect Feedback

**Source A — Figma comments (via Figma MCP)**:
Read comments on frames in the `{Task}` section only.
Filter: unresolved comments only.
Map each comment to its parent frame name.

**Source B — Written doc (human provides)**:
Pasted text, uploaded doc, or structured intake form.

If neither provided:
> "Where is the feedback? I can read Figma comments directly, or you
> can paste the feedback here."

---

## Step 2 — Map to Screens and HTML Files

For each feedback item:
1. Identify the Figma frame name → map to HTML filename
2. Reference ia.md for canonical screen names

| Figma frame | HTML file | Screen in ia.md |
|---|---|---|
| Gambit / Stake Selection | stake-selection.html | Stake Selection |
| Gambit / Matchmaking | matchmaking.html | Matchmaking |

If a comment cannot be mapped → flag as `[UNMAPPED]`, surface to human.

---

## Step 3 — Classify Each Item

| Type | Description | Code implication |
|---|---|---|
| `layout` | Position, structure, hierarchy | CSS layout change |
| `copy` | Text content or label | HTML text node change |
| `component` | Swap or update a component | Import swap + props change |
| `flow` | Navigation or flow change | May require user-flow.md update |
| `visual` | Colour, spacing, typography | CSS custom property / token change |
| `new-requirement` | Scope addition not in original IA | Flag to PM — IA update needed |
| `question` | Clarification needed | Ask human before acting |

`new-requirement` items must be flagged to PM — they may require
brief-digest to update ia.md before UX Designer acts.

---

## Step 4 — Resolve Conflicts and Ambiguities

Before writing output, surface:

**Conflicts**: Two comments contradicting each other on the same element.
**Ambiguities**: Unclear comments that could mean multiple things.
**DS violations**: Comments requesting values not in ds-scan.md.

Ask PM Agent to resolve with human before proceeding.

---

## Step 5 — Write round-N.md

```markdown
# feedback/round-{N}.md — {Feature}
Project: {project}
Task: {task}
Round: {N}
Source: Figma comments / Written doc / Mixed
Date: {date}
Parsed by: BA Agent
Status: Ready for iteration

## Summary
{N} changes across {N} screens.
{N} new requirements flagged.
All conflicts resolved.

## Changes by Screen

### {Screen Name} → {html-filename}.html
| # | Type | Change | HTML/CSS target | Source comment |
|---|---|---|---|---|
| 1 | visual | Increase gap between stake cards | `.stake-grid` gap: 24px | "Too cramped" |
| 2 | copy | Change CTA label to "Confirm & Find Match" | `#confirm-btn` text | "Make it clearer" |
| 3 | component | Swap badge to pill variant | Replace `.badge` with `.badge--pill` | "Should be rounded" |

## New Requirements (flag to PM before acting)
| Screen | Requirement | HTML implication | Original comment |
|---|---|---|---|
| Match Found | Add 30s countdown timer | New `<timer>` component needed | "User needs time to decide" |

## Skipped Items
| Comment | Reason |
|---|---|
| "Looks good!" | No action |

## DS Flags (for DS Manager)
| Screen | Issue | Resolution |
|---|---|---|
| Stake Selection | Requested bright green CTA | Using Brand/Picton Blue — no green token exists |
```

Write to: `projects/{project}/tasks/{task}/feedback/round-{N}.md`

---

## Step 6 — Report to PM Agent

> "Feedback parsed — round {N} for {project} / {task}.
>
> ✅ {N} changes across {N} screens — ready for UX Designer
> ⚠️ {N} new requirements — need PM review
> 🎨 {N} DS flags — passed to DS Manager
>
> File: feedback/round-{N}.md
>
> Next: PM delegates iteration to UX Designer to update HTML/CSS directly.
> After HTML/CSS updated, UI Designer re-mirrors screens to Figma."

---

## References

- `references/feedback-intake-template.md` — structured form for stakeholders
