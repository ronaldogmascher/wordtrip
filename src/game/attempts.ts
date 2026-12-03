import Dexie from 'dexie'
import { db, type BossAttempt } from '../db/db.ts'
import { markExerciseDone } from '../study/practice.ts'
import type { ExamMistake } from '../study/errorKind.ts'

// Every test (city boss, border boss, CNH, placement, pack mini-boss) is saved as soon as it starts:
// leaving the app or giving up in the middle counts as a lost try, so nobody can restart a test
// until easier questions come up.

/** Saves a new try as unfinished (a loss) and returns its id, to complete with `finishAttempt`. */
export async function startAttempt(phaseId: string, total: number): Promise<number> {
  return (await db.bossAttempts.add({ phaseId, at: new Date(), correct: 0, total, passed: false, unfinished: true })) as number
}

/** Completes a try started with `startAttempt`. */
export async function finishAttempt(id: number, correct: number, total: number, passed: boolean, mistakes?: ExamMistake[]): Promise<void> {
  await db.bossAttempts.update(id, { correct, total, passed, unfinished: false, ...(mistakes ? { mistakes } : {}) })
  // Callers save the try inside their own transaction, which doesn't include the days table:
  // marking the day must run outside it, or the whole save fails (and the test hangs).
  void Dexie.ignoreTransaction(() => markExerciseDone())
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

/**
 * One-off repair: on 1/12/2026 a bug made every finished test hang before saving, so it stayed
 * as "left in the middle" (a lost try). Those tries are removed so nobody pays for the bug.
 */
export async function forgiveHungTests() {
  const from = new Date('2026-12-01T01:30:00Z')
  const to = new Date('2026-12-02T03:00:00Z')
  const hung = (await db.bossAttempts.toArray()).filter((a) => a.unfinished && a.at >= from && a.at < to)
  if (hung.length) await db.bossAttempts.bulkDelete(hung.map((a) => a.id as number))
}
