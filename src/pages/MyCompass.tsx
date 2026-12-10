import { ArrowRight, Bookmark, CheckCircle2, Download, FileText, Heart, HardDrive, ListChecks, MapPin, RotateCcw, Trophy, Upload } from 'lucide-react'
import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '../components/common/Modal'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { ProgressBar } from '../components/common/ProgressBar'
import { ProgressReport } from '../components/interactive/ProgressReport'
import { ARRIVAL_TASKS } from '../data/arrival'
import { DESTINATIONS } from '../data/destinations'
import { PHRASES } from '../data/phrases'
import { RESOURCES } from '../data/resources'
import { useAnnounce } from '../hooks/Announcer'
import { useProgress } from '../hooks/ProgressContext'
import { knownIds } from '../hooks/knownIds'
import { arrivalProgress } from '../utils/arrival'
import { DECKS } from '../utils/listening'
import { downloadText } from '../utils/clipboard'
import { buildExport, parseProgressJson, percent, type ProgressState } from '../utils/progress'
import { recommendNextStep } from '../utils/recommend'

function Card({ title, icon, children, link, linkLabel }: { title: string; icon: ReactNode; children: ReactNode; link: string; linkLabel: string }) {
  return (
    <section className="panel flex flex-col p-5" aria-label={title}>
      <h2 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-muted">
        <span className="text-sage-ink">{icon}</span>
        {title}
      </h2>
      <div className="mt-3 flex-1">{children}</div>
      <Link to={link} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold no-underline hover:underline">
        {linkLabel} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  )
}

function ItemList({ items, empty }: { items: { id: string; label: string; sub?: string; to: string }[]; empty: string }) {
  if (items.length === 0) return <p className="text-sm text-muted">{empty}</p>
  return (
    <ul className="space-y-1.5 text-sm">
      {items.slice(0, 6).map((i) => (
        <li key={i.id}>
          <Link to={i.to} className="no-underline hover:underline">
            {i.label}
          </Link>
          {i.sub && (
            <span className="zh text-muted" lang="zh-Hant">
              {' '}
              · {i.sub}
            </span>
          )}
        </li>
      ))}
      {items.length > 6 && <li className="text-muted">and {items.length - 6} more</li>}
    </ul>
  )
}

const Big = ({ value, label }: { value: string | number; label: string }) => (
  <p>
    <span className="font-display text-4xl text-jade">{value}</span> <span className="text-sm text-muted">{label}</span>
  </p>
)

export default function MyCompass() {
  const { state, persistent, replaceAll, resetAll } = useProgress()
  const announce = useAnnounce()
  const fileRef = useRef<HTMLInputElement>(null)
  const [importError, setImportError] = useState<string | null>(null)
  const [pendingImport, setPendingImport] = useState<ProgressState | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const arrival = useMemo(() => arrivalProgress(ARRIVAL_TASKS, state.arrival), [state.arrival])
  const next = recommendNextStep(state)
  const outstanding = ARRIVAL_TASKS.filter((t) => !state.arrival.includes(t.id))
  const isEmpty =
    state.arrival.length +
      state.phraseFavourites.length +
      state.phraseLearned.length +
      state.destinationSaved.length +
      state.bucketList.length +
      state.visited.length +
      state.resourceBookmarks.length ===
      0 &&
    !state.quizBest &&
    state.listeningBest.length === 0

  const byId = <T extends { id: string }>(list: T[], ids: string[]) => ids.map((id) => list.find((x) => x.id === id)).filter((x): x is T => !!x)

  const onExport = () => {
    downloadText(`taiwan-student-compass-progress-${new Date().toISOString().slice(0, 10)}.json`, buildExport(state))
    announce('Progress exported as a JSON file')
  }

  // “Save as PDF” uses the browser's own print dialog (no library, nothing uploaded). The title becomes the suggested file name.
  const today = new Date().toISOString().slice(0, 10)
  const onPdf = () => {
    const previous = document.title
    document.title = `taiwan-student-compass-progress-${today}`
    window.addEventListener('afterprint', () => (document.title = previous), { once: true })
    announce('Print dialog opened. Choose Save as PDF as the printer.')
    window.print()
  }

  const onFile = async (file: File | undefined) => {
    setImportError(null)
    if (!file) return
    if (file.size > 200_000) {
      setImportError('That file is too large to be a progress export.')
      return
    }
    const result = parseProgressJson(await file.text(), knownIds())
    if (fileRef.current) fileRef.current.value = ''
    if (!result.ok) {
      setImportError(result.error)
      announce(`Import failed: ${result.error}`)
      return
    }
    setPendingImport(result.state)
  }

  return (
    <>
      <div className="no-print">
        <PageHeader
          eyebrow="My Compass"
          title="My Compass"
          subtitle="Your progress, saved items and next steps — kept privately on this device."
          crumbs={[{ label: 'Home', path: '/' }, { label: 'My Compass' }]}
        />

        <div className="container-page space-y-10 py-10">
          <Notice title={persistent ? 'Saved on this browser and device only' : 'Storage is blocked in this browser'} tone={persistent ? 'info' : 'warning'}>
            {persistent
              ? 'There is no account. Your progress stays in this browser’s local storage and is not sent anywhere. To move it to another device or keep a backup, export it below.'
              : 'Your browser is blocking local storage, so progress will be lost when this tab closes. Export a backup before you leave.'}
          </Notice>

          {/* Recommended next step */}
          <section className="flex flex-col gap-4 rounded-xl bg-forest p-6 text-lime sm:flex-row sm:items-center sm:justify-between sm:p-8" aria-labelledby="next-title">
            <div>
              <p className="eyebrow !text-lime">Recommended next step</p>
              <h2 id="next-title" className="mt-1 text-2xl !text-ivory sm:text-3xl">
                {next.title}
              </h2>
              <p className="mt-1 text-lime/90">{next.text}</p>
            </div>
            <Link to={next.path} className="btn-accent shrink-0">
              {next.action} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

          {isEmpty && (
            <p className="rounded-lg border-2 border-dashed border-line p-6 text-center text-muted">
              Welcome! Nothing is saved yet. As you tick off tasks, save phrases and plan trips, your progress will appear here.
            </p>
          )}

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Card
              title="Arrival checklist"
              icon={<ListChecks className="h-4 w-4" aria-hidden="true" />}
              link="/arrive/checklist"
              linkLabel={state.arrival.length ? 'Continue checklist' : 'Start checklist'}
            >
              <ProgressBar value={arrival.overall.pct} label="Completed" detail={`${arrival.overall.done} of ${arrival.overall.total}`} />
              <p className="mt-3 text-sm text-muted">
                {arrival.overall.done} done · {outstanding.length} outstanding · essential {arrival.essential.done}/{arrival.essential.total}
              </p>
              {outstanding.length > 0 && (
                <>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Still to do</p>
                  <ItemList items={outstanding.slice(0, 4).map((t) => ({ id: t.id, label: t.title, to: `/arrive/checklist?focus=${t.id}` }))} empty="" />
                </>
              )}
            </Card>

            <Card
              title="Mandarin"
              icon={<Heart className="h-4 w-4" aria-hidden="true" />}
              link={state.phraseFavourites.length ? '/arrive/mandarin?saved=1' : '/arrive/mandarin'}
              linkLabel={state.phraseFavourites.length ? 'Review saved phrases' : 'Browse phrases'}
            >
              <ProgressBar value={percent(state.phraseLearned.length, PHRASES.length)} label="Phrases learned" detail={`${state.phraseLearned.length} of ${PHRASES.length}`} />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Saved phrases ({state.phraseFavourites.length})</p>
              <ItemList
                items={byId(PHRASES, state.phraseFavourites).map((p) => ({ id: p.id, label: p.english, sub: p.chinese, to: `/arrive/mandarin?focus=${p.id}` }))}
                empty="No saved phrases yet — tap the heart on any phrase."
              />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Listening game best scores</p>
              {state.listeningBest.length ? (
                <ul className="mt-1 space-y-1 text-sm">
                  {state.listeningBest.map((b) => (
                    <li key={b.deck} className="flex justify-between gap-3">
                      <span className="text-charcoal">{DECKS.find((d) => d.id === b.deck)?.label ?? b.deck}</span>
                      <span className="font-semibold text-jade">{b.score}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm text-muted">
                  No scores yet. <Link to="/arrive/mandarin?mode=game">Play the listening game</Link>
                </p>
              )}
            </Card>

            <Card
              title="Culture Challenge"
              icon={<Trophy className="h-4 w-4" aria-hidden="true" />}
              link="/explore/culture?challenge=1"
              linkLabel={state.quizBest ? 'Try to beat it' : 'Take the challenge'}
            >
              {state.quizBest ? (
                <>
                  <Big value={`${state.quizBest.score}/${state.quizBest.total}`} label="best score" />
                  {state.quizBest.date && <p className="mt-1 text-sm text-muted">Achieved {state.quizBest.date}</p>}
                </>
              ) : (
                <p className="text-sm text-muted">Not attempted yet. Twelve scenarios, about five minutes.</p>
              )}
            </Card>

            <Card title="Destinations" icon={<MapPin className="h-4 w-4" aria-hidden="true" />} link="/explore/discover" linkLabel="Discover Taiwan">
              <ProgressBar value={percent(state.visited.length, DESTINATIONS.length)} label="Visited" detail={`${state.visited.length} of ${DESTINATIONS.length}`} />
              <p className="mt-3 text-sm text-muted">
                {state.destinationSaved.length} saved · {state.bucketList.length} on bucket list
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Bucket list</p>
              <ItemList
                items={byId(DESTINATIONS, state.bucketList).map((d) => ({ id: d.id, label: `${d.name}${state.visited.includes(d.id) ? ' ✓' : ''}`, to: `/explore/discover?focus=${d.id}` }))}
                empty="Your bucket list is empty."
              />
              {state.destinationSaved.length > 0 && (
                <>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Saved</p>
                  <ItemList items={byId(DESTINATIONS, state.destinationSaved).map((d) => ({ id: d.id, label: d.name, to: `/explore/discover?focus=${d.id}` }))} empty="" />
                </>
              )}
            </Card>

            <Card title="Visited places" icon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />} link="/explore/discover?list=visited" linkLabel="See visited places">
              <Big value={state.visited.length} label={`of ${DESTINATIONS.length} destinations`} />
              <div className="mt-3">
                <ItemList
                  items={byId(DESTINATIONS, state.visited).map((d) => ({ id: d.id, label: d.name, to: `/explore/discover?focus=${d.id}` }))}
                  empty="Mark destinations as visited after your trips."
                />
              </div>
            </Card>

            <Card title="Bookmarked resources" icon={<Bookmark className="h-4 w-4" aria-hidden="true" />} link="/digital-lifelines?saved=1" linkLabel="Open bookmarks">
              <Big value={state.resourceBookmarks.length} label="bookmarked" />
              <div className="mt-3">
                <ItemList
                  items={byId(RESOURCES, state.resourceBookmarks).map((r) => ({ id: r.id, label: r.name, to: `/digital-lifelines?focus=${r.id}` }))}
                  empty="Bookmark the websites and apps you use most."
                />
              </div>
            </Card>
          </div>

          {/* Data controls */}
          <section className="panel p-6" aria-labelledby="data-title">
            <h2 id="data-title" className="flex items-center gap-2 text-2xl">
              <HardDrive className="h-5 w-5 text-sage-ink" aria-hidden="true" /> Backup and reset
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              Export a JSON file to back up your progress or move it to another browser. The file contains only item ids, your dietary card choices and your quiz score — no personal information. Save
              as PDF makes a readable report of everything you have done and saved: in the print dialog, choose “Save as PDF” as the printer.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="btn-primary" onClick={onExport}>
                <Download className="h-4 w-4" aria-hidden="true" /> Export progress
              </button>
              <button type="button" className="btn-secondary" onClick={onPdf}>
                <FileText className="h-4 w-4" aria-hidden="true" /> Save as PDF
              </button>
              <label className="btn-secondary cursor-pointer focus-within:outline focus-within:outline-3 focus-within:outline-terracotta-ink">
                <Upload className="h-4 w-4" aria-hidden="true" /> Import progress
                <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
              </label>
              <button type="button" className="btn-ghost text-terracotta-ink" onClick={() => setConfirmReset(true)}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset all progress
              </button>
            </div>
            {importError && (
              <p role="alert" className="mt-4 rounded-md bg-blush px-3 py-2 text-sm text-terracotta-ink">
                Import failed: {importError} Your current progress was not changed.
              </p>
            )}
          </section>
        </div>
      </div>
      <ProgressReport state={state} date={today} />

      <ConfirmDialog
        open={!!pendingImport}
        title="Replace your progress?"
        message={
          pendingImport && (
            <p>
              The file contains {pendingImport.arrival.length} completed tasks, {pendingImport.phraseFavourites.length} saved phrases, {pendingImport.bucketList.length} bucket-list destinations and{' '}
              {pendingImport.resourceBookmarks.length} bookmarks. Importing replaces everything currently saved on this device.
            </p>
          )
        }
        confirmLabel="Import and replace"
        onCancel={() => setPendingImport(null)}
        onConfirm={() => {
          replaceAll(pendingImport!)
          setPendingImport(null)
          announce('Progress imported successfully')
        }}
      />
      <ConfirmDialog
        open={confirmReset}
        title="Reset all progress?"
        message={<p>This permanently deletes your checklist progress, saved phrases, destinations, bookmarks, dietary card and quiz score from this device. Consider exporting a backup first.</p>}
        confirmLabel="Delete everything"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetAll()
          setConfirmReset(false)
          announce('All progress has been reset')
        }}
      />
    </>
  )
}
