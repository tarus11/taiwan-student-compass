/** Lower-case, strip tone marks/diacritics and collapse whitespace so that
 * "nali", "Nǎlǐ" and "NǍLǏ" all match each other. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[?？!！.,，。'’"“”]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** True when every word of the query appears somewhere in the haystack fields (partial matches allowed). */
export function matchesQuery(query: string, fields: (string | undefined)[]): boolean {
  const q = normalize(query)
  if (!q) return true
  const hay = normalize(fields.filter(Boolean).join(' '))
  const compactHay = hay.replace(/\s/g, '')
  return q.split(' ').every((word) => hay.includes(word) || compactHay.includes(word))
}

/** Fisher–Yates shuffle returning a new array. `random` is injectable for tests. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
