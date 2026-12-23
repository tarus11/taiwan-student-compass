import { CHARACTER_GROUPS, CHARACTERS } from '../data/characters'
import { NUMBER_WORDS, WEEKDAYS } from '../data/numbers'
import { PHRASES } from '../data/phrases'
import type { CharacterGroup } from '../types/content'
import { inCharacterGroup } from './filters'
import { monthName, MONTH_NAMES } from './numbers'
import { shuffle } from './text'

/**
 * “Choose the word you heard” listening game. Words come from the site's own
 * content (character example words, number words, months, weekdays and short
 * phrases). Pure functions so the game rules can be unit tested.
 */

export interface ListeningItem {
  key: string
  chinese: string
  pinyin: string
  english: string
}

/** Character categories played together as one set; every other category is a set of its own. */
const SIGN_GROUPS: CharacterGroup[] = ['signs', 'places', 'directions']

export type DeckId = CharacterGroup | 'numbers' | 'phrases' | 'all'

/** New character categories appear here automatically. Best scores are saved by set id, so ids must not change. */
export const DECKS: { id: DeckId; label: string }[] = [
  ...CHARACTER_GROUPS.filter((g) => !SIGN_GROUPS.includes(g.id)),
  { id: 'signs', label: 'Signs, places & directions' },
  { id: 'numbers', label: 'Numbers, months & weekdays' },
  { id: 'phrases', label: 'Short phrases' },
  { id: 'all', label: 'Everything' },
]

export const GRID_SIZES = [6, 12, 24] as const
export const SOLO_SECONDS = 60
export const WORDS_PER_TURN = 10
export const MAX_PLAYERS = 4

const fromCharacters = (groups: CharacterGroup[]): ListeningItem[] =>
  CHARACTERS.filter((c) => groups.some((g) => inCharacterGroup(c, g))).map((c) => ({ key: c.id, chinese: c.word, pinyin: c.wordPinyin, english: c.wordEnglish }))

function numberItems(): ListeningItem[] {
  return [
    ...NUMBER_WORDS.map((n) => ({ key: `num-${n.value.replace(/,/g, '')}`, chinese: n.chinese, pinyin: n.pinyin, english: `${n.value} (${n.english})` })),
    ...MONTH_NAMES.map((name, i) => ({ key: `month-${i + 1}`, ...monthName(i + 1), english: name })),
    ...WEEKDAYS.map((w) => ({ key: `weekday-${w.english.toLowerCase()}`, chinese: w.chinese, pinyin: w.pinyin, english: w.english })),
  ]
}

/** Short phrasebook entries (up to eight characters) so the answer grid stays readable. */
function phraseItems(): ListeningItem[] {
  return PHRASES.filter((p) => !p.chinese.includes('…') && p.chinese.replace(/[，。？！、]/g, '').length <= 8).map((p) => ({
    key: p.id,
    chinese: p.chinese,
    pinyin: p.pinyin,
    english: p.english,
  }))
}

/** Words for a deck: no duplicates and no Arabic numerals (they would give the answer away). */
export function buildDeck(deck: DeckId): ListeningItem[] {
  const raw: ListeningItem[] =
    deck === 'numbers'
      ? numberItems()
      : deck === 'phrases'
        ? phraseItems()
        : deck === 'all'
          ? [...fromCharacters(CHARACTER_GROUPS.map((g) => g.id)), ...numberItems(), ...phraseItems()]
          : fromCharacters(deck === 'signs' ? SIGN_GROUPS : [deck])
  const seen = new Set<string>()
  return raw.filter((item) => {
    if (/[0-9]/.test(item.chinese) || seen.has(item.chinese)) return false
    seen.add(item.chinese)
    return true
  })
}

/**
 * Pick the next word to play. A word answered wrongly comes back (about half
 * the time) once a couple of other words have been played; recently played
 * words are avoided so the same word does not repeat straight away.
 */
export function chooseTarget(deck: ListeningItem[], missed: string[], recent: string[], rand: () => number = Math.random): ListeningItem {
  const retry = missed.find((k) => !recent.slice(-2).includes(k))
  if (retry && rand() < 0.5) {
    const item = deck.find((d) => d.key === retry)
    if (item) return item
  }
  const avoid = new Set(recent.slice(-Math.min(recent.length, Math.floor(deck.length / 2))))
  const pool = deck.filter((d) => !avoid.has(d.key))
  const from = pool.length > 0 ? pool : deck
  return from[Math.floor(rand() * from.length)]
}

/** The answer grid: the target plus other words from the same deck, shuffled. */
export function makeOptions(deck: ListeningItem[], target: ListeningItem, size: number, rand: () => number = Math.random): ListeningItem[] {
  const others = shuffle(
    deck.filter((d) => d.key !== target.key),
    rand,
  ).slice(0, Math.max(0, Math.min(size, deck.length) - 1))
  return shuffle([target, ...others], rand)
}

export interface PlayerScore {
  name: string
  score: number
}

/** Players with the top score (more than one when tied). */
export function winners(players: PlayerScore[]): PlayerScore[] {
  const top = Math.max(...players.map((p) => p.score))
  return players.filter((p) => p.score === top)
}

/** Players sorted by score, highest first, keeping the original order for ties. */
export const ranking = (players: PlayerScore[]) => [...players].sort((a, b) => b.score - a.score)
