import { State } from 'ts-fsrs'
import { cities, phaseCards, phases } from '../content/index.ts'
import { db } from '../db/db.ts'
import { unlockedPhaseIds } from '../game/progress.ts'
import { localDate, senseMap, type QueueItem } from '../study/session.ts'
import { xpFor } from '../study/scoring.ts'
import type { Topic } from '../content/types.ts'
import { BOSS_PASS, stageLessonId } from './trail.ts'
import { DICTATION_EVERY, DICTATION_FROM_PHASE, DICTATIONS_PER_SESSION, dictationScore, FREE_DICTATION_FROM_PHASE, dictationSentences, pickDictations, RECENT_CITIES, type DictationCheck, type DictationItem } from './dictation.ts'

// Dictations in the database: saving one, and choosing sentences from the words already studied.

/** Saves a dictation and its km. It counts for the day (and the streak) but not for the reviews. */
export async function saveDictation(item: DictationItem, check: DictationCheck, now = new Date(), stage?: string): Promise<number> {
  const gained = xpFor(dictationScore(check))
  const date = localDate(now)
  await db.transaction('rw', db.dictations, db.days, async () => {
    await db.dictations.add({ senseId: item.senseId, text: item.text, accuracy: check.accuracy, at: now, ...(stage ? { stage } : {}) })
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

// The dictation trail and the free practice that grows with it.

/** Every dictation sentence of the words already studied (seen at least once), for the trail. */
export async function studiedPool(topic?: Topic): Promise<DictationItem[]> {
  const [cards, senses] = await Promise.all([db.cards.toArray(), senseMap()])
  return cards
    .filter((c) => c.fsrs.state !== State.New)
    .flatMap((c) => {
      const sense = senses.get(c.senseId)
      if (!sense || (topic && !sense.topics.includes(topic))) return []
      return dictationSentences(sense)
    })
}

/** The topics of the words studied, with how many dictation sentences each one has. */
export async function studiedTopics(): Promise<{ topic: Topic; sentences: number }[]> {
  const [cards, senses] = await Promise.all([db.cards.toArray(), senseMap()])
  const counts = new Map<Topic, number>()
  for (const c of cards) {
    const sense = c.fsrs.state !== State.New ? senses.get(c.senseId) : undefined
    if (!sense) continue
    const n = dictationSentences(sense).length
    if (n) for (const t of sense.topics) counts.set(t, (counts.get(t) ?? 0) + n)
  }
  return [...counts.entries()].map(([topic, sentences]) => ({ topic, sentences })).sort((a, b) => b.sentences - a.sentences)
}

/** Sentences already practiced in each trail stage (its mini boss shows up after a round). */
export async function stageTrained(): Promise<Map<string, number>> {
  const out = new Map<string, number>()
  for (const r of await db.dictations.toArray()) if (r.stage) out.set(r.stage, (out.get(r.stage) ?? 0) + 1)
  return out
}

/** Saves a mini boss of the trail; it stays beaten once beaten. Returns whether it was beaten now. */
export async function saveStageBoss(stageId: string, accuracy: number, total: number, now = new Date()): Promise<boolean> {
  const id = stageLessonId(stageId)
  const previous = await db.schoolLessons.get(id)
  const won = accuracy >= BOSS_PASS
  const best = Math.round(accuracy * total)
  await db.schoolLessons.put({ id, best: Math.max(best, previous?.best ?? 0), total, passedAt: previous?.passedAt ?? (won ? now : undefined) })
  return won
}

/**
 * "As que mais errei": the sentences with the lowest accuracy in past dictations (each one by its
 * worst try), leaving out the ones written perfectly the last time.
 */
export async function hardestRound(size: number): Promise<DictationItem[]> {
  const byText = new Map<string, { senseId: string; worst: number; last: number; lastAt: number }>()
  for (const r of await db.dictations.toArray()) {
    const seen = byText.get(r.text)
    const at = r.at.getTime()
    if (!seen) byText.set(r.text, { senseId: r.senseId, worst: r.accuracy, last: r.accuracy, lastAt: at })
    else {
      seen.worst = Math.min(seen.worst, r.accuracy)
      if (at >= seen.lastAt) Object.assign(seen, { last: r.accuracy, lastAt: at })
    }
  }
  const senses = await senseMap()
  return [...byText.entries()]
    .filter(([, s]) => s.worst < 1 && s.last < 1)
    .sort((a, b) => a[1].worst - b[1].worst)
    .slice(0, size)
    .map(([text, s]) => ({ senseId: s.senseId, text, pt: senses.get(s.senseId) ? dictationSentences(senses.get(s.senseId)!).find((d) => d.text === text)?.pt : undefined }))
}
