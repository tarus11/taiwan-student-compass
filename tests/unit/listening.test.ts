import { describe, expect, it } from 'vitest'
import { CHARACTER_GROUPS } from '../../src/data/characters'
import { buildDeck, chooseTarget, DECKS, makeOptions, ranking, winners } from '../../src/utils/listening'
import { emptyProgress, mergeListeningBest, parseProgressJson, validateProgress } from '../../src/utils/progress'

describe('listening game decks', () => {
  it('builds every deck with unique Chinese words and no Arabic numerals', () => {
    for (const d of DECKS) {
      const deck = buildDeck(d.id)
      expect(deck.length, d.id).toBeGreaterThanOrEqual(6)
      expect(new Set(deck.map((w) => w.chinese)).size).toBe(deck.length)
      expect(new Set(deck.map((w) => w.key)).size).toBe(deck.length)
      for (const w of deck) {
        expect(w.chinese).not.toMatch(/[0-9…]/)
        expect(w.pinyin && w.english).toBeTruthy()
      }
    }
  })

  it('gives every character category a set, with signs, places and directions combined', () => {
    const ids = DECKS.map((d) => d.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const g of CHARACTER_GROUPS) expect(ids.includes(g.id) || ['places', 'directions'].includes(g.id), g.id).toBe(true)
    expect(buildDeck('signs').map((w) => w.chinese)).toEqual(expect.arrayContaining(['入口', '夜市']))
    expect(buildDeck('market-buying').map((w) => w.chinese)).toEqual(expect.arrayContaining(['一斤', '多少錢']))
  })

  it('includes greetings, convenience-store words and numbers', () => {
    expect(buildDeck('greetings').map((w) => w.chinese)).toContain('謝謝')
    expect(buildDeck('convenience').map((w) => w.chinese)).toContain('加熱')
    expect(buildDeck('numbers').map((w) => w.chinese)).toEqual(expect.arrayContaining(['五', '十一月', '星期三']))
  })
})

describe('listening game rounds', () => {
  const deck = buildDeck('food')

  it('makes a grid with the target once, other words from the deck, and the requested size', () => {
    const target = deck[3]
    for (const size of [6, 12]) {
      const options = makeOptions(deck, target, size)
      expect(options).toHaveLength(size)
      expect(options.filter((o) => o.key === target.key)).toHaveLength(1)
      expect(new Set(options.map((o) => o.key)).size).toBe(size)
    }
    expect(makeOptions(deck, target, 999)).toHaveLength(deck.length)
  })

  it('avoids repeating recent words and brings missed words back', () => {
    const recent = deck.slice(0, 5).map((d) => d.key)
    for (let i = 0; i < 20; i++) expect(recent).not.toContain(chooseTarget(deck, [], recent).key)
    const missed = deck[8].key
    expect(chooseTarget(deck, [missed], recent, () => 0).key).toBe(missed)
    // A missed word is not repeated immediately after it was played.
    expect(chooseTarget(deck, [missed], [...recent, missed], () => 0).key).not.toBe(missed)
  })

  it('ranks players and finds winners, including ties', () => {
    const players = [
      { name: 'A', score: 7 },
      { name: 'B', score: 9 },
      { name: 'C', score: 9 },
    ]
    expect(ranking(players).map((p) => p.name)).toEqual(['B', 'C', 'A'])
    expect(winners(players).map((p) => p.name)).toEqual(['B', 'C'])
  })
})

describe('listening best scores in progress', () => {
  it('keeps only better scores per word set', () => {
    let { list, isBest } = mergeListeningBest([], 'greetings', 8, '2026-12-10')
    expect(isBest).toBe(true)
    ;({ list, isBest } = mergeListeningBest(list, 'greetings', 6, '2026-12-11'))
    expect(isBest).toBe(false)
    ;({ list } = mergeListeningBest(list, 'numbers', 3, '2026-12-11'))
    expect(list).toHaveLength(2)
    expect(mergeListeningBest(list, 'numbers', 0, '2026-12-11').isBest).toBe(false)
  })

  it('validates saved scores and accepts older saves without them', () => {
    const old = { ...emptyProgress() } as Record<string, unknown>
    delete old.listeningBest
    const r = validateProgress(old)
    expect(r.ok && r.state.listeningBest).toEqual([])
    expect(parseProgressJson(JSON.stringify({ version: 1, listeningBest: [{ deck: 'greetings', score: 12, date: '2026-12-10' }] })).ok).toBe(true)
    expect(parseProgressJson(JSON.stringify({ version: 1, listeningBest: [{ deck: 'greetings', score: -1 }] })).ok).toBe(false)
    expect(parseProgressJson(JSON.stringify({ version: 1, listeningBest: [{ deck: 'Bad Deck!', score: 1 }] })).ok).toBe(false)
    expect(parseProgressJson(JSON.stringify({ version: 1, listeningBest: 'x' })).ok).toBe(false)
  })
})
