import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CHARACTERS } from '../../src/data/characters'
import { prepareEntries, searchDictionary, type DictionaryFile } from '../../src/utils/dictionary'

const load = (name: string) => JSON.parse(readFileSync(resolve('public/dictionary', name), 'utf8')) as DictionaryFile
const charFile = load('characters.json')
const chars = prepareEntries(charFile.entries)
const words = prepareEntries(load('words.json').entries)
const first = (entries: typeof chars, q: string) => searchDictionary(entries, q).results[0]?.trad

describe('dictionary data', () => {
  it('covers thousands of Traditional characters, including every character in the index, with licence details', () => {
    expect(new Set(chars.map((c) => c.trad)).size).toBeGreaterThan(9000)
    expect(charFile.license).toBe('CC BY-SA 4.0')
    expect(charFile.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    const known = new Set(chars.map((c) => c.trad))
    for (const c of CHARACTERS) expect(known.has(c.char), c.char).toBe(true)
  })

  it('stores Pinyin with tone marks, not numbers', () => {
    for (const e of [...chars, ...words].slice(0, 5000)) expect(e.pinyin).not.toMatch(/[a-z][1-5]\b/i)
    expect(chars.find((c) => c.trad === '綠')!.pinyin).toBe('lǜ')
    expect(words.find((w) => w.trad === '圖書館')!.pinyin).toBe('tú shū guǎn')
    expect(chars.find((c) => c.trad === '路')!.english).not.toContain('CL:')
  })
})

describe('dictionary search', () => {
  it('finds characters by English, Pinyin with or without tones, Traditional and Simplified', () => {
    expect(first(chars, 'female')).toBe('女')
    expect(first(chars, 'nǚ')).toBe('女')
    expect(searchDictionary(chars, 'lv4').results.map((r) => r.trad)).toContain('綠')
    expect(first(chars, 'lv')).toBe('綠')
    expect(first(chars, 'lù')).toBe('路')
    expect(first(chars, '學')).toBe('學')
    expect(first(chars, '学')).toBe('學')
    expect(searchDictionary(chars, 'shi').total).toBeGreaterThan(20)
    // Tones narrow the match; equal matches put common characters first.
    expect(first(chars, 'nu3')).toBe('女')
    expect(searchDictionary(chars, 'book').results[0].pinyin).toBe('shū')
    expect(first(chars, 'water')).toBe('水')
    expect(first(chars, 'dragon')).toBe('龍')
  })

  it('breaks a typed word into its characters, in order', () => {
    expect(
      searchDictionary(chars, '圖書館')
        .results.slice(0, 3)
        .map((r) => r.trad),
    ).toEqual(['圖', '書', '館'])
  })

  it('finds words by English or Pinyin typed without spaces or tones', () => {
    expect(first(words, 'library')).toBe('圖書館')
    expect(first(words, 'tushuguan')).toBe('圖書館')
    expect(first(words, 'jie2 yun4')).toBe('捷運')
  })

  it('returns nothing for an empty query and caps the result list', () => {
    expect(searchDictionary(chars, '  ').total).toBe(0)
    expect(searchDictionary(chars, 'a', 10).results.length).toBeLessThanOrEqual(10)
  })
})
