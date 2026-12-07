import { CheckCircle2, ChevronDown, Circle, Printer, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ConfirmDialog } from '../components/common/Modal'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { ProgressBar } from '../components/common/ProgressBar'
import { SourceList } from '../components/common/SourceList'
import { ARRIVAL_STAGES, ARRIVAL_TASKS } from '../data/arrival'
import { moduleById } from '../data/modules'
import { useAnnounce } from '../hooks/Announcer'
import { useProgress } from '../hooks/ProgressContext'
import { useFocusParam } from '../hooks/useFocusParam'
import type { ArrivalStageId, ArrivalTask } from '../types/content'
import { arrivalProgress } from '../utils/arrival'

type Filter = 'all' | ArrivalStageId
type Show = 'all' | 'todo' | 'essential'

function TaskItem({ task, done, expanded, onToggle, onExpand }: { task: ArrivalTask; done: boolean; expanded: boolean; onToggle: () => void; onExpand: () => void }) {
  const panelId = `task-panel-${task.id}`
  const checkId = `task-check-${task.id}`
  return (
    <li id={`item-${task.id}`} className={`panel transition-colors ${done ? 'border-sage/40 bg-lime-50' : ''}`}>
      <div className="flex items-start gap-3 p-4">
        <input id={checkId} type="checkbox" checked={done} onChange={onToggle} className="peer sr-only" />
        <label htmlFor={checkId} className="mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-sage-ink peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-terracotta-ink">
          {done ? <CheckCircle2 className="h-7 w-7" aria-hidden="true" /> : <Circle className="h-7 w-7 text-muted" aria-hidden="true" />}
          <span className="sr-only">Mark “{task.title}” as {done ? 'not done' : 'done'}</span>
        </label>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-medium ${done ? 'text-muted line-through decoration-sage' : 'text-charcoal'}`}>{task.title}</span>
            <span className={`tag ${task.essential ? 'bg-jade text-ivory' : 'bg-lime text-jade'}`}>{task.essential ? 'Essential' : 'Optional'}</span>
            {task.varies && <span className="tag bg-[#fbeee6] text-terracotta-ink">Varies by person</span>}
          </div>
          <button type="button" className="no-print mt-1 inline-flex min-h-9 items-center gap-1 text-sm font-medium text-sage-ink" aria-expanded={expanded} aria-controls={panelId} onClick={onExpand}>
            {expanded ? 'Hide details' : 'What to do'}
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <div id={panelId} hidden={!expanded} className="mt-2 text-sm text-charcoal">
            <p>{task.details}</p>
            {task.steps && (
              <ol className="mt-3 list-decimal space-y-1 pl-5">
                {task.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            )}
            {task.varies && (
              <p className="mt-3 rounded-md bg-[#fbeee6] px-3 py-2 text-sm">
                <strong>Check your own situation:</strong> {task.varies}
              </p>
            )}
            <SourceList sources={task.sources} />
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Arrival() {
  const info = moduleById('arrival')
  const { state, toggle, resetKeys } = useProgress()
  const announce = useAnnounce()
  const [filter, setFilter] = useState<Filter>('all')
  const [show, setShow] = useState<Show>('all')
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [confirmReset, setConfirmReset] = useState(false)

  useFocusParam((id) => {
    setFilter('all')
    setShow('all')
    setExpanded((e) => new Set(e).add(id))
  })

  const progress = useMemo(() => arrivalProgress(ARRIVAL_TASKS, state.arrival), [state.arrival])
  const done = new Set(state.arrival)

  const onToggle = (task: ArrivalTask) => {
    const nowDone = toggle('arrival', task.id)
    const newCount = progress.overall.done + (nowDone ? 1 : -1)
    announce(`${nowDone ? 'Completed' : 'Unchecked'}: ${task.title}. ${newCount} of ${progress.overall.total} tasks done.`)
  }

  const toggleExpand = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const visibleStages = ARRIVAL_STAGES.filter((s) => filter === 'all' || s.id === filter)
  const visibleTasks = (stageId: ArrivalStageId) =>
    ARRIVAL_TASKS.filter((t) => t.stage === stageId && (show === 'all' || (show === 'todo' ? !done.has(t.id) : t.essential)))

  return (
    <>
      <PageHeader eyebrow="Arrive" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Arrive', path: '/arrive' }, { label: info.title }]} image="images/campus.webp" imageAlt="Campus buildings of National Taiwan University of Science and Technology with mountains behind">
        <div className="max-w-md">
          <ProgressBar value={progress.overall.pct} label="Overall progress" detail={`${progress.overall.done} of ${progress.overall.total} tasks`} />
        </div>
      </PageHeader>

      <div className="container-page py-10">
        <h2 className="print-only mb-4 text-2xl">Taiwan Student Compass — Arrival Checklist</h2>

        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <aside className="no-print space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="panel space-y-4 p-5">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-muted">Progress by stage</h2>
              {ARRIVAL_STAGES.map((s) => (
                <ProgressBar key={s.id} size="sm" value={progress.stages[s.id].pct} label={s.title} detail={`${progress.stages[s.id].done}/${progress.stages[s.id].total}`} />
              ))}
              <ProgressBar size="sm" tone="terracotta" value={progress.essential.pct} label="Essential tasks" detail={`${progress.essential.done}/${progress.essential.total}`} />
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-secondary" onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden="true" /> Print checklist
              </button>
              <button type="button" className="btn-ghost" onClick={() => setConfirmReset(true)} disabled={state.arrival.length === 0}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
              </button>
            </div>
          </aside>

          <div>
            <div className="no-print mb-6 space-y-4">
              <fieldset>
                <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Stage</legend>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                    All stages
                  </button>
                  {ARRIVAL_STAGES.map((s) => (
                    <button key={s.id} type="button" className="chip" aria-pressed={filter === s.id} onClick={() => setFilter(s.id)}>
                      {s.title}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Show</legend>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['all', 'All tasks'],
                      ['todo', 'Still to do'],
                      ['essential', 'Essential only'],
                    ] as const
                  ).map(([id, label]) => (
                    <button key={id} type="button" className="chip" aria-pressed={show === id} onClick={() => setShow(id)}>
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <Notice title="General guidance, not legal advice">
              Visa, residence and insurance rules depend on your nationality, visa type and university. Tasks marked “Varies by person” link to official sources — check them for your own case.
            </Notice>

            <div className="mt-8 space-y-10 print-expand">
              {visibleStages.map((stage) => {
                const tasks = visibleTasks(stage.id)
                return (
                  <section key={stage.id} aria-labelledby={`stage-${stage.id}`}>
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                      <h2 id={`stage-${stage.id}`} className="text-2xl">
                        {stage.title}
                      </h2>
                      <span className="text-sm text-muted">
                        {progress.stages[stage.id].done} of {progress.stages[stage.id].total} done
                      </span>
                    </div>
                    <p className="mb-4 text-sm text-muted">{stage.summary}</p>
                    {tasks.length === 0 ? (
                      <p className="panel px-4 py-6 text-center text-sm text-muted">{show === 'todo' ? 'Everything in this stage is done. Well done!' : 'No tasks match this filter.'}</p>
                    ) : (
                      <ul className="space-y-3">
                        {tasks.map((t) => (
                          <TaskItem key={t.id} task={t} done={done.has(t.id)} expanded={expanded.has(t.id)} onToggle={() => onToggle(t)} onExpand={() => toggleExpand(t.id)} />
                        ))}
                      </ul>
                    )}
                  </section>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset your checklist?"
        message={<p>This unchecks all {state.arrival.length} completed tasks on this device. Your other saved items are not affected. This cannot be undone.</p>}
        confirmLabel="Reset checklist"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetKeys(['arrival'])
          setConfirmReset(false)
          announce('Checklist reset. 0 tasks done.')
        }}
      />
    </>
  )
}
