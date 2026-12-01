import { cities, legOf } from '../content/index.ts'
import type { BossAttempt } from '../db/db.ts'
import { placementBonus } from './placement.ts'

// What a city boss pays besides its postcard: km (which also fill the tank) for the first win,
// more at the border, and a little extra fuel for a perfect score on the very first try.
// Derived from the saved attempts, so nothing new is stored.

export const BOSS_KM = { city: 100, border: 300 }
export const PERFECT_FIRST_TRY_FUEL = 50

const isBorderId = (phaseId: string) => {
  const city = cities.find((c) => c.phaseId === phaseId)
  if (!city) return false
  const leg = legOf(city)
  return leg[leg.length - 1].phaseId === phaseId
}

/** Km (and ⛽) a boss pays on its first win. */
export const bossKmFor = (phaseId: string) => (isBorderId(phaseId) ? BOSS_KM.border : BOSS_KM.city)

/** Km from every city boss beaten (counted once per boss). */
export function bossKm(attempts: BossAttempt[]): number {
  const won = new Set(attempts.filter((a) => a.passed && a.phaseId.startsWith('en:')).map((a) => a.phaseId))
  return [...won].reduce((sum, id) => sum + bossKmFor(id), 0)
}

/** Whether the first try of this boss was a perfect win (it pays the extra fuel). */
export function perfectFirstTry(phaseId: string, attempts: BossAttempt[]): boolean {
  const first = attempts.filter((a) => a.phaseId === phaseId).sort((a, b) => +a.at - +b.at)[0]
  return !!first && first.passed && first.correct === first.total
}

/** Extra ⛽ (not km) from perfect first tries at city bosses. */
export function perfectFuel(attempts: BossAttempt[]): number {
  const ids = new Set(attempts.filter((a) => a.phaseId.startsWith('en:')).map((a) => a.phaseId))
  return [...ids].filter((id) => perfectFirstTry(id, attempts)).length * PERFECT_FIRST_TRY_FUEL
}

/** All bonus km of the trip: placement steps and city bosses. */
export const bonusKm = (attempts: BossAttempt[]) => placementBonus(attempts) + bossKm(attempts)
