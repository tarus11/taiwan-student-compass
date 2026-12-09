import { Store as StoreIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExternalLink } from '../components/common/ExternalLink'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { Photo } from '../components/common/Photo'
import { VerifiedTag } from '../components/common/SourceList'
import { ChipGroup, EmptyState, ResultCount, SearchField } from '../components/common/Toolbar'
import { SERVICE_GUIDES, SERVICE_LABELS, STORE_CATEGORIES, STORES } from '../data/essentials'
import { moduleById } from '../data/modules'
import { PHRASES } from '../data/phrases'
import { useFocusParam } from '../hooks/useFocusParam'
import type { ServiceId, StoreCategory } from '../types/content'
import { filterStores } from '../utils/filters'

export default function Essentials() {
  const info = moduleById('essentials')
  const [params, setParams] = useSearchParams()
  const serviceParam = params.get('service') as ServiceId | null
  const service = SERVICE_GUIDES.find((s) => s.id === serviceParam) ?? null
  const [query, setQuery] = useState('')
  const [categories, setCategories] = useState<StoreCategory[]>([])
  const [byService, setByService] = useState<ServiceId | ''>('')

  useFocusParam(() => {
    setQuery('')
    setCategories([])
    setByService('')
  })

  const chooseService = (id: ServiceId) => {
    const next = new URLSearchParams(params)
    next.set('service', id)
    next.delete('focus')
    setParams(next, { replace: true })
  }

  const stores = useMemo(() => filterStores(STORES, query, categories, byService || undefined), [query, categories, byService])
  const clear = () => {
    setQuery('')
    setCategories([])
    setByService('')
  }

  return (
    <>
      <PageHeader eyebrow="Living" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Living', path: '/live' }, { label: info.title }]} image="images/convenience-store.webp" imageAlt="A neighbourhood 7-Eleven convenience store on a Taiwanese street" />

      <div className="container-page space-y-16 py-10">
        <section aria-labelledby="finder-title">
          <p className="eyebrow">Service finder</p>
          <h2 id="finder-title" className="mt-1 text-3xl">What do you need to do today?</h2>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" role="group" aria-label="Choose a task">
            {SERVICE_GUIDES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={service?.id === s.id}
                onClick={() => chooseService(s.id)}
                className={`min-h-14 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${service?.id === s.id ? 'border-jade bg-forest text-ivory' : 'border-line bg-paper hover:border-jade'}`}
              >
                {s.question}
              </button>
            ))}
          </div>

          <div aria-live="polite">
            {service ? (
              <article className="panel mt-6 grid gap-6 p-6 lg:grid-cols-2" aria-labelledby="service-title">
                <div>
                  <h3 id="service-title" className="text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-semibold text-jade">Where to go</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {service.storeCategories.map((c) => (
                      <li key={c} className="tag bg-tint text-jade">
                        {STORE_CATEGORIES.find((x) => x.id === c)?.label}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-sm text-muted">Examples: {service.providers.join(', ')}</p>
                  <p className="mt-4 text-sm font-semibold text-jade">Step by step</p>
                  <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">
                    {service.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  <p className="mt-4 text-sm font-semibold text-jade">Good to know</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                    {service.considerations.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg bg-lime-50 p-5">
                  <p className="text-sm font-semibold text-jade">Useful phrases</p>
                  <ul className="mt-3 space-y-3">
                    {service.phraseIds.map((id) => {
                      const p = PHRASES.find((x) => x.id === id)
                      if (!p) return null
                      return (
                        <li key={id}>
                          <p lang="zh-Hant" className="zh text-lg font-semibold text-jade">
                            {p.chinese}
                          </p>
                          <p className="text-sm text-sage-ink">{p.pinyin}</p>
                          <p className="text-sm text-muted">{p.english}</p>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </article>
            ) : (
              <p className="mt-6 rounded-lg border-2 border-dashed border-line p-6 text-center text-sm text-muted">Choose a task above to see where to go, what to do and what to say.</p>
            )}
          </div>
        </section>

        <section aria-labelledby="stores-title">
          {/* Each store card has its own photo, so this header has none. */}
          <div className="max-w-3xl">
            <p className="eyebrow">Store guide</p>
            <h2 id="stores-title" className="mt-1 text-3xl">Where to shop</h2>
            <p className="mt-2 text-muted">Photos show one branch of each chain so you can recognise the sign; branches vary in size and look.</p>
            <div className="mt-4">
              <Notice title="Services vary by branch">
                This guide describes services commonly offered by each chain. It is not a live inventory or branch directory — ask staff or check the store’s own website.
              </Notice>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <SearchField value={query} onChange={setQuery} label="Search stores" placeholder="Search stores, e.g. “pharmacy” or “全聯”" />
            <ChipGroup
              label="Store type"
              options={STORE_CATEGORIES}
              selected={categories}
              onToggle={(id) => setCategories((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))}
              allLabel="All"
              onAll={() => setCategories([])}
            />
            <div className="max-w-xs">
              <label htmlFor="by-service" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                Offers service
              </label>
              <select id="by-service" className="field" value={byService} onChange={(e) => setByService(e.target.value as ServiceId | '')}>
                <option value="">Any service</option>
                {Object.entries(SERVICE_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <ResultCount shown={stores.length} total={STORES.length} noun="stores" onClear={clear} />
          </div>

          <div className="mt-6">
            {stores.length === 0 ? (
              <EmptyState icon={<StoreIcon className="h-6 w-6" aria-hidden="true" />} title="No stores match">
                Try another search or remove a filter.
              </EmptyState>
            ) : (
              <ul className="grid gap-4 md:grid-cols-2">
                {stores.map((s) => (
                  <li key={s.id} id={`item-${s.id}`} className="panel flex flex-col overflow-hidden">
                    {s.image && <Photo src={s.image} alt={s.imageAlt ?? `${s.name} storefront`} className="aspect-[16/9] w-full object-cover" width={800} height={450} />}
                    <div className="flex-1 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{STORE_CATEGORIES.find((c) => c.id === s.category)?.label}</p>
                    <h3 className="mt-1 text-xl">
                      {s.name} <span lang="zh-Hant" className="zh text-base text-sage-ink">{s.chinese}</span>
                    </h3>
                    <p className="mt-2 text-sm">{s.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Common services">
                      {s.services.map((sv) => (
                        <li key={sv} className="tag bg-lime-50 text-sage-ink">
                          {SERVICE_LABELS[sv]}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                      {s.tips.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {s.website && (
                      <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                        <ExternalLink href={s.website.url}>Official website</ExternalLink>
                        <VerifiedTag date={s.website.verified} />
                      </p>
                    )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
