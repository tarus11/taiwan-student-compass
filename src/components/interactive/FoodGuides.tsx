import { Coffee, MapPin, MessageCircle, Shuffle, Snowflake, TrainFront, Users, UtensilsCrossed, Volume2 } from 'lucide-react'
import { ICE_LEVELS, NIGHT_MARKET_TIPS, NIGHT_MARKETS, ORDERING_PHRASES, ORDERING_TIPS, SUGAR_LEVELS } from '../../data/nightMarkets'
import { useAnnounce } from '../../hooks/Announcer'
import type { MandarinLine, NightMarketTip } from '../../types/content'
import { speakMandarin } from '../../utils/speech'
import { Photo } from '../common/Photo'
import { SourceList } from '../common/SourceList'

const TIP_KINDS: Record<NightMarketTip['kind'], { label: string; icon: typeof Users; cls: string }> = {
  common: { label: 'Common practice', icon: Users, cls: 'bg-tint text-jade' },
  context: { label: 'Depends on context', icon: Shuffle, cls: 'bg-blush text-terracotta-ink' },
}

function ListenButton({ line, speechOk }: { line: MandarinLine; speechOk: boolean }) {
  const announce = useAnnounce()
  if (!speechOk) return null
  return (
    <button
      type="button"
      className="icon-btn shrink-0"
      aria-label={`Listen: “${line.english}”`}
      onClick={() => {
        if (speakMandarin(line.chinese) === 'no-voice') announce('No Mandarin voice found on this device; use the Pinyin as a guide.')
      }}
    >
      <Volume2 className="h-5 w-5" aria-hidden="true" />
    </button>
  )
}

/** Chinese (green), Pinyin (orange) and English (dark), the same colour coding as the phrasebook. */
function LineText({ line, size = 'text-xl' }: { line: MandarinLine; size?: string }) {
  return (
    <div className="min-w-0">
      <p lang="zh-Hant" className={`zh font-semibold text-jade ${size}`}>
        {line.chinese}
      </p>
      <p className="font-medium text-terracotta-ink">{line.pinyin}</p>
      <p className="text-charcoal">{line.english}</p>
    </div>
  )
}

function LevelList({ title, icon: Icon, lines, speechOk }: { title: string; icon: typeof Coffee; lines: MandarinLine[]; speechOk: boolean }) {
  return (
    <div className="panel p-5">
      <h4 className="flex items-center gap-2 text-lg">
        <Icon className="h-5 w-5 text-sage-ink" aria-hidden="true" /> {title}
      </h4>
      <ol className="mt-3 divide-y divide-line">
        {lines.map((l) => (
          <li key={l.chinese} className="flex items-center justify-between gap-3 py-2">
            <LineText line={l} size="text-lg" />
            <ListenButton line={l} speechOk={speechOk} />
          </li>
        ))}
      </ol>
    </div>
  )
}

export function OrderingBasics({ speechOk }: { speechOk: boolean }) {
  return (
    <section id="ordering" aria-labelledby="ordering-title" className="scroll-mt-24">
      <p className="eyebrow">Ordering basics</p>
      <h2 id="ordering-title" className="mt-1 text-3xl">A few words that work everywhere</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">
        Many restaurants have English menus or QR-code menus, and translation apps read printed menus well. Breakfast shops, stalls and drink stands are where these phrases help most.
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ORDERING_PHRASES.map((l) => (
          <li key={l.chinese} className="panel flex items-start justify-between gap-3 p-4">
            <LineText line={l} />
            <ListenButton line={l} speechOk={speechOk} />
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-2xl">Drink stands: sugar and ice</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">Say the drink, then the sugar level, then the ice level. Exact amounts vary from shop to shop.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <LevelList title="Sugar 甜度" icon={Coffee} lines={SUGAR_LEVELS} speechOk={speechOk} />
        <LevelList title="Ice 冰塊" icon={Snowflake} lines={ICE_LEVELS} speechOk={speechOk} />
      </div>

      <h3 className="mt-10 text-2xl">How ordering works</h3>
      <dl className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
        {ORDERING_TIPS.map((t) => (
          <div key={t.id}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-terracotta-ink">{t.title}</dt>
            <dd className="mt-1.5 leading-relaxed text-charcoal">{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function NightMarketsSection({ onStreetFood }: { onStreetFood: () => void }) {
  return (
    <section id="night-markets" aria-labelledby="markets-title" className="scroll-mt-24">
      <p className="eyebrow">Night markets & street food</p>
      <h2 id="markets-title" className="mt-1 text-3xl">How night markets work</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">
        Night markets are streets of food stalls and small shops, and one of the cheapest ways to try Taiwanese snacks. Each tip is labelled so you can tell common practice from things that depend on the market or the stall.
      </p>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {NIGHT_MARKET_TIPS.map((t) => {
          const k = TIP_KINDS[t.kind]
          return (
            <li key={t.id} className="panel p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg">{t.title}</h3>
                <span className={`tag ${k.cls}`}>
                  <k.icon className="h-3.5 w-3.5" aria-hidden="true" /> {k.label}
                </span>
              </div>
              <p className="mt-2 leading-relaxed text-charcoal">{t.text}</p>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-primary" onClick={onStreetFood}>
          <UtensilsCrossed className="h-4 w-4" aria-hidden="true" /> Show street food in the food guide
        </button>
        <p className="flex items-center gap-1.5 text-charcoal">
          <MessageCircle className="h-4 w-4 text-sage-ink" aria-hidden="true" /> Night-market dishes include oyster omelette, fried chicken, stinky tofu and papaya milk.
        </p>
      </div>

      <h3 className="mt-10 text-2xl">Well-known night markets</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">A few of the best-known markets, with facts from official tourism pages. Opening times change, so check the linked page before you go.</p>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {NIGHT_MARKETS.map((m) => (
          <li key={m.id} id={`item-${m.id}`} tabIndex={-1} className="panel flex flex-col overflow-hidden">
            <Photo src={m.image} alt={m.imageAlt} className="aspect-[16/9] w-full object-cover" width={800} height={450} />
            <div className="flex flex-1 flex-col p-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta-ink">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {m.city}
              </p>
              <h4 className="mt-1 text-xl">{m.name}</h4>
              <p className="mt-0.5">
                <span lang="zh-Hant" className="zh font-semibold text-jade">
                  {m.chinese}
                </span>{' '}
                <span className="font-medium text-terracotta-ink">{m.pinyin}</span>
              </p>
              <p className="mt-3 leading-relaxed text-charcoal">{m.knownFor}</p>
              <p className="mt-2 text-charcoal">
                <span className="font-semibold text-jade">Where: </span>
                {m.area}
              </p>
              <p className="mt-2 flex gap-1.5 text-charcoal">
                <TrainFront className="mt-0.5 h-4 w-4 shrink-0 text-sage-ink" aria-hidden="true" />
                <span>{m.gettingThere}</span>
              </p>
              <div className="mt-auto">
                <SourceList sources={m.sources} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
