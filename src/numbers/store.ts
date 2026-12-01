import { db } from '../db/db.ts'
import { BOSS_PASS, numberLessonId } from './trail.ts'

// Saving the numbers trail in schoolLessons (one row per stage: practice answers and boss record).

/** Counts practice answers in a stage. Returns the new total. */
export async function addTrained(stageId: string, answers: number): Promise<number> {
  const id = numberLessonId(stageId)
  return db.transaction('rw', db.schoolLessons, async () => {
    const previous = await db.schoolLessons.get(id)
    const trained = (previous?.trained ?? 0) + answers
    await db.schoolLessons.put({ id, best: 0, total: 0, ...previous, trained })
    return trained
  })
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
