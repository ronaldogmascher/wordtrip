import { State } from 'ts-fsrs'
import { getPhaseOfSense, getSense } from '../content/index.ts'
import type { Cefr, Sense, Topic } from '../content/types.ts'
import type { StudyCard } from '../db/db.ts'
import { lightOf, retrievability, type Light } from './scheduler.ts'

// "Revisões" in the Autoescola: a round the traveler builds with filters (level, traffic light,
// theme) over the route cards already answered. Picked at random every time, or the weakest
// first; answers count like any review.

/** Each filter lists what it keeps; an empty list means the filter is off (everything passes). */
export interface RoundFilters {
  levels: Cefr[]
  lights: Light[]
  topics: Topic[]
}

export const NO_FILTERS: RoundFilters = { levels: [], lights: [], topics: [] }

/** A route card already answered, with what the filters look at. */
export interface RoundCandidate {
  card: StudyCard
  sense: Sense
  cefr: Cefr
  light: Light
}

export const ROUND_DEFAULT = 20
export const ROUND_MAX = 50

/** Route cards already answered (they have a traffic-light color); packs and the Explorer stay out. */
export function routeCandidates(cards: StudyCard[]): RoundCandidate[] {
  const out: RoundCandidate[] = []
  for (const card of cards) {
    if (card.fsrs.state === State.New) continue
    const light = lightOf(card.fsrs)
    const phase = getPhaseOfSense(card.senseId)
    const sense = getSense(card.senseId)
    if (!light || !phase || !sense) continue
    out.push({ card, sense, cefr: phase.cefr, light })
  }
  return out
}

export function matchesFilters(c: RoundCandidate, f: RoundFilters): boolean {
  if (f.levels.length && !f.levels.includes(c.cefr)) return false
  if (f.lights.length && !f.lights.includes(c.light)) return false
  if (f.topics.length && !c.sense.topics.some((t) => f.topics.includes(t))) return false
  return true
}

/** A shuffled copy (Fisher–Yates). */
export function shuffle<T>(items: T[], random = Math.random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Picks the round: `size` cards at random, or, with `weakestFirst`, the `size` cards most at risk
 * of being forgotten now (FSRS retrievability: few reviews, many lapses or long unseen). Either way
 * the picked cards come shuffled, so the order never repeats.
 */
export function pickRound(candidates: RoundCandidate[], size: number, weakestFirst: boolean, now: Date, random = Math.random): RoundCandidate[] {
  // Shuffling first also breaks ties at random when sorting by weakness (the sort is stable).
  const mixed = shuffle(candidates, random)
  const chosen = weakestFirst
    ? mixed.map((c) => ({ c, r: retrievability(c.card.fsrs, now) })).sort((a, b) => a.r - b.r).slice(0, size).map((x) => x.c)
    : mixed.slice(0, size)
  return shuffle(chosen, random)
}

/** The round's choices as URL parameters for the study screen (`/estudar?tipo=custom&…`). */
export function roundQuery(f: RoundFilters, size: number, weakestFirst: boolean): string {
  const p = new URLSearchParams({ tipo: 'custom', n: String(size) })
  if (f.levels.length) p.set('nivel', f.levels.join(','))
  if (f.lights.length) p.set('cor', f.lights.join(','))
  if (f.topics.length) p.set('tema', f.topics.join(','))
  if (weakestFirst) p.set('fracos', '1')
  return p.toString()
}

export interface RoundRequest {
  filters: RoundFilters
  size: number
  weakestFirst: boolean
}

export function parseRoundQuery(p: URLSearchParams): RoundRequest {
  const list = <T extends string>(key: string) => (p.get(key)?.split(',').filter(Boolean) ?? []) as T[]
  const size = Number(p.get('n'))
  return {
    filters: { levels: list<Cefr>('nivel'), lights: list<Light>('cor'), topics: list<Topic>('tema') },
    size: Number.isFinite(size) && size > 0 ? Math.min(size, ROUND_MAX) : ROUND_DEFAULT,
    weakestFirst: p.get('fracos') === '1',
  }
}
