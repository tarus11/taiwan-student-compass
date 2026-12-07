/**
 * Thin, failure-tolerant wrapper around localStorage. Private browsing modes,
 * disabled cookies or full quotas make localStorage throw; in those cases the
 * site keeps working with in-memory state and tells the user progress will
 * not be kept.
 */

let memoryFallback: Record<string, string> = {}

export function isStorageAvailable(): boolean {
  try {
    const key = '__tsc_probe__'
    window.localStorage.setItem(key, key)
    window.localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export function readItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return memoryFallback[key] ?? null
  }
}

export function writeItem(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value)
    return true
  } catch {
    memoryFallback[key] = value
    return false
  }
}

export function removeItem(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // ignore
  }
  delete memoryFallback[key]
}

/** Test helper. */
export function _resetMemoryFallback(): void {
  memoryFallback = {}
}
