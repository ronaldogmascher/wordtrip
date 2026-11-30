import type { Sense } from '../content/types.ts'
import { levenshtein } from '../study/answer.ts'
import { filled } from '../study/dialogue.ts'

// Dictation: the app reads a sentence aloud (the browser's voice) and the learner types all of it.
// The answer is checked word by word, so the learner sees exactly what they missed.
// Kept free of React and of the database so it is easy to test.

/** From this city on (the last cities of A2, with the first everyday phrases) dictations join the trail. */
export const DICTATION_FROM_PHASE = 'en:a2:10'
/** In the daily session: one dictation after every N cards, at most DICTATIONS_PER_SESSION. */
export const DICTATION_EVERY = 6
export const DICTATIONS_PER_SESSION = 3
/** A free-practice round. */
export const DICTATION_ROUND = 10
/** Free practice opens earlier: after the first boss, when the traveler reaches São Paulo. */
export const FREE_DICTATION_FROM_PHASE = 'en:a1:02'
/** Free practice follows the trip: most sentences come from the last cities reached. */
export const RECENT_CITIES = 3
export const RECENT_SHARE = 0.7

export interface DictationItem {
  senseId: string
  /** The sentence read aloud, in full. */
  text: string
  /** Portuguese translation, shown after answering. */
  pt?: string
  /** An everyday phrase ("Could I get the check, please?"). */
  everyday?: boolean
  /** A line of a mini-dialogue. */
  fromDialogue?: boolean
}

/**
 * The sentences of a sense that work as a dictation: complete sentences without quotes of a
 * conversation and without digits (heard "forty-two" could be typed either way).
 */
export function dictationSentences(sense: Sense): DictationItem[] {
  const all: DictationItem[] = sense.kind === 'dialogue'
    ? (sense.dialogue?.turns ?? []).map((t) => ({ senseId: sense.id, text: filled(t), pt: t.pt, fromDialogue: true }))
    : sense.examples.map((e) => ({ senseId: sense.id, text: e.text.replace('____', e.answer), pt: e.pt, everyday: sense.kind === 'phrase' || undefined }))
  return all.filter((d) => !/[“”"0-9]/.test(d.text) && words(d.text).length >= 4)
}

/** Words for comparing: lower case, curly apostrophes made straight, punctuation dropped. */
export function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9'\- ]+/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^['-]+|['-]+$/g, ''))
    .filter(Boolean)
}

export type WordStatus = 'ok' | 'typo' | 'wrong' | 'missing' | 'extra'

export interface WordCheck {
  /** The word of the sentence ('' for an extra word the learner typed). */
  expected: string
  /** What the learner typed for it, exactly as typed ('' when missing). */
  typed: string
  status: WordStatus
}

export interface DictationCheck {
  words: WordCheck[]
  /** Words right (typos count as right) out of the sentence's words plus any extra words typed. */
  right: number
  total: number
  /** 0 to 1. */
  accuracy: number
}

const isTypo = (typed: string, expected: string) =>
  levenshtein(typed, expected) <= (expected.length >= 6 ? 2 : expected.length >= 3 ? 1 : 0)

/** Aligns the typed words with the sentence (edit distance over words) and marks each one. */
export function checkDictation(typedText: string, expectedText: string): DictationCheck {
  const shown = expectedText.split(/\s+/).filter((w) => words(w).length > 0)
  const e = shown.map((w) => words(w).join(' '))
  // Typed words are kept as typed (to show them back) and compared in the same normalized way.
  const typedShown = typedText.split(/\s+/).filter((w) => words(w).length > 0)
  const t = typedShown.map((w) => words(w).join(' '))
  const sub = (i: number, j: number) => (t[j] === e[i] ? 0 : isTypo(t[j], e[i]) ? 0.5 : 1)
  // cost[i][j]: aligning the first i sentence words with the first j typed words.
  const cost = Array.from({ length: e.length + 1 }, (_, i) => Array.from({ length: t.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)))
  for (let i = 1; i <= e.length; i++)
    for (let j = 1; j <= t.length; j++)
      cost[i][j] = Math.min(cost[i - 1][j - 1] + sub(i - 1, j - 1), cost[i - 1][j] + 1, cost[i][j - 1] + 1)
  const out: WordCheck[] = []
  let i = e.length
  let j = t.length
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && cost[i][j] === cost[i - 1][j - 1] + sub(i - 1, j - 1)) {
      const s = sub(i - 1, j - 1)
      out.push({ expected: shown[i - 1], typed: typedShown[j - 1], status: s === 0 ? 'ok' : s === 0.5 ? 'typo' : 'wrong' })
      i--
      j--
    } else if (i > 0 && cost[i][j] === cost[i - 1][j] + 1) {
      out.push({ expected: shown[i - 1], typed: '', status: 'missing' })
      i--
    } else {
      out.push({ expected: '', typed: typedShown[j - 1], status: 'extra' })
      j--
    }
  }
  out.reverse()
  const right = out.filter((w) => w.status === 'ok' || w.status === 'typo').length
  const total = e.length + out.filter((w) => w.status === 'extra').length
  return { words: out, right, total, accuracy: total ? right / total : 0 }
}

/** 0–10, for the km earned (and the same bands as the cards). */
export const dictationScore = (c: DictationCheck) => Math.round(c.accuracy * 10)

/**
 * Sentences for dictation from the words already studied: the ones studied longest ago first
 * (they need the reminder most), one sentence per word, shuffled a little within that order.
 * With `recent`, about RECENT_SHARE of the round comes from those words (the last cities reached),
 * so the dictation grows with the trip; the rest reviews older words.
 */
export function pickDictations(studied: { senseId: string; lastSeen: Date }[], senses: Map<string, Sense>, count: number, rng: () => number = Math.random, recent?: Set<string>): DictationItem[] {
  const ordered = [...studied].sort((a, b) => a.lastSeen.getTime() - b.lastSeen.getTime() + (rng() - 0.5) * 86_400_000 * 3)
  const out: DictationItem[] = []
  const used = new Set<string>()
  const take = (list: typeof ordered, limit: number) => {
    for (const s of list) {
      if (out.length >= limit) break
      if (used.has(s.senseId)) continue
      const sense = senses.get(s.senseId)
      const options = sense ? dictationSentences(sense) : []
      if (!options.length) continue
      used.add(s.senseId)
      out.push(options[Math.floor(rng() * options.length)])
    }
  }
  if (recent) take(ordered.filter((s) => recent.has(s.senseId)), Math.round(count * RECENT_SHARE))
  take(ordered, count)
  return out
}
