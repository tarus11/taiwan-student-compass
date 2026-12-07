/** Wrap-around deck navigation used by the flashcards. */
export function nextIndex(current: number, length: number): number {
  if (length <= 0) return 0
  return (current + 1) % length
}

export function prevIndex(current: number, length: number): number {
  if (length <= 0) return 0
  return (current - 1 + length) % length
}

/** Keep an index valid after the deck shrinks (e.g. when a filter changes). */
export function clampIndex(current: number, length: number): number {
  if (length <= 0) return 0
  return Math.min(Math.max(0, current), length - 1)
}
