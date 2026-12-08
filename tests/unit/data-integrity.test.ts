import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ARRIVAL_TASKS } from '../../src/data/arrival'
import { CULTURE_SCENARIOS } from '../../src/data/culture'
import { DESTINATIONS } from '../../src/data/destinations'
import { SERVICE_GUIDES, STORES } from '../../src/data/essentials'
import { DIETARY_OPTIONS, FOODS } from '../../src/data/food'
import { IMAGE_CREDITS } from '../../src/data/imageCredits'
import { PHRASES } from '../../src/data/phrases'
import { RESOURCES } from '../../src/data/resources'
import { TRANSPORT_GUIDES } from '../../src/data/transport'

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

  it('uses stable unique ids in every collection', () => {
    for (const list of [ARRIVAL_TASKS, PHRASES, TRANSPORT_GUIDES, FOODS, STORES, SERVICE_GUIDES, CULTURE_SCENARIOS, DESTINATIONS, RESOURCES, DIETARY_OPTIONS]) {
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
      ...TRANSPORT_GUIDES.flatMap((g) => g.sources),
      ...STORES.flatMap((s) => (s.website ? [s.website] : [])),
    ]
    for (const l of links) {
      expect(l.url, l.url).toMatch(/^https:\/\//)
      if (l.verified) expect(l.verified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('has every referenced image on disk with a credit', () => {
    const credited = new Set(IMAGE_CREDITS.map((c) => c.file))
    for (const item of [...DESTINATIONS, ...STORES, ...FOODS]) {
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
  })
})
