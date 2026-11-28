import type { Phase, Sense } from '../content/types.ts'

// Duelo por link: a friendly challenge that needs no server. The challenger answers 10 questions;
// the link carries those questions (with their options) and the challenger's score, so the friend
// answers exactly the same ones on their own phone. Kept free of the database so it is easy to test.

export const DUEL_QUESTIONS = 10
/** Words the duel picks from: the challenger's earliest route words, the ones friends most likely know too. */
export const DUEL_POOL = 60

export interface DuelQuestion {
  senseId: string
  /** Which example sentence of the sense. */
  example: number
  /** The four options in display order; one of them is the example's answer. */
  options: string[]
}

export interface Duel {
  /** Random id, so the same duel is not counted twice. */
  id: string
  /** Challenger's name. */
  from: string
  /** Challenger's right answers. */
  score: number
  questions: DuelQuestion[]
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Three wrong options of the same part of speech (another lemma), taken from the route. */
export function wrongOptions(sense: Sense, pool: Sense[], rng: () => number): string[] {
  const others = pool.filter((s) => s.lemma !== sense.lemma)
  const samePos = others.filter((s) => s.pos === sense.pos)
  const picked = new Set<string>()
  for (const s of shuffle(samePos.length >= 3 ? samePos : others, rng)) {
    picked.add(s.lemma)
    if (picked.size === 3) break
  }
  return [...picked]
}

/**
 * Builds the questions of a new duel from the senses the challenger has studied (route order),
 * or null when there are fewer than DUEL_QUESTIONS of them.
 */
export function makeDuelQuestions(studied: Set<string>, phases: Phase[], rng: () => number = Math.random): DuelQuestion[] | null {
  const route = phases.flatMap((p) => p.senses)
  const known = route.filter((s) => studied.has(s.id) && s.examples.length > 0).slice(0, DUEL_POOL)
  if (known.length < DUEL_QUESTIONS) return null
  return shuffle(known, rng).slice(0, DUEL_QUESTIONS).map((sense) => {
    const example = Math.floor(rng() * sense.examples.length)
    const answer = sense.examples[example].answer
    const capital = answer[0] !== answer[0].toLowerCase()
    const wrong = wrongOptions(sense, route, rng).map((w) => (capital ? w[0].toUpperCase() + w.slice(1) : w))
    return { senseId: sense.id, example, options: shuffle([...wrong, answer], rng) }
  })
}

export const newDuelId = (rng: () => number = Math.random) => Math.floor(rng() * 36 ** 8).toString(36).padStart(8, '0')

/** Duel → text safe for a link (base64url of the JSON, UTF-8 so names keep their accents). */
export function encodeDuel(duel: Duel): string {
  const bytes = new TextEncoder().encode(JSON.stringify(duel))
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** Link text → duel, or null when the link is broken. */
export function decodeDuel(text: string): Duel | null {
  try {
    const binary = atob(text.replace(/-/g, '+').replace(/_/g, '/'))
    const duel = JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)))) as Duel
    const valid = typeof duel.id === 'string' && typeof duel.from === 'string' && typeof duel.score === 'number'
      && Array.isArray(duel.questions) && duel.questions.length > 0
      && duel.questions.every((q) => typeof q.senseId === 'string' && typeof q.example === 'number' && Array.isArray(q.options))
    return valid ? duel : null
  } catch {
    return null
  }
}

/** The link a friend opens to answer the duel. */
export const duelLink = (appUrl: string, duel: Duel) => `${appUrl}#/duelo?d=${encodeDuel(duel)}`

export type DuelOutcome = 'win' | 'loss' | 'tie'

export const outcomeOf = (mine: number, theirs: number): DuelOutcome => (mine > theirs ? 'win' : mine < theirs ? 'loss' : 'tie')
