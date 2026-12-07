import { ARRIVAL_TASKS } from '../data/arrival'
import { DESTINATIONS } from '../data/destinations'
import { PHRASES } from '../data/phrases'
import type { ProgressState } from './progress'
import { nextArrivalTask } from './arrival'

export interface NextStep {
  title: string
  text: string
  path: string
  action: string
}

/** Choose one sensible next step from the user's real progress (never invented). */
export function recommendNextStep(state: ProgressState): NextStep {
  const essentialLeft = ARRIVAL_TASKS.filter((t) => t.essential && !state.arrival.includes(t.id))
  if (state.arrival.length === 0) {
    return { title: 'Start your arrival checklist', text: 'Begin with the tasks to complete before departure.', path: '/arrive/checklist', action: 'Open checklist' }
  }
  if (essentialLeft.length > 0) {
    const t = nextArrivalTask(ARRIVAL_TASKS, state.arrival)!
    return { title: `Next task: ${t.title}`, text: `${essentialLeft.length} essential task${essentialLeft.length === 1 ? '' : 's'} left on your arrival checklist.`, path: `/arrive/checklist?focus=${t.id}`, action: 'Go to task' }
  }
  if (state.phraseLearned.length < Math.min(10, PHRASES.length)) {
    return { title: 'Practise survival Mandarin', text: 'Work through the flashcards and mark the phrases you know.', path: '/arrive/mandarin?mode=cards', action: 'Open flashcards' }
  }
  if (!state.quizBest) {
    return { title: 'Take the Taiwan Culture Challenge', text: 'Twelve everyday scenarios with instant feedback.', path: '/explore/culture?challenge=1', action: 'Start challenge' }
  }
  if (state.bucketList.length === 0) {
    return { title: 'Plan your first trip', text: 'Add destinations to your bucket list.', path: '/explore/discover', action: 'Discover Taiwan' }
  }
  const nextTrip = DESTINATIONS.find((d) => state.bucketList.includes(d.id) && !state.visited.includes(d.id))
  if (nextTrip) {
    return { title: `Visit ${nextTrip.name}`, text: 'It is on your bucket list. Check the official visitor information before you go.', path: `/explore/discover?focus=${nextTrip.id}`, action: 'View destination' }
  }
  return { title: 'Keep exploring', text: 'Your bucket list is complete — add new destinations or revisit your phrases.', path: '/explore/discover', action: 'Discover more' }
}
