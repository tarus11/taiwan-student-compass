import { describe, expect, it } from 'vitest'
import { knownIds } from '../../src/hooks/knownIds'
import { loadProgress } from '../../src/hooks/loadProgress'
import { STORAGE_KEY, addToList, buildExport, emptyProgress, parseProgressJson, percent, toggleInList, validateProgress } from '../../src/utils/progress'

describe('progress model', () => {
  it('starts empty for first-time users (no fabricated progress)', () => {
    const s = emptyProgress()
    expect(s.arrival).toEqual([])
    expect(s.quizBest).toBeNull()
    expect(loadProgress()).toEqual(emptyProgress())
  })

  it('toggles bookmarks and never duplicates on add', () => {
    expect(toggleInList([], 'a')).toEqual(['a'])
    expect(toggleInList(['a'], 'a')).toEqual([])
    expect(addToList(['a'], 'a')).toEqual(['a'])
  })

  it('calculates percentages safely', () => {
    expect(percent(0, 0)).toBe(0)
    expect(percent(1, 3)).toBe(33)
    expect(percent(5, 3)).toBe(100)
  })

  it('round-trips through export and import', () => {
    const s = { ...emptyProgress(), arrival: ['passport-validity'], visited: ['tainan'], quizBest: { score: 9, total: 12, date: '2026-12-07' } }
    const result = parseProgressJson(buildExport(s), knownIds())
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.state).toEqual(s)
  })

  it('rejects invalid JSON, wrong apps and bad shapes', () => {
    expect(parseProgressJson('not json').ok).toBe(false)
    expect(parseProgressJson('[]').ok).toBe(false)
    expect(parseProgressJson(JSON.stringify({ app: 'something-else', progress: { version: 1 } })).ok).toBe(false)
    expect(parseProgressJson(JSON.stringify({ version: 2 })).ok).toBe(false)
    expect(parseProgressJson(JSON.stringify({ version: 1, arrival: 'passport' })).ok).toBe(false)
    expect(parseProgressJson(JSON.stringify({ version: 1, quizBest: { score: 20, total: 12 } })).ok).toBe(false)
  })

  it('drops unknown ids, malformed ids and duplicates', () => {
    const r = validateProgress({ version: 1, arrival: ['passport-validity', 'passport-validity', 'not-a-task', '<script>', 42] }, knownIds())
    expect(r.ok && r.state.arrival).toEqual(['passport-validity'])
  })

  it('falls back to empty progress when stored data is corrupt or invalid', () => {
    window.localStorage.setItem(STORAGE_KEY, '{broken')
    expect(loadProgress()).toEqual(emptyProgress())
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, arrival: 'x' }))
    expect(loadProgress()).toEqual(emptyProgress())
  })

  it('loads valid stored progress for returning users', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...emptyProgress(), phraseFavourites: ['thank-you'] }))
    expect(loadProgress().phraseFavourites).toEqual(['thank-you'])
  })
})
