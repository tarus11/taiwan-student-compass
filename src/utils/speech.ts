/**
 * Optional Mandarin pronunciation through the browser's built-in Web Speech
 * API (free, on-device or OS provided). No audio is sent to any paid service.
 */

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'
}

/** Prefer a Taiwanese Mandarin voice (zh-TW), then any Mandarin voice. */
export function pickMandarinVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const norm = (l: string) => l.replace('_', '-').toLowerCase()
  return (
    voices.find((v) => norm(v.lang) === 'zh-tw') ??
    voices.find((v) => norm(v.lang).startsWith('zh-hant')) ??
    voices.find((v) => norm(v.lang) === 'cmn-hant-tw') ??
    voices.find((v) => norm(v.lang).startsWith('zh') || norm(v.lang).startsWith('cmn')) ??
    null
  )
}

export type SpeakResult = 'spoken' | 'unsupported' | 'no-voice'

function speakWith(voices: SpeechSynthesisVoice[], text: string, rate: number): boolean {
  const synth = window.speechSynthesis
  const voice = pickMandarinVoice(voices)
  const utterance = new window.SpeechSynthesisUtterance(text)
  utterance.lang = voice?.lang ?? 'zh-TW'
  if (voice) utterance.voice = voice
  utterance.rate = rate
  synth.cancel()
  synth.speak(utterance)
  return !!voice
}

/**
 * Speak Chinese text; `rate` 0.85 is the normal learner speed, lower is slower.
 * Some browsers (Chrome, Edge) load their voice list a moment after the page
 * opens. If it is still empty, wait briefly for it so the first tap uses a
 * Mandarin voice instead of the default (often English) one.
 */
export function speakMandarin(text: string, rate = 0.85): SpeakResult {
  if (!isSpeechSupported()) return 'unsupported'
  const synth = window.speechSynthesis
  const voices = synth.getVoices()
  if (voices.length === 0 && typeof synth.addEventListener === 'function') {
    let done = false
    const go = () => {
      if (done) return
      done = true
      synth.removeEventListener('voiceschanged', go)
      speakWith(synth.getVoices(), text, rate)
    }
    synth.addEventListener('voiceschanged', go)
    window.setTimeout(go, 800)
    return 'spoken'
  }
  // When no Mandarin voice is listed we still try with lang=zh-TW but report it.
  return speakWith(voices, text, rate) ? 'spoken' : 'no-voice'
}

/** Ask the browser to start loading its voices early, so the first tap is ready. */
if (isSpeechSupported()) window.speechSynthesis.getVoices()
