// Builds the compact dictionary files in public/dictionary/ from CC-CEDICT.
//
// CC-CEDICT (https://www.mdbg.net/chinese/dictionary?page=cc-cedict) is
// published by MDBG under CC BY-SA 4.0, so the generated files are shared
// under the same licence (see public/dictionary/LICENSE.txt).
//
// Usage:
//   1. Download and unzip cedict_1_0_ts_utf-8_mdbg.zip from the page above.
//   2. node scripts/build-dictionary.mjs path/to/cedict_ts.u8
//
// Output: characters.json (every single character) and words.json (words of
// two to four characters). Each entry is [traditional, simplified or "",
// Pinyin with tone marks, English]; character entries add a fifth value, the
// number of words that use the character (a rough commonness measure). Cross-reference-only senses ("variant
// of …", "see …", "used in …") and measure-word notes are dropped.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const input = process.argv[2]
if (!input) {
  console.error('Usage: node scripts/build-dictionary.mjs path/to/cedict_ts.u8')
  process.exit(1)
}

const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }

/** "lu:4" → "lǜ", "guan3" → "guǎn", "ma5" → "ma". Tone mark on a/e, on o in "ou", otherwise on the last vowel. */
export function syllableToMarks(syllable) {
  const m = /^([a-zü:]+?)([1-5])$/i.exec(syllable)
  if (!m) return syllable.replace(/u:/gi, 'ü')
  const base = m[1].replace(/u:/g, 'ü').replace(/U:/g, 'Ü')
  const tone = Number(m[2])
  if (tone === 5) return base
  const lower = base.toLowerCase()
  let at = lower.search(/[ae]/)
  if (at < 0) at = lower.indexOf('ou')
  if (at < 0) {
    for (let i = lower.length - 1; i >= 0; i--)
      if ('iouü'.includes(lower[i])) {
        at = i
        break
      }
  }
  if (at < 0) return base
  const v = lower[at]
  const marked = MARKS[v][tone - 1]
  return base.slice(0, at) + (base[at] === v ? marked : marked.toUpperCase()) + base.slice(at + 1)
}

const toMarks = (pinyin) =>
  pinyin
    .split(' ')
    .map((token) => token.replace(/[a-zü:]+[1-5]/gi, (s) => syllableToMarks(s)))
    .join(' ')
    .replace(/ ([,·]) /g, '$1 ')

const LINE = /^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/$/
const NOISE = /^(old |archaic |Japanese |\(old\) |\(archaic\) )?variant of|^see [^ ]|^see also|^used in |^CL:|^\(Tw\) variant/
// Pinyin inside definitions, e.g. "Taiwan pr. [la4 ji1]".
const fixInline = (text) =>
  text
    .replace(/ ?\(CL:[^)]*\)/g, '')
    .replace(/\[([^\]]+)\]/g, (_, p) => `[${toMarks(p)}]`)
    .replace(/([\u3400-\u9fff\uf900-\ufaff]+)\|([\u3400-\u9fff\uf900-\ufaff]+)/g, '$1')

const chars = []
const words = []
let date = ''
for (const raw of readFileSync(resolve(input), 'utf8').split('\n')) {
  const line = raw.trim()
  if (line.startsWith('#! date=')) date = line.slice(8, 18)
  if (!line || line.startsWith('#')) continue
  const m = LINE.exec(line)
  if (!m) continue
  const [, trad, simp, pinyin, defs] = m
  if (/[A-Za-z0-9％]/.test(trad)) continue
  const senses = defs.split('/').filter((d) => d && !NOISE.test(d))
  if (senses.length === 0) continue
  const length = [...trad].length
  if (length > 4) continue
  const entry = [trad, simp === trad ? '' : simp, toMarks(pinyin), fixInline(senses.join('; '))]
  ;(length === 1 ? chars : words).push(entry)
}

// How many words use each character: a rough measure of how common it is, used to order equal matches.
const uses = new Map()
for (const [trad] of words) for (const c of new Set(trad)) uses.set(c, (uses.get(c) ?? 0) + 1)
for (const entry of chars) entry.push(uses.get(entry[0]) ?? 0)

const out = resolve('public/dictionary')
mkdirSync(out, { recursive: true })
const meta = { source: 'CC-CEDICT', publisher: 'MDBG', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', date }
writeFileSync(resolve(out, 'characters.json'), JSON.stringify({ ...meta, entries: chars }))
writeFileSync(resolve(out, 'words.json'), JSON.stringify({ ...meta, entries: words }))
console.log(`CC-CEDICT ${date}: ${chars.length} character entries (${new Set(chars.map((c) => c[0])).size} characters), ${words.length} word entries`)
