import { normalize } from './text'

/**
 * Full Traditional Chinese dictionary search (data adapted from CC-CEDICT,
 * built by scripts/build-dictionary.mjs). Search by English, Pinyin (tone
 * marks, tone numbers or none) or characters, Traditional or Simplified.
 */

/** [traditional, simplified or "", Pinyin with tone marks, English, and for characters how many words use it]. */
export type RawEntry = [string, string, string, string] | [string, string, string, string, number]

export interface DictionaryFile {
  source: string
  publisher: string
  license: string
  licenseUrl: string
  date: string
  entries: RawEntry[]
}

export interface DictEntry {
  trad: string
  simp: string
  pinyin: string
  english: string
  /** How many dictionary words use this character (0 for words): orders equal matches. */
  uses: number
  /** Search keys. */
  pyCompact: string
  /** Like pyCompact but with ü written v, so “lv” finds lǜ before lù. */
  pyV: string
  pyTones: string
  en: string
  senses: string[]
  /** Senses marked literary, archaic, old, dialect or figurative rank lower. */
  rare: boolean[]
  /** Surnames, abbreviations and names rank lower. */
  minor: boolean
}

const HAN = /\p{Script=Han}/u

/** Senses without "to " and bracketed notes, so “to eat (a meal)” matches “eat”. */
const sense = (s: string) =>
  normalize(s.replace(/\([^)]*\)/g, ' ').replace(/\[[^\]]*\]/g, ' '))
    .replace(/^to /, '')
    .trim()

const TONE_OF: Record<string, string> = { '\u0304': '1', '\u0301': '2', '\u030c': '3', '\u0300': '4' }

/** “lǜ sè” → “lu4se”: tone numbers after each syllable, no spaces, ü written u. Neutral tones get no number. */
export function toneKey(pinyin: string): string {
  return pinyin
    .toLowerCase()
    .split(/[\s'’·-]+/)
    .map((syllable) => {
      const d = syllable.normalize('NFD')
      const tone = [...d].map((ch) => TONE_OF[ch]).find(Boolean) ?? ''
      return d.replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '') + tone
    })
    .join('')
}

const RARE = /\((literary|archaic|old|dialect|fig\.|Classical Chinese|obsolete)\)/i

export function prepareEntries(raw: RawEntry[]): DictEntry[] {
  return raw.map(([trad, simp, pinyin, english, uses]) => {
    const parts = english.split(';')
    const kept = parts.map((p) => ({ s: sense(p), rare: RARE.test(p) })).filter((p) => p.s)
    return {
      trad,
      simp,
      pinyin,
      english,
      uses: uses ?? 0,
      pyCompact: normalize(pinyin).replace(/[\s'’·-]/g, ''),
      pyV: normalize(pinyin.replace(/[üǖǘǚǜ]/g, 'v')).replace(/[\s'’·-]/g, ''),
      pyTones: toneKey(pinyin),
      en: normalize(english),
      senses: kept.map((p) => p.s),
      rare: kept.map((p) => p.rare),
      minor: /^(surname|abbr\.|old name|name of)/i.test(english) || /^\p{Lu}/u.test(pinyin),
    }
  })
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** How well an entry matches; 0 means no match. */
function rawScore(e: DictEntry, q: string, han: boolean, wordRx: RegExp | null, compact: string, tones: string, vKey: string): number {
  if (han) {
    if (e.trad === q || e.simp === q) return 100
    // A word typed into the character list: each of its characters, in order.
    const at = [...q].findIndex((c) => c === e.trad || c === e.simp)
    if (at >= 0 && [...e.trad].length === 1) return 90 - at
    if (e.trad.includes(q) || e.simp.includes(q)) return 50
    return 0
  }
  let best = 0
  if (tones && e.pyTones === tones) best = 98
  else if (vKey && e.pyV === vKey) best = 96
  else if (compact && e.pyCompact === compact) best = 95
  else if (compact.length >= 2 && e.pyCompact.startsWith(compact)) best = 55
  const exact = e.senses.indexOf(q)
  if (exact >= 0) best = Math.max(best, (e.rare[exact] ? 70 : 92) - Math.min(exact, 5))
  else if (wordRx) {
    const i = e.senses.findIndex((s) => wordRx.test(s))
    if (i >= 0) best = Math.max(best, (e.rare[i] ? 50 : 75) - Math.min(i, 10))
    else if (q.length >= 3 && e.en.includes(q)) best = Math.max(best, 30)
  }
  return best
}

function score(e: DictEntry, q: string, han: boolean, wordRx: RegExp | null, compact: string, tones: string, vKey: string): number {
  const s = rawScore(e, q, han, wordRx, compact, tones, vKey)
  if (s <= 0) return s
  // Surnames, abbreviations and names, and characters that almost no dictionary word uses (rare or obscure ones), rank lower.
  const rare = [...e.trad].length === 1 && e.uses < 3
  return Math.max(1, s - (e.minor ? 20 : 0) - (rare ? 25 : 0))
}

export interface DictionaryResult {
  total: number
  results: DictEntry[]
}

/**
 * Best matches first: exact characters or Pinyin, then an English sense that
 * is exactly the query, then the query as a whole word in a sense, then
 * partial matches. Shorter entries win ties.
 */
export function searchDictionary(entries: DictEntry[], query: string, limit = 50): DictionaryResult {
  const trimmed = query.trim()
  if (!trimmed) return { total: 0, results: [] }
  const han = HAN.test(trimmed)
  const q = han ? trimmed.replace(/[^\p{Script=Han}]/gu, '') : normalize(trimmed)
  // Pinyin typed without marks: “lu:4”, “lv” and “lü” all mean lǜ; tone numbers are ignored.
  const compact = han ? '' : q.replace(/u:|v/g, 'u').replace(/[\s1-5:'’-]/g, '')
  // Tones given as marks (nǚ) or numbers (nu3, lv4): match them exactly as well.
  const toned = /[1-4]/.test(trimmed) || /[\u0300-\u036f]/.test(trimmed.normalize('NFD').replace(/u\u0308/gi, 'u'))
  const tones =
    han || !toned
      ? ''
      : /[1-4]/.test(trimmed)
        ? trimmed
            .toLowerCase()
            .replace(/u:|v|ü/g, 'u')
            .replace(/[^a-z1-4]/g, '')
        : toneKey(trimmed)
  const vKey = !han && /v|u:|ü/i.test(trimmed) ? normalize(trimmed.toLowerCase().replace(/u:|ü/g, 'v')).replace(/[\s1-5'’-]/g, '') : ''
  const wordRx = han || !q ? null : new RegExp(`(^|[^a-z])${escape(q)}($|[^a-z])`)
  const scored: { e: DictEntry; s: number }[] = []
  for (const e of entries) {
    const s = score(e, q, han, wordRx, compact, tones, vKey)
    if (s > 0) scored.push({ e, s })
  }
  scored.sort((a, b) => b.s - a.s || b.e.uses - a.e.uses || [...a.e.trad].length - [...b.e.trad].length || a.e.english.length - b.e.english.length)
  return { total: scored.length, results: scored.slice(0, limit).map((x) => x.e) }
}
