import { ChevronDown, HeartHandshake, Wallet, ListOrdered, Smartphone, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/common/PageHeader'
import { Photo } from '../components/common/Photo'
import { SourceList } from '../components/common/SourceList'
import { PaymentMethodIcon, PaymentStatusTag } from '../components/interactive/PaymentInfo'
import { TripFlow } from '../components/interactive/TripFlow'
import { TransportIcon } from '../components/interactive/TransportIcon'
import { moduleById } from '../data/modules'
import { COMPARISON_CRITERIA, JOURNEY_TYPES, PAYMENT_METHODS, TRANSPORT_GUIDES, guideById } from '../data/transport'
import { useFocusParam } from '../hooks/useFocusParam'
import type { TransportGuide, TransportId } from '../types/content'

/** Each guide section has its own icon; the heading matches the orange labels above it. */
const SECTION_ICONS = { steps: ListOrdered, etiquette: HeartHandshake, mistakes: TriangleAlert, apps: Smartphone } as const

function Section({ title, tone, children, defaultOpen = false }: { title: string; tone: keyof typeof SECTION_ICONS; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const Icon = SECTION_ICONS[tone]
  return (
    <div className="border-t border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-h-12 w-full items-center gap-2.5 py-2 text-left text-xs font-semibold uppercase tracking-wider text-terracotta-ink">
        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="flex-1">{title}</span>
        <ChevronDown className={`h-5 w-5 text-jade transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div hidden={!open} className="pb-5 leading-relaxed text-charcoal">
        {children}
      </div>
    </div>
  )
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-sage-ink">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

function GuideDetail({ guide }: { guide: TransportGuide }) {
  return (
    <article id={`item-${guide.id}`} className="panel overflow-hidden" aria-labelledby={`guide-${guide.id}`}>
      {guide.image && (
        <Photo key={guide.image} src={guide.image} alt={guide.imageAlt ?? guide.name} className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]" width={1200} height={514} style={guide.imagePosition ? { objectPosition: guide.imagePosition } : undefined} />
      )}
      <div className="p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-tint text-jade">
            <TransportIcon id={guide.id} className="h-6 w-6" />
          </span>
          <div>
            <h3 id={`guide-${guide.id}`} className="text-2xl">
              {guide.name} <span lang="zh-Hant" className="zh text-lg text-sage-ink">{guide.chinese}</span>
            </h3>
            <p className="mt-1 text-lg text-muted">{guide.summary}</p>
          </div>
        </div>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">What it is</dt>
            <dd className="mt-1.5 leading-relaxed text-charcoal">{guide.whatItIs}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">When it is useful</dt>
            <dd className="mt-1.5 leading-relaxed text-charcoal">{guide.whenUseful}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">How to access it</dt>
            <dd className="mt-1.5 leading-relaxed text-charcoal">{guide.access}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">Payment & tickets</dt>
            <dd className="mt-1.5 leading-relaxed text-charcoal">{guide.payment}</dd>
          </div>
        </dl>
        <div className="mt-6 border-t border-line pt-5" aria-labelledby={`pay-${guide.id}`}>
          <h4 id={`pay-${guide.id}`} className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-terracotta-ink">
            <Wallet className="h-5 w-5" aria-hidden="true" /> Ways to pay
          </h4>
          <p className="mt-1.5 font-medium leading-relaxed text-charcoal">{guide.carry}</p>
          <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {guide.payments.map((p) => {
              const method = PAYMENT_METHODS.find((m) => m.id === p.method)!
              return (
                <li key={p.method} className="flex gap-3">
                  <PaymentMethodIcon method={p.method} className="mt-0.5 h-5 w-5 shrink-0 text-sage-ink" />
                  <div>
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-jade">
                      {method.short} <PaymentStatusTag status={p.status} />
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal">{p.note}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="mt-5">
          <Section title="Step by step" tone="steps" defaultOpen>
            <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-sage-ink">
              {guide.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </Section>
          <Section title="Etiquette" tone="etiquette">
            <Bullets items={guide.etiquette} />
          </Section>
          <Section title="Common mistakes" tone="mistakes">
            <Bullets items={guide.mistakes} />
          </Section>
          <Section title="Useful apps" tone="apps">
            <Bullets items={guide.apps} />
          </Section>
        </div>
        <SourceList sources={[...guide.sources, ...guide.paymentSources.filter((p) => !guide.sources.some((g) => g.url === p.url))]} />
      </div>
    </article>
  )
}

export default function Transport() {
  const info = moduleById('transport')
  const [selected, setSelected] = useState<TransportId>('easycard')
  const [journeyType, setJourneyType] = useState<string | null>(null)
  const [compare, setCompare] = useState<TransportId[]>(['mrt', 'bus', 'youbike'])

  useFocusParam((id) => {
    if (guideById(id as TransportId)) setSelected(id as TransportId)
  })

  const guide = guideById(selected)!
  const recommendation = JOURNEY_TYPES.find((j) => j.id === journeyType)
  const toggleCompare = (id: TransportId) =>
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 4 ? [...c.slice(1), id] : [...c, id]))

  return (
    <>
      <PageHeader eyebrow="Living" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Living', path: '/live' }, { label: info.title }]} image="images/mrt.webp" imageAlt="Passengers waiting on a Taipei Metro platform as a train arrives" />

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
                className={`flex min-h-14 items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${selected === g.id ? 'border-jade bg-forest text-ivory' : 'border-line bg-paper text-charcoal hover:border-jade'}`}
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

        {/* Explainer for the option selected above: how it works and how it differs from its alternatives. */}
        <section aria-labelledby="explain-title">
          <p className="eyebrow">{guide.name} explained</p>
          <h2 id="explain-title" className="mt-1 text-3xl">{guide.explainer.question}</h2>
          <p className="mt-2 max-w-3xl text-lg text-muted">{guide.explainer.intro}</p>
          <p className="mt-2 text-sm text-muted">This section follows the option chosen in “Choose a way to travel” above.</p>
          <div className="mt-6 grid gap-8">
            {/* min-w-0 lets wide diagrams and tables scroll inside their own box instead of widening the page. */}
            <div className="min-w-0 max-w-4xl">
              <TripFlow title={`How to use: ${guide.name}`} explainer={guide.explainer} />
            </div>
            <div className="min-w-0 overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-sm">
                <caption className="sr-only">{guide.explainer.table.caption}</caption>
                <thead>
                  <tr className="border-b-2 border-jade text-left">
                    <th scope="col" className="py-2 pr-3"></th>
                    {guide.explainer.table.columns.map((c, i) => (
                      <th key={c} scope="col" className={`py-2 pr-3 text-jade ${i === 0 ? 'bg-lime-50 px-2' : ''}`}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="align-top">
                  {guide.explainer.table.rows.map((r) => (
                    <tr key={r.label} className="border-b border-line">
                      <th scope="row" className="py-3 pr-3 text-left font-semibold text-charcoal">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={`py-3 pr-3 ${i === 0 ? 'bg-lime-50 px-2 font-medium' : ''}`}>
                          {v}
                        </td>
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
                                  <span key={n} className={`h-2.5 w-5 rounded-sm ${n <= v ? 'bg-sage-ink' : 'bg-tint'}`} />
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
      </div>
    </>
  )
}
