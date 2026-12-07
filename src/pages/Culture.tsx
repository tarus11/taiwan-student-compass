import { Gavel, Users, Shuffle } from 'lucide-react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/common/PageHeader'
import { CultureChallenge } from '../components/interactive/CultureChallenge'
import { CULTURE_TOPICS } from '../data/culture'
import { moduleById } from '../data/modules'
import { useProgress } from '../hooks/ProgressContext'
import { useFocusParam } from '../hooks/useFocusParam'

const KINDS = {
  rule: { label: 'Official rule', icon: Gavel, cls: 'bg-jade text-ivory' },
  common: { label: 'Common practice', icon: Users, cls: 'bg-lime text-jade' },
  context: { label: 'Depends on context', icon: Shuffle, cls: 'bg-[#fbeee6] text-terracotta-ink' },
} as const

export default function Culture() {
  const info = moduleById('culture')
  const { state } = useProgress()
  const [params] = useSearchParams()
  useFocusParam()

  useEffect(() => {
    if (params.get('challenge')) document.getElementById('challenge')?.scrollIntoView()
  }, [params])

  return (
    <>
      <PageHeader eyebrow="Explore" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Explore', path: '/explore' }, { label: info.title }]} image="images/temple.webp" imageAlt="The ornate roofs and courtyard of Mengjia Longshan Temple in Taipei, with visitors">
        <a
          href="#challenge"
          className="btn-accent"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('challenge')?.scrollIntoView()
          }}
        >
          Take the Culture Challenge
        </a>
      </PageHeader>

      <div className="container-page space-y-16 py-10">
        <section aria-labelledby="guides-title">
          <p className="eyebrow">Culture guides</p>
          <h2 id="guides-title" className="mt-1 text-3xl">Everyday customs, explained</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Taiwan is diverse — people’s habits differ by region, generation and family. Each point below is labelled so you can tell official rules from common practices and situations that
            depend on context.
          </p>
          <ul className="mt-4 flex flex-wrap gap-3" aria-label="Label key">
            {Object.values(KINDS).map((k) => (
              <li key={k.label} className={`tag ${k.cls}`}>
                <k.icon className="h-3.5 w-3.5" aria-hidden="true" /> {k.label}
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {CULTURE_TOPICS.map((t) => (
              <li key={t.id} id={`item-${t.id}`} className="panel p-5">
                <h3 className="text-xl">{t.title}</h3>
                <p className="mt-1 text-sm text-muted">{t.summary}</p>
                <ul className="mt-4 space-y-3">
                  {t.points.map((p) => {
                    const k = KINDS[p.kind]
                    return (
                      <li key={p.text} className="text-sm">
                        <span className={`tag ${k.cls} mb-1`}>
                          <k.icon className="h-3 w-3" aria-hidden="true" /> {k.label}
                        </span>
                        <p>{p.text}</p>
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section id="challenge" aria-labelledby="challenge-title" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Scenario-based learning</p>
              <h2 id="challenge-title" className="mt-1 text-3xl">Taiwan Culture Challenge</h2>
              <p className="mt-2 max-w-2xl text-muted">Twelve everyday situations. Choose what you would do and get instant feedback with the cultural context.</p>
            </div>
            {state.quizBest && (
              <p className="rounded-md bg-lime px-3 py-2 text-sm font-semibold text-jade">
                Best score: {state.quizBest.score}/{state.quizBest.total}
              </p>
            )}
          </div>
          <div className="mt-6">
            <CultureChallenge />
          </div>
        </section>
      </div>
    </>
  )
}
