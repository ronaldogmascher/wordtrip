import type { Accent } from '../db/db.ts'

// Pronunciation with the browser's built-in voices (free and usually offline).

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export type VoiceGender = 'female' | 'male'
export type VoiceGenders = Record<Accent, VoiceGender>
/** Defaults: an American woman and a British man, so the two accents also sound different. */
export const DEFAULT_VOICES: VoiceGenders = { US: 'female', UK: 'male' }
let genders: VoiceGenders = DEFAULT_VOICES

/** Called when the settings load or change. */
export function setVoiceGenders(next: VoiceGenders | undefined) {
  genders = next ?? DEFAULT_VOICES
}

// Browsers don't say a voice's gender, so it is guessed from the name of the common voices
// (Chrome, Edge/Windows, Android, iPhone/Mac). Android's Google voices only have codes
// (en-us-x-iom-local), so the known codes are listed too. Unknown names are left for the fallback.
const FEMALE = /-x-(sfg|iob|iog|tpc|tpf|gba|gbc|gbg)\b|female|woman|zira|aria|jenny|michelle|ana\b|emma|libby|sonia|maisie|hazel|susan|samantha|allison|ava|kate|serena|stephanie|karen|moira|tessa|victoria|nicky|joelle|zoe|fiona|martha|catherine|amy/i
const MALE = /-x-(iol|iom|tpd|gbb|gbd|rjs)\b|\bmale|\bman\b|david|mark|guy|eric|christopher|roger|steffan|ryan|thomas|george|alex\b|daniel|arthur|oliver|fred|aaron|tom\b|rishi|gordon|lee\b|evan|nathan|reed|rocko|grandpa/i

/** The voice for an accent, of the chosen gender when one can be found. */
export function pickVoice(voices: SpeechSynthesisVoice[], lang: string, gender: VoiceGender): SpeechSynthesisVoice | undefined {
  const same = voices.filter((v) => v.lang.replace('_', '-') === lang)
  const isFemale = (v: SpeechSynthesisVoice) => FEMALE.test(v.name)
  const isMale = (v: SpeechSynthesisVoice) => !isFemale(v) && MALE.test(v.name)
  return same.find(gender === 'female' ? isFemale : isMale) ?? same[0]
}

const voiceFor = (accent: Accent, lang: string) => pickVoice(window.speechSynthesis.getVoices(), lang, genders[accent])

/** For Ajustes: which voice an accent uses now, and whether it has the chosen gender. */
export function voiceInUse(accent: Accent): { name: string; matched: boolean } | null {
  if (!canSpeak()) return null
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const voice = voiceFor(accent, lang)
  if (!voice) return null
  const female = FEMALE.test(voice.name)
  const matched = genders[accent] === 'female' ? female : !female && MALE.test(voice.name)
  return { name: voice.name, matched }
}

/** Speaking rates: normal (slightly slower than native) and slow. */
export const RATE = { normal: 0.9, slow: 0.5 } as const

/** The second speed (Ajustes → Velocidade da fala): 🐢 when slower than 1, 🐆 when faster. */
export const SECOND_RATE = { min: 0.3, max: 2, step: 0.05 } as const
let secondRate: number = RATE.slow
export function setSecondRate(rate: number | undefined) {
  secondRate = rate ?? RATE.slow
}
export const secondIcon = (rate = secondRate) => (rate > 1 ? '🐆' : '🐢')
export const secondLabel = (rate = secondRate) => (rate > 1 ? 'Rápido' : 'Devagar')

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

/**
 * Text as the voice should read it. "a.m." and "p.m." are sent as letters ("A M"): with the dots,
 * many voices stop as if the sentence ended ("seven a. … m.").
 */
export function speakable(text: string): string {
  return text.replace(/\b([ap])\.\s?m\.?(?=\W|$)/gi, (_, l: string) => `${l.toUpperCase()} M`)
}

/** Speaks a text; for a single word, pass its IPA so heteronyms like live /lɪv/ come out right. */
export function speak(text: string, accent: Accent = 'US', slow = false, ipa?: string): void {
  if (!canSpeak()) return
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const utterance = new SpeechSynthesisUtterance(speakable(sayAs(text, ipa)))
  utterance.lang = lang
  utterance.rate = slow ? secondRate : RATE.normal
  const voice = voiceFor(accent, lang)
  if (voice) utterance.voice = voice
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

/** Reads several lines one after the other (a whole conversation). */
export function speakAll(lines: string[], accent: Accent = 'US'): void {
  if (!canSpeak()) return
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const voice = voiceFor(accent, lang)
  window.speechSynthesis.cancel()
  for (const line of lines) {
    const utterance = new SpeechSynthesisUtterance(speakable(line))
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
  const voice = voiceFor(accent, lang)
  window.speechSynthesis.cancel()
  ways.flatMap((way, i) => (i ? ['or', way] : [way])).forEach((part) => {
    const utterance = new SpeechSynthesisUtterance(speakable(part))
    utterance.lang = lang
    utterance.rate = slow ? secondRate : RATE.normal
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
  })
}
