import { useLiveQuery } from 'dexie-react-hooks'
import { db, type StudyCard } from '../db/db.ts'
import type { Sense } from '../content/types.ts'
import { senseMap } from '../study/session.ts'

export interface SeenSense { sense: Sense; card: StudyCard }

/** Every sense answered at least once, with its card (the first one, when a sense has more). */
export function useSeenSenses(): SeenSense[] | undefined {
  return useLiveQuery(async () => {
    const [cards, senses] = await Promise.all([db.cards.toArray(), senseMap()])
    const seen = new Map<string, SeenSense>()
    for (const card of cards) {
      const sense = senses.get(card.senseId)
      if (sense && card.fsrs.reps > 0 && !seen.has(sense.id)) seen.set(sense.id, { sense, card })
    }
    return [...seen.values()]
  })
}
