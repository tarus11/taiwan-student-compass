import { BookA, Loader2, PenLine, Search } from 'lucide-react'
import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { CHARACTERS } from '../../data/characters'
import { STROKE_RULES } from '../../data/rules'
import { asset } from '../../utils/assets'
import { prepareEntries, searchDictionary, type DictEntry, type DictionaryFile } from '../../utils/dictionary'
import { EmptyState, SearchField } from '../common/Toolbar'
import { ExternalLink } from '../common/ExternalLink'
import { ListenButton } from './MandarinText'
import { StrokeOrder } from './StrokeOrder'

type Load = { status: 'loading' } | { status: 'error' } | { status: 'ready'; entries: DictEntry[]; file: DictionaryFile }

/** Characters with local stroke-order data (the index characters and the stroke-rule examples). */
const WITH_STROKES = new Set([...CHARACTERS.map((c) => c.char), ...STROKE_RULES.flatMap((r) => (r.examples ?? []).map((e) => e.chinese))])
const COMMON = new Map(CHARACTERS.map((c) => [c.char, c]))

async function loadFile(name: string): Promise<{ entries: DictEntry[]; file: DictionaryFile }> {
  const res = await fetch(asset(`dictionary/${name}`))
  if (!res.ok) throw new Error(String(res.status))
  const file = (await res.json()) as DictionaryFile
  return { file, entries: prepareEntries(file.entries) }
}

/** Search every Traditional character (and optionally words) by English, Pinyin or characters. */
export function DictionarySearch({ speechOk }: { speechOk: boolean }) {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const [withWords, setWithWords] = useState(false)
  const [chars, setChars] = useState<Load>({ status: 'loading' })
  const [words, setWords] = useState<Load | null>(null)
  const [strokesOf, setStrokesOf] = useState<DictEntry | null>(null)

  useEffect(() => {
    let live = true
    loadFile('characters.json').then(
      (r) => live && setChars({ status: 'ready', ...r }),
      () => live && setChars({ status: 'error' }),
    )
    return () => {
      live = false
    }
  }, [])

  const toggleWords = () => {
    const next = !withWords
    setWithWords(next)
    if (next && (!words || words.status === 'error')) {
      setWords({ status: 'loading' })
      loadFile('words.json').then(
        (r) => setWords({ status: 'ready', ...r }),
        () => setWords({ status: 'error' }),
      )
    }
  }

  const charResult = useMemo(() => (chars.status === 'ready' ? searchDictionary(chars.entries, deferred, 40) : null), [chars, deferred])
  const wordResult = useMemo(() => (withWords && words?.status === 'ready' ? searchDictionary(words.entries, deferred, 40) : null), [withWords, words, deferred])
  const characterCount = useMemo(() => (chars.status === 'ready' ? new Set(chars.entries.map((e) => e.trad)).size : 0), [chars])
  const busy = deferred !== query

  if (chars.status === 'loading')
    return (
      <p className="mt-6 flex items-center gap-2 text-charcoal" role="status">
        <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /> Loading the dictionary…
      </p>
    )
  if (chars.status === 'error')
    return (
      <p className="mt-6 text-terracotta-ink" role="alert">
        The dictionary could not be loaded. Check your connection and reload the page.
      </p>
    )

  return (
    <div>
      <p className="max-w-3xl leading-relaxed text-charcoal">
        Look up any of <strong>{characterCount.toLocaleString('en')}</strong> Traditional Chinese characters by English meaning, Pinyin (tone marks or numbers optional, e.g. “nü3” or “lv”) or the
        character itself. Simplified characters are matched to their Traditional form, and typing a whole word lists each of its characters.
      </p>
      <div className="mt-5 space-y-4">
        <SearchField value={query} onChange={setQuery} label="Search the dictionary" placeholder="English, Pinyin or 中文, e.g. “library”, “tushuguan” or 圖" />
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="chip" aria-pressed={withWords} onClick={toggleWords}>
            <BookA className="h-4 w-4" aria-hidden="true" /> Also search words
          </button>
          <span className="text-sm text-muted">Words are a larger download (about 8 MB, loaded only when you turn this on).</span>
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {query && charResult ? `${charResult.total} characters found${wordResult ? `, ${wordResult.total} words found` : ''}` : ''}
      </div>

      {!query.trim() ? (
        <div className="mt-6">
          <EmptyState icon={<Search className="h-6 w-6" aria-hidden="true" />} title="Search to start">
            Try “thank”, “xie” or 謝.
          </EmptyState>
        </div>
      ) : (
        <div className={`mt-6 space-y-8 ${busy ? 'opacity-70' : ''}`}>
          <ResultList title="Characters" result={charResult} speechOk={speechOk} onStrokes={setStrokesOf} />
          {withWords &&
            (words?.status === 'ready' ? (
              <ResultList title="Words" result={wordResult} speechOk={speechOk} onStrokes={setStrokesOf} />
            ) : words?.status === 'error' ? (
              <p className="text-terracotta-ink" role="alert">
                The word list could not be loaded. Turn “Also search words” off and on to try again.
              </p>
            ) : (
              <p className="flex items-center gap-2 text-charcoal" role="status">
                <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /> Loading words…
              </p>
            ))}
        </div>
      )}

      <p className="mt-8 max-w-3xl text-sm text-muted">
        Dictionary data: <ExternalLink href="https://www.mdbg.net/chinese/dictionary?page=cc-cedict">CC-CEDICT</ExternalLink> (MDBG, version {chars.file.date}), adapted under{' '}
        <ExternalLink href={chars.file.licenseUrl}>CC BY-SA 4.0</ExternalLink>. It is a community dictionary: readings follow mainland standard Pinyin, and Taiwan readings are noted as “Taiwan pr.”
        where they differ.
      </p>
      <StrokeOrder char={strokesOf?.trad ?? null} meaning={strokesOf?.english.split(';')[0] ?? ''} onClose={() => setStrokesOf(null)} />
    </div>
  )
}

function ResultList({ title, result, speechOk, onStrokes }: { title: string; result: { total: number; results: DictEntry[] } | null; speechOk: boolean; onStrokes: (e: DictEntry) => void }) {
  if (!result) return null
  const id = `dict-${title.toLowerCase()}`
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-xl">
        {title}{' '}
        <span className="text-base font-normal text-muted">
          {result.total === 0 ? 'none found' : result.total > result.results.length ? `best ${result.results.length} of ${result.total.toLocaleString('en')}` : `${result.total} found`}
        </span>
      </h2>
      {result.results.length > 0 && (
        <ul className="mt-3 grid gap-3 md:grid-cols-2" aria-label={`${title} found`}>
          {result.results.map((e, i) => {
            const common = COMMON.get(e.trad)
            return (
              <li key={`${e.trad}-${e.pinyin}-${i}`} className="panel flex items-start gap-4 p-4">
                <span lang="zh-Hant" className={`zh shrink-0 leading-none font-semibold text-jade ${[...e.trad].length > 2 ? 'text-3xl' : 'text-5xl'}`}>
                  {e.trad}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold text-terracotta-ink">{e.pinyin}</p>
                  <p className="text-charcoal">{e.english}</p>
                  <p className="mt-1 flex flex-wrap gap-2 text-xs text-muted">
                    {e.simp && (
                      <span>
                        Simplified:{' '}
                        <span lang="zh-Hans" className="zh text-sm">
                          {e.simp}
                        </span>
                      </span>
                    )}
                    {common && <span className="tag bg-sand text-charcoal">Common · {common.where}</span>}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-1">
                  <ListenButton text={e.trad} label={`Listen: ${e.trad}, ${e.pinyin}`} speechOk={speechOk} />
                  {WITH_STROKES.has(e.trad) && (
                    <button type="button" className="icon-btn" aria-label={`Strokes: how to write ${e.trad}`} onClick={() => onStrokes(e)}>
                      <PenLine className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
