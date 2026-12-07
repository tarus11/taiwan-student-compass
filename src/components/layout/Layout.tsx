import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useProgress } from '../../hooks/ProgressContext'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, search } = useLocation()
  const { persistent } = useProgress()

  // Scroll to top on page change unless the page will scroll to a focused item.
  useEffect(() => {
    if (!new URLSearchParams(search).has('focus')) window.scrollTo(0, 0)
  }, [pathname, search])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only z-50 rounded-md bg-jade px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4" onClick={(e) => {
        e.preventDefault()
        document.getElementById('main')?.focus()
      }}>
        Skip to main content
      </a>
      <Header />
      {!persistent && (
        <div role="alert" className="bg-[#fbeee6] px-4 py-2 text-center text-sm text-charcoal">
          Your browser is blocking local storage, so progress will be lost when you close this tab. Use “Export progress” in My Compass to keep a copy.
        </div>
      )}
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
