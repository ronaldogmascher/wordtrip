import { cities } from '../content/index.ts'
import { db, getSettings } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { recomputeDays } from './km.ts'

/** Bumped whenever the km scale changes: the saved km are then recomputed from the history. */
export const KM_SCALE_VERSION = 2

/** Recomputes the km of every day once per scale version (also after restoring an older backup). */
export async function migrateKm(): Promise<boolean> {
  const settings = await getSettings()
  if ((settings.kmScale ?? 1) >= KM_SCALE_VERSION) return false
  await db.transaction('rw', [db.days, db.reviews, db.cards, db.bossAttempts, db.settings], async () => {
    const [days, reviews, cards, attempts] = await Promise.all([db.days.toArray(), db.reviews.toArray(), db.cards.toArray(), db.bossAttempts.toArray()])
    await db.days.bulkPut(recomputeDays(days, reviews, cards, attempts, cities, localDate))
    await db.settings.put({ ...settings, kmScale: KM_SCALE_VERSION })
  })
  return true
}
