import { State } from 'ts-fsrs'
import { allSenses, cities, packs, phaseCards, phases } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db, getSettings, type ReviewEntry, type StudyCard } from '../db/db.ts'
import { DETOUR_NEW_PER_SESSION } from '../detour/detour.ts'
import { explorerSenses } from '../explorer/explorer.ts'
import { unlockedPhaseIds } from '../game/progress.ts'
import { newStudyCard, retrievability } from './scheduler.ts'
import { formSlot, inSlot } from './examples.ts'

// Backlog protection: above RECOVERY_ON overdue reviews new cards pause,
// and they only come back once the backlog drops below RECOVERY_OFF.
export const RECOVERY_ON = 100
export const RECOVERY_OFF = 50
/** In a mixed session, one new card after every N reviews. */
export const REVIEWS_PER_NEW = 4

export function localDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export interface QueueItem {
  card: StudyCard
  sense: Sense
  isNew: boolean
  /** A dictation of one of this word's sentences, instead of the word's card (see src/dictation). */
  dictation?: { senseId: string; text: string; pt?: string }
}

export interface DayPlan {
  reviewsDue: number
  newToday: number
  newRemaining: number
  recovery: boolean
  estimatedMinutes: number
}

/** Reviews whose due date has passed, most at risk of being forgotten first. */
export async function dueReviews(now: Date): Promise<StudyCard[]> {
  const due = await db.cards.where('fsrs.due').belowOrEqual(now).toArray()
  return due
    .filter((c) => c.fsrs.state !== State.New)
    .sort((a, b) => retrievability(a.fsrs, now) - retrievability(b.fsrs, now))
}

export interface NewSense {
  sense: Sense
  source: 'route' | 'explorer'
}

/**
 * Senses not studied yet: the learner's own words from the Diário de bordo first (they have
 * priority within the daily limit), then the route in the order of the journey.
 */
export async function unseenSenses(): Promise<NewSense[]> {
  const seen = new Set(await db.cards.toCollection().primaryKeys())
  const isUnseen = (s: Sense) => !seen.has(`${s.id}#meaning`)
  // Words imported from a text ("Desvio") are trained in that detour's own sessions.
  const explorer: NewSense[] = (await explorerSenses())
    .filter(({ entry, sense }) => entry.detourId === undefined && isUnseen(sense))
    .map(({ sense }) => ({ sense, source: 'explorer' }))
  const early = new Set(explorer.map((e) => e.sense.id))
  // New route words come only from unlocked cities: the next one opens when a boss is beaten
  // (intermediate and advanced travelers have the whole A1 leg open from the start).
  const open = unlockedPhaseIds(cities, await db.bossAttempts.toArray(), (await db.profile.get('me'))?.level)
  const route: NewSense[] = phases
    .filter((p) => open.has(p.id))
    .flatMap(phaseCards)
    .filter((s) => isUnseen(s) && !early.has(s.id))
    .map((sense) => ({ sense, source: 'route' }))
  return [...explorer, ...route]
}

/** Content senses plus the learner's own words, by id. */
export async function senseMap(): Promise<Map<string, Sense>> {
  const map = new Map(allSenses().map((s) => [s.id, s]))
  for (const { sense } of await explorerSenses()) map.set(sense.id, sense)
  return map
}

async function updateRecovery(reviewsDue: number): Promise<boolean> {
  const settings = await getSettings()
  let recovery = settings.recoveryActive
  if (!recovery && reviewsDue > RECOVERY_ON) recovery = true
  if (recovery && reviewsDue < RECOVERY_OFF) recovery = false
  if (recovery !== settings.recoveryActive) await db.settings.put({ ...settings, recoveryActive: recovery })
  return recovery
}

export async function dayPlan(now: Date): Promise<DayPlan> {
  const settings = await getSettings()
  const reviews = await dueReviews(now)
  const recovery = await updateRecovery(reviews.length)
  const today = await db.days.get(localDate(now))
  const newToday = today?.newCards ?? 0
  const unseen = (await unseenSenses()).length
  const newRemaining = recovery ? 0 : Math.max(0, Math.min(settings.newPerDay - newToday, unseen))
  // Rough estimate: ~12 s per review, ~30 s per new card.
  const estimatedMinutes = Math.ceil((reviews.length * 12 + newRemaining * 30) / 60)
  return { reviewsDue: reviews.length, newToday, newRemaining, recovery, estimatedMinutes }
}

export type SessionKind = 'mixed' | 'reviews' | 'new' | 'detour' | 'city' | 'pack'

/** New words a shop-pack session brings at most (they also count toward the daily limit). */
export const PACK_NEW_PER_SESSION = 10

/** Developer mode: how many new words a "study this city" session brings. */
export const CITY_TEST_SESSION = 10

/** A detour's session: its due reviews, then up to DETOUR_NEW_PER_SESSION new words. */
async function buildDetourQueue(detourId: number, now: Date): Promise<QueueItem[]> {
  const items = (await explorerSenses()).filter(({ entry }) => entry.detourId === detourId)
  const ids = new Set(items.map((i) => i.sense.id))
  const reviews: QueueItem[] = []
  for (const card of await dueReviews(now)) {
    const item = items.find((i) => i.sense.id === card.senseId)
    if (item) reviews.push({ card, sense: item.sense, isNew: false })
  }
  const seen = new Set((await db.cards.where('senseId').anyOf([...ids]).toArray()).map((c) => c.senseId))
  const fresh: QueueItem[] = items
    .filter((i) => !seen.has(i.sense.id))
    .slice(0, DETOUR_NEW_PER_SESSION)
    .map(({ sense }) => ({ card: newStudyCard(sense.id, 'explorer', now), sense, isNew: true }))
  return [...reviews, ...fresh]
}

/**
 * The next new words of one city. For a city the traveler has opened (intermediate and advanced
 * travelers can pick any A1 city), they share the daily limit; developer mode reaches any city,
 * locked or not, outside the limit.
 */
async function buildCityQueue(phaseId: string | undefined, now: Date): Promise<QueueItem[]> {
  const phase = phases.find((p) => p.id === phaseId)
  if (!phase) return []
  const [seen, bosses, profile, settings, today] = await Promise.all([
    db.cards.toCollection().primaryKeys(), db.bossAttempts.toArray(), db.profile.get('me'), getSettings(), db.days.get(localDate(now)),
  ])
  const opened = unlockedPhaseIds(cities, bosses, profile?.level).has(phase.id)
  const room = !opened ? CITY_TEST_SESSION : settings.recoveryActive ? 0 : Math.max(0, settings.newPerDay - (today?.newCards ?? 0))
  const seenIds = new Set(seen)
  return shuffled(phaseCards(phase)
    .filter((s) => !seenIds.has(`${s.id}#meaning`))
    .slice(0, Math.min(CITY_TEST_SESSION, room)))
    .map((sense) => ({ card: newStudyCard(sense.id, 'route', now), sense, isNew: true }))
}

/**
 * A shop pack's session: its due reviews, then up to PACK_NEW_PER_SESSION new words. New pack
 * words share the daily limit with the route (and pause in recovery mode, like the route's).
 */
async function buildPackQueue(packId: string | undefined, now: Date): Promise<QueueItem[]> {
  const pack = packs.find((p) => p.id === packId)
  if (!pack) return []
  const ids = new Set(pack.senses.map((s) => s.id))
  const byId = new Map(pack.senses.map((s) => [s.id, s]))
  const reviews: QueueItem[] = (await dueReviews(now))
    .filter((c) => ids.has(c.senseId))
    .map((card) => ({ card, sense: byId.get(card.senseId) as Sense, isNew: false }))
  const [settings, today, seen] = await Promise.all([getSettings(), db.days.get(localDate(now)), db.cards.toCollection().primaryKeys()])
  const room = settings.recoveryActive ? 0 : Math.max(0, settings.newPerDay - (today?.newCards ?? 0))
  const seenIds = new Set(seen)
  const fresh: QueueItem[] = pack.senses
    .filter((s) => !seenIds.has(`${s.id}#meaning`))
    .slice(0, Math.min(PACK_NEW_PER_SESSION, room))
    .map((sense) => ({ card: newStudyCard(sense.id, 'pack', now), sense, isNew: true }))
  return [...reviews, ...fresh]
}

/** A shuffled copy (Fisher–Yates). */
function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Builds the queue for a session. Cards for new senses are created only when answered. */
export async function buildQueue(kind: SessionKind, now: Date, detourId?: number, phaseId?: string, packId?: string): Promise<QueueItem[]> {
  if (kind === 'detour') return detourId === undefined ? [] : buildDetourQueue(detourId, now)
  if (kind === 'city') return buildCityQueue(phaseId, now)
  if (kind === 'pack') return buildPackQueue(packId, now)
  const plan = await dayPlan(now)
  const reviews = kind === 'new' ? [] : await dueReviews(now)
  const newSenses = kind === 'reviews' ? [] : (await unseenSenses()).slice(0, plan.newRemaining)
  const senses = await senseMap()

  const reviewItems: QueueItem[] = []
  for (const card of reviews) {
    const sense = senses.get(card.senseId)
    if (sense) reviewItems.push({ card, sense, isNew: false })
  }
  // Which words are new today follows the city's order; the order they show up in is shuffled,
  // so a new profile doesn't meet them in the same sequence every time.
  // Words the traveler added in the Explorer keep coming first.
  const explorerFirst = [...newSenses.filter((n) => n.source === 'explorer'), ...shuffled(newSenses.filter((n) => n.source !== 'explorer'))]
  const newItems: QueueItem[] = explorerFirst.map(({ sense, source }) => ({
    card: newStudyCard(sense.id, source, now),
    sense,
    isNew: true,
  }))

  if (kind !== 'mixed') return [...reviewItems, ...newItems]

  const queue: QueueItem[] = []
  let r = 0
  let n = 0
  while (r < reviewItems.length || n < newItems.length) {
    for (let i = 0; i < REVIEWS_PER_NEW && r < reviewItems.length; i++) queue.push(reviewItems[r++])
    if (n < newItems.length) queue.push(newItems[n++])
  }
  return queue
}

/** Saves an answered card, its review entry and the day's totals in one transaction. */
export async function saveAnswer(card: StudyCard, review: Omit<ReviewEntry, 'id'>, isNew: boolean, xp: number) {
  const date = localDate(review.at)
  await db.transaction('rw', db.cards, db.reviews, db.days, async () => {
    await db.cards.put(card)
    await db.reviews.add(review)
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    await db.days.put({
      ...day,
      cardsReviewed: day.cardsReviewed + 1,
      newCards: day.newCards + (isNew ? 1 : 0),
      xp: day.xp + xp,
    })
  })
}

/** Three wrong options for multiple choice, preferring the same part of speech. */
export function distractors(sense: Sense, pool: Sense[] = allSenses(), random = Math.random, example = sense.examples[0]): string[] {
  // Everyday phrases bring their own wrong options, written for their sentence.
  const own = example?.wrong
  if (own?.length) return own.slice(0, 3)
  // When the sentence asks for a form ("wants", "dogs"), the wrong options come in that form too.
  const slot = example ? formSlot(sense.lemma, example.answer) : null
  const others = pool.filter((s) => s.lemma !== sense.lemma && s.kind === undefined)
  const samePos = others.filter((s) => s.pos === sense.pos)
  const source = samePos.length >= 3 ? samePos : others
  const picked = new Set<string>()
  const shuffled = [...source].sort(() => random() - 0.5)
  for (const s of shuffled) {
    const form = inSlot(s.lemma, slot)
    if (!form || form === example?.answer.toLowerCase()) continue
    picked.add(form)
    if (picked.size === 3) break
  }
  return [...picked]
}
