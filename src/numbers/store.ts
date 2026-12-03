import { createEmptyCard, Rating, type Card as FsrsCard, type Grade } from 'ts-fsrs'
import { db, getSettings } from '../db/db.ts'
import { recomputeDays } from '../game/km.ts'
import { cities } from '../content/index.ts'
import { localDate } from '../study/session.ts'
import { scheduleFsrs } from '../study/scheduler.ts'
import { BOSS_PASS, numberCardId, numberLessonId } from './trail.ts'

// Saving the numbers trail: one spaced-repetition card per deck item (numberCards) and one
// schoolLessons row per stage for its mini boss record.

/** The rating of a trail answer: wrong is always "Errei"; right is Difícil, Bom or Fácil. */
export type NumberRating = 'wrong' | 'hard' | 'good' | 'easy'
const GRADES: Record<NumberRating, Grade> = { wrong: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy }

/** How a deck card would look after this rating (for "Volta em…" before it is saved). */
export function previewNumberCard(fsrs: FsrsCard | undefined, rating: NumberRating, now = new Date()): FsrsCard {
  return scheduleFsrs(fsrs ?? createEmptyCard(now), now, GRADES[rating])
}

/** Schedules one deck card after an answer. */
export async function answerNumberCard(stageId: string, itemId: string, rating: NumberRating, now = new Date()) {
  const id = numberCardId(stageId, itemId)
  const card = (await db.numberCards.get(id)) ?? { id, fsrs: createEmptyCard(now), createdAt: now }
  await db.numberCards.put({ ...card, fsrs: scheduleFsrs(card.fsrs, now, GRADES[rating]) })
}

/** Saves a boss try; a boss stays beaten once beaten. Returns whether this try won. */
export async function saveNumberBoss(stageId: string, right: number, total: number, now = new Date()): Promise<boolean> {
  const id = numberLessonId(stageId)
  const won = total > 0 && right / total >= BOSS_PASS
  await db.transaction('rw', db.schoolLessons, async () => {
    const previous = await db.schoolLessons.get(id)
    await db.schoolLessons.put({
      ...previous, id, best: Math.max(right, previous?.best ?? 0), total,
      passedAt: previous?.passedAt ?? (won ? now : undefined),
    })
  })
  return won
}

export const NUMBERS_TRAIL_VERSION = 2

/**
 * The numbers trail became 30-card decks (v1.15): the old progress (stage rows, practice counts,
 * mini bosses) is cleared once, and the km its answers gave are taken back. The old trail kept no
 * dates per answer, so its answers are counted from the stage rows (practice answers plus one round
 * per boss beaten) and removed from the days with practice answers, latest first, up to the day
 * the last numbers boss was beaten. Study time and finished exercises stay, so streaks don't change.
 */
export async function resetOldNumbersTrail(): Promise<boolean> {
  const settings = await getSettings()
  if ((settings.numbersTrail ?? 1) >= NUMBERS_TRAIL_VERSION) return false
  await db.transaction('rw', [db.schoolLessons, db.days, db.reviews, db.cards, db.bossAttempts, db.settings], async () => {
    const old = (await db.schoolLessons.toArray()).filter((l) => l.id.startsWith('num:'))
    if (old.length) {
      const rounds = old.filter((l) => l.passedAt).reduce((sum, l) => sum + (l.id === 'num:final' ? 14 : 10), 0)
      let toRemove = old.reduce((sum, l) => sum + (l.trained ?? 0), 0) + rounds
      const lastBoss = old.map((l) => l.passedAt).filter((d): d is Date => !!d).sort((a, b) => +b - +a)[0]
      const until = lastBoss ? localDate(lastBoss) : localDate(new Date())
      const days = (await db.days.toArray()).sort((a, b) => b.date.localeCompare(a.date))
      for (const day of days) {
        if (toRemove <= 0) break
        if (day.date > until || !day.practiceAnswers) continue
        const take = Math.min(day.practiceAnswers, toRemove)
        toRemove -= take
        day.practiceAnswers -= take
      }
      const [reviews, cards, attempts] = await Promise.all([db.reviews.toArray(), db.cards.toArray(), db.bossAttempts.toArray()])
      await db.days.bulkPut(recomputeDays(days, reviews, cards, attempts, cities, localDate))
      await db.schoolLessons.bulkDelete(old.map((l) => l.id))
    }
    // A traveler who hasn't set up the app yet keeps no settings row (the onboarding looks for it).
    if (old.length || (await db.settings.count())) await db.settings.put({ ...settings, numbersTrail: NUMBERS_TRAIL_VERSION })
  })
  return true
}
