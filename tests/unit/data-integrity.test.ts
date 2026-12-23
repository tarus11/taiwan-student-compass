import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ARRIVAL_TASKS } from '../../src/data/arrival'
import { CHARACTER_GROUPS, CHARACTERS } from '../../src/data/characters'
import { CULTURE_SCENARIOS, CULTURE_TOPICS, HOLIDAYS } from '../../src/data/culture'
import { DESTINATIONS } from '../../src/data/destinations'
import { SERVICE_GUIDES, STORES } from '../../src/data/essentials'
import { DIETARY_OPTIONS, FOODS } from '../../src/data/food'
import { IMAGE_CREDITS } from '../../src/data/imageCredits'
import { DATE_TIME_LINES, DATE_TIPS, MARKET_PRICES, MARKET_WEIGHTS, NUMBER_TIPS, NUMBER_WORDS, WEEKDAYS } from '../../src/data/numbers'
import { ICE_LEVELS, NIGHT_MARKET_TIPS, NIGHT_MARKETS, ORDERING_PHRASES, SUGAR_LEVELS } from '../../src/data/nightMarkets'
import { PHRASES } from '../../src/data/phrases'
import { RESOURCES } from '../../src/data/resources'
import { CHARACTER_RULES, PINYIN_RULES, STROKE_RULES, TONE_CHANGES, TONES } from '../../src/data/rules'
import { PAYMENT_METHODS, TRANSPORT_GUIDES } from '../../src/data/transport'

const unique = (ids: string[]) => new Set(ids).size === ids.length

describe('content integrity', () => {
  it('has the scoped amount of content', () => {
    expect(ARRIVAL_TASKS.length).toBeGreaterThanOrEqual(25)
    expect(PHRASES.length).toBeGreaterThanOrEqual(50)
    expect(TRANSPORT_GUIDES.length).toBe(8)
    expect(FOODS.length).toBeGreaterThanOrEqual(20)
    expect(CULTURE_SCENARIOS.length).toBeGreaterThanOrEqual(10)
    expect(DESTINATIONS.length).toBeGreaterThanOrEqual(20)
    expect(RESOURCES.length).toBeGreaterThanOrEqual(25)
  })

  it('every transport option lists all four ways to pay with a note and a checked source', () => {
    for (const g of TRANSPORT_GUIDES) {
      expect(g.payments.map((p) => p.method)).toEqual(PAYMENT_METHODS.map((m) => m.id))
      for (const p of g.payments) expect(p.note.length).toBeGreaterThan(10)
      expect(g.carry.length).toBeGreaterThan(20)
      expect(g.paymentSources.length).toBeGreaterThan(0)
      for (const src of g.paymentSources) expect(src.verified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('every transport option has its own explainer with a 4-step diagram and a complete table', () => {
    const questions = new Set(TRANSPORT_GUIDES.map((g) => g.explainer.question))
    expect(questions.size).toBe(TRANSPORT_GUIDES.length)
    for (const g of TRANSPORT_GUIDES) {
      expect(g.explainer.intro.length).toBeGreaterThan(40)
      expect(g.explainer.flow).toHaveLength(4)
      for (const step of g.explainer.flow) {
        expect(step.label.length).toBeLessThanOrEqual(16)
        expect(step.sub.length).toBeLessThanOrEqual(22)
      }
      expect(g.explainer.table.columns.length).toBeGreaterThanOrEqual(2)
      for (const row of g.explainer.table.rows) expect(row.values).toHaveLength(g.explainer.table.columns.length)
    }
  })

  it('uses stable unique ids in every collection', () => {
    for (const list of [ARRIVAL_TASKS, PHRASES, TRANSPORT_GUIDES, FOODS, STORES, SERVICE_GUIDES, CULTURE_SCENARIOS, DESTINATIONS, RESOURCES, DIETARY_OPTIONS, NIGHT_MARKETS, NIGHT_MARKET_TIPS, HOLIDAYS, CULTURE_TOPICS]) {
      expect(unique(list.map((x) => x.id))).toBe(true)
    }
  })

  it('has a valid recommended option for every scenario', () => {
    for (const s of CULTURE_SCENARIOS) {
      expect(s.options.length).toBeGreaterThanOrEqual(3)
      expect(s.options.map((o) => o.id)).toContain(s.recommended)
    }
  })

  it('references only existing phrases from service guides', () => {
    const ids = new Set(PHRASES.map((p) => p.id))
    for (const g of SERVICE_GUIDES) for (const id of g.phraseIds) expect(ids.has(id), id).toBe(true)
  })

  it('uses only https links with ISO verification dates', () => {
    const links = [
      ...RESOURCES.map((r) => ({ url: r.url, verified: r.verified })),
      ...DESTINATIONS.flatMap((d) => (d.official ? [d.official] : [])),
      ...ARRIVAL_TASKS.flatMap((t) => t.sources ?? []),
      ...TRANSPORT_GUIDES.flatMap((g) => [...g.sources, ...g.paymentSources]),
      ...STORES.flatMap((s) => (s.website ? [s.website] : [])),
      ...NIGHT_MARKETS.flatMap((m) => m.sources),
      ...HOLIDAYS.flatMap((h) => h.sources),
    ]
    for (const l of links) {
      expect(l.url, l.url).toMatch(/^https:\/\//)
      if (l.verified) expect(l.verified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('has a photo for every dish and drink', () => {
    for (const f of FOODS) expect(f.image, f.id).toBeTruthy()
  })

  it('has every referenced image on disk with a credit', () => {
    const credited = new Set(IMAGE_CREDITS.map((c) => c.file))
    for (const item of [...DESTINATIONS, ...STORES, ...FOODS, ...TRANSPORT_GUIDES, ...NIGHT_MARKETS, ...CULTURE_TOPICS, ...HOLIDAYS]) {
      if (!item.image) continue
      expect(credited.has(item.image), item.image).toBe(true)
    }
    for (const c of IMAGE_CREDITS) {
      expect(existsSync(resolve(process.cwd(), 'public', c.file)), c.file).toBe(true)
      expect(c.license).not.toBe('')
      expect(c.source).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
    }
  })

  it('stores Mandarin with Chinese characters and Pinyin', () => {
    for (const p of PHRASES) {
      expect(p.chinese, p.id).toMatch(/[一-鿿]/)
      expect(p.pinyin.length, p.id).toBeGreaterThan(0)
    }
    for (const l of [...ORDERING_PHRASES, ...SUGAR_LEVELS, ...ICE_LEVELS, ...NIGHT_MARKETS]) {
      expect(l.chinese).toMatch(/[一-鿿]/)
      expect(l.pinyin.length, l.chinese).toBeGreaterThan(0)
    }
  })

  it('gives every culture guide a photo with a caption', () => {
    for (const t of CULTURE_TOPICS) {
      expect(t.image, t.id).toMatch(/^images\/culture\/.+\.webp$/)
      expect(t.imageCaption, t.id).toBeTruthy()
    }
  })

  it('lists festivals and public holidays with sources and Chinese names', () => {
    expect(HOLIDAYS.length).toBeGreaterThanOrEqual(10)
    for (const h of HOLIDAYS) {
      expect(h.chinese, h.id).toMatch(/[一-鿿]/)
      expect(h.sources.length, h.id).toBeGreaterThan(0)
      expect(h.when.length, h.id).toBeGreaterThan(0)
      expect(h.image, h.id).toMatch(/^images\/holidays\/.+\.webp$/)
    }
    // The key lunar festivals that are days off by law.
    for (const id of ['lunar-new-year', 'dragon-boat', 'mid-autumn']) expect(HOLIDAYS.find((h) => h.id === id)?.dayOff, id).toBe('yes')
  })

  it('backs every night market with a verified official source and a photo', () => {
    expect(NIGHT_MARKETS.length).toBeGreaterThanOrEqual(6)
    for (const m of NIGHT_MARKETS) {
      expect(m.sources.length, m.id).toBeGreaterThan(0)
      for (const src of m.sources) expect(src.verified, src.url).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(m.image, m.id).toMatch(/\.webp$/)
    }
  })
})

describe('character index and numbers', () => {
  const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/
  const toneMark = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/

  it('has unique single characters with complete, consistent entries', () => {
    expect(CHARACTERS.length).toBeGreaterThanOrEqual(60)
    expect(new Set(CHARACTERS.map((c) => c.id)).size).toBe(CHARACTERS.length)
    expect(new Set(CHARACTERS.map((c) => c.char)).size).toBe(CHARACTERS.length)
    const groups = CHARACTER_GROUPS.map((g) => g.id)
    for (const c of CHARACTERS) {
      expect(c.id).toMatch(kebab)
      expect([...c.char]).toHaveLength(1)
      expect(c.pinyin).toMatch(toneMark)
      expect(c.where.length).toBeGreaterThan(0)
      expect(c.where.length).toBeLessThanOrEqual(20)
      expect(groups).toContain(c.group)
      for (const g of c.also ?? []) {
        expect(groups).toContain(g)
        expect(g).not.toBe(c.group)
      }
      expect(c.word).toContain(c.char)
      expect(c.meaning && c.wordPinyin && c.wordEnglish).toBeTruthy()
    }
  })

  it('has local stroke-order data for every character', () => {
    for (const c of CHARACTERS) {
      expect(existsSync(resolve('public/strokes', `${c.char.codePointAt(0)!.toString(16)}.json`)), c.char).toBe(true)
    }
    expect(existsSync(resolve('public/strokes/ARPHICPL.TXT'))).toBe(true)
    for (const r of STROKE_RULES) for (const e of r.examples ?? []) expect(existsSync(resolve('public/strokes', `${e.chinese.codePointAt(0)!.toString(16)}.json`)), e.chinese).toBe(true)
  })

  it('has complete number content', () => {
    expect(NUMBER_WORDS.map((n) => n.chinese).join('')).toBe('零一二三四五六七八九十百千萬')
    for (const l of [...NUMBER_WORDS, ...NUMBER_TIPS.map((t) => t.example), ...DATE_TIME_LINES]) {
      expect(l.chinese && l.pinyin && l.english).toBeTruthy()
    }
    expect(WEEKDAYS.map((w) => w.chinese)).toEqual(['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期天'])
    for (const w of WEEKDAYS) expect(w.alt && w.altPinyin).toBeTruthy()
    expect(DATE_TIPS.length).toBeGreaterThanOrEqual(3)
  })

  it('has complete market price patterns and weights', () => {
    expect(new Set(MARKET_PRICES.map((p) => p.id)).size).toBe(MARKET_PRICES.length)
    for (const p of MARKET_PRICES) expect(p.trap && p.line.chinese && p.line.pinyin && p.line.english).toBeTruthy()
    expect(MARKET_WEIGHTS.map((w) => w.english)).toEqual(['600 g', '300 g', '37.5 g'])
  })
})

describe('Mandarin rules', () => {
  it('covers the four tones plus the neutral tone, each with an example', () => {
    expect(TONES.map((t) => t.example.pinyin)).toEqual(['mā', 'má', 'mǎ', 'mà', 'ma'])
  })
  it('has unique ids and complete examples', () => {
    const all = [...TONE_CHANGES, ...PINYIN_RULES, ...CHARACTER_RULES, ...STROKE_RULES]
    expect(new Set(all.map((r) => r.id)).size).toBe(all.length)
    for (const r of all) {
      expect(r.title && r.text).toBeTruthy()
      for (const e of r.examples ?? []) expect(e.chinese && e.pinyin && e.english).toBeTruthy()
    }
    for (const r of TONE_CHANGES) for (const e of r.examples ?? []) expect(e.pinyin).toMatch(/[āáǎàēéěèīíǐìōóǒòūúǔù]|e$/)
  })
})
