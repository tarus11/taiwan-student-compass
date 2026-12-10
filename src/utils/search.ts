import { ARRIVAL_TASKS } from '../data/arrival'
import { CHARACTER_GROUPS, CHARACTERS } from '../data/characters'
import { CULTURE_SCENARIOS, CULTURE_TOPICS, HOLIDAYS } from '../data/culture'
import { DESTINATIONS } from '../data/destinations'
import { SERVICE_GUIDES, STORES } from '../data/essentials'
import { FOODS } from '../data/food'
import { NIGHT_MARKETS } from '../data/nightMarkets'
import { MODULES } from '../data/modules'
import { PHRASES } from '../data/phrases'
import { RESOURCES } from '../data/resources'
import { TRANSPORT_GUIDES } from '../data/transport'
import { matchesQuery, normalize } from './text'

export type SearchCategory =
  | 'Pages'
  | 'Arrival tasks'
  | 'Mandarin phrases'
  | 'Chinese characters'
  | 'Transport'
  | 'Food'
  | 'Stores & services'
  | 'Culture'
  | 'Destinations'
  | 'Digital resources'

export interface SearchEntry {
  id: string
  category: SearchCategory
  title: string
  subtitle: string
  /** Router path, including a ?focus= parameter where the page can scroll to the item. */
  path: string
  text: string[]
}

const focus = (path: string, id: string) => `${path}?focus=${encodeURIComponent(id)}`

/** Build the static search index once from the content files. */
export function buildIndex(): SearchEntry[] {
  return [
    ...MODULES.map((m) => ({ id: `page-${m.id}`, category: 'Pages' as const, title: m.title, subtitle: m.subtitle, path: m.path, text: [m.blurb] })),
    { id: 'page-my-compass', category: 'Pages', title: 'My Compass', subtitle: 'Your progress, saved items and backups.', path: '/my-compass', text: ['dashboard progress bookmarks export import'] },
    { id: 'page-about', category: 'Pages', title: 'About & privacy', subtitle: 'Project purpose, privacy and image credits.', path: '/about', text: ['privacy credits licence'] },
    ...ARRIVAL_TASKS.map((t) => ({ id: t.id, category: 'Arrival tasks' as const, title: t.title, subtitle: t.details.slice(0, 110) + '…', path: focus('/arrive/checklist', t.id), text: [t.details, ...(t.steps ?? [])] })),
    ...PHRASES.map((p) => ({ id: p.id, category: 'Mandarin phrases' as const, title: p.english, subtitle: `${p.chinese} · ${p.pinyin}`, path: focus('/arrive/mandarin', p.id), text: [p.chinese, p.pinyin, p.context] })),
    ...CHARACTERS.map((c) => ({
      id: c.id,
      category: 'Chinese characters' as const,
      title: `${c.char} ${c.pinyin} · ${c.meaning}`,
      subtitle: `${c.word} ${c.wordPinyin} · ${c.wordEnglish} · seen on: ${c.where}`,
      path: `/arrive/mandarin?mode=chars&focus=${encodeURIComponent(c.id)}`,
      text: [c.where, CHARACTER_GROUPS.find((g) => g.id === c.group)?.label ?? '', 'character hanzi'],
    })),
    ...TRANSPORT_GUIDES.map((g) => ({ id: g.id, category: 'Transport' as const, title: g.name, subtitle: g.summary, path: focus('/live/transport', g.id), text: [g.chinese, g.whatItIs, g.whenUseful] })),
    ...FOODS.map((f) => ({ id: f.id, category: 'Food' as const, title: f.english, subtitle: `${f.chinese} · ${f.pinyin}`, path: focus('/live/food', f.id), text: [f.description, f.ingredientText] })),
    ...NIGHT_MARKETS.map((m) => ({ id: m.id, category: 'Food' as const, title: m.name, subtitle: `${m.chinese} · ${m.city}`, path: focus('/live/food', m.id), text: [m.knownFor, m.area, 'night market street food'] })),
    ...STORES.map((s) => ({ id: s.id, category: 'Stores & services' as const, title: s.name, subtitle: s.description, path: focus('/live/essentials', s.id), text: [s.chinese, ...s.tips] })),
    ...SERVICE_GUIDES.map((s) => ({ id: `service-${s.id}`, category: 'Stores & services' as const, title: s.title, subtitle: s.question, path: `/live/essentials?service=${s.id}`, text: s.steps })),
    ...CULTURE_TOPICS.map((t) => ({ id: t.id, category: 'Culture' as const, title: t.title, subtitle: t.summary, path: focus('/explore/culture', t.id), text: t.points.map((p) => p.text) })),
    ...HOLIDAYS.map((h) => ({ id: `holiday-${h.id}`, category: 'Culture' as const, title: h.name, subtitle: `${h.chinese} · ${h.when}`, path: focus('/explore/culture', h.id), text: [h.customs, h.tip ?? '', 'festival holiday'] })),
    ...CULTURE_SCENARIOS.map((s) => ({ id: `scenario-${s.id}`, category: 'Culture' as const, title: `Challenge: ${s.topic}`, subtitle: s.situation, path: '/explore/culture?challenge=1', text: [s.context] })),
    ...DESTINATIONS.map((d) => ({ id: d.id, category: 'Destinations' as const, title: d.name, subtitle: `${d.chinese} · ${d.area}`, path: focus('/explore/discover', d.id), text: [d.description, ...d.experiences] })),
    {
      id: 'emergency-numbers',
      category: 'Digital resources',
      title: 'Emergency numbers: 110 police, 119 fire and ambulance',
      subtitle: 'Call 110 or 119 in an emergency in Taiwan.',
      path: focus('/digital-lifelines', 'emergency-numbers'),
      text: ['emergency police fire ambulance help 警察 救護車 phone call'],
    },
    ...RESOURCES.map((r) => ({ id: r.id, category: 'Digital resources' as const, title: r.name, subtitle: r.description, path: focus('/digital-lifelines', r.id), text: [r.whyUseful, r.category] })),
  ]
}

let cached: SearchEntry[] | null = null
export function getIndex(): SearchEntry[] {
  cached ??= buildIndex()
  return cached
}

/** Rank: title match first, then subtitle, then body text. Returns at most `limit` results. */
/** Queries need two letters, but a single Chinese character (e.g. 出) is a meaningful search. */
export function isSearchable(query: string): boolean {
  const q = normalize(query)
  return q.length >= 2 || /\p{Script=Han}/u.test(q)
}

export function searchSite(query: string, index: SearchEntry[] = getIndex(), limit = 60): SearchEntry[] {
  const q = normalize(query)
  if (!isSearchable(q)) return []
  const scored: { e: SearchEntry; score: number }[] = []
  for (const e of index) {
    if (!matchesQuery(q, [e.title, e.subtitle, ...e.text])) continue
    const t = normalize(e.title)
    const score = t.startsWith(q) ? 0 : t.includes(q) ? 1 : matchesQuery(q, [e.title, e.subtitle]) ? 2 : 3
    scored.push({ e, score })
  }
  return scored.sort((a, b) => a.score - b.score).slice(0, limit).map((s) => s.e)
}

export function groupResults(results: SearchEntry[]): [SearchCategory, SearchEntry[]][] {
  const map = new Map<SearchCategory, SearchEntry[]>()
  for (const r of results) map.set(r.category, [...(map.get(r.category) ?? []), r])
  return [...map.entries()]
}
