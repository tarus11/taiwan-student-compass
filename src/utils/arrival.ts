import type { ArrivalStageId, ArrivalTask } from '../types/content'
import { percent } from './progress'

export interface StageProgress {
  done: number
  total: number
  pct: number
}

/** Progress overall and per stage. Unknown ids in `completed` are ignored. */
export function arrivalProgress(tasks: ArrivalTask[], completed: string[]) {
  const done = new Set(completed)
  const stages = {} as Record<ArrivalStageId, StageProgress>
  let total = 0
  let count = 0
  let essentialTotal = 0
  let essentialDone = 0
  for (const t of tasks) {
    const s = (stages[t.stage] ??= { done: 0, total: 0, pct: 0 })
    s.total++
    total++
    if (t.essential) essentialTotal++
    if (done.has(t.id)) {
      s.done++
      count++
      if (t.essential) essentialDone++
    }
  }
  for (const s of Object.values(stages)) s.pct = percent(s.done, s.total)
  return {
    overall: { done: count, total, pct: percent(count, total) },
    essential: { done: essentialDone, total: essentialTotal, pct: percent(essentialDone, essentialTotal) },
    stages,
  }
}

/** The first unfinished task, preferring essential tasks in stage order. */
export function nextArrivalTask(tasks: ArrivalTask[], completed: string[]): ArrivalTask | undefined {
  const done = new Set(completed)
  return tasks.find((t) => t.essential && !done.has(t.id)) ?? tasks.find((t) => !done.has(t.id))
}
