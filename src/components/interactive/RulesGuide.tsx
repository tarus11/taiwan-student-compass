import { BookOpen, Music, PenLine, Repeat, Type } from 'lucide-react'
import { useState } from 'react'
import { CHARACTER_RULES, PINYIN_RULES, STROKE_RULES, TONE_CHANGES, TONES, type RuleItem } from '../../data/rules'
import { ListenButton } from './MandarinText'
import { StrokeOrder } from './StrokeOrder'

type OnStrokes = (char: string, meaning: string) => void

/** Small pitch diagram for a tone: a line from left to right, high at the top. */
function ToneContour({ points }: { points: string }) {
  return (
    <svg viewBox="0 0 40 40" className="h-12 w-12 shrink-0" aria-hidden="true">
      <line x1="0" y1="20" x2="40" y2="20" className="stroke-line" strokeWidth="1" strokeDasharray="2 3" />
      {points ? (
        <polyline points={points} fill="none" className="stroke-terracotta-ink" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <circle cx="20" cy="26" r="4" className="fill-terracotta-ink" />
      )}
    </svg>
  )
}

function RuleCard({ rule, speechOk, onStrokes }: { rule: RuleItem; speechOk: boolean; onStrokes?: OnStrokes }) {
  return (
    <li className="panel flex flex-col p-5">
      <h3 className="text-lg">{rule.title}</h3>
      <p className="mt-2 leading-relaxed text-charcoal">{rule.text}</p>
      {rule.examples && (
        <ul className="mt-3 divide-y divide-line border-t border-line">
          {rule.examples.map((e) => (
            <li key={e.chinese} className="flex items-center justify-between gap-3 py-2">
              <div className="min-w-0">
                <p>
                  <span lang="zh-Hant" className="zh text-xl font-semibold text-jade">
                    {e.chinese}
                  </span>{' '}
                  <span className="font-medium text-terracotta-ink">{e.pinyin}</span>
                  {e.said && e.said !== e.pinyin && (
                    <span className="text-charcoal">
                      {' '}
                      → said <span className="font-semibold text-terracotta-ink">{e.said}</span>
                    </span>
                  )}
                </p>
                <p className="text-sm text-charcoal">{e.english}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <ListenButton text={e.chinese} label={`Listen: ${e.chinese}, ${e.english}`} speechOk={speechOk} />
                {onStrokes && (
                  <button type="button" className="btn-ghost border border-line" aria-label={`Strokes: how to write ${e.chinese} (${e.english})`} onClick={() => onStrokes(e.chinese, e.english)}>
                    <PenLine className="h-4 w-4" aria-hidden="true" /> Strokes
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function RuleSection({
  id,
  icon: Icon,
  title,
  intro,
  rules,
  speechOk,
  onStrokes,
}: {
  id: string
  icon: typeof Music
  title: string
  intro: string
  rules: RuleItem[]
  speechOk: boolean
  onStrokes?: OnStrokes
}) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="flex items-center gap-2 text-2xl">
        <Icon className="h-6 w-6 text-sage-ink" aria-hidden="true" /> {title}
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-charcoal">{intro}</p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rules.map((r) => (
          <RuleCard key={r.id} rule={r} speechOk={speechOk} onStrokes={onStrokes} />
        ))}
      </ul>
    </section>
  )
}

/** Rules tab: tones, tone changes, reading Pinyin, how characters work and stroke order. */
export function RulesGuide({ speechOk }: { speechOk: boolean }) {
  const [strokes, setStrokes] = useState<{ char: string; meaning: string } | null>(null)
  return (
    <div className="space-y-12">
      <section aria-labelledby="tones-title">
        <h2 id="tones-title" className="flex items-center gap-2 text-2xl">
          <Music className="h-6 w-6 text-sage-ink" aria-hidden="true" /> The four tones and the neutral tone
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-charcoal">
          Mandarin is a tonal language: the pitch of a syllable changes its meaning. The mark above the vowel in Pinyin shows the tone. The same syllable “ma” means five different things:
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" aria-label="Tones">
          {TONES.map((t) => (
            <li key={t.id} className="panel flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                  <p className="text-3xl font-semibold text-terracotta-ink">{t.mark}</p>
                </div>
                <ToneContour points={t.contour} />
              </div>
              <p className="mt-2 mb-3 leading-relaxed text-charcoal">{t.how}</p>
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
                <p>
                  <span lang="zh-Hant" className="zh text-2xl font-semibold text-jade">
                    {t.example.chinese}
                  </span>{' '}
                  <span className="font-medium text-terracotta-ink">{t.example.pinyin}</span>
                  <span className="block text-sm text-charcoal">{t.example.english}</span>
                </p>
                <ListenButton text={t.example.chinese} label={`Listen: ${t.name}, ${t.example.chinese} ${t.example.pinyin}`} speechOk={speechOk} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <RuleSection
        id="tone-changes-title"
        icon={Repeat}
        title="Tones that change in speech"
        intro="Some tones change depending on the next syllable. Dictionaries, and this site, write the original tone; the “said” form is how it sounds."
        rules={TONE_CHANGES}
        speechOk={speechOk}
      />
      <RuleSection
        id="pinyin-title"
        icon={BookOpen}
        title="Reading Pinyin"
        intro="Pinyin uses the Latin alphabet, but some letters do not sound like English. The comparisons below are approximate; listen to the examples."
        rules={PINYIN_RULES}
        speechOk={speechOk}
      />
      <RuleSection
        id="characters-title"
        icon={Type}
        title="How Chinese characters work"
        intro="A few ideas that make characters much easier to recognise and look up."
        rules={CHARACTER_RULES}
        speechOk={speechOk}
      />
      <RuleSection
        id="strokes-title"
        icon={PenLine}
        title="Stroke order basics"
        intro="Characters are written in a set order of strokes. These rules cover most characters; tap Strokes on an example to watch it being written, then practise tracing it."
        rules={STROKE_RULES}
        speechOk={speechOk}
        onStrokes={(char, meaning) => setStrokes({ char, meaning })}
      />
      <StrokeOrder char={strokes?.char ?? null} meaning={strokes?.meaning ?? ''} onClose={() => setStrokes(null)} />
    </div>
  )
}
