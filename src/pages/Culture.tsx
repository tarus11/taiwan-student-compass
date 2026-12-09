import { BookOpen, Gavel, HandHeart, Handshake, Landmark, MessageCircle, Recycle, Shuffle, Sparkles, TrainFront, Users, UsersRound, UtensilsCrossed } from 'lucide-react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/common/PageHeader'
import { Photo } from '../components/common/Photo'
import { CultureChallenge } from '../components/interactive/CultureChallenge'
import { HolidayList } from '../components/interactive/HolidayList'
import { CULTURE_TOPICS } from '../data/culture'
import { moduleById } from '../data/modules'
import { useProgress } from '../hooks/ProgressContext'
import { useFocusParam } from '../hooks/useFocusParam'

const KINDS = {
  rule: { label: 'Official rule', icon: Gavel, cls: 'bg-forest text-ivory' },
  common: { label: 'Common practice', icon: Users, cls: 'bg-tint text-jade' },
  context: { label: 'Depends on context', icon: Shuffle, cls: 'bg-blush text-terracotta-ink' },
} as const

/** A visual anchor for each guide (presentation only; unknown ids fall back to Users). */
const TOPIC_ICONS: Record<string, typeof Users> = {
  etiquette: Handshake,
  communication: MessageCircle,
  queuing: UsersRound,
  'transport-etiquette': TrainFront,
  waste: Recycle,
  classroom: BookOpen,
  dining: UtensilsCrossed,
  temples: Landmark,
  festivals: Sparkles,
  belonging: HandHeart,
}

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
      <PageHeader
        eyebrow="Explore"
        title={info.title}
        subtitle={info.subtitle}
        crumbs={[{ label: 'Home', path: '/' }, { label: 'Explore', path: '/explore' }, { label: info.title }]}
        image="images/temple.webp"
        imageAlt="The ornate roofs and courtyard of Mengjia Longshan Temple in Taipei, with visitors"
      >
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
          <h2 id="guides-title" className="mt-1 text-3xl">
            Everyday customs, explained
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">
            Taiwan is diverse — people’s habits differ by region, generation and family. Each point below is labelled so you can tell official rules from common practices and situations that depend on
            context.
          </p>
          <ul className="mt-4 flex flex-wrap gap-3" aria-label="Label key">
            {Object.values(KINDS).map((k) => (
              <li key={k.label} className={`tag ${k.cls}`}>
                <k.icon className="h-3.5 w-3.5" aria-hidden="true" /> {k.label}
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {CULTURE_TOPICS.map((t) => {
              const Icon = TOPIC_ICONS[t.id] ?? Users
              return (
                <li key={t.id} id={`item-${t.id}`} className="panel overflow-hidden">
                  {t.image && (
                    <figure>
                      <Photo src={t.image} alt={t.imageAlt ?? ''} className="aspect-[16/9] w-full object-cover" width={800} height={450} />
                      {t.imageCaption && <figcaption className="border-b border-line bg-lime-50 px-5 py-2.5 text-sm leading-relaxed text-charcoal md:min-h-16">{t.imageCaption}</figcaption>}
                    </figure>
                  )}
                  <div className="p-5">
                    <h3 className="flex items-center gap-3 text-xl">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint text-jade">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {t.title}
                    </h3>
                    <p className="mt-3 text-lg leading-relaxed text-charcoal">{t.summary}</p>
                    <ul className="mt-4 space-y-4">
                      {t.points.map((p) => {
                        const k = KINDS[p.kind]
                        return (
                          <li key={p.text}>
                            <span className={`tag ${k.cls}`}>
                              <k.icon className="h-3.5 w-3.5" aria-hidden="true" /> {k.label}
                            </span>
                            <p className="mt-1.5 leading-relaxed text-charcoal">{p.text}</p>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <HolidayList />

        <section id="challenge" aria-labelledby="challenge-title" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Scenario-based learning</p>
              <h2 id="challenge-title" className="mt-1 text-3xl">
                Taiwan Culture Challenge
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">Twelve everyday situations. Choose what you would do and get instant feedback with the cultural context.</p>
            </div>
            {state.quizBest && (
              <p className="rounded-md bg-tint px-3 py-2 text-sm font-semibold text-jade">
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
