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

/** Speak Chinese text; `rate` 0.85 is the normal learner speed, lower is slower. */
export function speakMandarin(text: string, rate = 0.85): SpeakResult {
  if (!isSpeechSupported()) return 'unsupported'
  const synth = window.speechSynthesis
  const voice = pickMandarinVoice(synth.getVoices())
  const utterance = new window.SpeechSynthesisUtterance(text)
  utterance.lang = voice?.lang ?? 'zh-TW'
  if (voice) utterance.voice = voice
  utterance.rate = rate
  synth.cancel()
  synth.speak(utterance)
  // Voices load asynchronously in some browsers; when none is listed yet we
  // still try with lang=zh-TW but report that a Mandarin voice was not found.
  return voice ? 'spoken' : 'no-voice'
}
