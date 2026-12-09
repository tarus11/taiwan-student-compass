import { Check, ChevronLeft, ChevronRight, RotateCw, Shuffle, Snail, Volume2 } from 'lucide-react'
import { useState } from 'react'
import type { Phrase } from '../../types/content'
import { useAnnounce } from '../../hooks/Announcer'
import { useProgress } from '../../hooks/ProgressContext'
import { clampIndex, nextIndex, prevIndex } from '../../utils/deck'
import { shuffle } from '../../utils/text'
import { speakMandarin } from '../../utils/speech'
import { PhraseActions } from './PhraseActions'

export function Flashcards({ phrases, speechOk, onEnlarge }: { phrases: Phrase[]; speechOk: boolean; onEnlarge: (p: Phrase) => void }) {
  const { has, toggle } = useProgress()
  const announce = useAnnounce()
  const [order, setOrder] = useState<Phrase[]>(phrases)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [autoSpeak, setAutoSpeak] = useState(false)

  // Reset the deck when the filtered phrase list changes.
  const [source, setSource] = useState(phrases)
  if (source !== phrases) {
    setSource(phrases)
    setOrder(phrases)
    setIndex((i) => clampIndex(i, phrases.length))
    setFlipped(false)
  }

  if (order.length === 0) return <p className="panel p-8 text-center text-muted">No phrases match your filters. Clear the search or choose another category.</p>

  const card = order[clampIndex(index, order.length)]
  const learned = has('phraseLearned', card.id)
  const go = (i: number) => {
    setIndex(i)
    setFlipped(false)
  }
  const listen = (rate?: number) => {
    const r = speakMandarin(card.chinese, rate)
    if (r === 'unsupported') announce('Audio is not available in this browser. Use the Pinyin to pronounce it.')
    else if (r === 'no-voice') announce('No Mandarin voice found on this device; playback may sound wrong. Use the Pinyin as a guide.')
  }
  const flip = (to: boolean) => {
    setFlipped(to)
    if (to && autoSpeak && speechOk) listen()
  }

  return (
    <div className="mx-auto max-w-xl">
      <p className="mb-3 text-center text-sm text-muted" aria-live="polite">
        Card {clampIndex(index, order.length) + 1} of {order.length}
      </p>
      <div className="flip">
        <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
          <button
            type="button"
            onClick={() => flip(true)}
            aria-hidden={flipped}
            tabIndex={flipped ? -1 : 0}
            className="flip-face panel flex min-h-[26rem] w-full flex-col items-center justify-center gap-3 p-8 text-center shadow-sm"
          >
            <span className="eyebrow">English</span>
            <span className="font-display text-3xl font-semibold text-charcoal">{card.english}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm text-muted">
              <RotateCw className="h-4 w-4" aria-hidden="true" /> Tap to reveal the Chinese
            </span>
          </button>
          <div aria-hidden={!flipped} className="flip-face flip-back panel flex flex-col items-center justify-center gap-2 overflow-y-auto bg-lime-50 p-6 text-center shadow-sm">
            {flipped && (
              <>
                <span lang="zh-Hant" className="zh text-4xl font-bold text-jade">
                  {card.chinese}
                </span>
                <span className="text-xl font-medium text-terracotta-ink">{card.pinyin}</span>
                <span className="font-semibold text-charcoal">{card.english}</span>
                <span className="max-w-sm text-sm leading-relaxed text-muted">{card.context}</span>
                {speechOk ? (
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    <button type="button" className="btn-primary" onClick={() => listen()} aria-label={`Listen in Mandarin: “${card.english}”`}>
                      <Volume2 className="h-5 w-5" aria-hidden="true" /> Listen
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => listen(0.6)} aria-label={`Listen slowly in Mandarin: “${card.english}”`}>
                      <Snail className="h-5 w-5" aria-hidden="true" /> Slowly
                    </button>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-charcoal">Audio is not available in this browser. Read the Pinyin: the tone marks show how each syllable rises or falls.</p>
                )}
                <div className="mt-2">
                  <PhraseActions phrase={card} speechOk={speechOk} onEnlarge={() => onEnlarge(card)} />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <button type="button" className="btn-secondary" onClick={() => go(prevIndex(index, order.length))} aria-label="Previous card">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
        </button>
        <button type="button" className="btn-secondary" onClick={() => flip(!flipped)}>
          <RotateCw className="h-4 w-4" aria-hidden="true" /> {flipped ? 'Show English' : 'Reveal'}
        </button>
        {speechOk && !flipped && (
          <button type="button" className="btn-secondary" onClick={() => listen()} aria-label={`Hear it in Mandarin before revealing: “${card.english}”`}>
            <Volume2 className="h-4 w-4" aria-hidden="true" /> Hear it
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={() => go(nextIndex(index, order.length))} aria-label="Next card">
          Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          className={learned ? 'btn-primary' : 'btn-ghost'}
          aria-pressed={learned}
          onClick={() => announce(toggle('phraseLearned', card.id) ? `Marked “${card.english}” as learned` : `Unmarked “${card.english}”`)}
        >
          <Check className="h-4 w-4" aria-hidden="true" /> {learned ? 'Learned' : 'I know this one'}
        </button>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            setOrder(shuffle(phrases))
            go(0)
            announce('Cards shuffled')
          }}
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" /> Shuffle
        </button>
        {speechOk && (
          <button type="button" className={autoSpeak ? 'btn-primary' : 'btn-ghost'} aria-pressed={autoSpeak} onClick={() => setAutoSpeak((a) => !a)}>
            <Volume2 className="h-4 w-4" aria-hidden="true" /> Speak when revealed
          </button>
        )}
      </div>
      <p className="mt-4 text-center text-sm text-muted">
        <span className="font-semibold text-jade">漢字 Characters</span> · <span className="font-semibold text-terracotta-ink">Pinyin</span> · <span className="font-semibold text-charcoal">English</span>
      </p>
    </div>
  )
}
