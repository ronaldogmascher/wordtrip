import type { City, Phase } from '../content/types.ts'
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

/** ⛽ and km won by passing each step; a perfect score adds half again. */
export const PLACEMENT_BONUS: Record<PlacementLeg, number> = { A1: 1500, A2: 3000 }
export const PERFECT_BONUS_SHARE = 0.5

export function placementBonusFor(leg: PlacementLeg, correct: number, total: number) {
  const base = PLACEMENT_BONUS[leg]
  return correct === total ? Math.round(base * (1 + PERFECT_BONUS_SHARE)) : base
}

/** Bonus km (and ⛽) from every placement step passed so far. */
export function placementBonus(attempts: BossAttempt[]) {
  return PLACEMENT_LEGS.reduce((sum, leg) => {
    const pass = attempts.find((a) => a.phaseId === placementId(leg) && a.passed)
    return pass ? sum + placementBonusFor(leg, pass.correct, pass.total) : sum
  }, 0)
}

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
