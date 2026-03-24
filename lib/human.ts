import readline from 'readline'

function prompt(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })
  return new Promise(resolve => {
    rl.question(`\n${question}\n> `, answer => {
      rl.close()
      resolve(answer.trim())
    })
  })
}

// Touchpoint 1 — present clarifying questions, collect answers
export async function askClarifyingQuestions(questions: string): Promise<string> {
  console.log('\n── UX Agent has clarifying questions ──')
  console.log(questions)
  return prompt('Your answers (or type "skip" to proceed):')
}

// Touchpoint 2 — confirm IA and user flow
export async function confirmIA(iaSummary: string): Promise<boolean> {
  console.log('\n── Please review the IA and user flow ──')
  console.log(iaSummary)
  const answer = await prompt('Does this look right? (yes / no + feedback):')
  return answer.toLowerCase().startsWith('y')
}

// Touchpoint 3 — confirm DS diff before applying
export async function confirmDSDiff(diff: string): Promise<boolean> {
  console.log('\n── Design System changes to apply ──')
  console.log(diff)
  const answer = await prompt('Apply these changes? (yes / no):')
  return answer.toLowerCase().startsWith('y')
}

// Touchpoint 4 — share Figma link, wait for review signal
export async function waitForFigmaReview(figmaLink: string): Promise<string> {
  console.log('\n── UI is ready for review in Figma ──')
  console.log(`Figma: ${figmaLink}`)
  return prompt('Leave your feedback here, or type "approved" if everything looks good:')
}

// Touchpoint 5 — confirm all changes done before publish
export async function confirmReadyToPublish(): Promise<boolean> {
  const answer = await prompt('Happy with everything? Type "yes" to publish, or describe what still needs changing:')
  return answer.toLowerCase().startsWith('y')
}

// General — ask human a freeform question
export async function ask(question: string): Promise<string> {
  return prompt(question)
}
