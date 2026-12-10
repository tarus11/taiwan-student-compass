import { CheckCircle2, Clock, Heart, ListChecks, Map as MapIcon, MapPinned, Mountain } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExternalLink } from '../components/common/ExternalLink'
import { Modal } from '../components/common/Modal'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { Photo } from '../components/common/Photo'
import { ProgressBar } from '../components/common/ProgressBar'
import { VerifiedTag } from '../components/common/SourceList'
import { ChipGroup, EmptyState, ResultCount, SearchField } from '../components/common/Toolbar'
import { TaiwanMap } from '../components/interactive/TaiwanMap'
import { DESTINATIONS, INTERESTS, REGIONS, TRIP_LENGTHS, mapLink } from '../data/destinations'
import { moduleById } from '../data/modules'
import { useAnnounce } from '../hooks/Announcer'
import { useProgress } from '../hooks/ProgressContext'
import { useFocusParam } from '../hooks/useFocusParam'
import type { Destination, Interest, Region, TripLength } from '../types/content'
import { filterDestinations } from '../utils/filters'
import { percent } from '../utils/progress'

type ListView = 'all' | 'destinationSaved' | 'bucketList' | 'visited'
const toggleIn = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
const label = <T extends string>(list: { id: T; label: string }[], id: T) => list.find((x) => x.id === id)?.label ?? id

function DestinationActions({ d }: { d: Destination }) {
  const { has, toggle } = useProgress()
  const announce = useAnnounce()
  const saved = has('destinationSaved', d.id)
  const bucket = has('bucketList', d.id)
  const visited = has('visited', d.id)
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className="chip" aria-pressed={saved} onClick={() => announce(toggle('destinationSaved', d.id) ? `${d.name} saved to favourites` : `${d.name} removed from favourites`)}>
        <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" /> {saved ? 'Saved' : 'Save'}
      </button>
      <button type="button" className="chip" aria-pressed={bucket} onClick={() => announce(toggle('bucketList', d.id) ? `${d.name} added to your bucket list` : `${d.name} removed from your bucket list`)}>
        <ListChecks className="h-4 w-4" aria-hidden="true" /> {bucket ? 'On bucket list' : 'Bucket list'}
      </button>
      <button type="button" className="chip" aria-pressed={visited} onClick={() => announce(toggle('visited', d.id) ? `${d.name} marked as visited` : `${d.name} marked as not visited`)}>
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> {visited ? 'Visited' : 'Mark visited'}
      </button>
    </div>
  )
}

function DestinationDetail({ d }: { d: Destination }) {
  return (
    <div>
      {d.image && <Photo src={d.image} alt={d.name} className="aspect-[16/9] w-full rounded-lg object-cover" credit eager />}
      <p className="mt-4 text-sm text-sage-ink">
        <span lang="zh-Hant" className="zh">{d.chinese}</span> · {d.area} · {label(REGIONS, d.region)}
      </p>
      <p className="mt-3">{d.description}</p>
      <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider text-muted">Why it matters</h3>
      <p className="mt-1 text-sm">{d.significance}</p>
      <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider text-muted">Main experiences</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
        {d.experiences.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-jade">Suggested visit</dt>
          <dd>{label(TRIP_LENGTHS, d.duration)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-jade">Getting there (general)</dt>
          <dd>{d.transport}</dd>
        </div>
      </dl>
      <div className="mt-5">
        <Notice tone="warning" title="Before you go">
          {d.considerations} Opening times, trail access and transport can change — check the official source.
        </Notice>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
        {d.official && (
          <>
            <ExternalLink href={d.official.url} className="font-semibold">
              {d.official.organisation}
            </ExternalLink>
            <VerifiedTag date={d.official.verified} />
          </>
        )}
        <ExternalLink href={mapLink(d)}>Open in maps</ExternalLink>
      </div>
      <div className="mt-6 border-t border-line pt-4">
        <DestinationActions d={d} />
      </div>
    </div>
  )
}

export default function Discover() {
  const info = moduleById('discover')
  const { state } = useProgress()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [regions, setRegions] = useState<Region[]>([])
  const [interests, setInterests] = useState<Interest[]>([])
  const [durations, setDurations] = useState<TripLength[]>([])
  const initialList = params.get('list') as ListView | null
  const [list, setList] = useState<ListView>(initialList && ['destinationSaved', 'bucketList', 'visited'].includes(initialList) ? initialList : 'all')
  const [view, setView] = useState<'map' | 'list'>('map')
  const [selected, setSelected] = useState<string | null>(null)
  const [detail, setDetail] = useState<Destination | null>(null)

  const clear = () => {
    setQuery('')
    setRegions([])
    setInterests([])
    setDurations([])
    setList('all')
  }
  useFocusParam((id) => {
    clear()
    setSelected(id)
    setView('list')
  })

  const filtered = useMemo(
    () => filterDestinations(DESTINATIONS, { query, regions, interests, durations, onlyIds: list === 'all' ? undefined : state[list] }),
    [query, regions, interests, durations, list, state],
  )
  const selectedDest = DESTINATIONS.find((d) => d.id === selected)

  const openDetail = (d: Destination) => {
    setDetail(d)
    if (params.has('focus')) {
      params.delete('focus')
      setParams(params, { replace: true })
    }
  }

  return (
    <>
      <PageHeader eyebrow="Explore" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Explore', path: '/explore' }, { label: info.title }]} image="images/taipei-zoo.webp" imageAlt="The entrance of Taipei Zoo, with its name in Chinese and English above a flower bed">
        <p className="max-w-xl text-sm text-muted">
          Discover the beauty, diversity and heritage of Taiwan through its natural landscapes, historic towns, cultural landmarks and vibrant cities. Make the most of your time as an
          international student by exploring the island and creating meaningful experiences beyond university life.
        </p>
        <div className="mt-5 max-w-md">
          <ProgressBar value={percent(state.visited.length, DESTINATIONS.length)} label="Places visited" detail={`${state.visited.length} of ${DESTINATIONS.length}`} />
        </div>
      </PageHeader>

      <div className="container-page py-10">
        <div className="space-y-4">
          <SearchField value={query} onChange={setQuery} label="Search destinations" placeholder="Search places or experiences, e.g. “hot spring” or “台南”" />
          <div className="grid gap-4 lg:grid-cols-3">
            <ChipGroup label="Region" options={REGIONS} selected={regions} onToggle={(id) => setRegions((r) => toggleIn(r, id))} />
            <ChipGroup label="Interests" options={INTERESTS} selected={interests} onToggle={(id) => setInterests((r) => toggleIn(r, id))} />
            <ChipGroup label="Trip length" options={TRIP_LENGTHS} selected={durations} onToggle={(id) => setDurations((r) => toggleIn(r, id))} />
          </div>
          <fieldset>
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">My lists</legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['all', 'All destinations', DESTINATIONS.length],
                  ['destinationSaved', 'Saved', state.destinationSaved.length],
                  ['bucketList', 'Bucket list', state.bucketList.length],
                  ['visited', 'Visited', state.visited.length],
                ] as const
              ).map(([id, text, count]) => (
                <button key={id} type="button" className="chip" aria-pressed={list === id} onClick={() => setList(id)}>
                  {text} <span className="tabular-nums opacity-80">({count})</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ResultCount shown={filtered.length} total={DESTINATIONS.length} noun="destinations" onClear={clear} />
            <div role="group" aria-label="View" className="inline-flex rounded-lg border border-line bg-paper p-1">
              <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')} className={`btn ${view === 'map' ? 'bg-forest text-ivory' : 'text-jade'}`}>
                <MapIcon className="h-4 w-4" aria-hidden="true" /> Map
              </button>
              <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`btn ${view === 'list' ? 'bg-forest text-ivory' : 'text-jade'}`}>
                <ListChecks className="h-4 w-4" aria-hidden="true" /> List
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8">
            <EmptyState icon={<Mountain className="h-6 w-6" aria-hidden="true" />} title={list !== 'all' && state[list].length === 0 ? 'Nothing in this list yet' : 'No destinations match'}>
              {list !== 'all' && state[list].length === 0 ? 'Use the Save, Bucket list or Mark visited buttons on any destination.' : 'Try removing a filter.'}
            </EmptyState>
          </div>
        ) : view === 'map' ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,26rem)_1fr]">
            <div>
              <TaiwanMap visible={filtered} selectedId={selected} onSelect={setSelected} visited={state.visited} />
              <p className="mt-2 text-center text-xs text-muted">Select a pin to preview. Filled green pins are places you have visited. Prefer a list? Switch to List view.</p>
            </div>
            <div aria-live="polite">
              {selectedDest ? (
                <article className="panel overflow-hidden">
                  {selectedDest.image && <Photo src={selectedDest.image} alt={selectedDest.name} className="aspect-[16/9] w-full object-cover" />}
                  <div className="p-5">
                    <h2 className="text-2xl">{selectedDest.name}</h2>
                    <p className="text-sm text-sage-ink">
                      <span lang="zh-Hant">{selectedDest.chinese}</span> · {selectedDest.area}
                    </p>
                    <p className="mt-2 text-sm">{selectedDest.description}</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button type="button" className="btn-primary" onClick={() => openDetail(selectedDest)}>
                        Full profile
                      </button>
                    </div>
                    <div className="mt-4">
                      <DestinationActions d={selectedDest} />
                    </div>
                  </div>
                </article>
              ) : (
                <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed border-line p-8 text-center text-muted">
                  <MapPinned className="h-8 w-8" aria-hidden="true" />
                  <p className="mt-2">Select a pin on the map to preview a destination.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <li key={d.id} id={`item-${d.id}`} className="panel flex flex-col overflow-hidden">
                {d.image && <Photo src={d.image} alt={d.name} className="aspect-[3/2] w-full object-cover" width={600} height={400} />}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label(REGIONS, d.region)}</p>
                  <h2 className="mt-1 text-xl">{d.name}</h2>
                  <p className="text-sm text-sage-ink">
                    <span lang="zh-Hant">{d.chinese}</span> · {d.area}
                  </p>
                  <p className="mt-2 flex-1 text-sm">{d.description}</p>
                  <p className="mt-3 flex items-center gap-1 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {label(TRIP_LENGTHS, d.duration)} · {d.interests.map((i) => label(INTERESTS, i)).join(', ')}
                  </p>
                  <button type="button" className="btn-secondary mt-4 self-start" onClick={() => openDetail(d)}>
                    Full profile<span className="sr-only">: {d.name}</span>
                  </button>
                  <div className="mt-4 border-t border-line pt-3">
                    <DestinationActions d={d} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name ?? ''} size="full">
        {detail && <DestinationDetail d={detail} />}
      </Modal>
    </>
  )
}
