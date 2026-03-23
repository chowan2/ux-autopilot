# Problem Definition Template

Use this when writing problem-definition.md for any task.
BA Agent fills this in after clarifying questions are resolved.

---

## Problem Statement (one paragraph)

Write a single paragraph that answers:
- **Who** has the problem? (reference persona from persona.md)
- **What** is the problem? (the friction, gap, or unmet need)
- **In what context** does it occur? (where in the product, what triggers it)
- **Why does it matter?** (business impact or user consequence if unsolved)

**Good example:**
> Competitive Anichess players who want to earn real money through skilled
> play have no dedicated mode for high-stakes PvP with real buy-ins.
> The existing ranked mode offers no financial stakes, which limits
> engagement for skill-focused players and leaves a significant monetisation
> opportunity untapped. Without Gambit Mode, the platform cannot capture
> revenue from its most committed, highest-value players.

**Bad example:**
> We need to build Gambit Mode because the product spec says so and users
> want to earn money.

---

## Feature Objective

Split into two clear parts:

**Business goal**: What does the company get from this?
- Revenue, retention, token mechanics, competitive positioning, etc.

**User goal**: What does the user get from this?
- Capability, reward, reduced friction, status, etc.

---

## Success Metrics

Write 2–4 metrics that are measurable. Avoid vanity metrics.

Good metrics:
- "USDC.e revenue generated per month from Gambit fees"
- "% of competitive players (Persona: Competitive) who play at least one Gambit match per week"
- "Average session length increase for Gambit players vs standard PvP"

Bad metrics:
- "Users enjoy the feature"
- "Engagement improves"

---

## Assumptions

List everything you're treating as true that hasn't been confirmed.
These are risks — if an assumption turns out to be wrong, the feature may need to change.

Format: "[Assumption] — [what would need to change if false]"

Example:
> Gambit Pass verification happens on-chain, not via backend whitelist —
> if false, the access gate UI needs to handle a different error state.

---

## Open Questions (unresolved after clarification)

If any questions from Step 2 of brief-digest were not answered, list them here.
These must be tracked and resolved before Phase 2 begins if they affect the IA or flow.
