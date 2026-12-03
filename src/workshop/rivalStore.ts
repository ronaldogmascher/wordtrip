import { getSense } from '../content/index.ts'
import { db } from '../db/db.ts'
import { RIVAL_PASS, rivalChallenge, rivalLessonId, type RivalChallenge } from './rival.ts'

/** Locks the challenge's words when the learner accepts it (retries use the same words). */
export async function startRival(round: number, senseIds: string[]) {
  const id = rivalLessonId(round)
  await db.transaction('rw', db.schoolLessons, async () => {
    if (!(await db.schoolLessons.get(id))) await db.schoolLessons.put({ id, best: 0, total: senseIds.length, senseIds })
  })
}

/** Saves a try; the challenge stays won once won. Returns whether this try won. */
export async function saveRival(round: number, right: number, total: number, now = new Date()): Promise<boolean> {
  const id = rivalLessonId(round)
  const won = total > 0 && right / total >= RIVAL_PASS
  await db.transaction('rw', db.schoolLessons, async () => {
    const previous = await db.schoolLessons.get(id)
    await db.schoolLessons.put({ ...previous, id, best: Math.max(right, previous?.best ?? 0), total, passedAt: previous?.passedAt ?? (won ? now : undefined) })
  })
  return won
}

/** Dialogue lines can't be asked by the rival. */
const askable = (id: string) => { const s = getSense(id); return !!s && s.kind !== 'dialogue' && s.examples.length > 0 }

/** The waiting challenge, or null; for the Home and the Oficina. */
export async function loadRivalChallenge(): Promise<RivalChallenge | null> {
  const [cards, reviews, lessons, workshops] = await Promise.all([db.cards.toArray(), db.reviews.toArray(), db.schoolLessons.toArray(), db.workshops.toArray()])
  return rivalChallenge(cards, reviews, lessons, new Date(), askable, workshops)
}
