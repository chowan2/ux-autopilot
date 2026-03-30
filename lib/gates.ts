import fs from 'fs'
import path from 'path'
import { SessionContext } from './context.js'

export type Step = 1 | 2 | 3 | 4 | 5

export interface StepStatus {
  currentStep: Step
  reason: string
  canProceed: boolean
  blockedBy?: string
}

// Determine the current pipeline step from task file state
export function detectStep(ctx: SessionContext): StepStatus {
  const { taskDir, projectDir } = ctx

  const prdExists = fs.existsSync(path.join(taskDir, 'brief.md'))
  const iaPath = path.join(taskDir, 'ia.md')
  const iaExists = fs.existsSync(iaPath)
  const iaContent = iaExists ? fs.readFileSync(iaPath, 'utf-8') : ''
  const iaConfirmed = iaContent.includes('status: confirmed') || iaContent.includes('CONFIRMED')
  const userFlowPath = path.join(taskDir, 'user-flow.md')
  const userFlowContent = fs.existsSync(userFlowPath) ? fs.readFileSync(userFlowPath, 'utf-8') : ''
  const userFlowDraft = userFlowContent.includes('DRAFT')
  const dsScanExists = fs.existsSync(path.join(projectDir, 'ds-scan.md'))
  const componentsExist = fs.existsSync(path.join('src', 'components', ctx.task))
  const feedbackDir = path.join(taskDir, 'feedback')
  const hasFeedback = fs.existsSync(feedbackDir) &&
    fs.readdirSync(feedbackDir).some(f => f.match(/^round-\d+\.md$/))

  // Step 1 — PRD exists but IA not confirmed
  if (!prdExists) {
    return {
      currentStep: 1,
      reason: 'No prd.md found',
      canProceed: false,
      blockedBy: 'Need a prd.md (brief.md) to start'
    }
  }

  if (!iaExists || !iaConfirmed) {
    return {
      currentStep: 1,
      reason: iaExists ? 'ia.md exists but not confirmed' : 'ia.md missing',
      canProceed: !iaExists,
    }
  }

  if (userFlowDraft) {
    return {
      currentStep: 1,
      reason: 'user-flow.md is still DRAFT — awaiting human confirmation',
      canProceed: false,
      blockedBy: 'Human must confirm user-flow.md'
    }
  }

  // Step 2 — IA confirmed, DS not established
  if (!dsScanExists) {
    return {
      currentStep: 2,
      reason: 'ia.md confirmed, ds-scan.md missing — need DS establish/sync',
      canProceed: true,
    }
  }

  // Step 3 — DS ready, React components not yet generated
  if (!componentsExist) {
    return {
      currentStep: 3,
      reason: 'DS ready, React components not yet generated',
      canProceed: true,
    }
  }

  // Step 5 — Published marker exists
  const publishedExists = fs.existsSync(path.join(ctx.taskDir, 'published.md'))
  if (publishedExists) {
    return {
      currentStep: 5,
      reason: 'Ready to publish',
      canProceed: true,
    }
  }

  // Step 4 — Components exist, in review loop
  return {
    currentStep: 4,
    reason: hasFeedback
      ? 'Feedback round exists — in Figma review loop'
      : 'React components exist — ready for Figma import',
    canProceed: true,
  }
}

// Enforce that a step's pre-conditions are met before running it
export function assertStepReady(step: Step, ctx: SessionContext): void {
  const status = detectStep(ctx)

  if (status.currentStep > step) {
    throw new Error(`Step ${step} already complete. Current step: ${status.currentStep}`)
  }

  if (status.currentStep < step) {
    throw new Error(
      `Cannot run Step ${step} — current step is ${status.currentStep}. ${status.blockedBy ?? ''}`
    )
  }

  if (!status.canProceed && status.blockedBy) {
    throw new Error(`Step ${step} blocked: ${status.blockedBy}`)
  }
}
