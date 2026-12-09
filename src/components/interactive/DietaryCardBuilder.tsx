import { Copy, Maximize2, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { buildDietaryCard, DIETARY_OPTIONS } from '../../data/food'
import { useAnnounce } from '../../hooks/Announcer'
import { useProgress } from '../../hooks/ProgressContext'
import { copyText } from '../../utils/clipboard'
import { ShowCard } from './ShowCard'

const GROUPS = [
  { id: 'diet', label: 'My diet' },
  { id: 'avoid', label: 'Please avoid' },
  { id: 'allergy', label: 'Allergies' },
] as const

export function DietaryCardBuilder() {
  const { state, toggle, setList } = useProgress()
  const announce = useAnnounce()
  const [showLarge, setShowLarge] = useState(false)
  const card = buildDietaryCard(state.dietary)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        {GROUPS.map((g) => (
          <fieldset key={g.id}>
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta-ink">{g.label}</legend>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.filter((o) => o.group === g.id).map((o) => (
                <button key={o.id} type="button" className="chip" aria-pressed={state.dietary.includes(o.id)} onClick={() => toggle('dietary', o.id)}>
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
        {state.dietary.length > 0 && (
          <button type="button" className="btn-ghost" onClick={() => setList('dietary', [])}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear selection
          </button>
        )}
      </div>

      <div aria-live="polite">
        {card ? (
          <div className="rounded-xl border-2 border-jade bg-paper p-6 shadow-sm">
            <p className="eyebrow">Your dietary card</p>
            <p lang="zh-Hant" className="zh mt-3 whitespace-pre-line text-xl font-semibold leading-relaxed text-jade">
              {card.chinese}
            </p>
            <details className="mt-4">
              <summary className="cursor-pointer font-medium text-sage-ink">Show Pinyin and English</summary>
              <p className="mt-2 whitespace-pre-line text-sage-ink">{card.pinyin}</p>
              <p className="mt-2 whitespace-pre-line text-charcoal">{card.english}</p>
            </details>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="btn-primary" onClick={() => setShowLarge(true)}>
                <Maximize2 className="h-4 w-4" aria-hidden="true" /> Show full screen
              </button>
              <button type="button" className="btn-secondary" onClick={async () => announce((await copyText(card.chinese)) ? 'Dietary card copied in Chinese' : 'Could not copy — select the text manually.')}>
                <Copy className="h-4 w-4" aria-hidden="true" /> Copy Chinese
              </button>
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-48 items-center justify-center rounded-xl border-2 border-dashed border-line p-6 text-center text-sm text-muted">
            Choose at least one option to generate a card you can show at restaurants.
          </div>
        )}
      </div>

      {card && <ShowCard open={showLarge} onClose={() => setShowLarge(false)} title="Dietary card" chinese={card.chinese} pinyin={card.pinyin} english={card.english} />}
    </div>
  )
}
