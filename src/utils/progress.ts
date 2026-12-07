/**
 * Progress model, validation and import/export helpers. Everything a user
 * does on the site is stored as lists of content ids plus a quiz score —
 * never names, documents or any other personal information.
 */

export const STORAGE_KEY = 'tsc-progress-v1'
export const EXPORT_APP_ID = 'taiwan-student-compass'

export const LIST_KEYS = [
  'arrival',
  'phraseFavourites',
  'phraseLearned',
  'destinationSaved',
  'bucketList',
  'visited',
  'resourceBookmarks',
  'dietary',
] as const

export type ListKey = (typeof LIST_KEYS)[number]

export interface QuizBest {
  score: number
  total: number
  /** ISO date the score was achieved. */
  date: string
}

export type ProgressState = { version: 1; quizBest: QuizBest | null } & Record<ListKey, string[]>

export function emptyProgress(): ProgressState {
  return {
    version: 1,
    arrival: [],
    phraseFavourites: [],
    phraseLearned: [],
    destinationSaved: [],
    bucketList: [],
    visited: [],
    resourceBookmarks: [],
    dietary: [],
    quizBest: null,
  }
}

const MAX_ITEMS = 500
const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/

function cleanList(value: unknown, known?: Set<string>): string[] | null {
  if (value === undefined) return []
  if (!Array.isArray(value)) return null
  const out: string[] = []
  for (const item of value.slice(0, MAX_ITEMS)) {
    if (typeof item !== 'string' || !ID_PATTERN.test(item)) continue
    if (known && !known.has(item)) continue
    if (!out.includes(item)) out.push(item)
  }
  return out
}

function cleanQuiz(value: unknown): QuizBest | null | undefined {
  if (value === null || value === undefined) return null
  if (typeof value !== 'object') return undefined
  const v = value as Record<string, unknown>
  const { score, total, date } = v
  if (
    typeof score !== 'number' ||
    typeof total !== 'number' ||
    !Number.isInteger(score) ||
    !Number.isInteger(total) ||
    total < 1 ||
    total > 100 ||
    score < 0 ||
    score > total
  ) {
    return undefined
  }
  const safeDate = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(date) ? date.slice(0, 10) : ''
  return { score, total, date: safeDate }
}

export type ValidationResult = { ok: true; state: ProgressState } | { ok: false; error: string }

/**
 * Validate an untrusted object (from localStorage or an imported file) and
 * return a clean ProgressState. Unknown ids are dropped when `knownIds` is
 * supplied; malformed fields reject the whole object.
 */
export function validateProgress(input: unknown, knownIds?: Partial<Record<ListKey, Set<string>>>): ValidationResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'The file does not contain a progress object.' }
  }
  const raw = input as Record<string, unknown>
  // Accept either a bare state or the export envelope.
  const body = (raw.app === EXPORT_APP_ID && raw.progress && typeof raw.progress === 'object' ? raw.progress : raw) as Record<
    string,
    unknown
  >
  if (raw.app !== undefined && raw.app !== EXPORT_APP_ID) {
    return { ok: false, error: 'This file was not exported from Taiwan Student Compass.' }
  }
  if (body.version !== 1) {
    return { ok: false, error: 'Unsupported or missing progress version.' }
  }
  const state = emptyProgress()
  for (const key of LIST_KEYS) {
    const list = cleanList(body[key], knownIds?.[key])
    if (list === null) return { ok: false, error: `"${key}" must be a list of item ids.` }
    state[key] = list
  }
  const quiz = cleanQuiz(body.quizBest)
  if (quiz === undefined) return { ok: false, error: 'The saved culture challenge score is invalid.' }
  state.quizBest = quiz
  return { ok: true, state }
}

export function parseProgressJson(text: string, knownIds?: Partial<Record<ListKey, Set<string>>>): ValidationResult {
  if (text.length > 200_000) return { ok: false, error: 'The file is too large to be a progress export.' }
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return { ok: false, error: 'The file is not valid JSON.' }
  }
  return validateProgress(parsed, knownIds)
}

export function buildExport(state: ProgressState, now = new Date()): string {
  return JSON.stringify({ app: EXPORT_APP_ID, exportedAt: now.toISOString(), progress: state }, null, 2)
}

export function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

export function addToList(list: string[], id: string): string[] {
  return list.includes(id) ? list : [...list, id]
}

export function percent(done: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((Math.min(done, total) / total) * 100)
}
