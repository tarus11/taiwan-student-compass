import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'

// Lazy-loaded pages compile on first use in jsdom, which can exceed the 1 s default wait.
configure({ asyncUtilTimeout: 5000 })

beforeEach(() => {
  window.localStorage.clear()
  window.location.hash = ''
  document.documentElement.classList.remove('dark')
})
afterEach(() => cleanup())

// jsdom does not implement these browser APIs.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = function () {}
if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
}
