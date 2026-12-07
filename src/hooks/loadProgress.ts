import { STORAGE_KEY, emptyProgress, validateProgress, type ProgressState } from '../utils/progress'
import { readItem } from '../utils/storage'
import { knownIds } from './knownIds'

/** Read saved progress, falling back to an empty state if it is missing, corrupt or invalid. */
export function loadProgress(): ProgressState {
  const raw = readItem(STORAGE_KEY)
  if (!raw) return emptyProgress()
  try {
    const result = validateProgress(JSON.parse(raw), knownIds())
    return result.ok ? result.state : emptyProgress()
  } catch {
    return emptyProgress()
  }
}
