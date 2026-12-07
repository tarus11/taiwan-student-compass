import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * When a page is opened with ?focus=<id> (from global search or My Compass),
 * scroll the element with id `item-<id>` into view, focus it and briefly
 * highlight it. `onFocusId` lets the page expand or reveal the item first.
 */
export function useFocusParam(onFocusId?: (id: string) => void) {
  const [params] = useSearchParams()
  const id = params.get('focus')
  useEffect(() => {
    if (!id) return
    onFocusId?.(id)
    const t = window.setTimeout(() => {
      const el = document.getElementById(`item-${id}`)
      if (!el) return
      el.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
      el.classList.add('focus-flash')
      window.setTimeout(() => el.classList.remove('focus-flash'), 2200)
    }, 80)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
}
