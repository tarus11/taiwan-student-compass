import type {
  CharacterGroup,
  Destination,
  DietaryNote,
  DigitalResource,
  FoodProfile,
  HanziEntry,
  Ingredient,
  Interest,
  MealType,
  Phrase,
  PhraseCategory,
  Region,
  ResourceCategory,
  ServiceId,
  StoreCategory,
  StoreProfile,
  TripLength,
} from '../types/content'
import { matchesQuery } from './text'

const anyOf = <T,>(selected: T[], value: T) => selected.length === 0 || selected.includes(value)
const overlaps = <T,>(selected: T[], values: T[]) => selected.length === 0 || selected.some((s) => values.includes(s))

export function filterPhrases(phrases: Phrase[], query: string, categories: PhraseCategory[], favouritesOnly: boolean, favourites: string[]): Phrase[] {
  return phrases.filter(
    (p) => anyOf(categories, p.category) && (!favouritesOnly || favourites.includes(p.id)) && matchesQuery(query, [p.english, p.chinese, p.pinyin, p.context]),
  )
}

/**
 * Food filter. `avoid` removes dishes whose typical ingredients include any
 * avoided ingredient — a convenience for browsing only, never a safety
 * guarantee (recipes vary by vendor).
 */
export function filterFoods(
  foods: FoodProfile[],
  opts: { query: string; meals: MealType[]; include: Ingredient[]; avoid: Ingredient[]; dietary: DietaryNote[] },
): FoodProfile[] {
  return foods.filter(
    (f) =>
      anyOf(opts.meals, f.meal) &&
      overlaps(opts.include, f.ingredients) &&
      !opts.avoid.some((a) => f.ingredients.includes(a)) &&
      overlaps(opts.dietary, f.dietary) &&
      matchesQuery(opts.query, [f.english, f.chinese, f.pinyin, f.description, f.ingredientText]),
  )
}

export function filterStores(stores: StoreProfile[], query: string, categories: StoreCategory[], service?: ServiceId): StoreProfile[] {
  return stores.filter(
    (s) => anyOf(categories, s.category) && (!service || s.services.includes(service)) && matchesQuery(query, [s.name, s.chinese, s.description, ...s.tips]),
  )
}

export interface DestinationFilter {
  query: string
  regions: Region[]
  interests: Interest[]
  durations: TripLength[]
  /** Optional list restriction, e.g. only bucket-list ids. */
  onlyIds?: string[]
}

export function filterDestinations(destinations: Destination[], f: DestinationFilter): Destination[] {
  return destinations.filter(
    (d) =>
      anyOf(f.regions, d.region) &&
      overlaps(f.interests, d.interests) &&
      anyOf(f.durations, d.duration) &&
      (!f.onlyIds || f.onlyIds.includes(d.id)) &&
      matchesQuery(f.query, [d.name, d.chinese, d.area, d.description, ...d.experiences]),
  )
}

export function filterResources(resources: DigitalResource[], query: string, categories: ResourceCategory[], bookmarkedOnly = false, bookmarks: string[] = []): DigitalResource[] {
  return resources.filter(
    (r) =>
      anyOf(categories, r.category) && (!bookmarkedOnly || bookmarks.includes(r.id)) && matchesQuery(query, [r.name, r.description, r.whyUseful, r.category]),
  )
}

/** Whether a character belongs to a category, as its main one or an extra one. */
export const inCharacterGroup = (e: HanziEntry, group: CharacterGroup) => e.group === group || !!e.also?.includes(group)

export function filterCharacters(entries: HanziEntry[], query: string, groups: CharacterGroup[]): HanziEntry[] {
  return entries.filter((e) => overlaps(groups, [e.group, ...(e.also ?? [])]) && matchesQuery(query, [e.char, e.pinyin, e.meaning, e.where, e.word, e.wordPinyin, e.wordEnglish]))
}
