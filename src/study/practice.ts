import { db, type PracticeSource } from '../db/db.ts'
import { localDate } from './session.ts'
import { kmNow } from '../game/kmStore.ts'

/**
 * Counts one practice answer for today (Autoescola, IPA, grammar, numbers, dictation, Oficina) and its km.
 * Each answer is also logged with its time and trail, so a trail can be reset without guessing.
 * Practice does not change the review schedule, but it keeps the streak alive.
 */
export async function recordPractice(source: PracticeSource, detail?: string, now = new Date()): Promise<number> {
  const km = await kmNow('other')
  await db.transaction('rw', db.days, db.practiceLog, () => addPractice(source, detail, km, now))
  return km
}

/** Adds one practice answer to the day and to the log. Must run inside a transaction on `days` and `practiceLog`. */
export async function addPractice(source: PracticeSource, detail: string | undefined, km: number, now: Date) {
  const date = localDate(now)
  const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
  await db.days.put({ ...day, xp: day.xp + km, practiceAnswers: (day.practiceAnswers ?? 0) + 1 })
  await db.practiceLog.add({ at: now, source, km, ...(detail ? { detail } : {}) })
}

/** Marks that a whole exercise was finished today: half of what makes the day count. */
export async function markExerciseDone(now = new Date()) {
  const date = localDate(now)
  await db.transaction('rw', db.days, async () => {
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    if (!day.exerciseDone) await db.days.put({ ...day, exerciseDone: true })
  })
}

/** Marks today's daily session as finished: the day counts for the streak. */
export async function markSessionDone(now = new Date()) {
  const date = localDate(now)
  await db.transaction('rw', db.days, async () => {
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    if (!day.sessionDone) await db.days.put({ ...day, sessionDone: true })
  })
}
