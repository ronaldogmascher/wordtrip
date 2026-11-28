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
