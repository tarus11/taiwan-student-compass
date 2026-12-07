import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

/**
 * A single polite live region plus a short visual toast, so that progress
 * changes ("Saved to favourites", "Checklist 40% complete") are announced
 * to screen readers and visible to sighted users.
 */
const AnnounceContext = createContext<(message: string) => void>(() => {})

export function AnnouncerProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const announce = useCallback((msg: string) => {
    setMessage('')
    window.clearTimeout(timer.current)
    // Clear then set so identical consecutive messages are re-announced.
    window.requestAnimationFrame(() => {
      setMessage(msg)
      setVisible(true)
      timer.current = window.setTimeout(() => setVisible(false), 2800)
    })
  }, [])

  return (
    <AnnounceContext.Provider value={announce}>
      {children}
      <div role="status" aria-live="polite" className="sr-only">
        {message}
      </div>
      <div aria-hidden="true" className={`toast ${visible && message ? 'toast-visible' : ''}`}>
        {message}
      </div>
    </AnnounceContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAnnounce() {
  return useContext(AnnounceContext)
}
