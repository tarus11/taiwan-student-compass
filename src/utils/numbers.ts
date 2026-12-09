/**
 * Writes a number from 0 to 99,999 in Chinese characters with Hanyu Pinyin
 * (dictionary tones). Follows common Taiwanese usage:
 * - 10–19 start with 十 (十五), but 一十 is kept inside a number (一百一十);
 * - a gap of zeros inside the number is read as one 零 (一百零五, 一萬零五十);
 * - 兩 replaces 二 before 千, before 萬 (兩萬) and at the start before 百 (兩百).
 */

export const NUMBER_MAX = 99_999

const DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
const DIGIT_PINYIN = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ']
const UNITS = [
  { char: '千', pinyin: 'qiān' },
  { char: '百', pinyin: 'bǎi' },
  { char: '十', pinyin: 'shí' },
  { char: '', pinyin: '' },
]

export interface ChineseNumber {
  chinese: string
  pinyin: string
}

type Part = { chinese: string; pinyin: string }

const ZERO: Part = { chinese: '零', pinyin: 'líng' }

/** One four-digit group (1–9999). `first` is true when the group starts the whole number. */
function groupParts(n: number, first: boolean): Part[] {
  const digits = [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10]
  const parts: Part[] = []
  let started = false
  let zeroPending = false
  digits.forEach((d, i) => {
    if (d === 0) {
      if (started) zeroPending = true
      return
    }
    if (zeroPending) {
      parts.push(ZERO)
      zeroPending = false
    }
    const unit = UNITS[i]
    if (i === 2 && d === 1 && !started && first) {
      parts.push({ chinese: '十', pinyin: 'shí' })
    } else if (d === 2 && (i === 0 || (i === 1 && !started && first))) {
      parts.push({ chinese: '兩' + unit.char, pinyin: 'liǎng' + unit.pinyin })
    } else {
      parts.push({ chinese: DIGITS[d] + unit.char, pinyin: DIGIT_PINYIN[d] + unit.pinyin })
    }
    started = true
  })
  return parts
}

export function toChineseNumber(n: number): ChineseNumber | null {
  if (!Number.isInteger(n) || n < 0 || n > NUMBER_MAX) return null
  if (n === 0) return { chinese: '零', pinyin: 'líng' }
  const wan = Math.floor(n / 10000)
  const rest = n % 10000
  const parts: Part[] = []
  if (wan > 0) {
    parts.push(wan === 2 ? { chinese: '兩萬', pinyin: 'liǎngwàn' } : { chinese: DIGITS[wan] + '萬', pinyin: DIGIT_PINYIN[wan] + 'wàn' })
    if (rest > 0) {
      if (rest < 1000) parts.push(ZERO)
      parts.push(...groupParts(rest, false))
    }
  } else {
    parts.push(...groupParts(rest, true))
  }
  return { chinese: parts.map((p) => p.chinese).join(''), pinyin: parts.map((p) => p.pinyin).join(' ') }
}

/** Parses what a learner typed: digits with optional commas, spaces or dots as separators. */
export function parseNumberInput(text: string): number | null {
  const cleaned = text.replace(/[\s,.]/g, '')
  if (!/^\d{1,6}$/.test(cleaned)) return null
  return Number(cleaned)
}

/** Practice levels for the number quiz. */
export const NUMBER_LEVELS = [
  { id: 'basic', label: '0–10', min: 0, max: 10 },
  { id: 'tens', label: '11–99', min: 11, max: 99 },
  { id: 'hundreds', label: '100–9,999', min: 100, max: 9_999 },
  { id: 'wan', label: '10,000–99,999', min: 10_000, max: 99_999 },
] as const

export type NumberLevel = (typeof NUMBER_LEVELS)[number]['id']

export function randomNumber(level: NumberLevel, rand: () => number = Math.random): number {
  const l = NUMBER_LEVELS.find((x) => x.id === level)!
  return l.min + Math.floor(rand() * (l.max - l.min + 1))
}

export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Most days a month can have (February counts 29 for leap years). */
export const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/** A month 1–12: the number followed by 月 (三月 = March). */
export function monthName(m: number): ChineseNumber {
  const n = toChineseNumber(m)!
  return { chinese: `${n.chinese}月`, pinyin: `${n.pinyin.replace(/ /g, '')} yuè` }
}

/** A day of the month as spoken, with 號 (十五號 = the 15th). Writing uses 日 instead. */
export function dayOfMonth(d: number): ChineseNumber {
  const n = toChineseNumber(d)!
  return { chinese: `${n.chinese}號`, pinyin: `${n.pinyin.replace(/ /g, '')} hào` }
}

/** Month and day as spoken (三月十五號) and as usually written (3月15日). Returns null for impossible dates. */
export function chineseDate(m: number, d: number): (ChineseNumber & { written: string }) | null {
  if (!Number.isInteger(m) || !Number.isInteger(d) || m < 1 || m > 12 || d < 1 || d > DAYS_IN_MONTH[m - 1]) return null
  const month = monthName(m)
  const day = dayOfMonth(d)
  return { chinese: month.chinese + day.chinese, pinyin: `${month.pinyin} ${day.pinyin}`, written: `${m}月${d}日` }
}

/** Taiwan's Minguo (Republic of China) year, used on many official documents: Western year minus 1911. */
export const minguoYear = (year: number) => year - 1911

/** Days in a month of a given year (handles leap years). */
export const daysIn = (year: number, month: number) => new Date(year, month, 0).getDate()

/** Weekday of a date, 0 = Monday … 6 = Sunday (the order of WEEKDAYS). */
export const weekdayIndex = (year: number, month: number, day: number) => (new Date(year, month - 1, day).getDay() + 6) % 7
