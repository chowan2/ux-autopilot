import Anthropic from '@anthropic-ai/sdk'
import { buildContext, loadProjectContext, loadTaskContext, loadSkill, loadAgentPrompt, loadLatestFeedback, nextFeedbackRound, writeFile } from './lib/context.js'
import { detectStep } from './lib/gates.js'
import { askClarifyingQuestions, confirmIA, confirmDSDiff, waitForFigmaReview, confirmReadyToPublish, ask } from './lib/human.js'
import path from 'path'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// ── Parse CLI args ────────────────────────────────────────────────────────────
const args = process.argv.slice(2)
const projectArg = args.find(a => a.startsWith('--project='))?.split('=')[1]
const taskArg = args.find(a => a.startsWith('--task='))?.split('=')[1]

if (!projectArg || !taskArg) {
  console.error('Usage: npm start -- --project=<project> --task=<task>')
  process.exit(1)
}

const ctx = buildContext(projectArg, taskArg)

// ── Call a sub-agent with a system prompt + user message ──────────────────────
async function callAgent(agentName: string, userMessage: string): Promise<string> {
  const systemPrompt = loadAgentPrompt(agentName)

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 8096,
    system: systemPrompt,
    messages: [{ role: 'user', content: userMessage }],
  })

  const text = response.content.find(b => b.type === 'text')?.text ?? ''
  console.log(`\n── [${agentName}] ──\n${text}\n`)
  return text
}

// ── Step 1 — PRD Analysis ─────────────────────────────────────────────────────
async function runStep1(): Promise<void> {
  console.log('\n=== Step 1: PRD Analysis ===')

  const projectCtx = loadProjectContext(ctx)
  const taskCtx = loadTaskContext(ctx)
  const skill = loadSkill('brief-digest')

  // UX Agent: ask clarifying questions
  const questions = await callAgent('ux', `
You are in Discovery mode (Step 1).

Project context:
${projectCtx}

Task context:
${taskCtx}

Skill reference:
${skill}

Read the prd.md and list any clarifying questions you need answered before producing the IA.
If you have no questions, say "No questions — proceeding to IA."
  `)

  let answers = ''
  if (!questions.includes('No questions')) {
    answers = await askClarifyingQuestions(questions)
  }

  // UX Agent: produce IA + user flow
  const iaOutput = await callAgent('ux', `
You are in Discovery mode (Step 1).

Project context:
${projectCtx}

Task context:
${taskCtx}

Human answers to clarifying questions:
${answers || 'N/A'}

Skill reference:
${skill}

Now produce:
1. ia.md — ASCII tree, every screen maps to a React component name (PascalCase), all states listed as sub-items
2. user-flow.md — only if the feature requires it (multi-step, auth, branching). Mark as DRAFT. If not needed, say so explicitly.
  `)

  // Write ia.md and user-flow.md
  writeFile(path.join(ctx.taskDir, 'ia.md'), `status: draft\n\n${iaOutput}`)

  // Human confirmation
  const confirmed = await confirmIA(iaOutput)
  if (!confirmed) {
    const feedback = await ask('What needs to change?')
    // Re-run with feedback
    const revised = await callAgent('ux', `
Revise the IA based on this feedback: ${feedback}

Original output:
${iaOutput}

Project context:
${projectCtx}
    `)
    writeFile(path.join(ctx.taskDir, 'ia.md'), `status: confirmed\n\n${revised}`)
  } else {
    writeFile(path.join(ctx.taskDir, 'ia.md'), iaOutput.replace('status: draft', 'status: confirmed').includes('status:')
      ? iaOutput
      : `status: confirmed\n\n${iaOutput}`)
  }

  console.log('\n✓ Step 1 complete — IA confirmed')
}

// ── Step 2 — Design System Establish / Sync ───────────────────────────────────
async function runStep2(): Promise<void> {
  console.log('\n=== Step 2: Design System ===')

  const projectCtx = loadProjectContext(ctx)
  const skill = loadSkill('figma-design-system')

  const diff = await callAgent('ds-manager', `
You are in Sync mode (Step 2).

Project context:
${projectCtx}

Skill reference:
${skill}

Scan the codebase token file and Figma variables. Produce a full diff showing:
- Tokens to update in Figma (code wins)
- New tokens added to codebase
- Tokens in Figma not in code (gaps)
- Components added

Present the diff clearly for human review. Do not apply any changes yet.
  `)

  const approved = await confirmDSDiff(diff)
  if (!approved) {
    console.log('DS sync cancelled by human.')
    return
  }

  await callAgent('ds-manager', `
The human has approved the diff. Apply all Figma variable updates now.
Update ds-scan.md with the Last Sync Diff section.

Project context:
${projectCtx}

Approved diff:
${diff}
  `)

  console.log('\n✓ Step 2 complete — DS synced')
}

// ── Step 3 — React UI Generation ──────────────────────────────────────────────
async function runStep3(): Promise<void> {
  console.log('\n=== Step 3: UI Generation ===')

  const projectCtx = loadProjectContext(ctx)
  const taskCtx = loadTaskContext(ctx)

  // UX Agent generates components
  await callAgent('ux', `
You are in Generation mode (Step 3).

Project context:
${projectCtx}

Task context:
${taskCtx}

Generate all React components defined in ia.md.
File pattern: src/components/${ctx.task}/{ScreenName}.tsx + {ScreenName}.module.css
Rules:
- All CSS values via DS tokens only — zero hardcoded values
- All states: default, loading, empty, error
- Real project copy — no Lorem ipsum
- Typed props — no any

When done, list all component files created.
  `)

  // DS Manager audits token compliance
  await callAgent('ds-manager', `
You are in Audit mode (Step 3).

Project context:
${projectCtx}

Run a token compliance audit on all React components in src/components/${ctx.task}/.
Report any violations (hardcoded values) or gaps (CSS vars not in ds-scan.md).
If violations exist, list them clearly for the UX Agent to fix.
When zero violations: report "audit passed".
  `)

  console.log('\n✓ Step 3 complete — UI generated and audited')
}

// ── Step 4 — Figma Review Loop ────────────────────────────────────────────────
async function runStep4(): Promise<void> {
  console.log('\n=== Step 4: Figma Review ===')

  const projectCtx = loadProjectContext(ctx)
  const taskCtx = loadTaskContext(ctx)
  const mirrorSkill = loadSkill('figma-mirror')
  const dsSkill = loadSkill('figma-design-system')

  // Auto DS sync
  await callAgent('ds-manager', `
You are in Auto-sync mode (Step 4).
Run silently before Figma import — no user announcement needed.

Project context:
${projectCtx}

Skill reference:
${dsSkill}

Sync all new/updated tokens and components from code to Figma.
When done, confirm: "DS sync complete — ready to import"
  `)

  // UX Agent imports to Figma
  const figmaResult = await callAgent('ux', `
You are in Figma mode (Step 4a).

Project context:
${projectCtx}

Task context:
${taskCtx}

Skill reference:
${mirrorSkill}

Import all React components from src/components/${ctx.task}/ into Figma as frames.
Frame naming: ${ctx.task} / {Screen Name}
State frames: ${ctx.task} / {Screen Name} — Loading, — Empty, — Error
Add prototype connections per user-flow.md if it exists.
Report the Figma link when done.
  `)

  const figmaLink = figmaResult.match(/https:\/\/figma\.com\S+/)?.[0] ?? 'See Figma file'

  // Iteration loop
  let round = nextFeedbackRound(ctx)
  while (true) {
    const feedback = await waitForFigmaReview(figmaLink)

    if (feedback.toLowerCase().includes('approved')) {
      break
    }

    console.log(`\n=== Step 4: Iteration Round ${round} ===`)
    const feedbackSkill = loadSkill('feedback-parse')

    // UX Agent parses feedback into structured round-N.md
    const structuredFeedback = await callAgent('ux', `
You are in Iteration mode (Step 4b) — parsing feedback.

Skill reference:
${feedbackSkill}

Task context:
${taskCtx}

Raw feedback from human/stakeholders:
${feedback}

Parse this into a structured round-${round}.md with:
- Type (layout / copy / component / visual / flow / new-requirement)
- Change description
- Target React component
- Source comment
    `)

    writeFile(path.join(ctx.taskDir, 'feedback', `round-${round}.md`), structuredFeedback)

    // UX Agent applies changes
    await callAgent('ux', `
You are in Iteration mode (Step 4b) — applying changes.

Project context:
${projectCtx}

Task context:
${taskCtx}

Apply all changes from feedback/round-${round}.md to the React component files.
After applying, list all components updated.
    `)

    // DS Manager re-audits and re-syncs
    await callAgent('ds-manager', `
Re-audit changed components from round-${round}.md for token compliance.
Then run auto-sync: push any new tokens/components to Figma.
Confirm "DS sync complete — ready to import" when done.

Project context:
${projectCtx}
    `)

    // UX Agent re-imports
    await callAgent('ux', `
Re-import updated components from src/components/${ctx.task}/ to Figma.
Update existing frames — do not create duplicates.
Report when re-import is complete.

Project context:
${projectCtx}
Task context:
${taskCtx}
Skill reference:
${mirrorSkill}
    `)

    round++
  }

  console.log('\n✓ Step 4 complete — Figma review approved')
}

// ── Step 5 — Publish ──────────────────────────────────────────────────────────
async function runStep5(): Promise<void> {
  console.log('\n=== Step 5: Publish ===')

  const ready = await confirmReadyToPublish()
  if (!ready) {
    console.log('Not publishing yet — returning to Step 4.')
    return runStep4()
  }

  const projectCtx = loadProjectContext(ctx)
  const taskCtx = loadTaskContext(ctx)
  const storybookSkill = loadSkill('code-to-storybook')

  // DS Manager generates Storybook stories
  await callAgent('ds-manager', `
You are in Storybook mode (Step 5).

Project context:
${projectCtx}

Skill reference:
${storybookSkill}

Generate Storybook stories for all components in src/components/${ctx.task}/.
Cover all states. Use real content.
Report when all stories pass.
  `)

  // FE Developer runs checklist, creates branch, opens PR
  await callAgent('fe-developer', `
Step 5 — Publish.
Human has confirmed all changes are approved.

Project context:
${projectCtx}

Task context:
${taskCtx}

Run the self-review checklist, create branch design/${ctx.task}, commit all components, and open a PR.
Report the PR link when done.
  `)

  writeFile(path.join(ctx.taskDir, 'published.md'), `published: true\ndate: ${new Date().toISOString()}\n`)
  console.log('\n✓ Step 5 complete — Published')
}

// ── Main Orchestrator ─────────────────────────────────────────────────────────
async function main(): Promise<void> {
  console.log(`\n🎯 AI Design Team — ${ctx.project} / ${ctx.task}`)
  console.log('─'.repeat(50))

  const status = detectStep(ctx)
  console.log(`\nCurrent step: ${status.currentStep} — ${status.reason}`)

  switch (status.currentStep) {
    case 1: await runStep1(); break
    case 2: await runStep2(); break
    case 3: await runStep3(); break
    case 4: await runStep4(); break
    case 5: await runStep5(); break
  }
}

main().catch(err => {
  console.error('Fatal error:', err)
  process.exit(1)
})
