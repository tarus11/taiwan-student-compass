import { describe, expect, it } from 'vitest'
import { CHARACTER_GROUPS, CHARACTERS } from '../../src/data/characters'
import { inCharacterGroup } from '../../src/utils/filters'
import { groupLabel, makeQuestions, MIXED_ROUND, OPTION_COUNT } from '../../src/utils/recognition'

describe('character recognition rounds', () => {
  it('asks every character of a category once, with four different options including the answer', () => {
    for (const g of CHARACTER_GROUPS) {
      const questions = makeQuestions(g.id)
      const inGroup = CHARACTERS.filter((c) => inCharacterGroup(c, g.id))
      expect(questions).toHaveLength(inGroup.length)
      expect(new Set(questions.map((q) => q.item.id))).toEqual(new Set(inGroup.map((c) => c.id)))
      for (const q of questions) {
        expect(q.options).toHaveLength(OPTION_COUNT)
        expect(new Set(q.options.map((o) => o.id)).size).toBe(OPTION_COUNT)
        expect(q.options.map((o) => o.id)).toContain(q.item.id)
        // Wrong options come from the same category when it has enough characters.
        expect(q.options.every((o) => inCharacterGroup(o, g.id))).toBe(true)
      }
    }
  })

  it('plays 20 mixed characters for All, and meanings never repeat so each question has one answer', () => {
    const questions = makeQuestions('all')
    expect(questions).toHaveLength(MIXED_ROUND)
    expect(new Set(questions.map((q) => q.item.id)).size).toBe(MIXED_ROUND)
    expect(new Set(CHARACTERS.map((c) => c.meaning)).size).toBe(CHARACTERS.length)
    expect(new Set(CHARACTERS.map((c) => c.char)).size).toBe(CHARACTERS.length)
  })

  it('fills options from other categories when a category is small', () => {
    const pool = CHARACTERS.filter((c) => c.group === 'money')
      .slice(0, 2)
      .concat(CHARACTERS.filter((c) => c.group === 'food').slice(0, 5))
    const questions = makeQuestions('money', Math.random, pool)
    expect(questions).toHaveLength(2)
    for (const q of questions) expect(q.options).toHaveLength(OPTION_COUNT)
  })

  it('includes shared money characters in the market category without duplicating them', () => {
    const chars = makeQuestions('market-buying').map((q) => q.item.char)
    expect(chars).toEqual(expect.arrayContaining(['斤', '錢', '宜']))
    expect(makeQuestions('money').map((q) => q.item.char)).toContain('錢')
    expect(makeQuestions('money').map((q) => q.item.char)).not.toContain('斤')
  })

  it('labels each character with its category', () => {
    expect(groupLabel('convenience')).toBe('Convenience stores')
  })
})
