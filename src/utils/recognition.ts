import { CHARACTER_GROUPS, CHARACTERS } from '../data/characters'
import type { CharacterGroup, HanziEntry } from '../types/content'
import { inCharacterGroup } from './filters'
import { shuffle } from './text'

/**
 * Character recognition quiz: see a character and choose its meaning, or see
 * a meaning and choose the character. Four options, one correct. Pure
 * functions so the rules can be unit tested.
 */

export type RecognitionDirection = 'char-meaning' | 'meaning-char'
export type RecognitionSet = CharacterGroup | 'all'

export const DIRECTIONS: { id: RecognitionDirection; label: string; prompt: string }[] = [
  { id: 'char-meaning', label: 'Character → Meaning', prompt: 'Choose the meaning' },
  { id: 'meaning-char', label: 'Meaning → Character', prompt: 'Choose the character' },
]

export const OPTION_COUNT = 4
/** Questions in a round of “All characters” (each category plays all of its characters). */
export const MIXED_ROUND = 20

export interface RecognitionQuestion {
  item: HanziEntry
  options: HanziEntry[]
}

export const groupLabel = (id: CharacterGroup) => CHARACTER_GROUPS.find((g) => g.id === id)?.label ?? id

/**
 * One round: every character in the category in random order (or 20 random
 * characters for “All”). Wrong options come from the same category first so
 * they look alike, then from the rest of the list.
 */
export function makeQuestions(set: RecognitionSet, rand: () => number = Math.random, pool: HanziEntry[] = CHARACTERS): RecognitionQuestion[] {
  const items =
    set === 'all'
      ? shuffle(pool, rand).slice(0, MIXED_ROUND)
      : shuffle(
          pool.filter((c) => inCharacterGroup(c, set)),
          rand,
        )
  return items.map((item) => {
    const group = set === 'all' ? item.group : set
    const same = shuffle(
      pool.filter((c) => inCharacterGroup(c, group) && c.id !== item.id),
      rand,
    )
    const other = shuffle(
      pool.filter((c) => !inCharacterGroup(c, group)),
      rand,
    )
    const wrong = [...same, ...other].slice(0, OPTION_COUNT - 1)
    return { item, options: shuffle([item, ...wrong], rand) }
  })
}
