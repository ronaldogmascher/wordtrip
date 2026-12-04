import { useLiveQuery } from 'dexie-react-hooks'
import { db, type StudyCard } from '../db/db.ts'
import type { Sense } from '../content/types.ts'
import { senseMap } from '../study/session.ts'
import { seenExtraWords } from './extraWords.ts'

/** A word already met: a card of the trip (with its light) or a side-trail word (no card). */
export interface SeenSense { sense: Sense; card?: StudyCard }

/** Every sense answered at least once, plus the side-trail words already met. */
export function useSeenSenses(): SeenSense[] | undefined {
  return useLiveQuery(async () => {
    const [cards, senses, lessons, practice] = await Promise.all([db.cards.toArray(), senseMap(), db.schoolLessons.toArray(), db.practiceLog.toArray()])
    const seen = new Map<string, SeenSense>()
    for (const card of cards) {
      const sense = senses.get(card.senseId)
      if (sense && card.fsrs.reps > 0 && !seen.has(sense.id)) seen.set(sense.id, { sense, card })
    }
    for (const sense of seenExtraWords(lessons, practice)) seen.set(sense.id, { sense })
    return [...seen.values()]
  })
}
