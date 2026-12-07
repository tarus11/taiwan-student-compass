import { ARRIVAL_TASKS } from '../data/arrival'
import { DESTINATIONS } from '../data/destinations'
import { DIETARY_OPTIONS } from '../data/food'
import { PHRASES } from '../data/phrases'
import { RESOURCES } from '../data/resources'
import type { ListKey } from '../utils/progress'

/** Ids that may legitimately appear in each saved list; anything else is dropped on load or import. */
export function knownIds(): Record<ListKey, Set<string>> {
  const phrases = new Set(PHRASES.map((p) => p.id))
  const dest = new Set(DESTINATIONS.map((d) => d.id))
  return {
    arrival: new Set(ARRIVAL_TASKS.map((t) => t.id)),
    phraseFavourites: phrases,
    phraseLearned: phrases,
    destinationSaved: dest,
    bucketList: dest,
    visited: dest,
    resourceBookmarks: new Set(RESOURCES.map((r) => r.id)),
    dietary: new Set(DIETARY_OPTIONS.map((o) => o.id)),
  }
}
