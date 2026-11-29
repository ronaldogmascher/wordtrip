import { State } from 'ts-fsrs'
import { cities, phaseCards, phases } from '../content/index.ts'
import { db } from '../db/db.ts'
import { unlockedPhaseIds } from '../game/progress.ts'
import { localDate, senseMap, type QueueItem } from '../study/session.ts'
import { xpFor } from '../study/scoring.ts'
import { DICTATION_EVERY, DICTATION_FROM_PHASE, DICTATIONS_PER_SESSION, dictationScore, FREE_DICTATION_FROM_PHASE, pickDictations, RECENT_CITIES, type DictationCheck, type DictationItem } from './dictation.ts'

// Dictations in the database: saving one, and choosing sentences from the words already studied.

/** Saves a dictation and its km. It counts for the day (and the streak) but not for the reviews. */
export async function saveDictation(item: DictationItem, check: DictationCheck, now = new Date()): Promise<number> {
  const gained = xpFor(dictationScore(check))
  const date = localDate(now)
  await db.transaction('rw', db.dictations, db.days, async () => {
    await db.dictations.add({ senseId: item.senseId, text: item.text, accuracy: check.accuracy, at: now })
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    await db.days.put({ ...day, xp: day.xp + gained, practiceAnswers: (day.practiceAnswers ?? 0) + 1 })
  })
  return gained
}

/**
 * Sentences of words already past their first steps (not new, not just met today).
 * With `followTrip`, most of them come from the last cities reached (free practice).
 */
export async function dictationsFor(count: number, exclude: Set<string> = new Set(), followTrip = false): Promise<DictationItem[]> {
  const [cards, senses] = await Promise.all([db.cards.toArray(), senseMap()])
  const studied = cards
    .filter((c) => c.fsrs.state === State.Review && !exclude.has(c.senseId))
    .map((c) => ({ senseId: c.senseId, lastSeen: c.fsrs.last_review ?? c.createdAt }))
  const recent = followTrip ? await recentSenseIds() : undefined
  return pickDictations(studied, senses, count, Math.random, recent)
}

/** The words (and phrases) of the last RECENT_CITIES cities the traveler has reached. */
async function recentSenseIds(): Promise<Set<string>> {
  const open = unlockedPhaseIds(cities, await db.bossAttempts.toArray())
  const reached = phases.filter((p) => open.has(p.id)).slice(-RECENT_CITIES)
  return new Set(reached.flatMap((p) => phaseCards(p).map((s) => s.id)))
}

/**
 * The daily session from the last cities of A2 on: a dictation after every DICTATION_EVERY cards,
 * with sentences of words studied before (never the words of this session).
 */
export async function insertDictations(queue: QueueItem[]): Promise<QueueItem[]> {
  const open = unlockedPhaseIds(cities, await db.bossAttempts.toArray())
  if (!open.has(DICTATION_FROM_PHASE) || queue.length < DICTATION_EVERY) return queue
  const wanted = Math.min(DICTATIONS_PER_SESSION, Math.floor(queue.length / DICTATION_EVERY))
  const items = await dictationsFor(wanted, new Set(queue.map((q) => q.sense.id)))
  const cards = new Map((await db.cards.where('senseId').anyOf(items.map((i) => i.senseId)).toArray()).map((c) => [c.senseId, c]))
  const senses = await senseMap()
  const extra: QueueItem[] = items.flatMap((d) => {
    const card = cards.get(d.senseId)
    const sense = senses.get(d.senseId)
    return card && sense ? [{ card, sense, isNew: false, dictation: d }] : []
  })
  const out: QueueItem[] = []
  queue.forEach((q, i) => {
    out.push(q)
    if ((i + 1) % DICTATION_EVERY === 0 && extra.length) out.push(extra.shift()!)
  })
  return out
}

/** Best accuracy of each sentence of a dictation pack, by sentence id. */
export async function packBest(packId: string): Promise<Map<string, number>> {
  const best = new Map<string, number>()
  for (const r of await db.dictations.where('senseId').startsWith(`${packId}#`).toArray()) {
    best.set(r.senseId, Math.max(best.get(r.senseId) ?? 0, r.accuracy))
  }
  return best
}

/** Whether free-practice dictation is open: the traveler beat the first boss (São Paulo). */
export async function freeDictationOpen(): Promise<boolean> {
  return unlockedPhaseIds(cities, await db.bossAttempts.toArray()).has(FREE_DICTATION_FROM_PHASE)
}

/** Whether dictation packs and daily-session dictations are open: the traveler reached the last cities of A2. */
export async function dictationOpen(): Promise<boolean> {
  return unlockedPhaseIds(cities, await db.bossAttempts.toArray()).has(DICTATION_FROM_PHASE)
}
