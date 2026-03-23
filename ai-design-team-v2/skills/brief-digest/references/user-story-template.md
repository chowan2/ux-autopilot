# User Story Template

Use this guide when writing user-stories.md for any task.
BA Agent follows this format during Phase 0.

---

## Story Format

Every story follows this exact format:

```
As a [persona label from persona.md],
I want to [specific action or capability],
so that [user outcome or benefit].
```

**Rules:**
- [persona label] must match a label in persona.md — never invent personas
- [action] must be specific — avoid vague verbs like "use" or "access"
- [outcome] must be a real user benefit — not a feature description

**Good example:**
> As a competitive player, I want to see the exact buy-in, fee, and net
> payout before confirming my stake, so that I can make an informed decision
> with no surprise deductions.

**Bad example:**
> As a user, I want to use the stake selection feature, so that I can play Gambit.

---

## Story Categories to Cover

For every feature, write stories across these categories:

### 1. Core happy path stories (primary persona)
Stories covering the main flow from entry to successful completion.
Minimum 3–5 stories for the primary persona.

### 2. Secondary persona stories
Stories covering what secondary personas need from this feature.
Minimum 1–2 stories per secondary persona.

### 3. Edge case stories
Stories covering:
- Error states (what if an action fails?)
- Access gates (what if the user isn't eligible?)
- Empty states (what if there's no data?)
- Cancellation (what if the user abandons mid-flow?)
- Timeout (what if something takes too long?)

Always use "As any user" for edge cases that apply regardless of persona.

---

## Acceptance Criteria Format

After all stories, write an acceptance criteria table.
Each row maps to one story (use a short label, not the full story text).

| Story | Must have | Nice to have |
|---|---|---|
| [Short label] | [Specific, testable requirement] | [Enhancement] |

**Must have** = the minimum that makes the story pass.
**Nice to have** = would improve the experience but isn't blocking.

**Testable requirement examples:**
- ✅ "Fee breakdown visible before user confirms stake"
- ✅ "Cancel button available at all times during matchmaking"
- ✅ "Transaction pending state shown until on-chain confirmation"
- ❌ "Good user experience" (not testable)
- ❌ "Clear and intuitive" (not testable)
