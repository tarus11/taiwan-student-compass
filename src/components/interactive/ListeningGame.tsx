import { CheckCircle2, Flame, Play, RotateCcw, Settings2, Snail, Timer, Trophy, User, Users, Volume2, XCircle } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useAnnounce } from '../../hooks/Announcer'
import { useProgress } from '../../hooks/ProgressContext'
import { buildDeck, chooseTarget, DECKS, GRID_SIZES, makeOptions, MAX_PLAYERS, ranking, SOLO_SECONDS, winners, WORDS_PER_TURN, type DeckId, type ListeningItem } from '../../utils/listening'
import { speakMandarin } from '../../utils/speech'
import { ListenButton } from './MandarinText'

type Mode = 'solo' | 'party'
type Phase = 'setup' | 'turn-start' | 'playing' | 'results'

interface Game {
  deck: ListeningItem[]
  target: ListeningItem | null
  options: ListeningItem[]
  picked: string | null
  score: number
  streak: number
  bestStreak: number
  answered: number
  missed: string[]
  recent: string[]
  /** Words answered in the current turn (pass-the-phone). */
  word: number
  player: number
  scores: number[]
  round: number
}

const emptyGame = (deck: ListeningItem[], players: number): Game => ({
  deck,
  target: null,
  options: [],
  picked: null,
  score: 0,
  streak: 0,
  bestStreak: 0,
  answered: 0,
  missed: [],
  recent: [],
  word: 0,
  player: 0,
  scores: Array(players).fill(0),
  round: 0,
})

function nextRound(g: Game, size: number): Game {
  const target = chooseTarget(g.deck, g.missed, g.recent)
  return { ...g, target, options: makeOptions(g.deck, target, size), picked: null, recent: [...g.recent, target.key].slice(-12), round: g.round + 1 }
}

const deckLabel = (id: DeckId) => DECKS.find((d) => d.id === id)!.label

/** “Choose the word you heard”: Beat your best (60 seconds) or Pass the phone (2–4 players, 10 words each). */
export function ListeningGame({ speechOk }: { speechOk: boolean }) {
  const announce = useAnnounce()
  const { state, recordListening } = useProgress()
  const nameId = useId()

  const [mode, setMode] = useState<Mode>('solo')
  const [deckId, setDeckId] = useState<DeckId>('greetings')
  const [gridSize, setGridSize] = useState<number>(12)
  const [showPinyin, setShowPinyin] = useState(true)
  const [names, setNames] = useState<string[]>(['Player 1', 'Player 2'])

  const [phase, setPhase] = useState<Phase>('setup')
  const [game, setGame] = useState<Game>(() => emptyGame([], 1))
  const [endAt, setEndAt] = useState(0)
  const [now, setNow] = useState(0)
  const [newBest, setNewBest] = useState(false)

  const gameRef = useRef(game)
  const phaseRef = useRef(phase)
  const finishRef = useRef<() => void>(() => {})
  const timeouts = useRef<number[]>([])

  const pinyinOnOptions = showPinyin && speechOk
  const best = state.listeningBest.find((b) => b.deck === deckId)
  const timeLeft = Math.max(0, Math.ceil((endAt - now) / 1000))

  const finishSolo = () => {
    timeouts.current.forEach((t) => window.clearTimeout(t))
    setPhase('results')
    const isBest = recordListening(deckId, gameRef.current.score)
    setNewBest(isBest)
    announce(`Time is up. You scored ${gameRef.current.score}.${isBest ? ' New best score!' : ''}`)
  }

  useEffect(() => {
    gameRef.current = game
    phaseRef.current = phase
    finishRef.current = finishSolo
  })

  useEffect(() => () => timeouts.current.forEach((t) => window.clearTimeout(t)), [])

  // The countdown for Beat your best.
  useEffect(() => {
    if (phase !== 'playing' || mode !== 'solo') return
    const id = window.setInterval(() => {
      const t = Date.now()
      setNow(t)
      if (t >= endAt) {
        window.clearInterval(id)
        finishRef.current()
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [phase, mode, endAt])

  // Play each new word.
  const target = game.target
  useEffect(() => {
    if (phase !== 'playing' || !speechOk || !target) return
    const t = window.setTimeout(() => speakMandarin(target.chinese), 300)
    return () => window.clearTimeout(t)
  }, [phase, game.round, target, speechOk])

  const start = () => {
    const deck = buildDeck(deckId)
    const players = mode === 'solo' ? 1 : names.length
    const fresh = emptyGame(deck, players)
    setNewBest(false)
    if (mode === 'solo') {
      const t = Date.now()
      setNow(t)
      setEndAt(t + SOLO_SECONDS * 1000)
      setGame(nextRound(fresh, gridSize))
      setPhase('playing')
    } else {
      setGame(fresh)
      setPhase('turn-start')
    }
  }

  const startTurn = () => {
    setGame((g) => nextRound({ ...g, missed: [], recent: [] }, gridSize))
    setPhase('playing')
  }

  const endTurn = (g: Game) => {
    const scores = [...g.scores]
    scores[g.player] = g.score
    if (g.player + 1 < names.length) {
      setGame({ ...g, scores, player: g.player + 1, score: 0, streak: 0, word: 0, picked: null })
      setPhase('turn-start')
      announce(`${names[g.player]} scored ${g.score}. Pass the phone to ${names[g.player + 1]}.`)
    } else {
      setGame({ ...g, scores })
      setPhase('results')
      const top = winners(names.map((name, i) => ({ name, score: scores[i] })))
      announce(top.length > 1 ? `It is a tie between ${top.map((p) => p.name).join(' and ')}.` : `${top[0].name} wins!`)
    }
  }

  const advance = () => {
    if (phaseRef.current !== 'playing') return
    const g = gameRef.current
    if (mode === 'party' && g.word >= WORDS_PER_TURN) endTurn(g)
    else setGame(nextRound(g, gridSize))
  }

  const pick = (key: string) => {
    if (!target || game.picked) return
    const correct = key === target.key
    const streak = correct ? game.streak + 1 : 0
    setGame({
      ...game,
      picked: key,
      score: game.score + (correct ? 1 : 0),
      streak,
      bestStreak: Math.max(game.bestStreak, streak),
      answered: game.answered + 1,
      missed: correct ? game.missed.filter((k) => k !== target.key) : [...game.missed.filter((k) => k !== target.key), target.key],
      word: game.word + 1,
    })
    announce(correct ? 'Correct!' : `Not quite. It was ${target.chinese}, ${target.pinyin}, ${target.english}.`)
    timeouts.current.push(window.setTimeout(advance, correct ? 700 : 1800))
  }

  // ---------- Setup ----------
  if (phase === 'setup') {
    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl">Choose the word you heard</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-charcoal">
            Listen to a Mandarin word, then tap it in the grid. Wrong answers come back later so you can learn them.
            {!speechOk && ' Audio is not available in this browser, so the game shows the Pinyin to read instead.'}
          </p>
        </div>

        <div role="group" aria-label="Game mode" className="grid gap-4 md:grid-cols-2">
          {(
            [
              { id: 'solo', icon: Timer, title: 'Beat your best', text: `Get as many right as you can in ${SOLO_SECONDS} seconds. Your best score for each word set is saved on this device.` },
              { id: 'party', icon: Users, title: 'Pass the phone', text: `2 to ${MAX_PLAYERS} players take turns on one device, ${WORDS_PER_TURN} words each. The highest score wins.` },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`panel flex items-start gap-3 p-5 text-left transition-colors ${mode === m.id ? 'border-forest ring-2 ring-forest' : 'hover:bg-lime-50'}`}
            >
              <m.icon className="mt-1 h-6 w-6 shrink-0 text-sage-ink" aria-hidden="true" />
              <span>
                <span className="block text-xl font-semibold text-jade">{m.title}</span>
                <span className="mt-1 block leading-relaxed text-charcoal">{m.text}</span>
              </span>
            </button>
          ))}
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Word set</legend>
          <div className="flex flex-wrap gap-2">
            {DECKS.map((d) => (
              <button key={d.id} type="button" className="chip" aria-pressed={deckId === d.id} onClick={() => setDeckId(d.id)}>
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap gap-8">
          <fieldset>
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Words in the grid</legend>
            <div className="flex flex-wrap gap-2">
              {GRID_SIZES.map((n) => (
                <button key={n} type="button" className="chip" aria-pressed={gridSize === n} onClick={() => setGridSize(n)}>
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          {speechOk && (
            <fieldset>
              <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Difficulty</legend>
              <button type="button" className="chip" aria-pressed={!showPinyin} onClick={() => setShowPinyin((p) => !p)}>
                Characters only (hide Pinyin)
              </button>
            </fieldset>
          )}
        </div>

        {mode === 'party' && (
          <fieldset className="panel p-5">
            <legend className="px-1 text-lg font-semibold text-jade">Players</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {names.map((n, i) => (
                <div key={i}>
                  <label htmlFor={`${nameId}-${i}`} className="block text-sm font-medium text-charcoal">
                    Player {i + 1} name
                  </label>
                  <input
                    id={`${nameId}-${i}`}
                    className="field mt-1"
                    maxLength={20}
                    value={n}
                    onChange={(e) => setNames((list) => list.map((x, j) => (j === i ? e.target.value : x)))}
                    onBlur={(e) => !e.target.value.trim() && setNames((list) => list.map((x, j) => (j === i ? `Player ${i + 1}` : x)))}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn-ghost border border-line" disabled={names.length >= MAX_PLAYERS} onClick={() => setNames((l) => [...l, `Player ${l.length + 1}`])}>
                <User className="h-4 w-4" aria-hidden="true" /> Add a player
              </button>
              <button type="button" className="btn-ghost border border-line" disabled={names.length <= 2} onClick={() => setNames((l) => l.slice(0, -1))}>
                Remove the last player
              </button>
            </div>
            <p className="mt-3 text-sm text-muted">Names stay in this game only; they are not saved.</p>
          </fieldset>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="btn-primary text-base" onClick={start}>
            <Play className="h-5 w-5" aria-hidden="true" /> Start
          </button>
          {mode === 'solo' && (
            <p className="text-charcoal">
              <Trophy className="mr-1 inline h-4 w-4 text-terracotta-ink" aria-hidden="true" />
              {best ? `Your best for ${deckLabel(deckId)}: ${best.score}` : `No best score yet for ${deckLabel(deckId)}.`}
            </p>
          )}
        </div>
      </div>
    )
  }

  // ---------- Pass the phone: hand over ----------
  if (phase === 'turn-start') {
    return (
      <div className="panel mx-auto max-w-xl p-8 text-center">
        <Users className="mx-auto h-10 w-10 text-sage-ink" aria-hidden="true" />
        <h2 className="mt-3 text-3xl">{game.player === 0 ? 'Ready?' : 'Pass the phone'}</h2>
        <p className="mt-2 text-xl text-charcoal">
          It is <strong className="text-jade">{names[game.player]}</strong>’s turn: {WORDS_PER_TURN} words.
        </p>
        {game.player > 0 && (
          <p className="mt-2 text-charcoal">
            {names[game.player - 1]} scored {game.scores[game.player - 1]}.
          </p>
        )}
        <button type="button" className="btn-primary mt-6 text-base" onClick={startTurn}>
          <Play className="h-5 w-5" aria-hidden="true" /> Start {names[game.player]}’s turn
        </button>
      </div>
    )
  }

  // ---------- Results ----------
  if (phase === 'results') {
    const missed = game.deck.filter((d) => game.missed.includes(d.key))
    return (
      <div className="space-y-6">
        {mode === 'solo' ? (
          <div className="panel p-8 text-center">
            <Trophy className="mx-auto h-10 w-10 text-terracotta-ink" aria-hidden="true" />
            <h2 className="mt-3 text-3xl">Time’s up!</h2>
            <p className="mt-2 text-5xl font-bold text-jade">{game.score}</p>
            <p className="text-charcoal">
              correct in {SOLO_SECONDS} seconds · {game.answered} answered · best streak {game.bestStreak}
            </p>
            <p className="mt-3 text-lg font-semibold text-terracotta-ink">{newBest ? 'New best score!' : best ? `Your best for ${deckLabel(deckId)} is ${best.score}.` : ''}</p>
          </div>
        ) : (
          <div className="panel p-8">
            <h2 className="text-center text-3xl">
              {(() => {
                const top = winners(names.map((name, i) => ({ name, score: game.scores[i] })))
                return top.length > 1 ? `It’s a tie: ${top.map((p) => p.name).join(' and ')}!` : `${top[0].name} wins!`
              })()}
            </h2>
            <ol className="mx-auto mt-5 max-w-md divide-y divide-line">
              {ranking(names.map((name, i) => ({ name, score: game.scores[i] }))).map((p, i, list) => (
                <li key={`${p.name}-${i}`} className="flex items-center justify-between gap-3 py-3 text-lg">
                  <span className="flex items-center gap-2">
                    {p.score === list[0].score ? <Trophy className="h-5 w-5 text-terracotta-ink" aria-label="Winner" /> : <span className="w-5" />}
                    <span className="font-semibold text-charcoal">{p.name}</span>
                  </span>
                  <span className="font-bold text-jade">
                    {p.score} / {WORDS_PER_TURN}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {missed.length > 0 && (
          <section aria-labelledby="practise-title">
            <h3 id="practise-title" className="text-xl">
              Words to practise
            </h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {missed.map((m) => (
                <li key={m.key} className="panel flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <p lang="zh-Hant" className="zh text-xl font-semibold text-jade">
                      {m.chinese}
                    </p>
                    <p className="text-sm font-medium text-terracotta-ink">{m.pinyin}</p>
                    <p className="text-sm text-charcoal">{m.english}</p>
                  </div>
                  <ListenButton text={m.chinese} label={`Listen: ${m.english}`} speechOk={speechOk} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-primary" onClick={start}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Play again
          </button>
          <button type="button" className="btn-ghost border border-line" onClick={() => setPhase('setup')}>
            <Settings2 className="h-4 w-4" aria-hidden="true" /> Change settings
          </button>
        </div>
      </div>
    )
  }

  // ---------- Playing ----------
  if (!target) return null
  const cols = game.options.length > 12 ? 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-6' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-forest px-5 py-3 text-ivory">
        <p className="font-semibold">{mode === 'solo' ? 'Beat your best' : `${names[game.player]}’s turn`}</p>
        <div className="flex flex-wrap items-center gap-5" aria-live="off">
          {mode === 'solo' ? (
            <p className="flex items-center gap-1.5 font-semibold" aria-label={`${timeLeft} seconds left`}>
              <Timer className="h-5 w-5 text-lime" aria-hidden="true" /> {timeLeft}s
            </p>
          ) : (
            <p className="font-semibold">
              Word {Math.min(game.word + (game.picked ? 0 : 1), WORDS_PER_TURN)} of {WORDS_PER_TURN}
            </p>
          )}
          <p className="font-semibold">Score {game.score}</p>
          <p className="flex items-center gap-1 font-semibold" aria-label={`Streak ${game.streak}`}>
            <Flame className="h-5 w-5 text-lime" aria-hidden="true" /> {game.streak}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {speechOk ? (
          <>
            <button type="button" className="btn-primary" onClick={() => speakMandarin(target.chinese)}>
              <Volume2 className="h-5 w-5" aria-hidden="true" /> Hear it again
            </button>
            <button type="button" className="btn-ghost border border-line" onClick={() => speakMandarin(target.chinese, 0.6)}>
              <Snail className="h-5 w-5" aria-hidden="true" /> Slowly
            </button>
          </>
        ) : (
          <p className="text-xl text-charcoal">
            Choose the word for: <strong className="text-terracotta-ink">{target.pinyin}</strong>
          </p>
        )}
      </div>
      <p className="mt-2 text-center text-charcoal" data-testid="listening-target" data-key={target.key}>
        {game.picked ? '' : 'Choose the word you heard'}
      </p>

      <ul className={`mt-4 grid gap-2 ${cols}`} aria-label="Answer choices">
        {game.options.map((o) => {
          const isTarget = o.key === target.key
          const isPicked = o.key === game.picked
          const state = game.picked ? (isTarget ? 'right' : isPicked ? 'wrong' : 'other') : 'open'
          const cls =
            state === 'right'
              ? 'border-forest bg-forest text-ivory'
              : state === 'wrong'
                ? 'border-terracotta-ink bg-blush text-terracotta-ink'
                : state === 'other'
                  ? 'border-line bg-paper text-muted opacity-60'
                  : 'border-line bg-paper text-jade hover:border-sage hover:bg-lime-50'
          return (
            <li key={o.key}>
              <button
                type="button"
                data-key={o.key}
                disabled={!!game.picked}
                onClick={() => pick(o.key)}
                className={`flex min-h-20 w-full flex-col items-center justify-center rounded-lg border-2 px-2 py-3 text-center transition-colors disabled:cursor-default ${cls}`}
              >
                <span lang="zh-Hant" className={`zh font-semibold ${o.chinese.length > 4 ? 'text-lg' : 'text-2xl'}`}>
                  {o.chinese}
                </span>
                {(pinyinOnOptions || state === 'right' || state === 'wrong') && <span className="mt-0.5 text-sm font-medium">{o.pinyin}</span>}
                {state === 'right' && (
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> {o.english}
                  </span>
                )}
                {state === 'wrong' && (
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold">
                    <XCircle className="h-4 w-4" aria-hidden="true" /> Not this one
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 text-center">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            timeouts.current.forEach((t) => window.clearTimeout(t))
            setPhase('setup')
          }}
        >
          Stop and go back to settings
        </button>
      </div>
    </div>
  )
}
