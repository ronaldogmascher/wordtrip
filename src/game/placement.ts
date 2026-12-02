import { cities } from '../content/index.ts'
import type { City, Phase } from '../content/types.ts'
import { legKm } from './km.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { applyKnownShortcut, newStudyCard } from '../study/scheduler.ts'

// Prova de nivelamento: for intermediate and advanced travelers, a test over a whole leg, with two
// tries in total. Passing finishes every city of the leg at once. It comes in steps, one per leg:
// A1 (opens A2), then A2 (opens B1). B1 joins when its leg is complete.

export type PlacementLeg = 'A1' | 'A2'
/** The legs with a placement test, in order. */
export const PLACEMENT_LEGS: PlacementLeg[] = ['A1', 'A2']
export const placementId = (leg: PlacementLeg) => `placement:${leg}`
export const PLACEMENT_ID = placementId('A1')
export const PLACEMENT_QUESTIONS = 50
/**
 * Hours to wait before each try after the first: the second comes right away, then the tries
 * spread out (1 day, 1 week, 1 month), so there is time to study on the map in between.
 */
export const PLACEMENT_WAITS_HOURS = [0, 24, 24 * 7, 24 * 30]
export const PLACEMENT_TRIES = PLACEMENT_WAITS_HOURS.length + 1

/**
 * Km (and ⛽) won by passing each step: the estimated km of the leg it skips, so the traveler
 * lands where an average student would be. A perfect score adds a share of it as ⛽ only.
 */
export const PLACEMENT_BONUS: Record<PlacementLeg, number> = { A1: legKm('A1', cities), A2: legKm('A2', cities) }
export const PERFECT_BONUS_SHARE = 0.1

/** The extra ⛽ for a perfect score on a step. */
export const placementPerfectFuelFor = (leg: PlacementLeg) => Math.round(PLACEMENT_BONUS[leg] * PERFECT_BONUS_SHARE)

const passedSteps = (attempts: BossAttempt[]) =>
  PLACEMENT_LEGS.flatMap((leg) => {
    const pass = attempts.find((a) => a.phaseId === placementId(leg) && a.passed)
    return pass ? [{ leg, perfect: pass.correct === pass.total }] : []
  })

/** Bonus km (and ⛽) from every placement step passed so far. */
export const placementBonus = (attempts: BossAttempt[]) => passedSteps(attempts).reduce((sum, { leg }) => sum + PLACEMENT_BONUS[leg], 0)

/** Extra ⛽ (not km) from perfect placement steps. */
export const placementPerfectFuel = (attempts: BossAttempt[]) =>
  passedSteps(attempts).reduce((sum, { leg, perfect }) => sum + (perfect ? placementPerfectFuelFor(leg) : 0), 0)

export function placementState(attempts: BossAttempt[], id = PLACEMENT_ID): 'open' | 'passed' | 'used-up' {
  const mine = attempts.filter((a) => a.phaseId === id)
  if (mine.some((a) => a.passed)) return 'passed'
  return mine.length >= PLACEMENT_TRIES ? 'used-up' : 'open'
}

/** When the next try can start (now for the first one), or null when no try is left. */
export function placementNextTry(attempts: BossAttempt[], now: Date, id = PLACEMENT_ID): Date | null {
  if (placementState(attempts, id) !== 'open') return null
  const mine = attempts.filter((a) => a.phaseId === id)
  if (mine.length === 0) return now
  const last = Math.max(...mine.map((a) => a.at.getTime()))
  const at = new Date(last + PLACEMENT_WAITS_HOURS[mine.length - 1] * 3600_000)
  return at > now ? at : now
}

/** Plain words for a wait: "na hora", "daqui a 24 horas", "daqui a 1 semana", "daqui a 1 mês". */
export function waitLabel(hours: number) {
  if (hours === 0) return 'na hora'
  if (hours < 24 * 7) return `daqui a ${hours} horas`
  if (hours < 24 * 30) return `daqui a ${hours / 24 / 7} semana`
  return `daqui a ${hours / 24 / 30} mês`
}

/**
 * The step to take now: the first leg not finished yet (its border boss not beaten), or null when
 * every leg with a placement test is behind. Its tries may already be used up.
 */
export function currentPlacementLeg(legs: Record<PlacementLeg, City[]>, attempts: BossAttempt[]): PlacementLeg | null {
  const beaten = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  return PLACEMENT_LEGS.find((leg) => !beaten.has(legs[leg][legs[leg].length - 1].phaseId)) ?? null
}

/**
 * After passing: the leg's words not studied yet enter as "already known" (yellow) cards, with their first
 * review spread over the next 2–12 weeks so they do not all come back on the same day.
 */
export function skippedCards(leg: City[], phases: Phase[], existing: StudyCard[], now: Date, rng: () => number = Math.random): StudyCard[] {
  const seen = new Set(existing.map((c) => c.senseId))
  const ids = new Set(leg.map((c) => c.phaseId))
  return phases
    .filter((p) => ids.has(p.id))
    .flatMap((p) => p.senses)
    .filter((s) => !seen.has(s.id))
    .map((s) => {
      const card = applyKnownShortcut(newStudyCard(s.id, 'side-trip', now), now)
      const days = 14 + Math.floor(rng() * 70)
      // Kept yellow (under 21 days) so skipped words never count as learned until really reviewed.
      return { ...card, fsrs: { ...card.fsrs, due: new Date(now.getTime() + days * 86_400_000), scheduled_days: Math.min(days, 20) } }
    })
}
