import { Volume2 } from 'lucide-react'
import { useAnnounce } from '../../hooks/Announcer'
import type { MandarinLine } from '../../types/content'
import { speakMandarin } from '../../utils/speech'

/** Plays Chinese text with the browser's Mandarin voice. Hidden when speech is not supported. */
export function ListenButton({ text, label, speechOk, rate }: { text: string; label: string; speechOk: boolean; rate?: number }) {
  const announce = useAnnounce()
  if (!speechOk) return null
  return (
    <button
      type="button"
      className="icon-btn shrink-0"
      aria-label={label}
      onClick={() => {
        if (speakMandarin(text, rate) === 'no-voice') announce('No Mandarin voice found on this device; use the Pinyin as a guide.')
      }}
    >
      <Volume2 className="h-5 w-5" aria-hidden="true" />
    </button>
  )
}

/** Chinese (green), Pinyin (orange) and English (dark), the same colour coding as the phrasebook. */
export function LineText({ line, size = 'text-xl' }: { line: MandarinLine; size?: string }) {
  return (
    <div className="min-w-0">
      <p lang="zh-Hant" className={`zh font-semibold text-jade ${size}`}>
        {line.chinese}
      </p>
      <p className="font-medium text-terracotta-ink">{line.pinyin}</p>
      <p className="text-charcoal">{line.english}</p>
    </div>
  )
}
