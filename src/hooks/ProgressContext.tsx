import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { STORAGE_KEY, addToList, emptyProgress, mergeListeningBest, toggleInList, type ListKey, type ProgressState, type QuizBest } from '../utils/progress'
import { isStorageAvailable, removeItem, writeItem } from '../utils/storage'
import { loadProgress } from './loadProgress'

interface ProgressApi {
  state: ProgressState
  /** false when the browser blocks localStorage; progress then lasts only for this visit. */
  persistent: boolean
  has: (key: ListKey, id: string) => boolean
  toggle: (key: ListKey, id: string) => boolean
  add: (key: ListKey, id: string) => void
  setList: (key: ListKey, ids: string[]) => void
  recordQuiz: (score: number, total: number) => boolean
  /** Save a listening game score if it beats the best for that word set; returns true for a new best. */
  recordListening: (deck: string, score: number) => boolean
  replaceAll: (next: ProgressState) => void
  resetKeys: (keys: ListKey[], includeQuiz?: boolean) => void
  resetAll: () => void
}

const ProgressContext = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadProgress)
  const [persistent] = useState(isStorageAvailable)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    writeItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setState(loadProgress())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const has = useCallback((key: ListKey, id: string) => state[key].includes(id), [state])

  const toggle = useCallback(
    (key: ListKey, id: string) => {
      const willHave = !state[key].includes(id)
      setState((s) => ({ ...s, [key]: toggleInList(s[key], id) }))
      return willHave
    },
    [state],
  )

  const add = useCallback((key: ListKey, id: string) => setState((s) => ({ ...s, [key]: addToList(s[key], id) })), [])
  const setList = useCallback((key: ListKey, ids: string[]) => setState((s) => ({ ...s, [key]: [...new Set(ids)] })), [])

  const recordQuiz = useCallback(
    (score: number, total: number) => {
      const prev = state.quizBest
      const better = !prev || score / total > prev.score / prev.total || (score / total === prev.score / prev.total && total > prev.total)
      if (better) {
        const best: QuizBest = { score, total, date: new Date().toISOString().slice(0, 10) }
        setState((s) => ({ ...s, quizBest: best }))
      }
      return better
    },
    [state.quizBest],
  )

  const recordListening = useCallback(
    (deck: string, score: number) => {
      const { list, isBest } = mergeListeningBest(state.listeningBest, deck, score, new Date().toISOString().slice(0, 10))
      if (isBest) setState((s) => ({ ...s, listeningBest: list }))
      return isBest
    },
    [state.listeningBest],
  )

  const replaceAll = useCallback((next: ProgressState) => setState(next), [])

  const resetKeys = useCallback((keys: ListKey[], includeQuiz = false) => {
    setState((s) => {
      const next = { ...s }
      for (const k of keys) next[k] = []
      if (includeQuiz) {
        next.quizBest = null
        next.listeningBest = []
      }
      return next
    })
  }, [])

  const resetAll = useCallback(() => {
    removeItem(STORAGE_KEY)
    setState(emptyProgress())
  }, [])

  const api = useMemo(
    () => ({ state, persistent, has, toggle, add, setList, recordQuiz, recordListening, replaceAll, resetKeys, resetAll }),
    [state, persistent, has, toggle, add, setList, recordQuiz, recordListening, replaceAll, resetKeys, resetAll],
  )
  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}
