import { describe, expect, it, vi } from 'vitest'
import { ARRIVAL_TASKS } from '../../src/data/arrival'
import { CULTURE_SCENARIOS } from '../../src/data/culture'
import { buildDietaryCard } from '../../src/data/food'
import { arrivalProgress, nextArrivalTask } from '../../src/utils/arrival'
import { clampIndex, nextIndex, prevIndex } from '../../src/utils/deck'
import { emptyProgress } from '../../src/utils/progress'
import { scoreQuiz } from '../../src/utils/quiz'
import { recommendNextStep } from '../../src/utils/recommend'
import { pickMandarinVoice, speakMandarin, isSpeechSupported } from '../../src/utils/speech'
import { matchesQuery, normalize, shuffle } from '../../src/utils/text'

describe('arrival progress', () => {
  it('computes overall, essential and stage progress and ignores unknown ids', () => {
    const before = ARRIVAL_TASKS.filter((t) => t.stage === 'before').map((t) => t.id)
    const p = arrivalProgress(ARRIVAL_TASKS, [...before, 'unknown-task'])
    expect(p.overall.done).toBe(before.length)
    expect(p.overall.total).toBe(ARRIVAL_TASKS.length)
    expect(p.stages.before.pct).toBe(100)
    expect(p.stages.airport.done).toBe(0)
    expect(p.essential.total).toBe(ARRIVAL_TASKS.filter((t) => t.essential).length)
  })

  it('recommends the first unfinished essential task', () => {
    const first = ARRIVAL_TASKS.find((t) => t.essential)!
    expect(nextArrivalTask(ARRIVAL_TASKS, [])?.id).toBe(first.id)
    expect(nextArrivalTask(ARRIVAL_TASKS, ARRIVAL_TASKS.map((t) => t.id))).toBeUndefined()
  })
})

describe('recommended next step', () => {
  it('suggests starting the checklist for a first-time user', () => {
    expect(recommendNextStep(emptyProgress()).path).toBe('/arrive/checklist')
  })
  it('moves on to Mandarin once essential tasks are complete', () => {
    const s = { ...emptyProgress(), arrival: ARRIVAL_TASKS.filter((t) => t.essential).map((t) => t.id) }
    expect(recommendNextStep(s).path).toContain('/arrive/mandarin')
  })
})

describe('flashcard navigation', () => {
  it('wraps around in both directions', () => {
    expect(nextIndex(0, 3)).toBe(1)
    expect(nextIndex(2, 3)).toBe(0)
    expect(prevIndex(0, 3)).toBe(2)
    expect(nextIndex(0, 0)).toBe(0)
    expect(clampIndex(5, 2)).toBe(1)
  })
  it('shuffles without losing cards', () => {
    const items = [1, 2, 3, 4, 5]
    const out = shuffle(items, () => 0)
    expect(out.sort()).toEqual(items)
  })
})

describe('quiz scoring', () => {
  it('counts only recommended answers', () => {
    const all = Object.fromEntries(CULTURE_SCENARIOS.map((s) => [s.id, s.recommended]))
    expect(scoreQuiz(CULTURE_SCENARIOS, all)).toBe(CULTURE_SCENARIOS.length)
    expect(scoreQuiz(CULTURE_SCENARIOS, {})).toBe(0)
    const oneWrong = { ...all, [CULTURE_SCENARIOS[0].id]: 'zzz' }
    expect(scoreQuiz(CULTURE_SCENARIOS, oneWrong)).toBe(CULTURE_SCENARIOS.length - 1)
  })
})

describe('dietary card', () => {
  it('returns null when nothing is selected', () => {
    expect(buildDietaryCard([])).toBeNull()
  })
  it('builds Chinese text in a stable order and adds an allergy warning', () => {
    const card = buildDietaryCard(['allergy-peanut', 'vegetarian', 'bogus'])!
    expect(card.lines.map((l) => l.id)).toEqual(['vegetarian', 'allergy-peanut'])
    expect(card.chinese).toContain('我吃素')
    expect(card.chinese).toContain('我對花生過敏')
    expect(card.chinese).toContain('交叉污染')
    expect(card.hasAllergy).toBe(true)
  })
  it('omits the allergy warning without allergies', () => {
    const card = buildDietaryCard(['no-pork'])!
    expect(card.hasAllergy).toBe(false)
    expect(card.chinese).not.toContain('過敏')
  })
})

describe('text matching', () => {
  it('matches Pinyin without tone marks and partial words', () => {
    expect(normalize('Jiéyùn zhàn zài nǎlǐ?')).toBe('jieyun zhan zai nali')
    expect(matchesQuery('nali', ['Jiéyùn zhàn zài nǎlǐ?'])).toBe(true)
    expect(matchesQuery('jieyunzhan', ['Jiéyùn zhàn'])).toBe(true)
    expect(matchesQuery('捷運', ['捷運站在哪裡？'])).toBe(true)
    expect(matchesQuery('', ['anything'])).toBe(true)
    expect(matchesQuery('zzz', ['MRT'])).toBe(false)
  })
})

describe('speech synthesis fallback', () => {
  it('reports unsupported when the API is missing (jsdom)', () => {
    expect(isSpeechSupported()).toBe(false)
    expect(speakMandarin('你好')).toBe('unsupported')
  })
  it('prefers a zh-TW voice', () => {
    const v = (lang: string) => ({ lang, name: lang }) as SpeechSynthesisVoice
    expect(pickMandarinVoice([v('en-US'), v('zh-CN'), v('zh-TW')])?.lang).toBe('zh-TW')
    expect(pickMandarinVoice([v('en-US'), v('zh-CN')])?.lang).toBe('zh-CN')
    expect(pickMandarinVoice([v('en-US')])).toBeNull()
  })
  it('waits for voices that load late, then speaks with the Mandarin voice', () => {
    vi.useFakeTimers()
    const spoken: SpeechSynthesisUtterance[] = []
    let voices: SpeechSynthesisVoice[] = []
    const listeners: (() => void)[] = []
    const w = window as unknown as Record<string, unknown>
    w.SpeechSynthesisUtterance = function (this: { text: string }, t: string) {
      this.text = t
    }
    w.speechSynthesis = {
      getVoices: () => voices,
      cancel: () => {},
      speak: (u: SpeechSynthesisUtterance) => spoken.push(u),
      addEventListener: (_: string, f: () => void) => listeners.push(f),
      removeEventListener: () => {},
    }
    try {
      expect(speakMandarin('你好')).toBe('spoken')
      expect(spoken).toHaveLength(0)
      voices = [{ lang: 'en-US', name: 'en' } as SpeechSynthesisVoice, { lang: 'zh-TW', name: 'zh' } as SpeechSynthesisVoice]
      listeners.forEach((f) => f())
      expect(spoken).toHaveLength(1)
      expect(spoken[0].voice?.lang).toBe('zh-TW')
      vi.runAllTimers()
      expect(spoken).toHaveLength(1)
    } finally {
      delete w.speechSynthesis
      delete w.SpeechSynthesisUtterance
      vi.useRealTimers()
    }
  })
})
