import { ARRIVAL_STAGES, ARRIVAL_TASKS } from '../../data/arrival'
import { DESTINATIONS } from '../../data/destinations'
import { DIETARY_OPTIONS } from '../../data/food'
import { PHRASES } from '../../data/phrases'
import { RESOURCES } from '../../data/resources'
import { arrivalProgress } from '../../utils/arrival'
import { DECKS } from '../../utils/listening'
import type { ProgressState } from '../../utils/progress'

const byId = <T extends { id: string }>(list: T[], ids: string[]) => ids.map((id) => list.find((x) => x.id === id)).filter((x): x is T => !!x)

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 break-inside-avoid">
      <h2 className="border-b border-line pb-1 text-xl">{title}</h2>
      <div className="mt-2 text-sm">{children}</div>
    </section>
  )
}

const List = ({ items, empty }: { items: string[]; empty: string }) =>
  items.length ? (
    <ul className="list-disc space-y-0.5 pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  ) : (
    <p className="text-muted">{empty}</p>
  )

/**
 * Printable progress report for “Save as PDF”: every list in full (the
 * dashboard shows only the first few items). Hidden on screen; shown only
 * when printing, where the browser's “Save as PDF” turns it into a file.
 */
export function ProgressReport({ state, date }: { state: ProgressState; date: string }) {
  const arrival = arrivalProgress(ARRIVAL_TASKS, state.arrival)
  const stageTitle = (id: string) => ARRIVAL_STAGES.find((s) => s.id === id)?.title ?? id
  const done = ARRIVAL_TASKS.filter((t) => state.arrival.includes(t.id))
  const todo = ARRIVAL_TASKS.filter((t) => !state.arrival.includes(t.id))
  const phrase = (p: (typeof PHRASES)[number]) => `${p.english} · ${p.chinese} (${p.pinyin})`
  const dietary = byId(DIETARY_OPTIONS, state.dietary)

  return (
    <div className="print-only" data-testid="progress-report">
      <h1 className="text-3xl">Taiwan Student Compass: my progress</h1>
      <p className="mt-1 text-sm text-muted">Created {date} from the progress saved in this browser. It contains only what you ticked or saved on the site. Not an official document.</p>

      <Section title={`Arrival checklist: ${arrival.overall.done} of ${arrival.overall.total} done (essential ${arrival.essential.done} of ${arrival.essential.total})`}>
        <p className="font-semibold">Done</p>
        <List items={done.map((t) => `${t.title} (${stageTitle(t.stage)})`)} empty="Nothing ticked yet." />
        <p className="mt-2 font-semibold">Still to do</p>
        <List items={todo.map((t) => `${t.title} (${stageTitle(t.stage)})${t.essential ? ', essential' : ''}`)} empty="Everything is done." />
      </Section>

      <Section title={`Mandarin: ${state.phraseLearned.length} of ${PHRASES.length} phrases learned`}>
        <p className="font-semibold">Learned phrases</p>
        <List items={byId(PHRASES, state.phraseLearned).map(phrase)} empty="None marked as learned yet." />
        <p className="mt-2 font-semibold">Saved phrases</p>
        <List items={byId(PHRASES, state.phraseFavourites).map(phrase)} empty="No saved phrases." />
        <p className="mt-2 font-semibold">Listening game best scores</p>
        <List items={state.listeningBest.map((b) => `${DECKS.find((d) => d.id === b.deck)?.label ?? b.deck}: ${b.score} (${b.date})`)} empty="No scores yet." />
      </Section>

      <Section title="Culture Challenge">
        <p>{state.quizBest ? `Best score ${state.quizBest.score} of ${state.quizBest.total}${state.quizBest.date ? `, ${state.quizBest.date}` : ''}.` : 'Not attempted yet.'}</p>
      </Section>

      <Section title={`Destinations: ${state.visited.length} of ${DESTINATIONS.length} visited`}>
        <p className="font-semibold">Visited</p>
        <List items={byId(DESTINATIONS, state.visited).map((d) => `${d.name} (${d.chinese})`)} empty="None yet." />
        <p className="mt-2 font-semibold">Bucket list</p>
        <List items={byId(DESTINATIONS, state.bucketList).map((d) => `${d.name} (${d.chinese})`)} empty="Empty." />
        <p className="mt-2 font-semibold">Saved</p>
        <List items={byId(DESTINATIONS, state.destinationSaved).map((d) => `${d.name} (${d.chinese})`)} empty="None saved." />
      </Section>

      <Section title={`Bookmarked resources (${state.resourceBookmarks.length})`}>
        <List items={byId(RESOURCES, state.resourceBookmarks).map((r) => r.name)} empty="No bookmarks." />
      </Section>

      <Section title="Dietary card choices">
        <List items={dietary.map((o) => `${o.label} · ${o.chinese}`)} empty="No dietary card choices saved." />
      </Section>
    </div>
  )
}
