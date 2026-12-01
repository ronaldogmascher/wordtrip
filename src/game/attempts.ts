import { db, type BossAttempt } from '../db/db.ts'
import { markExerciseDone } from '../study/practice.ts'

// Every test (city boss, border boss, CNH, placement, pack mini-boss) is saved as soon as it starts:
// leaving the app or giving up in the middle counts as a lost try, so nobody can restart a test
// until easier questions come up.

/** Saves a new try as unfinished (a loss) and returns its id, to complete with `finishAttempt`. */
export async function startAttempt(phaseId: string, total: number): Promise<number> {
  return (await db.bossAttempts.add({ phaseId, at: new Date(), correct: 0, total, passed: false, unfinished: true })) as number
}

/** Completes a try started with `startAttempt`. */
export async function finishAttempt(id: number, correct: number, total: number, passed: boolean): Promise<void> {
  await db.bossAttempts.update(id, { correct, total, passed, unfinished: false })
  await markExerciseDone()
}

/** Whether the latest try of this test was left in the middle (shown as a note on the next visit). */
export function leftLastTry(phaseId: string, attempts: BossAttempt[]): boolean {
  const mine = attempts.filter((a) => a.phaseId === phaseId)
  const last = mine.reduce<BossAttempt | undefined>((latest, a) => (!latest || a.at > latest.at ? a : latest), undefined)
  return !!last?.unfinished
}

/** About half a minute per question, rounded up to 5 minutes. */
export function minutesFor(questions: number): number {
  return Math.max(5, Math.ceil(questions / 2 / 5) * 5)
}
