import type { Accent } from '../db/db.ts'

// Pronunciation with the browser's built-in voices (free and usually offline).

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** Speaking rates: normal (slightly slower than native) and slow. */
export const RATE = { normal: 0.9, slow: 0.6 } as const

/**
 * Words spelled the same with two pronunciations (heteronyms). Alone, the browser voice always
 * picks one of them (live = /laɪv/, read = /riːd/), so when the IPA says it is the other one we
 * send it a spelling it reads right. In a sentence the voice gets it right by itself.
 */
const RESPELL: { word: string; ipa: RegExp; say: string }[] = [
  { word: 'live', ipa: /^lɪv$/, say: 'liv' },
  { word: 'lives', ipa: /^lɪvz$/, say: 'livs' },
  { word: 'read', ipa: /^r[eɛ]d$/, say: 'red' },
  { word: 'lead', ipa: /^l[eɛ]d$/, say: 'led' },
  { word: 'tear', ipa: /^t[eɛ](ə)?r?$/, say: 'tare' },
  { word: 'wind', ipa: /^waɪnd$/, say: 'wined' },
  { word: 'wound', ipa: /^wuːnd$/, say: 'woond' },
  { word: 'bow', ipa: /^baʊ$/, say: 'bough' },
]

/** What to hand the voice for a word with this IPA (the word itself unless it is a heteronym). */
export function sayAs(text: string, ipa?: string): string {
  if (!ipa) return text
  const clean = ipa.replace(/[ˈˌ/]/g, '').trim()
  const hit = RESPELL.find((r) => r.word === text.trim().toLowerCase() && r.ipa.test(clean))
  return hit ? hit.say : text
}

/** Speaks a text; for a single word, pass its IPA so heteronyms like live /lɪv/ come out right. */
export function speak(text: string, accent: Accent = 'US', slow = false, ipa?: string): void {
  if (!canSpeak()) return
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const utterance = new SpeechSynthesisUtterance(sayAs(text, ipa))
  utterance.lang = lang
  utterance.rate = slow ? RATE.slow : RATE.normal
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-') === lang)
  if (voice) utterance.voice = voice
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

/** Reads several lines one after the other (a whole conversation). */
export function speakAll(lines: string[], accent: Accent = 'US'): void {
  if (!canSpeak()) return
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-') === lang)
  window.speechSynthesis.cancel()
  for (const line of lines) {
    const utterance = new SpeechSynthesisUtterance(line)
    utterance.lang = lang
    utterance.rate = RATE.normal
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
  }
}

/**
 * Reads the ways of saying something ("one thousand, or a thousand") with a clear pause around
 * "or": each part is its own utterance, so a beginner doesn't hear "or" as part of the number.
 */
export function speakWays(words: string, accent: Accent = 'US', slow = false): void {
  if (!canSpeak()) return
  const ways = words.split(', or ')
  if (ways.length === 1) return speak(words, accent, slow)
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-') === lang)
  window.speechSynthesis.cancel()
  ways.flatMap((way, i) => (i ? ['or', way] : [way])).forEach((part) => {
    const utterance = new SpeechSynthesisUtterance(part)
    utterance.lang = lang
    utterance.rate = slow ? RATE.slow : RATE.normal
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
  })
}
