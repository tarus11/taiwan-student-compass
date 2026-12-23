import { ArrowRight, CheckCircle2, Gamepad2, PenLine, RotateCcw, Snail, Volume2, XCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CHARACTER_GROUPS } from '../../data/characters'
import { useAnnounce } from '../../hooks/Announcer'
import type { HanziEntry } from '../../types/content'
import { DIRECTIONS, groupLabel, makeQuestions, type RecognitionDirection, type RecognitionSet } from '../../utils/recognition'
import { speakMandarin } from '../../utils/speech'
import { ListenButton } from './MandarinText'
import { StrokeOrder } from './StrokeOrder'

const SETS: { id: RecognitionSet; label: string }[] = [{ id: 'all', label: 'All characters' }, ...CHARACTER_GROUPS]

/**
 * Character recognition: Character → Meaning or Meaning → Character, four
 * options and one correct, with the category of each character shown on the card.
 */
export function CharacterRecognition({ speechOk, onListeningGame }: { speechOk: boolean; onListeningGame: () => void }) {
  const [set, setSet] = useState<RecognitionSet>('greetings')
  const [direction, setDirection] = useState<RecognitionDirection>('char-meaning')
  const [round, setRound] = useState(0)

  return (
    <div>
      <p className="max-w-3xl leading-relaxed text-charcoal">
        Check that you can read the characters from the Characters tab before you try the listening game. Four options, one correct. Use the number keys 1 to 4 to answer and Enter for the next
        character.
      </p>
      <div className="mt-5 space-y-4">
        <div>
          <p className="mb-2 text-xs font-bold tracking-wide text-muted uppercase">Category</p>
          <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
            {SETS.map((s) => (
              <button key={s.id} type="button" className="chip" aria-pressed={set === s.id} onClick={() => setSet(s.id)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold tracking-wide text-muted uppercase">Direction</p>
          <div role="group" aria-label="Direction" className="flex flex-wrap gap-2">
            {DIRECTIONS.map((d) => (
              <button key={d.id} type="button" className="chip" aria-pressed={direction === d.id} onClick={() => setDirection(d.id)}>
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <Round key={`${set}-${direction}-${round}`} set={set} direction={direction} speechOk={speechOk} onRestart={() => setRound((r) => r + 1)} onListeningGame={onListeningGame} />
    </div>
  )
}

function Round({
  set,
  direction,
  speechOk,
  onRestart,
  onListeningGame,
}: {
  set: RecognitionSet
  direction: RecognitionDirection
  speechOk: boolean
  onRestart: () => void
  onListeningGame: () => void
}) {
  const announce = useAnnounce()
  const [questions] = useState(() => makeQuestions(set))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState<HanziEntry[]>([])
  const [strokesOf, setStrokesOf] = useState<HanziEntry | null>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const done = index >= questions.length
  const q = done ? null : questions[index]
  const toMeaning = direction === 'char-meaning'
  const prompt = DIRECTIONS.find((d) => d.id === direction)!.prompt

  const pick = (id: string) => {
    if (!q || picked) return
    setPicked(id)
    const right = id === q.item.id
    if (right) setScore((s) => s + 1)
    else setMissed((m) => [...m, q.item])
    announce(right ? `Correct. ${q.item.char}, ${q.item.pinyin}, ${q.item.meaning}.` : `Not quite. ${q.item.char}, ${q.item.pinyin}, means ${q.item.meaning}.`)
  }
  const next = () => {
    setPicked(null)
    setIndex((i) => i + 1)
  }

  // Number keys answer; focus moves to Next once an answer is chosen.
  const pickRef = useRef(pick)
  useEffect(() => {
    pickRef.current = pick
  })
  useEffect(() => {
    if (picked) nextRef.current?.focus()
  }, [picked])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || strokesOf) return
      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      const n = Number(e.key)
      if (q && n >= 1 && n <= q.options.length) pickRef.current(q.options[n - 1].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [q, strokesOf])

  const strokes = <StrokeOrder char={strokesOf?.char ?? null} meaning={strokesOf?.meaning ?? ''} onClose={() => setStrokesOf(null)} />

  if (!q) {
    return (
      <div className="mt-8 space-y-6">
        <div className="panel mx-auto max-w-3xl p-8 text-center">
          <h2 className="text-3xl">Round complete</h2>
          <p className="mt-2 text-5xl font-bold text-jade">
            {score} <span className="text-2xl text-charcoal">of {questions.length}</span>
          </p>
          <p className="mt-2 text-charcoal">{missed.length === 0 ? 'Every character right. Ready for the listening game?' : 'Practise the characters below, then try again.'}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn-primary" onClick={onRestart}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
            <button type="button" className="btn-ghost border border-line" onClick={onListeningGame}>
              <Gamepad2 className="h-4 w-4" aria-hidden="true" /> Go to the listening game
            </button>
          </div>
        </div>
        {missed.length > 0 && (
          <section aria-labelledby="recognition-practise" className="mx-auto max-w-3xl">
            <h3 id="recognition-practise" className="text-xl">
              Characters to practise
            </h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {missed.map((m) => (
                <li key={m.id} className="panel flex items-center justify-between gap-3 p-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span lang="zh-Hant" className="zh text-4xl font-semibold text-jade">
                      {m.char}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-terracotta-ink">{m.pinyin}</p>
                      <p className="text-sm text-charcoal">{m.meaning}</p>
                      <p className="text-xs text-muted">{groupLabel(m.group)}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <ListenButton text={m.char} label={`Listen: ${m.char}, ${m.meaning}`} speechOk={speechOk} />
                    <button type="button" className="icon-btn" aria-label={`Strokes: how to write ${m.char} (${m.meaning})`} onClick={() => setStrokesOf(m)}>
                      <PenLine className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {strokes}
      </div>
    )
  }

  const answered = picked !== null
  const right = picked === q.item.id
  // In Meaning → Character the sound and strokes would hint at the answer, so they appear after answering.
  const showTools = toMeaning || answered

  return (
    <div className="panel mx-auto mt-8 max-w-3xl p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <p data-testid="recognition-category">{groupLabel(set === 'all' ? q.item.group : set)} · Character recognition</p>
        <p>
          Character {index + 1} of {questions.length}
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label="Round progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index}>
        <div className="h-full rounded-full bg-forest transition-[width]" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <p className="mt-3 text-charcoal">{prompt}</p>

      <div className="mt-4 text-center" data-testid="recognition-question" data-key={q.item.id}>
        {toMeaning ? (
          <p lang="zh-Hant" className="zh text-7xl leading-tight font-semibold text-jade sm:text-8xl">
            {q.item.char}
          </p>
        ) : (
          <p className="text-3xl font-semibold text-jade sm:text-4xl">{q.item.meaning}</p>
        )}
        {answered && (
          <p className="mt-2 text-lg">
            {!toMeaning && (
              <span lang="zh-Hant" className="zh mr-2 text-3xl font-semibold text-jade">
                {q.item.char}
              </span>
            )}
            <span className="font-semibold text-terracotta-ink">{q.item.pinyin}</span>
            {toMeaning && <span className="text-charcoal"> · {q.item.meaning}</span>}
            <span className="block text-sm text-muted">
              Seen in: {q.item.where} ·{' '}
              <span lang="zh-Hant" className="zh font-semibold text-jade">
                {q.item.word}
              </span>{' '}
              {q.item.wordPinyin}, {q.item.wordEnglish}
            </span>
          </p>
        )}
      </div>

      {showTools && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {speechOk && (
            <>
              <button type="button" className="btn-ghost border border-line" onClick={() => speakMandarin(q.item.char)}>
                <Volume2 className="h-4 w-4" aria-hidden="true" /> Listen
              </button>
              <button type="button" className="btn-ghost border border-line" onClick={() => speakMandarin(q.item.char, 0.6)}>
                <Snail className="h-4 w-4" aria-hidden="true" /> Slow
              </button>
            </>
          )}
          <button type="button" className="btn-ghost border border-line" aria-label={`Write: stroke order of ${q.item.char}`} onClick={() => setStrokesOf(q.item)}>
            <PenLine className="h-4 w-4" aria-hidden="true" /> Write
          </button>
        </div>
      )}

      <ul className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Answer choices">
        {q.options.map((o, i) => {
          const isRight = o.id === q.item.id
          const state = answered ? (isRight ? 'right' : o.id === picked ? 'wrong' : 'other') : 'open'
          const cls =
            state === 'right'
              ? 'border-forest bg-forest text-ivory'
              : state === 'wrong'
                ? 'border-terracotta-ink bg-blush text-terracotta-ink'
                : state === 'other'
                  ? 'border-line bg-paper text-muted opacity-60'
                  : 'border-line bg-paper text-jade hover:border-sage hover:bg-lime-50'
          return (
            <li key={o.id}>
              <button
                type="button"
                data-key={o.id}
                disabled={answered}
                onClick={() => pick(o.id)}
                className={`flex min-h-16 w-full items-center gap-3 rounded-lg border-2 px-4 py-3 text-left transition-colors disabled:cursor-default ${cls}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-current text-xs font-semibold opacity-80" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  {toMeaning ? (
                    <span className="text-lg font-medium">{o.meaning}</span>
                  ) : (
                    <span lang="zh-Hant" className="zh text-3xl font-semibold">
                      {o.char}
                    </span>
                  )}
                  {answered && (state === 'right' || state === 'wrong') && <span className="block text-sm font-semibold">{toMeaning ? `${o.char} ${o.pinyin}` : `${o.pinyin} · ${o.meaning}`}</span>}
                </span>
                {state === 'right' && <CheckCircle2 className="h-5 w-5 shrink-0" aria-label="Correct answer" />}
                {state === 'wrong' && <XCircle className="h-5 w-5 shrink-0" aria-label="Your answer" />}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold text-charcoal" aria-live="off">
          Score {score}
        </p>
        {answered && (
          <div className="flex flex-wrap items-center gap-3">
            <p className={`flex items-center gap-1 font-semibold ${right ? 'text-sage-ink' : 'text-terracotta-ink'}`}>
              {right ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> : <XCircle className="h-5 w-5" aria-hidden="true" />}
              {right ? 'Correct!' : 'Not quite.'}
            </p>
            <button ref={nextRef} type="button" className="btn-primary" onClick={next}>
              {index + 1 === questions.length ? 'See results' : 'Next'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {strokes}
    </div>
  )
}
