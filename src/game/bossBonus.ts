import { cities, legOf } from '../content/index.ts'
import type { BossAttempt } from '../db/db.ts'
import { placementBonus, placementPerfectFuel } from './placement.ts'

// What a city boss pays besides its postcard: ⛽ only (km measure study alone) for the first
// win, more at the border, and a little extra for a perfect score on the very first try.
// Derived from the saved attempts, so nothing new is stored.

export const BOSS_FUEL = { city: 50, border: 200 }
export const PERFECT_FIRST_TRY_FUEL = 25

const isBorderId = (phaseId: string) => {
  const city = cities.find((c) => c.phaseId === phaseId)
  if (!city) return false
  const leg = legOf(city)
  return leg[leg.length - 1].phaseId === phaseId
}

/** ⛽ a boss pays on its first win. */
export const bossFuelFor = (phaseId: string) => (isBorderId(phaseId) ? BOSS_FUEL.border : BOSS_FUEL.city)

/** ⛽ from every city boss beaten (counted once per boss). */
export function bossFuel(attempts: BossAttempt[]): number {
  const won = new Set(attempts.filter((a) => a.passed && a.phaseId.startsWith('en:')).map((a) => a.phaseId))
  return [...won].reduce((sum, id) => sum + bossFuelFor(id), 0)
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

/** All bonus km of the trip: the legs skipped by placement steps (bosses pay ⛽ only). */
export const bonusKm = (attempts: BossAttempt[]) => placementBonus(attempts)

/** ⛽ from tests that is not km: bosses beaten and perfect scores. */
export const testFuel = (attempts: BossAttempt[]) => bossFuel(attempts) + perfectFuel(attempts) + placementPerfectFuel(attempts)
