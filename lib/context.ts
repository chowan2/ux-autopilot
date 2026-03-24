import fs from 'fs'
import path from 'path'

export interface SessionContext {
  project: string
  task: string
  projectDir: string
  taskDir: string
}

export function buildContext(project: string, task: string): SessionContext {
  const projectDir = path.join('projects', project)
  const taskDir = path.join('projects', project, 'tasks', task)
  return { project, task, projectDir, taskDir }
}

function readFile(filePath: string): string | null {
  try {
    return fs.readFileSync(filePath, 'utf-8')
  } catch {
    return null
  }
}

export function writeFile(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, content, 'utf-8')
}

export function fileExists(filePath: string): boolean {
  return fs.existsSync(filePath)
}

// Load all project-layer context files into a single string
export function loadProjectContext(ctx: SessionContext): string {
  const files = [
    ['project-overview.md', path.join(ctx.projectDir, 'project-overview.md')],
    ['persona.md', path.join(ctx.projectDir, 'persona.md')],
    ['ux-rules.md', path.join(ctx.projectDir, 'ux-rules.md')],
    ['tech-stack.md', path.join(ctx.projectDir, 'tech-stack.md')],
    ['ds-scan.md', path.join(ctx.projectDir, 'ds-scan.md')],
  ] as const

  return files
    .map(([name, filePath]) => {
      const content = readFile(filePath)
      return content ? `## ${name}\n${content}` : `## ${name}\n(not found)`
    })
    .join('\n\n---\n\n')
}

// Load all task-layer context files into a single string
export function loadTaskContext(ctx: SessionContext): string {
  const files = [
    ['prd.md', path.join(ctx.taskDir, 'brief.md')],
    ['ia.md', path.join(ctx.taskDir, 'ia.md')],
    ['user-flow.md', path.join(ctx.taskDir, 'user-flow.md')],
  ] as const

  return files
    .map(([name, filePath]) => {
      const content = readFile(filePath)
      return content ? `## ${name}\n${content}` : null
    })
    .filter(Boolean)
    .join('\n\n---\n\n')
}

// Load a specific skill file
export function loadSkill(skillName: string): string {
  const skillPath = path.join('skills', skillName, 'SKILL.md')
  return readFile(skillPath) ?? `(skill ${skillName} not found)`
}

// Load the latest feedback round
export function loadLatestFeedback(ctx: SessionContext): string | null {
  const feedbackDir = path.join(ctx.taskDir, 'feedback')
  if (!fs.existsSync(feedbackDir)) return null

  const rounds = fs.readdirSync(feedbackDir)
    .filter(f => f.match(/^round-\d+\.md$/))
    .sort()
    .reverse()

  if (rounds.length === 0) return null
  return readFile(path.join(feedbackDir, rounds[0]))
}

// Get next feedback round number
export function nextFeedbackRound(ctx: SessionContext): number {
  const feedbackDir = path.join(ctx.taskDir, 'feedback')
  if (!fs.existsSync(feedbackDir)) return 1

  const rounds = fs.readdirSync(feedbackDir)
    .filter(f => f.match(/^round-\d+\.md$/))

  return rounds.length + 1
}

// Load a full agent system prompt
export function loadAgentPrompt(agentName: string): string {
  const promptPath = path.join('agents', `${agentName}.md`)
  return readFile(promptPath) ?? `(agent prompt ${agentName} not found)`
}
