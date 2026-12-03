import type { Cefr, City } from '../content/types.ts'
import type { BossAttempt, ReviewEntry, StudyCard, StudyDay } from '../db/db.ts'

// Km of the trip: a fixed amount per answer, bigger on each leg, so the numbers stay round and
// nobody drives faster by giving themselves high scores. Each km also fills 1 ⛽.
// Kept free of the database so it is easy to test.

/** What an answer is worth: a review, a new word, or any other answer (practice, dictation, packs). */
export type KmKind = 'review' | 'fresh' | 'other'

export const KM_SCALE: Record<Cefr, Record<KmKind, number>> = {
  A1: { review: 3, fresh: 2, other: 1 },
  A2: { review: 4, fresh: 3, other: 2 },
  B1: { review: 5, fresh: 4, other: 3 },
  B2: { review: 6, fresh: 5, other: 4 },
}

export const kmFor = (kind: KmKind, leg: Cefr) => KM_SCALE[leg][kind]

/**
 * Km an average traveler drives in one city of each leg, at the default goal (15 cards a day)
 * with some practice. Only an estimate for the map and the shop; the real km come from studying.
 */
export const CITY_KM: Record<Cefr, number> = { A1: 500, A2: 750, B1: 1200, B2: 1500 }

/** Estimated km to arrive at a city: the sum of the cities before it. */
export function kmToReach(city: City, route: City[]): number {
  const index = route.findIndex((c) => c.phaseId === city.phaseId)
  return route.slice(0, Math.max(0, index)).reduce((sum, c) => sum + CITY_KM[c.cefr], 0)
}

/** Estimated km at the start of a leg (0 for A1, about 6,000 for A2…). */
export function legStartKm(leg: Cefr, route: City[]): number {
  const first = route.find((c) => c.cefr === leg)
  return first ? kmToReach(first, route) : Infinity
}

/** Estimated km of a whole leg (what a placement test that skips it pays). */
export const legKm = (leg: Cefr, route: City[]) => route.filter((c) => c.cefr === leg).reduce((sum, c) => sum + CITY_KM[c.cefr], 0)

/** The leg the traveler is on: the one of the first city whose boss was not beaten yet. */
export function travelerLeg(route: City[], attempts: BossAttempt[], at?: Date): Cefr {
  const beaten = new Set(attempts.filter((a) => a.passed && (!at || a.at <= at)).map((a) => a.phaseId))
  return (route.find((c) => !beaten.has(c.phaseId)) ?? route[route.length - 1])?.cefr ?? 'A1'
}

/** What a study card answer is worth: shop-pack cards count as "other" answers. */
export const cardKmKind = (source: StudyCard['source'] | undefined, isNew: boolean): KmKind =>
  source === 'pack' ? 'other' : isNew ? 'fresh' : 'review'

/**
 * Recomputes every day's km with the current scale, from the saved answers: each card answer
 * by its kind and each practice answer as "other", at the leg the traveler was on that day.
 */
export function recomputeDays(days: StudyDay[], reviews: ReviewEntry[], cards: StudyCard[], attempts: BossAttempt[], route: City[], localDate: (d: Date) => string): StudyDay[] {
  const source = new Map(cards.map((c) => [c.id, c.source]))
  const firstSeen = new Set<string>()
  const km = new Map<string, number>()
  for (const r of [...reviews].sort((a, b) => +a.at - +b.at)) {
    if (r.exam) continue
    const isNew = !firstSeen.has(r.cardId)
    firstSeen.add(r.cardId)
    const date = localDate(r.at)
    km.set(date, (km.get(date) ?? 0) + kmFor(cardKmKind(source.get(r.cardId), isNew), travelerLeg(route, attempts, r.at)))
  }
  return days.map((d) => {
    const endOfDay = new Date(`${d.date}T23:59:59`)
    const practice = (d.practiceAnswers ?? 0) * kmFor('other', travelerLeg(route, attempts, endOfDay))
    return { ...d, xp: (km.get(d.date) ?? 0) + practice }
  })
}
