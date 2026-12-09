import { ArrowRight, SearchX } from 'lucide-react'
import { useMemo, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { groupResults, isSearchable, searchSite } from '../../utils/search'
import { Modal } from '../common/Modal'
import { SearchField } from '../common/Toolbar'

const SUGGESTIONS = ['EasyCard', 'ARC', 'vegetarian', 'MRT', 'printing', 'Tainan', 'garbage', 'thank you']

export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const results = useMemo(() => searchSite(query), [query])
  const groups = useMemo(() => groupResults(results), [results])

  const go = (path: string) => {
    onClose()
    navigate(path)
  }

  // Arrow keys move between results for keyboard users.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[data-result]'))
    if (!items.length) return
    e.preventDefault()
    const idx = items.indexOf(document.activeElement as HTMLButtonElement)
    const next = e.key === 'ArrowDown' ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length
    items[idx === -1 && e.key === 'ArrowDown' ? 0 : next].focus()
  }

  const trimmed = query.trim()
  return (
    <Modal open onClose={onClose} title="Search Taiwan Student Compass" size="full">
      <div onKeyDown={onKeyDown}>
        <SearchField value={query} onChange={setQuery} label="Search all content" placeholder="Try “EasyCard”, “捷運” or “vegetarian”" />
        <p className="mt-2 text-xs text-muted">Searches pages, tasks, phrases and Chinese characters (English, Chinese or Pinyin), food, stores, culture, destinations and resources.</p>

        {!isSearchable(trimmed) ? (
          <div className="mt-6">
            <p className="text-sm font-semibold text-charcoal">Popular searches</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="mt-8 text-center" role="status">
            <SearchX className="mx-auto h-8 w-8 text-muted" aria-hidden="true" />
            <p className="mt-2 font-semibold">No results for “{trimmed}”</p>
            <p className="text-sm text-muted">Check the spelling, try a shorter word, or browse the guides from the home page.</p>
          </div>
        ) : (
          <div className="mt-5 space-y-6">
            <p className="sr-only" role="status">
              {results.length} results
            </p>
            {groups.map(([category, items]) => (
              <section key={category} aria-label={category}>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                  {category} <span className="font-normal">({items.length})</span>
                </h3>
                <ul className="mt-2 divide-y divide-line rounded-lg border border-line">
                  {items.map((r) => (
                    <li key={`${r.category}-${r.id}`}>
                      <button type="button" data-result className="group flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-lime-50 focus:bg-lime-50" onClick={() => go(r.path)}>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium text-jade">{r.title}</span>
                          <span className="block truncate text-sm text-muted">{r.subtitle}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-muted group-hover:text-jade" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}
