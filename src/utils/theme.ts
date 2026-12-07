/**
 * Light/dark theme. The choice is stored only in this browser (key below),
 * separately from learning progress, so export/reset never touch it.
 * index.html applies the stored theme before first paint to avoid a flash.
 */
import { readItem, writeItem } from './storage'

export type Theme = 'light' | 'dark'
export const THEME_KEY = 'tsc-theme'
const META_COLOURS: Record<Theme, string> = { light: '#173B36', dark: '#101816' }

export function storedTheme(): Theme | null {
  const v = readItem(THEME_KEY)
  return v === 'light' || v === 'dark' ? v : null
}

export function systemTheme(): Theme {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function currentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLOURS[theme])
}

export function saveTheme(theme: Theme) {
  writeItem(THEME_KEY, theme)
}
