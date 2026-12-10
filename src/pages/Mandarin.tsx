import { Gamepad2, Hash, ScanEye, Heart, Layers, List, Scale, Type, VolumeX } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Notice } from '../components/common/Notice'
import { PageHeader } from '../components/common/PageHeader'
import { ProgressBar } from '../components/common/ProgressBar'
import { ChipGroup, EmptyState, ResultCount, SearchField } from '../components/common/Toolbar'
import { CharacterIndex } from '../components/interactive/CharacterIndex'
import { CharacterRecognition } from '../components/interactive/CharacterRecognition'
import { Flashcards } from '../components/interactive/Flashcards'
import { ListeningGame } from '../components/interactive/ListeningGame'
import { NumbersGuide } from '../components/interactive/NumbersGuide'
import { RulesGuide } from '../components/interactive/RulesGuide'
import { PhraseActions } from '../components/interactive/PhraseActions'
import { ShowCard } from '../components/interactive/ShowCard'
import { moduleById } from '../data/modules'
import { PHRASE_CATEGORIES, PHRASES } from '../data/phrases'
import { useProgress } from '../hooks/ProgressContext'
import { useFocusParam } from '../hooks/useFocusParam'
import type { Phrase, PhraseCategory } from '../types/content'
import { percent } from '../utils/progress'
import { isSpeechSupported } from '../utils/speech'
import { filterPhrases } from '../utils/filters'

type Mode = 'list' | 'cards' | 'chars' | 'numbers' | 'rules' | 'recognise' | 'game'

const MODES: { id: Mode; label: string; icon: typeof List }[] = [
  { id: 'list', label: 'Phrasebook', icon: List },
  { id: 'cards', label: 'Flashcards', icon: Layers },
  { id: 'chars', label: 'Characters', icon: Type },
  { id: 'numbers', label: 'Numbers', icon: Hash },
  { id: 'rules', label: 'Rules', icon: Scale },
  { id: 'recognise', label: 'Recognition', icon: ScanEye },
  { id: 'game', label: 'Listening game', icon: Gamepad2 },
]

export default function Mandarin() {
  const info = moduleById('mandarin')
  const { state } = useProgress()
  const [params, setParams] = useSearchParams()
  const modeParam = params.get('mode')
  const mode: Mode = MODES.some((m) => m.id === modeParam) ? (modeParam as Mode) : 'list'
  const [query, setQuery] = useState('')
  const [categories, setCategories] = useState<PhraseCategory[]>([])
  const [favouritesOnly, setFavouritesOnly] = useState(params.get('saved') === '1')
  const [enlarged, setEnlarged] = useState<Phrase | null>(null)
  const [speechOk] = useState(isSpeechSupported)

  useFocusParam(() => {
    setQuery('')
    setCategories([])
    setFavouritesOnly(false)
  })

  const filtered = useMemo(() => filterPhrases(PHRASES, query, categories, favouritesOnly, state.phraseFavourites), [query, categories, favouritesOnly, state.phraseFavourites])
  const learned = state.phraseLearned.length

  const setMode = (m: Mode) => {
    const next = new URLSearchParams(params)
    if (m !== 'list') next.set('mode', m)
    else next.delete('mode')
    next.delete('focus')
    next.delete('view')
    next.delete('q')
    setParams(next, { replace: true })
  }
  const clear = () => {
    setQuery('')
    setCategories([])
    setFavouritesOnly(false)
  }

  return (
    <>
      <PageHeader
        eyebrow="Arrive"
        title={info.title}
        subtitle={info.subtitle}
        crumbs={[{ label: 'Home', path: '/' }, { label: 'Arrive', path: '/arrive' }, { label: info.title }]}
        image="images/night-market.webp"
        imageAlt="The illuminated entrance gate of Raohe Street Night Market in Taipei"
      >
        <div className="max-w-md">
          <ProgressBar value={percent(learned, PHRASES.length)} label="Phrases learned" detail={`${learned} of ${PHRASES.length}`} />
        </div>
      </PageHeader>

      <div className="container-page py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="View mode" className="inline-flex flex-wrap rounded-lg border border-line bg-paper p-1">
            {MODES.map((m) => (
              <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)} className={`btn ${mode === m.id ? 'bg-forest text-ivory' : 'text-jade'}`}>
                <m.icon className="h-4 w-4" aria-hidden="true" /> {m.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted">
            <Heart className="mr-1 inline h-4 w-4 text-terracotta-ink" aria-hidden="true" />
            {state.phraseFavourites.length} saved
          </p>
        </div>

        {!speechOk && (
          <div className="mb-6">
            <Notice title="Audio is not available in this browser" tone="warning">
              <span className="inline-flex items-center gap-1">
                <VolumeX className="h-4 w-4" aria-hidden="true" /> Use the Pinyin with tone marks to pronounce each phrase, or try another browser for audio.
              </span>
            </Notice>
          </div>
        )}

        {mode === 'chars' ? (
          <CharacterIndex speechOk={speechOk} />
        ) : mode === 'numbers' ? (
          <NumbersGuide speechOk={speechOk} />
        ) : mode === 'rules' ? (
          <RulesGuide speechOk={speechOk} />
        ) : mode === 'recognise' ? (
          <CharacterRecognition speechOk={speechOk} onListeningGame={() => setMode('game')} />
        ) : mode === 'game' ? (
          <ListeningGame speechOk={speechOk} />
        ) : (
          <>
            <div className="mb-6 space-y-4">
              <SearchField value={query} onChange={setQuery} label="Search phrases" placeholder="Search in English, 中文 or Pinyin (tone marks optional)" />
              <ChipGroup
                label="Category"
                options={PHRASE_CATEGORIES}
                selected={categories}
                onToggle={(id) => setCategories((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))}
                allLabel="All"
                onAll={() => setCategories([])}
              />
              <button type="button" className="chip" aria-pressed={favouritesOnly} onClick={() => setFavouritesOnly((f) => !f)}>
                <Heart className="h-4 w-4" aria-hidden="true" /> Saved phrases only
              </button>
              <ResultCount shown={filtered.length} total={PHRASES.length} noun="phrases" onClear={clear} />
            </div>

            {mode === 'cards' ? (
              <Flashcards phrases={filtered} speechOk={speechOk} onEnlarge={setEnlarged} />
            ) : filtered.length === 0 ? (
              <EmptyState icon={<Heart className="h-6 w-6" aria-hidden="true" />} title={favouritesOnly && state.phraseFavourites.length === 0 ? 'No saved phrases yet' : 'No phrases found'}>
                {favouritesOnly && state.phraseFavourites.length === 0 ? 'Tap the heart on any phrase to save it here.' : 'Try another word, or clear the filters.'}
              </EmptyState>
            ) : (
              <ul className="grid gap-4 md:grid-cols-2">
                {filtered.map((p) => (
                  <li key={p.id} id={`item-${p.id}`} className="panel flex flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sage-ink">{PHRASE_CATEGORIES.find((c) => c.id === p.category)?.label}</p>
                    <p className="mt-1 font-medium text-charcoal">{p.english}</p>
                    <p lang="zh-Hant" className="zh mt-2 text-3xl font-semibold text-jade">
                      {p.chinese}
                    </p>
                    <p className="mt-1 font-medium text-terracotta-ink">{p.pinyin}</p>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.context}</p>
                    <div className="mt-3 border-t border-line pt-2">
                      <PhraseActions phrase={p} speechOk={speechOk} onEnlarge={() => setEnlarged(p)} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        <p className="mt-10 text-xs text-muted">
          Phrases use Taiwanese Mandarin vocabulary and Traditional Chinese characters. Pinyin shows dictionary tones; in speech, some tones change (for example 不 before a fourth tone is pronounced
          bú).
        </p>
      </div>

      <ShowCard
        open={!!enlarged}
        onClose={() => setEnlarged(null)}
        title={enlarged?.english ?? ''}
        chinese={enlarged?.chinese ?? ''}
        pinyin={enlarged?.pinyin ?? ''}
        english={enlarged?.english ?? ''}
      />
    </>
  )
}
