import { BookOpen, LibraryBig, PenLine, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CHARACTER_GROUPS, CHARACTERS } from '../../data/characters'
import type { CharacterGroup, HanziEntry } from '../../types/content'
import { useFocusParam } from '../../hooks/useFocusParam'
import { filterCharacters } from '../../utils/filters'
import { ChipGroup, EmptyState, ResultCount, SearchField } from '../common/Toolbar'
import { DictionarySearch } from './DictionarySearch'
import { ListenButton } from './MandarinText'
import { StrokeOrder } from './StrokeOrder'

/**
 * Character index: common characters from signs, menus and price tags, each
 * with Pinyin, meaning, where it is usually seen, an everyday word, audio
 * and an animated stroke order.
 */
export function CharacterIndex({ speechOk }: { speechOk: boolean }) {
  // ?view=dictionary&q=… (from site-wide search) opens the dictionary with that search.
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const dictionary = params.get('view') === 'dictionary'
  return <CharacterViews key={`${dictionary}-${q}`} speechOk={speechOk} initialView={dictionary ? 'dictionary' : 'common'} initialQuery={q} />
}

function CharacterViews({ speechOk, initialView, initialQuery }: { speechOk: boolean; initialView: 'common' | 'dictionary'; initialQuery: string }) {
  const [view, setView] = useState(initialView)
  return (
    <div>
      <div role="group" aria-label="Character list" className="mb-6 flex flex-wrap gap-2">
        <button type="button" className="chip" aria-pressed={view === 'common'} onClick={() => setView('common')}>
          <BookOpen className="h-4 w-4" aria-hidden="true" /> Common characters ({CHARACTERS.length})
        </button>
        <button type="button" className="chip" aria-pressed={view === 'dictionary'} onClick={() => setView('dictionary')}>
          <LibraryBig className="h-4 w-4" aria-hidden="true" /> All characters (dictionary)
        </button>
      </div>
      {view === 'common' ? <CommonCharacters speechOk={speechOk} /> : <DictionarySearch speechOk={speechOk} initialQuery={initialQuery} />}
    </div>
  )
}

function CommonCharacters({ speechOk }: { speechOk: boolean }) {
  const [query, setQuery] = useState('')
  const [groups, setGroups] = useState<CharacterGroup[]>([])
  const [strokesOf, setStrokesOf] = useState<HanziEntry | null>(null)
  const filtered = useMemo(() => filterCharacters(CHARACTERS, query, groups), [query, groups])
  const clear = () => {
    setQuery('')
    setGroups([])
  }
  // Opened from site-wide search: clear filters so the focused card is visible.
  useFocusParam(clear)

  return (
    <div>
      <p className="max-w-3xl leading-relaxed text-charcoal">
        Characters you will see on signs, menus and price tags. Each card shows the Pinyin, the meaning, where you usually see it and an everyday word that uses it. Tap Strokes to see how to write it.
        Learning to recognise a few dozen helps you read signs long before you can speak much Mandarin. For any other character, open the full dictionary.
      </p>
      <div className="mt-5 space-y-4">
        <SearchField value={query} onChange={setQuery} label="Search characters" placeholder="Search a character, Pinyin or meaning, e.g. “exit” or “chu”" />
        <ChipGroup
          label="Where you see them"
          options={CHARACTER_GROUPS}
          selected={groups}
          onToggle={(id) => setGroups((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]))}
          allLabel="All"
          onAll={() => setGroups([])}
        />
        <ResultCount shown={filtered.length} total={CHARACTERS.length} noun="characters" onClear={clear} />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={<Search className="h-6 w-6" aria-hidden="true" />} title="No characters found">
            Try another word, or clear the filters.
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Character index">
          {filtered.map((c) => (
            <li key={c.id} id={`item-${c.id}`} className="panel flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <p lang="zh-Hant" className="zh text-5xl leading-none font-semibold text-jade">
                  {c.char}
                </p>
                <span className="tag bg-sand text-charcoal" title="Where you usually see it">
                  {c.where}
                </span>
              </div>
              <p className="mt-3 text-xl font-semibold text-terracotta-ink">{c.pinyin}</p>
              <p className="text-lg text-charcoal">{c.meaning}</p>
              <p className="mt-2 mb-4 text-sm text-muted">
                <span lang="zh-Hant" className="zh font-semibold text-jade">
                  {c.word}
                </span>{' '}
                {c.wordPinyin} · {c.wordEnglish}
              </p>
              <div className="mt-auto flex gap-2">
                {speechOk && (
                  <span className="rounded-lg border border-line">
                    <ListenButton text={`${c.char}。${c.word}`} label={`Listen: ${c.char}, ${c.meaning}`} speechOk={speechOk} />
                  </span>
                )}
                <button type="button" className="btn-ghost flex-1 border border-line" aria-label={`Strokes: how to write ${c.char} (${c.meaning})`} onClick={() => setStrokesOf(c)}>
                  <PenLine className="h-4 w-4" aria-hidden="true" /> Strokes
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <StrokeOrder char={strokesOf?.char ?? null} meaning={strokesOf?.meaning ?? ''} onClose={() => setStrokesOf(null)} />
    </div>
  )
}
