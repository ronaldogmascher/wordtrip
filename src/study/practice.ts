import { db } from '../db/db.ts'
import { localDate } from './session.ts'

/**
 * Counts one practice answer for today (Autoescola, IPA, grammar, numbers, Oficina). Practice
 * does not change the review schedule, but it keeps the streak alive.
 */
export async function recordPractice(now = new Date()) {
  const date = localDate(now)
  await db.transaction('rw', db.days, async () => {
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    await db.days.put({ ...day, practiceAnswers: (day.practiceAnswers ?? 0) + 1 })
  })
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
