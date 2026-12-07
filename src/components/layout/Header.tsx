import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV, type NavItem } from '../../data/modules'
import { Wordmark } from '../common/CompassLogo'
import { ThemeToggle } from './ThemeToggle'

const SearchDialog = lazy(() => import('../navigation/SearchDialog'))

function isActive(item: NavItem, pathname: string) {
  if (item.path === '/') return pathname === '/'
  return pathname.startsWith(item.path)
}

function Dropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)
  const { pathname } = useLocation()
  // Close when the route changes (state adjusted during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])
  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex min-h-11 items-center gap-1 rounded-md px-3 text-sm font-medium transition-colors hover:bg-lime-50 ${active ? 'text-jade' : 'text-charcoal'}`}
      >
        <span className={active ? 'border-b-2 border-terracotta pb-0.5' : ''}>{item.label}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-50 mt-1 min-w-60 rounded-lg border border-line bg-paper p-2 shadow-lg">
          <li>
            <Link to={item.path} className="block rounded-md px-3 py-2 text-sm font-semibold text-jade no-underline hover:bg-lime-50">
              {item.label} overview
            </Link>
          </li>
          {item.children!.map((c) => (
            <li key={c.path}>
              <NavLink
                to={c.path}
                className={({ isActive: a }) => `block rounded-md px-3 py-2 text-sm no-underline hover:bg-lime-50 ${a ? 'bg-lime-50 font-semibold text-jade' : 'text-charcoal'}`}
              >
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMobileOpen(false)
  }

  // "/" or Ctrl/Cmd+K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable="true"]')
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/95 backdrop-blur supports-[backdrop-filter]:bg-page/85">
      <div className="container-page flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="min-w-0 no-underline">
          <Wordmark />
          <span className="sr-only"> (home)</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) =>
              item.children ? (
                <Dropdown key={item.path} item={item} active={isActive(item, pathname)} />
              ) : (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive: a }) => `flex min-h-11 items-center rounded-md px-3 text-sm font-medium no-underline hover:bg-lime-50 ${a ? 'text-jade' : 'text-charcoal'}`}
                  >
                    {({ isActive: a }) => <span className={a ? 'border-b-2 border-terracotta pb-0.5' : ''}>{item.label}</span>}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center sm:gap-1">
          {/* Accessible name is the visible word "Search"; the shortcut hint is decorative. */}
          <button type="button" className="icon-btn lg:w-auto lg:gap-2 lg:border lg:border-line lg:px-3" onClick={() => setSearchOpen(true)} aria-keyshortcuts="/ Control+K">
            <Search className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only text-sm text-muted lg:not-sr-only">Search</span>
            <kbd aria-hidden="true" className="hidden rounded border border-line px-1.5 text-xs text-muted lg:inline">
              /
            </kbd>
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Main" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper lg:hidden">
          <ul className="container-page space-y-1 py-4">
            {NAV.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive: a }) => `flex min-h-11 items-center rounded-md px-3 font-semibold no-underline ${a ? 'bg-tint text-jade' : 'text-charcoal hover:bg-lime-50'}`}
                >
                  {item.label}
                </NavLink>
                {item.children && (
                  <ul className="ml-3 border-l border-line pl-3">
                    {item.children.map((c) => (
                      <li key={c.path}>
                        <NavLink
                          to={c.path}
                          className={({ isActive: a }) => `flex min-h-11 items-center rounded-md px-3 text-sm no-underline ${a ? 'font-semibold text-jade' : 'text-charcoal hover:bg-lime-50'}`}
                        >
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </header>
  )
}
