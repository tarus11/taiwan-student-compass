import { ChevronDown, Info } from 'lucide-react'
import { useState } from 'react'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { Photo } from '../components/common/Photo'
import { SourceList } from '../components/common/SourceList'
import { RouteDiagram } from '../components/interactive/RouteDiagram'
import { StationFlow } from '../components/interactive/StationFlow'
import { TransportIcon } from '../components/interactive/TransportIcon'
import { moduleById } from '../data/modules'
import { COMPARISON_CRITERIA, EXAMPLE_JOURNEYS, JOURNEY_TYPES, TRANSPORT_GUIDES, guideById } from '../data/transport'
import { useFocusParam } from '../hooks/useFocusParam'
import type { TransportGuide, TransportId } from '../types/content'

function Section({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-t border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-h-12 w-full items-center justify-between py-2 text-left font-semibold text-jade">
        {title}
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div hidden={!open} className="pb-4 text-sm text-charcoal">
        {children}
      </div>
    </div>
  )
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

function GuideDetail({ guide }: { guide: TransportGuide }) {
  return (
    <article id={`item-${guide.id}`} className="panel p-6" aria-labelledby={`guide-${guide.id}`}>
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-lime text-jade">
          <TransportIcon id={guide.id} className="h-6 w-6" />
        </span>
        <div>
          <h3 id={`guide-${guide.id}`} className="text-2xl">
            {guide.name} <span lang="zh-Hant" className="zh text-lg text-sage-ink">{guide.chinese}</span>
          </h3>
          <p className="mt-1 text-muted">{guide.summary}</p>
        </div>
      </div>
      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-jade">What it is</dt>
          <dd className="mt-1">{guide.whatItIs}</dd>
        </div>
        <div>
          <dt className="font-semibold text-jade">When it is useful</dt>
          <dd className="mt-1">{guide.whenUseful}</dd>
        </div>
        <div>
          <dt className="font-semibold text-jade">How to access it</dt>
          <dd className="mt-1">{guide.access}</dd>
        </div>
        <div>
          <dt className="font-semibold text-jade">Payment & tickets</dt>
          <dd className="mt-1">{guide.payment}</dd>
        </div>
      </dl>
      <div className="mt-5">
        <Section title="Step by step" defaultOpen>
          <ol className="list-decimal space-y-1 pl-5">
            {guide.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Section>
        <Section title="Etiquette">
          <Bullets items={guide.etiquette} />
        </Section>
        <Section title="Common mistakes">
          <Bullets items={guide.mistakes} />
        </Section>
        <Section title="Useful apps">
          <Bullets items={guide.apps} />
        </Section>
      </div>
      <SourceList sources={guide.sources} />
    </article>
  )
}

export default function Transport() {
  const info = moduleById('transport')
  const [selected, setSelected] = useState<TransportId>('easycard')
  const [journeyType, setJourneyType] = useState<string | null>(null)
  const [compare, setCompare] = useState<TransportId[]>(['mrt', 'bus', 'youbike'])
  const [journey, setJourney] = useState(EXAMPLE_JOURNEYS[0].id)

  useFocusParam((id) => {
    if (guideById(id as TransportId)) setSelected(id as TransportId)
  })

  const guide = guideById(selected)!
  const recommendation = JOURNEY_TYPES.find((j) => j.id === journeyType)
  const activeJourney = EXAMPLE_JOURNEYS.find((j) => j.id === journey)!
  const toggleCompare = (id: TransportId) =>
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 4 ? [...c.slice(1), id] : [...c, id]))

  return (
    <>
      <PageHeader eyebrow="Live" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Live', path: '/live' }, { label: info.title }]} image="images/mrt.webp" imageAlt="Passengers waiting on a Taipei Metro platform as a train arrives" />

      <div className="container-page space-y-16 py-10">
        {/* Journey recommender */}
        <section aria-labelledby="finder-title">
          <p className="eyebrow">Transport finder</p>
          <h2 id="finder-title" className="mt-1 text-3xl">What kind of trip are you planning?</h2>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Trip type">
            {JOURNEY_TYPES.map((j) => (
              <button key={j.id} type="button" aria-pressed={journeyType === j.id} className="chip" onClick={() => setJourneyType(j.id)}>
                {j.label}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {recommendation && (
              <div className="mt-6 rounded-lg border border-sage/40 bg-lime-50 p-5">
                <p className="font-semibold text-jade">Recommended for “{recommendation.label}”</p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {recommendation.recommend.map((id, i) => {
                    const g = guideById(id)!
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          className="flex items-center gap-2 rounded-md border border-line bg-paper px-3 py-2 text-left hover:border-jade"
                          onClick={() => {
                            setSelected(id)
                            document.getElementById('guides')?.scrollIntoView()
                          }}
                        >
                          <TransportIcon id={id} className="h-5 w-5 text-jade" />
                          <span>
                            <span className="block text-sm font-semibold text-jade">
                              {i === 0 ? 'Best match: ' : ''}
                              {g.name}
                            </span>
                            <span className="block text-xs text-muted">Read the guide</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-3 text-sm text-charcoal">{recommendation.note}</p>
              </div>
            )}
          </div>
        </section>

        {/* Guides */}
        <section id="guides" aria-labelledby="guides-title" className="scroll-mt-20">
          <p className="eyebrow">Transport guides</p>
          <h2 id="guides-title" className="mt-1 text-3xl">Choose a way to travel</h2>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Transport modes">
            {TRANSPORT_GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={selected === g.id}
                onClick={() => setSelected(g.id)}
                className={`flex min-h-14 items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${selected === g.id ? 'border-jade bg-jade text-ivory' : 'border-line bg-paper text-charcoal hover:border-jade'}`}
              >
                <TransportIcon id={g.id} className="h-5 w-5 shrink-0" />
                {g.name}
              </button>
            ))}
          </div>
          <div id="guide-panel" className="mt-6">
            <GuideDetail guide={guide} />
          </div>
        </section>

        {/* How the MRT works + difference table */}
        <section aria-labelledby="rail-title">
          <p className="eyebrow">Rail explained</p>
          <h2 id="rail-title" className="mt-1 text-3xl">MRT, Taiwan Railway or High Speed Rail?</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            {/* min-w-0 lets wide diagrams and tables scroll inside their own box instead of widening the page. */}
            <div className="min-w-0">
              <StationFlow />
              <div className="mt-6 grid grid-cols-2 gap-4">
                <Photo src="images/hsr.webp" alt="An orange and white Taiwan High Speed Rail train at a station platform" className="aspect-[4/3] w-full rounded-lg object-cover" credit />
                <Photo src="images/youbike.webp" alt="A row of orange YouBike bicycles docked on a Taipei sidewalk" className="aspect-[4/3] w-full rounded-lg object-cover" credit />
              </div>
            </div>
            <div className="min-w-0 overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-sm">
                <caption className="sr-only">Differences between the MRT, Taiwan Railway and High Speed Rail</caption>
                <thead>
                  <tr className="border-b-2 border-jade text-left">
                    <th scope="col" className="py-2 pr-3"></th>
                    <th scope="col" className="py-2 pr-3 text-jade">MRT 捷運</th>
                    <th scope="col" className="py-2 pr-3 text-jade">Taiwan Railway 台鐵</th>
                    <th scope="col" className="py-2 text-jade">High Speed Rail 高鐵</th>
                  </tr>
                </thead>
                <tbody className="align-top">
                  {[
                    ['Best for', 'Trips within a city', 'Town-to-town trips, including the east coast', 'Fast trips between major west-coast cities'],
                    ['Stations', 'Many, close together', 'Usually in town centres', 'Few; some outside city centres'],
                    ['Tickets', 'Tap EasyCard; no booking', 'EasyCard on local trains; book express seats', 'Book seats or use non-reserved cars'],
                    ['Typical cost', 'Lowest', 'Moderate', 'Highest'],
                  ].map(([k, ...vals]) => (
                    <tr key={k} className="border-b border-line">
                      <th scope="row" className="py-3 pr-3 text-left font-semibold text-charcoal">{k}</th>
                      {vals.map((v) => (
                        <td key={v} className="py-3 pr-3">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Comparison tool */}
        <section aria-labelledby="compare-title">
          <p className="eyebrow">Compare</p>
          <h2 id="compare-title" className="mt-1 text-3xl">Compare transport options</h2>
          <p className="mt-2 text-sm text-muted">Choose up to four. Ratings are general comparisons, not live prices or travel times.</p>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Options to compare">
            {TRANSPORT_GUIDES.map((g) => (
              <button key={g.id} type="button" className="chip" aria-pressed={compare.includes(g.id)} onClick={() => toggleCompare(g.id)}>
                <TransportIcon id={g.id} className="h-4 w-4" /> {g.name}
              </button>
            ))}
          </div>
          {compare.length === 0 ? (
            <p className="panel mt-5 p-6 text-center text-sm text-muted">Select at least one option to compare.</p>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-sm">
                <caption className="sr-only">Comparison of selected transport options</caption>
                <thead>
                  <tr className="border-b-2 border-jade text-left">
                    <th scope="col" className="py-2 pr-3">Criterion</th>
                    {compare.map((id) => (
                      <th key={id} scope="col" className="py-2 pr-3 text-jade">{guideById(id)!.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_CRITERIA.map((c) => (
                    <tr key={c.key} className="border-b border-line">
                      <th scope="row" className="py-3 pr-3 text-left font-semibold">{c.label}</th>
                      {compare.map((id) => {
                        const v = guideById(id)!.ratings[c.key]
                        return (
                          <td key={id} className="py-3 pr-3">
                            <span className="flex items-center gap-2">
                              <span className="flex gap-0.5" aria-hidden="true">
                                {[1, 2, 3].map((n) => (
                                  <span key={n} className={`h-2.5 w-5 rounded-sm ${n <= v ? 'bg-sage-ink' : 'bg-lime'}`} />
                                ))}
                              </span>
                              <span>{v === 1 ? c.low : v === 3 ? c.high : 'Medium'}</span>
                            </span>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="py-3 pr-3 text-left font-semibold">Best for</th>
                    {compare.map((id) => (
                      <td key={id} className="py-3 pr-3">{guideById(id)!.bestFor.join(', ')}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Example journeys */}
        <section aria-labelledby="journeys-title">
          <p className="eyebrow">Example journeys</p>
          <h2 id="journeys-title" className="mt-1 text-3xl">Illustrated example routes</h2>
          <div className="mt-4">
            <Notice title="Examples for learning — not live route planning" tone="warning">
              These routes show how the systems fit together. They are not real-time directions and do not include fares or durations. Check a route planner and the official operators
              before you travel.
            </Notice>
          </div>
          <div className="mt-6 grid gap-8 lg:grid-cols-[16rem_1fr]">
            <div className="flex flex-col gap-2" role="group" aria-label="Example journeys">
              {EXAMPLE_JOURNEYS.map((j) => (
                <button
                  key={j.id}
                  type="button"
                  aria-pressed={journey === j.id}
                  onClick={() => setJourney(j.id)}
                  className={`rounded-lg border px-4 py-3 text-left text-sm font-medium ${journey === j.id ? 'border-jade bg-jade text-ivory' : 'border-line bg-paper hover:border-jade'}`}
                >
                  {j.title}
                </button>
              ))}
            </div>
            <div id="journey-panel" className="panel min-w-0 p-6">
              <span className="tag bg-[#fbeee6] text-terracotta-ink">
                <Info className="h-3.5 w-3.5" aria-hidden="true" /> Example journey
              </span>
              <h3 className="mt-2 text-2xl">{activeJourney.title}</h3>
              <p className="mt-1 text-muted">{activeJourney.summary}</p>
              <div className="mt-6">
                <RouteDiagram journey={activeJourney} />
              </div>
              <h4 className="mt-6 font-semibold text-jade">Tips</h4>
              <Bullets items={activeJourney.tips} />
              <SourceList sources={activeJourney.sources} title="Check current schedules and fares" />
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
