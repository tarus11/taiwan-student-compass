import { ArrowRight, CheckCircle2, Lightbulb, RotateCcw, Trophy, XCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CULTURE_SCENARIOS } from '../../data/culture'
import { useAnnounce } from '../../hooks/Announcer'
import { useProgress } from '../../hooks/ProgressContext'
import { scoreQuiz, quizMessage } from '../../utils/quiz'
import { ProgressBar } from '../common/ProgressBar'

export function CultureChallenge() {
  const scenarios = CULTURE_SCENARIOS
  const { state, recordQuiz } = useProgress()
  const announce = useAnnounce()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [finished, setFinished] = useState(false)
  const [newBest, setNewBest] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const recorded = useRef(false)

  const scenario = scenarios[index]
  const chosen = answers[scenario?.id]
  const answered = chosen !== undefined
  const score = scoreQuiz(scenarios, answers)

  // Move focus to the new question for keyboard and screen-reader users — but not on first render.
  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    headingRef.current?.focus()
  }, [index, finished])

  const choose = (optionId: string) => {
    if (answered) return
    setAnswers((a) => ({ ...a, [scenario.id]: optionId }))
    announce(optionId === scenario.recommended ? 'Recommended response. Read the feedback below.' : 'Not the recommended response. Read the feedback below.')
  }

  const next = () => {
    if (index < scenarios.length - 1) {
      setIndex(index + 1)
      return
    }
    setFinished(true)
    // Guard against double recording (e.g. React StrictMode or double clicks).
    if (!recorded.current) {
      recorded.current = true
      setNewBest(recordQuiz(score, scenarios.length))
    }
  }

  const restart = () => {
    setIndex(0)
    setAnswers({})
    setFinished(false)
    setNewBest(false)
    recorded.current = false
    announce('Challenge restarted')
  }

  if (finished) {
    return (
      <div className="panel p-6 text-center sm:p-10">
        <Trophy className="mx-auto h-10 w-10 text-terracotta-ink" aria-hidden="true" />
        <h3 ref={headingRef} tabIndex={-1} className="mt-3 text-3xl outline-none">
          You scored {score} out of {scenarios.length}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-muted">{quizMessage(score, scenarios.length)}</p>
        {newBest ? (
          <p className="mt-3 font-semibold text-sage-ink">New personal best — saved to My Compass.</p>
        ) : (
          state.quizBest && (
            <p className="mt-3 text-sm text-muted">
              Your best: {state.quizBest.score}/{state.quizBest.total}
            </p>
          )
        )}
        <ul className="mx-auto mt-6 max-w-lg space-y-2 text-left text-sm">
          {scenarios.map((s, i) => {
            const ok = answers[s.id] === s.recommended
            return (
              <li key={s.id} className="flex gap-2">
                {ok ? <CheckCircle2 className="h-5 w-5 shrink-0 text-sage-ink" aria-hidden="true" /> : <XCircle className="h-5 w-5 shrink-0 text-terracotta-ink" aria-hidden="true" />}
                <span>
                  <span className="sr-only">{ok ? 'Recommended: ' : 'Review: '}</span>
                  {i + 1}. {s.topic} — {s.options.find((o) => o.id === s.recommended)?.text}
                </span>
              </li>
            )
          })}
        </ul>
        <button type="button" className="btn-primary mt-8" onClick={restart}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Play again
        </button>
      </div>
    )
  }

  return (
    <div className="panel p-6 sm:p-8">
      <ProgressBar value={(index / scenarios.length) * 100} label={`Scenario ${index + 1} of ${scenarios.length}`} detail={`Score ${score}`} size="sm" />
      <p className="eyebrow mt-6">{scenario.topic}</p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-2 text-2xl outline-none">
        {scenario.situation}
      </h3>
      <fieldset className="mt-6">
        <legend className="sr-only">Choose a response</legend>
        <ul className="space-y-3">
          {scenario.options.map((o, i) => {
            const isChosen = chosen === o.id
            const isRec = o.id === scenario.recommended
            const state = !answered ? 'idle' : isRec ? 'correct' : isChosen ? 'wrong' : 'other'
            return (
              <li key={o.id}>
                <button
                  type="button"
                  onClick={() => choose(o.id)}
                  aria-disabled={answered}
                  aria-pressed={isChosen}
                  className={`flex w-full items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors ${
                    state === 'idle'
                      ? 'border-line bg-paper hover:border-jade'
                      : state === 'correct'
                        ? 'border-sage-ink bg-lime-50'
                        : state === 'wrong'
                          ? 'border-terracotta-ink bg-[#fbeee6]'
                          : 'border-line bg-paper opacity-70'
                  }`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-sm font-semibold">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1">
                    <span className="block">{o.text}</span>
                    {answered && (isChosen || isRec) && (
                      <span className="mt-2 block text-sm">
                        <strong className={isRec ? 'text-sage-ink' : 'text-terracotta-ink'}>{isRec ? 'Recommended. ' : 'Not quite. '}</strong>
                        {o.feedback}
                      </span>
                    )}
                  </span>
                  {state === 'correct' && <CheckCircle2 className="h-6 w-6 shrink-0 text-sage-ink" aria-label="Recommended response" />}
                  {state === 'wrong' && <XCircle className="h-6 w-6 shrink-0 text-terracotta-ink" aria-label="Your answer" />}
                </button>
              </li>
            )
          })}
        </ul>
      </fieldset>

      {answered && (
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="flex max-w-xl gap-2 rounded-lg bg-lime-50 p-4 text-sm">
            <Lightbulb className="h-5 w-5 shrink-0 text-terracotta-ink" aria-hidden="true" />
            <span>
              <strong className="text-jade">Cultural context: </strong>
              {scenario.context}
            </span>
          </p>
          <button type="button" className="btn-accent shrink-0" onClick={next}>
            {index < scenarios.length - 1 ? 'Next scenario' : 'See my results'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
