import { Bookmark, Globe, Phone, Siren, Smartphone } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ExternalLink } from '../components/common/ExternalLink'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { VerifiedTag } from '../components/common/SourceList'
import { ChipGroup, EmptyState, ResultCount, SearchField } from '../components/common/Toolbar'
import { moduleById } from '../data/modules'
import { EMERGENCY_NUMBERS, RESOURCE_CATEGORIES, RESOURCES } from '../data/resources'
import { useAnnounce } from '../hooks/Announcer'
import { useProgress } from '../hooks/ProgressContext'
import { useFocusParam } from '../hooks/useFocusParam'
import type { ResourceCategory } from '../types/content'
import { filterResources } from '../utils/filters'

export default function Resources() {
  const info = moduleById('resources')
  const { state, has, toggle } = useProgress()
  const announce = useAnnounce()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [categories, setCategories] = useState<ResourceCategory[]>([])
  const [bookmarkedOnly, setBookmarkedOnly] = useState(params.get('saved') === '1')

  const clear = () => {
    setQuery('')
    setCategories([])
    setBookmarkedOnly(false)
  }
  useFocusParam(clear)

  const filtered = useMemo(
    () => filterResources(RESOURCES, query, categories, bookmarkedOnly, state.resourceBookmarks),
    [query, categories, bookmarkedOnly, state.resourceBookmarks],
  )

  return (
    <>
      <PageHeader eyebrow="Digital Lifelines" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: info.title }]} image="images/taipei-101.webp" imageAlt="Taipei 101 rising above the city at sunset" />

      <div className="container-page py-10">
        <Notice title="Official links, checked and dated">
          Links marked “Link checked” responded when this directory was last reviewed. Websites change — if a link fails, search for the organisation’s name. App availability and language
          options are shown only where confirmed.
        </Notice>

        <section id="item-emergency-numbers" tabIndex={-1} aria-labelledby="emergency-title" className="panel mt-6 border-2 border-terracotta-ink p-5 outline-none sm:p-6">
          <h2 id="emergency-title" className="flex items-center gap-2 text-2xl">
            <Siren className="h-6 w-6 text-terracotta-ink" aria-hidden="true" /> Emergency in Taiwan
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {EMERGENCY_NUMBERS.map((e) => (
              <li key={e.number}>
                <a href={`tel:${e.number}`} className="flex min-h-11 items-center gap-4 rounded-lg bg-blush px-4 py-3 no-underline hover:underline" aria-label={`Call ${e.number}, ${e.label}`}>
                  <Phone className="h-5 w-5 shrink-0 text-terracotta-ink" aria-hidden="true" />
                  <span className="font-display text-4xl font-semibold text-terracotta-ink">{e.number}</span>
                  <span>
                    <span className="block font-semibold text-charcoal">{e.label}</span>
                    <span lang="zh-Hant" className="zh text-sm text-muted">
                      {e.chinese}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-charcoal">
            For non-emergency questions in English, use the Foreigners in Taiwan hotline (1990) listed below. Need the words?{' '}
            <Link to="/arrive/mandarin?focus=help">Emergency phrases in the Mandarin Survival Kit</Link>.
          </p>
        </section>

        <div className="mt-6 space-y-4">
          <SearchField value={query} onChange={setQuery} label="Search resources" placeholder="Search, e.g. “weather”, “bus” or “immigration”" />
          <ChipGroup
            label="Category"
            options={RESOURCE_CATEGORIES}
            selected={categories}
            onToggle={(id) => setCategories((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))}
            allLabel="All"
            onAll={() => setCategories([])}
          />
          <button type="button" className="chip" aria-pressed={bookmarkedOnly} onClick={() => setBookmarkedOnly((b) => !b)}>
            <Bookmark className="h-4 w-4" aria-hidden="true" /> My bookmarks ({state.resourceBookmarks.length})
          </button>
          <ResultCount shown={filtered.length} total={RESOURCES.length} noun="resources" onClear={clear} />
        </div>

        <div className="mt-6">
          {filtered.length === 0 ? (
            <EmptyState icon={<Bookmark className="h-6 w-6" aria-hidden="true" />} title={bookmarkedOnly && state.resourceBookmarks.length === 0 ? 'No bookmarks yet' : 'No resources found'}>
              {bookmarkedOnly && state.resourceBookmarks.length === 0 ? 'Use the bookmark button on any resource to keep it here and in My Compass.' : 'Try another search or category.'}
            </EmptyState>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r) => {
                const saved = has('resourceBookmarks', r.id)
                return (
                  <li key={r.id} id={`item-${r.id}`} className="panel flex flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">{RESOURCE_CATEGORIES.find((c) => c.id === r.category)?.label}</p>
                      <button
                        type="button"
                        className="icon-btn -mr-2 -mt-2"
                        aria-pressed={saved}
                        aria-label={`Bookmark ${r.name}`}
                        onClick={() => announce(toggle('resourceBookmarks', r.id) ? `${r.name} bookmarked` : `${r.name} removed from bookmarks`)}
                      >
                        <Bookmark className={`h-5 w-5 ${saved ? 'fill-terracotta text-terracotta-ink' : ''}`} aria-hidden="true" />
                      </button>
                    </div>
                    <h2 className="text-xl">{r.name}</h2>
                    <p className="mt-2 text-sm">{r.description}</p>
                    <p className="mt-2 flex-1 text-sm text-muted">
                      <span className="font-semibold text-jade">Why it helps: </span>
                      {r.whyUseful}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5 text-xs" aria-label="Availability">
                      {r.platforms.map((p) => (
                        <li key={p} className="tag bg-lime-50 text-sage-ink">
                          {p === 'Web' ? <Globe className="h-3 w-3" aria-hidden="true" /> : <Smartphone className="h-3 w-3" aria-hidden="true" />} {p}
                        </li>
                      ))}
                      {r.english === true && <li className="tag bg-tint text-jade">English available</li>}
                      {r.english === undefined && <li className="tag bg-page text-muted">English: not confirmed</li>}
                    </ul>
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-sm">
                      <ExternalLink href={r.url} className="font-semibold">
                        Visit website
                      </ExternalLink>
                      <VerifiedTag date={r.verified} />
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}
