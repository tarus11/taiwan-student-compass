import type { CultureScenario } from '../types/content'

/** Count answers that match each scenario's recommended option. Unanswered or unknown ids score 0. */
export function scoreQuiz(scenarios: CultureScenario[], answers: Record<string, string>): number {
  return scenarios.reduce((sum, s) => sum + (answers[s.id] === s.recommended ? 1 : 0), 0)
}

export function quizMessage(score: number, total: number): string {
  const ratio = total ? score / total : 0
  if (ratio === 1) return 'Perfect score — you are ready to navigate everyday life in Taiwan with confidence.'
  if (ratio >= 0.75) return 'Great work — you already understand many everyday customs.'
  if (ratio >= 0.5) return 'A solid start. Review the explanations to fill the gaps.'
  return 'Every scenario is a chance to learn — read the feedback and try again.'
}
