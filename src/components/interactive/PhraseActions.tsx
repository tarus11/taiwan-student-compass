import { Copy, Heart, Maximize2, Volume2 } from 'lucide-react'
import type { Phrase } from '../../types/content'
import { useAnnounce } from '../../hooks/Announcer'
import { useProgress } from '../../hooks/ProgressContext'
import { copyText } from '../../utils/clipboard'
import { speakMandarin } from '../../utils/speech'

/** Listen / Copy / Save / Enlarge actions shared by phrase cards and flashcards. */
export function PhraseActions({ phrase, onEnlarge, speechOk }: { phrase: Phrase; onEnlarge: () => void; speechOk: boolean }) {
  const { has, toggle } = useProgress()
  const announce = useAnnounce()
  const saved = has('phraseFavourites', phrase.id)

  const listen = () => {
    const r = speakMandarin(phrase.chinese)
    if (r === 'unsupported') announce('Audio is not available in this browser. Use the Pinyin to pronounce it.')
    else if (r === 'no-voice') announce('No Mandarin voice found on this device; playback may sound wrong. Use the Pinyin as a guide.')
  }
  const copy = async () => announce((await copyText(phrase.chinese)) ? `Copied “${phrase.chinese}”` : 'Could not copy — select the text and copy it manually.')
  const save = () => announce(toggle('phraseFavourites', phrase.id) ? 'Saved to favourite phrases' : 'Removed from favourite phrases')

  return (
    <div className="flex flex-wrap gap-1">
      <button type="button" className="icon-btn" onClick={listen} disabled={!speechOk} aria-label={`Listen to “${phrase.english}”`} title={speechOk ? 'Listen' : 'Audio not supported in this browser'}>
        <Volume2 className="h-5 w-5" aria-hidden="true" />
      </button>
      <button type="button" className="icon-btn" onClick={copy} aria-label={`Copy Chinese text for “${phrase.english}”`} title="Copy Chinese">
        <Copy className="h-5 w-5" aria-hidden="true" />
      </button>
      <button type="button" className="icon-btn" onClick={save} aria-pressed={saved} aria-label={`Save “${phrase.english}” to favourites`} title={saved ? 'Saved' : 'Save'}>
        <Heart className={`h-5 w-5 ${saved ? 'fill-terracotta text-terracotta-ink' : ''}`} aria-hidden="true" />
      </button>
      <button type="button" className="icon-btn" onClick={onEnlarge} aria-label={`Enlarge “${phrase.english}” to show someone`} title="Show to someone">
        <Maximize2 className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}
