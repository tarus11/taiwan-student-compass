import { asset } from './assets'
import { prepareEntries, type DictEntry, type DictionaryFile } from './dictionary'

export type DictionaryName = 'characters.json' | 'words.json'
export interface LoadedDictionary {
  file: DictionaryFile
  entries: DictEntry[]
}

const cache = new Map<DictionaryName, Promise<LoadedDictionary>>()

/** Fetch a dictionary file from public/dictionary once per visit; later calls reuse it. A failed load is retried next time. */
export function loadDictionary(name: DictionaryName): Promise<LoadedDictionary> {
  let p = cache.get(name)
  if (!p) {
    p = fetch(asset(`dictionary/${name}`))
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json() as Promise<DictionaryFile>
      })
      .then((file) => ({ file, entries: prepareEntries(file.entries) }))
    p.catch(() => cache.delete(name))
    cache.set(name, p)
  }
  return p
}

/** Link to the dictionary view of the Characters tab with a search filled in. */
export const dictionaryPath = (query: string) => `/arrive/mandarin?mode=chars&view=dictionary&q=${encodeURIComponent(query)}`
