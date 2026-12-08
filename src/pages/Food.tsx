import { Copy, Maximize2, UtensilsCrossed } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Notice } from '../components/common/Notice'
import { Photo } from '../components/common/Photo'
import { PageHeader } from '../components/common/PageHeader'
import { ChipGroup, EmptyState, ResultCount, SearchField } from '../components/common/Toolbar'
import { DietaryCardBuilder } from '../components/interactive/DietaryCardBuilder'
import { ShowCard } from '../components/interactive/ShowCard'
import { DIETARY_NOTES, FOODS, INGREDIENTS, MEAL_TYPES } from '../data/food'
import { moduleById } from '../data/modules'
import { useAnnounce } from '../hooks/Announcer'
import { useFocusParam } from '../hooks/useFocusParam'
import type { DietaryNote, FoodProfile, Ingredient, MealType } from '../types/content'
import { copyText } from '../utils/clipboard'
import { filterFoods } from '../utils/filters'

const TONES: Record<FoodProfile['tone'], string> = {
  warm: 'bg-clay text-terracotta-ink',
  green: 'bg-tint text-jade',
  cream: 'bg-sand text-jade',
  deep: 'bg-forest text-lime',
}

const toggleIn = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

function FoodCard({ food, onShow }: { food: FoodProfile; onShow: () => void }) {
  const announce = useAnnounce()
  return (
    <li id={`item-${food.id}`} className="panel flex flex-col overflow-hidden">
      {food.image ? (
        // Photo with the dish name in characters, so the card can still be pointed at when ordering.
        <div className="relative">
          <Photo src={food.image} alt={food.imageAlt ?? food.english} className="aspect-[16/9] w-full object-cover" width={800} height={450} />
          <span lang="zh-Hant" aria-hidden="true" className="zh absolute bottom-3 left-3 rounded-md bg-forest/90 px-3 py-1 text-2xl font-bold tracking-wider text-ivory shadow">
            {food.chinese}
          </span>
        </div>
      ) : (
        /* Typographic illustration: the dish name in characters on a brand-colour tile. */
        <div className={`topo flex aspect-[16/9] items-center justify-center ${TONES[food.tone]}`} aria-hidden="true">
          <span lang="zh-Hant" className="zh text-5xl font-bold tracking-wider">
            {food.chinese}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">{MEAL_TYPES.find((m) => m.id === food.meal)?.label}</p>
        <h3 className="mt-1 text-xl">{food.english}</h3>
        <p className="text-sm text-sage-ink">
          <span lang="zh-Hant">{food.chinese}</span> · {food.pinyin}
        </p>
        <p className="mt-2 text-sm text-charcoal">{food.description}</p>
        <p className="mt-2 text-sm">
          <span className="font-semibold text-jade">Typical ingredients: </span>
          {food.ingredientText}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Dietary notes">
          {food.dietary.map((d) => (
            <li key={d} className="tag bg-lime-50 text-sage-ink">
              {DIETARY_NOTES.find((n) => n.id === d)?.label}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex-1 rounded-md bg-page p-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">How to order</p>
          <p lang="zh-Hant" className="zh mt-1 font-semibold text-jade">
            {food.orderPhrase.chinese}
          </p>
          <p className="text-sm text-sage-ink">{food.orderPhrase.pinyin}</p>
          <p className="text-sm text-muted">{food.orderPhrase.english}</p>
          <div className="mt-2 flex gap-1">
            <button type="button" className="icon-btn" aria-label={`Copy order phrase for ${food.english}`} onClick={async () => announce((await copyText(food.orderPhrase.chinese)) ? 'Order phrase copied' : 'Could not copy')}>
              <Copy className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn" aria-label={`Show order phrase for ${food.english} full screen`} onClick={onShow}>
              <Maximize2 className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Food() {
  const info = moduleById('food')
  const [query, setQuery] = useState('')
  const [meals, setMeals] = useState<MealType[]>([])
  const [include, setInclude] = useState<Ingredient[]>([])
  const [avoid, setAvoid] = useState<Ingredient[]>([])
  const [dietary, setDietary] = useState<DietaryNote[]>([])
  const [shown, setShown] = useState<FoodProfile | null>(null)

  const clear = () => {
    setQuery('')
    setMeals([])
    setInclude([])
    setAvoid([])
    setDietary([])
  }
  useFocusParam(clear)

  const filtered = useMemo(() => filterFoods(FOODS, { query, meals, include, avoid, dietary }), [query, meals, include, avoid, dietary])

  return (
    <>
      <PageHeader eyebrow="Live" title={info.title} subtitle={info.subtitle} crumbs={[{ label: 'Home', path: '/' }, { label: 'Live', path: '/live' }, { label: info.title }]} image="images/night-market.webp" imageAlt="Crowds and food stalls at the entrance of Raohe Street Night Market, Taipei" />

      <div className="container-page space-y-16 py-10">
        <section aria-labelledby="diet-title">
          <p className="eyebrow">Dietary communication card</p>
          <h2 id="diet-title" className="mt-1 text-3xl">Explain your dietary needs in Chinese</h2>
          <p className="mt-2 max-w-2xl text-muted">Select what applies to you. Your choices are saved on this device so the card is ready next time.</p>
          <div className="mt-4">
            <Notice tone="warning" title="A card helps you ask — it cannot guarantee food is safe">
              Typical ingredients are not verified ingredients. Recipes vary between vendors, sauces and broths often contain meat, seafood or alcohol, and cross-contact is common in small
              kitchens. If you have a serious allergy, confirm ingredients with staff every time, carry your medication, and look for certified halal or vegan labels where that matters to you.
            </Notice>
          </div>
          <div className="mt-6">
            <DietaryCardBuilder />
          </div>
        </section>

        <section aria-labelledby="foods-title">
          <p className="eyebrow">Food guide</p>
          <h2 id="foods-title" className="mt-1 text-3xl">Taiwanese food to know</h2>
          <div className="mt-5 space-y-4">
            <SearchField value={query} onChange={setQuery} label="Search food" placeholder="Search dishes, e.g. “noodles” or “豆漿”" />
            <ChipGroup label="Meal type" options={MEAL_TYPES} selected={meals} onToggle={(id) => setMeals((m) => toggleIn(m, id))} allLabel="All" onAll={() => setMeals([])} />
            <details className="rounded-lg border border-line bg-paper p-4">
              <summary className="cursor-pointer font-semibold text-jade">More filters: ingredients and dietary notes</summary>
              <div className="mt-4 space-y-4">
                <ChipGroup label="Contains (any of)" options={INGREDIENTS} selected={include} onToggle={(id) => setInclude((m) => toggleIn(m, id))} />
                <ChipGroup label="Hide dishes that typically contain" options={INGREDIENTS} selected={avoid} onToggle={(id) => setAvoid((m) => toggleIn(m, id))} />
                <ChipGroup label="Dietary notes" options={DIETARY_NOTES} selected={dietary} onToggle={(id) => setDietary((m) => toggleIn(m, id))} />
              </div>
            </details>
            <ResultCount shown={filtered.length} total={FOODS.length} noun="dishes" onClear={clear} />
          </div>
          <div className="mt-6">
            {filtered.length === 0 ? (
              <EmptyState icon={<UtensilsCrossed className="h-6 w-6" aria-hidden="true" />} title="No dishes match">
                Try removing a filter.
              </EmptyState>
            ) : (
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((f) => (
                  <FoodCard key={f.id} food={f} onShow={() => setShown(f)} />
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <ShowCard open={!!shown} onClose={() => setShown(null)} title={shown?.english ?? ''} chinese={shown?.orderPhrase.chinese ?? ''} pinyin={shown?.orderPhrase.pinyin ?? ''} english={shown?.orderPhrase.english ?? ''} />
    </>
  )
}
