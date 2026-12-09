import { describe, expect, it } from 'vitest'
import { DESTINATIONS } from '../../src/data/destinations'
import { FOODS } from '../../src/data/food'
import { PHRASES } from '../../src/data/phrases'
import { RESOURCES } from '../../src/data/resources'
import { STORES } from '../../src/data/essentials'
import { filterDestinations, filterFoods, filterPhrases, filterResources, filterStores } from '../../src/utils/filters'
import { getIndex, groupResults, isSearchable, searchSite } from '../../src/utils/search'

describe('phrase filters', () => {
  it('combines search with category filters', () => {
    const r = filterPhrases(PHRASES, 'where', ['transport'], false, [])
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((p) => p.category === 'transport')).toBe(true)
  })
  it('searches English, Chinese and toneless Pinyin', () => {
    expect(filterPhrases(PHRASES, 'MRT station', [], false, []).map((p) => p.id)).toContain('where-mrt')
    expect(filterPhrases(PHRASES, '謝謝', [], false, []).map((p) => p.id)).toContain('thank-you')
    expect(filterPhrases(PHRASES, 'xiexie', [], false, []).map((p) => p.id)).toContain('thank-you')
  })
  it('limits to favourites when requested', () => {
    expect(filterPhrases(PHRASES, '', [], true, ['hello']).map((p) => p.id)).toEqual(['hello'])
    expect(filterPhrases(PHRASES, '', [], true, [])).toEqual([])
  })
})

describe('food filters', () => {
  it('hides dishes typically containing avoided ingredients', () => {
    const r = filterFoods(FOODS, { query: '', meals: [], include: [], avoid: ['pork'], dietary: [] })
    expect(r.some((f) => f.ingredients.includes('pork'))).toBe(false)
    expect(r.length).toBeGreaterThan(0)
  })
  it('combines meal type, dietary note and search', () => {
    const r = filterFoods(FOODS, { query: 'soy', meals: ['breakfast'], include: [], avoid: [], dietary: ['often-vegetarian'] })
    expect(r.map((f) => f.id)).toContain('soy-milk')
    expect(r.every((f) => f.meal === 'breakfast' && f.dietary.includes('often-vegetarian'))).toBe(true)
  })
})

describe('destination filters', () => {
  it('combines region, interest and duration', () => {
    const r = filterDestinations(DESTINATIONS, { query: '', regions: ['north'], interests: ['nature'], durations: ['half-day'] })
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((d) => d.region === 'north' && d.interests.includes('nature') && d.duration === 'half-day')).toBe(true)
  })
  it('restricts to a saved list', () => {
    expect(filterDestinations(DESTINATIONS, { query: '', regions: [], interests: [], durations: [], onlyIds: ['penghu'] }).map((d) => d.id)).toEqual(['penghu'])
    expect(filterDestinations(DESTINATIONS, { query: '', regions: [], interests: [], durations: [], onlyIds: [] })).toEqual([])
  })
})

describe('store and resource filters', () => {
  it('finds stores offering a service', () => {
    const r = filterStores(STORES, '', ['convenience'], 'printing')
    expect(r.map((s) => s.id)).toEqual(expect.arrayContaining(['7-eleven', 'familymart']))
    expect(r.every((s) => s.services.includes('printing'))).toBe(true)
  })
  it('filters resources by category and bookmarks', () => {
    expect(filterResources(RESOURCES, '', ['weather']).map((r) => r.id)).toEqual(['cwa'])
    expect(filterResources(RESOURCES, '', [], true, ['line']).map((r) => r.id)).toEqual(['line'])
  })
})

describe('global search', () => {
  it('returns nothing for empty or one-letter queries', () => {
    expect(searchSite('')).toEqual([])
    expect(searchSite('a')).toEqual([])
  })
  it('returns grouped results across content types', () => {
    const results = searchSite('easycard')
    const cats = groupResults(results).map(([c]) => c)
    expect(cats).toEqual(expect.arrayContaining(['Transport', 'Arrival tasks', 'Mandarin phrases']))
  })
  it('handles queries with no results', () => {
    expect(searchSite('qwertyuiop')).toEqual([])
  })
  it('links only to real routes', () => {
    const routes = ['/arrive/checklist', '/arrive/mandarin', '/live/transport', '/live/food', '/live/essentials', '/explore/culture', '/explore/discover', '/digital-lifelines', '/my-compass', '/about']
    for (const e of getIndex()) expect(routes).toContain(e.path.split('?')[0])
  })
})

describe('character search', () => {
  it('finds characters by character, meaning, Pinyin and where they are seen', () => {
    const first = (q: string) => searchSite(q)[0]
    expect(first('出')).toMatchObject({ id: 'char-exit', category: 'Chinese characters', path: '/arrive/mandarin?mode=chars&focus=char-exit' })
    expect(searchSite('receipts').some((r) => r.id === 'char-issue')).toBe(true)
    expect(searchSite('xie').some((r) => r.id === 'char-thank')).toBe(true)
    expect(searchSite('convenience stores').some((r) => r.category === 'Chinese characters')).toBe(true)
  })
  it('accepts a single Chinese character but not a single letter', () => {
    expect(isSearchable('出')).toBe(true)
    expect(isSearchable('a')).toBe(false)
    expect(isSearchable('ab')).toBe(true)
  })
})
