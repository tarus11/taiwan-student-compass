import { PenLine, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type HanziWriter from 'hanzi-writer'
import { useAnnounce } from '../../hooks/Announcer'
import { strokeFile } from '../../utils/strokes'
import { Modal } from '../common/Modal'

const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()
const reducedMotion = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Modal that animates a character's stroke order and lets the learner trace it. */
export function StrokeOrder({ char, meaning, onClose }: { char: string | null; meaning: string; onClose: () => void }) {
  return (
    <Modal open={!!char} onClose={onClose} title={char ? `Stroke order: ${char} (${meaning})` : ''}>
      {char && <StrokePanel key={char} char={char} />}
    </Modal>
  )
}

function StrokePanel({ char }: { char: string }) {
  const target = useRef<HTMLDivElement>(null)
  const writer = useRef<HanziWriter | null>(null)
  const announce = useAnnounce()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [strokes, setStrokes] = useState(0)
  const [quizzing, setQuizzing] = useState(false)

  useEffect(() => {
    let cancelled = false
    // Loaded on demand so the library stays out of the main bundle.
    import('hanzi-writer')
      .then(({ default: Writer }) => {
        if (cancelled || !target.current) return
        target.current.innerHTML = ''
        writer.current = Writer.create(target.current, char, {
          width: 240,
          height: 240,
          padding: 10,
          showCharacter: false,
          showOutline: true,
          strokeColor: token('--color-jade') || 'currentColor',
          outlineColor: token('--color-line') || 'transparent',
          drawingColor: token('--color-terracotta-ink') || 'currentColor',
          highlightColor: token('--color-sage-ink') || 'currentColor',
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 300,
          charDataLoader: (c, onLoad) => {
            fetch(strokeFile(c))
              .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
              .then((data) => {
                if (cancelled) return
                setStrokes(data.strokes.length)
                setStatus('ready')
                onLoad(data)
              })
              .catch(() => {
                // Not passed to onError: Hanzi Writer rethrows it as an unhandled rejection. The message below explains the problem instead.
                if (!cancelled) setStatus('error')
              })
          },
        })
        if (reducedMotion()) writer.current.showCharacter()
        else writer.current.animateCharacter()
      })
      .catch(() => !cancelled && setStatus('error'))
    return () => {
      cancelled = true
      writer.current = null
    }
  }, [char])

  const replay = () => {
    setQuizzing(false)
    writer.current?.cancelQuiz()
    writer.current?.hideCharacter()
    writer.current?.animateCharacter()
  }
  const practise = () => {
    setQuizzing(true)
    writer.current?.quiz({
      onComplete: ({ totalMistakes }) => {
        setQuizzing(false)
        announce(totalMistakes === 0 ? 'Well done: every stroke was right.' : `Done, with ${totalMistakes} ${totalMistakes === 1 ? 'mistake' : 'mistakes'}.`)
      },
    })
  }

  return (
    <div className="flex flex-col items-center">
      <div ref={target} className="h-60 w-60 rounded-lg border border-line bg-paper" aria-hidden="true" />
      <p className="mt-3 text-charcoal" aria-live="polite">
        {status === 'loading' && 'Loading strokes…'}
        {status === 'error' && 'The stroke order could not be loaded. Check your connection and try again.'}
        {status === 'ready' && (quizzing ? 'Trace each stroke in order with your finger or mouse.' : `${strokes} ${strokes === 1 ? 'stroke' : 'strokes'}`)}
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button type="button" className="btn-primary" onClick={replay} disabled={status !== 'ready'}>
          <Play className="h-4 w-4" aria-hidden="true" /> Play strokes
        </button>
        <button type="button" className="btn-ghost border border-line" onClick={practise} disabled={status !== 'ready'}>
          <PenLine className="h-4 w-4" aria-hidden="true" /> Practise writing
        </button>
      </div>
      <p className="mt-4 text-center text-xs text-muted">Stroke data from Make Me a Hanzi (Arphic Public License). Taiwan’s Ministry of Education stroke order differs for a few characters.</p>
    </div>
  )
}
