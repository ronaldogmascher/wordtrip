import { State } from 'ts-fsrs'
import { pickWeakWords, WORKSHOP_SIZE } from '../workshop/workshop.ts'
import { allSenses, cities, packs, phaseCards, phases } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db, getSettings, type ReviewEntry, type StudyCard } from '../db/db.ts'
import { DETOUR_NEW_PER_SESSION } from '../detour/detour.ts'
import { explorerSenses } from '../explorer/explorer.ts'
import { unlockedPhaseIds } from '../game/progress.ts'
import { newStudyCard, retrievability } from './scheduler.ts'
import { formSlot, inSlot } from './examples.ts'
import { cardKmKind } from '../game/km.ts'
import { matchesFilters, pickRound, routeCandidates, type RoundRequest } from './customRound.ts'
import { kmNow } from '../game/kmStore.ts'

/** Share of the daily goal that goes to reviews (rounded down); the rest is new words. */
export const REVIEW_SHARE = 0.7

/** How the daily goal (cards per day) splits: 15 → 10 reviews + 5 new words. */
export function dailySplit(goal: number): { reviews: number; fresh: number } {
  const reviews = Math.floor(goal * REVIEW_SHARE)
  return { reviews, fresh: goal - reviews }
}

/** When there are not enough reviews, their empty slots go to new words, up to half the goal. */
export const newCap = (goal: number) => Math.max(dailySplit(goal).fresh, Math.floor(goal / 2))

/**
 * Backlog protection ("modo recuperação"): new words pause when the overdue reviews are more
 * than the whole daily goal, and come back once they fit in the day's review slots again.
 */
export function nextRecovery(active: boolean, reviewsDue: number, goal: number): boolean {
  if (!active && reviewsDue > goal) return true
  if (active && reviewsDue <= dailySplit(goal).reviews) return false
  return active
}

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
  /** Every review that is due (the "Só revisão" session takes them all). */
  reviewsDue: number
  /** Reviews the daily session still brings today, most at risk first; the rest wait for tomorrow. */
  reviewsPlanned: number
  newToday: number
  /** New words still allowed today (by the goal), before checking how many are left to learn. */
  newRoom: number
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
  const recovery = nextRecovery(settings.recoveryActive, reviewsDue, settings.cardsPerDay)
  if (recovery !== settings.recoveryActive) await db.settings.put({ ...settings, recoveryActive: recovery })
  return recovery
}

/** Today's numbers for the daily goal, from what is due and what was already done today. */
export function planToday(goal: number, due: number, reviewsDone: number, newDone: number, recovery: boolean) {
  const split = dailySplit(goal)
  // In recovery the whole goal goes to reviews.
  const reviewSlots = Math.max(0, (recovery ? goal : split.reviews) - reviewsDone)
  const reviewsPlanned = Math.min(due, reviewSlots)
  const unusedSlots = Math.max(0, split.reviews - reviewsDone - due)
  const newRoom = recovery ? 0 : Math.max(0, Math.min(split.fresh + unusedSlots, newCap(goal)) - newDone)
  return { reviewsPlanned, newRoom }
}

export async function dayPlan(now: Date): Promise<DayPlan> {
  const settings = await getSettings()
  const reviews = await dueReviews(now)
  const recovery = await updateRecovery(reviews.length)
  const today = await db.days.get(localDate(now))
  const newToday = today?.newCards ?? 0
  const reviewsDone = Math.max(0, (today?.cardsReviewed ?? 0) - newToday)
  const { reviewsPlanned, newRoom } = planToday(settings.cardsPerDay, reviews.length, reviewsDone, newToday, recovery)
  const unseen = (await unseenSenses()).length
  const newRemaining = Math.min(newRoom, unseen)
  // Rough estimate: ~12 s per review, ~30 s per new card.
  const estimatedMinutes = Math.ceil((reviewsPlanned * 12 + newRemaining * 30) / 60)
  return { reviewsDue: reviews.length, reviewsPlanned, newToday, newRoom, newRemaining, recovery, estimatedMinutes }
}

export type SessionKind = 'mixed' | 'reviews' | 'new' | 'detour' | 'city' | 'pack' | 'revisit' | 'workshop' | 'custom'

/** New words a shop-pack session brings at most (they also count toward the daily limit). */
export const PACK_NEW_PER_SESSION = 10

/** A pack's first session always brings this many new words, even past the daily limit (a taste of what was bought). */
export const PACK_TASTING = 10

/** How many new words a pack session brings: what is left of the daily limit, or the tasting the first time. */
export function packNewRoom(room: number, started: boolean): number {
  return Math.min(PACK_NEW_PER_SESSION, started ? room : Math.max(room, PACK_TASTING))
}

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
  const [seen, bosses, profile] = await Promise.all([db.cards.toCollection().primaryKeys(), db.bossAttempts.toArray(), db.profile.get('me')])
  const opened = unlockedPhaseIds(cities, bosses, profile?.level).has(phase.id)
  const room = !opened ? CITY_TEST_SESSION : (await dayPlan(now)).newRoom
  const seenIds = new Set(seen)
  return shuffled(phaseCards(phase)
    .filter((s) => !seenIds.has(`${s.id}#meaning`))
    .slice(0, Math.min(CITY_TEST_SESSION, room)))
    .map((sense) => ({ card: newStudyCard(sense.id, 'route', now), sense, isNew: true }))
}

/** How many words a "Revisitar a cidade" round trains. */
export const REVISIT_SESSION = 20

/**
 * "Revisitar a cidade": the city's words already studied, the ones most at risk of being forgotten
 * first, due or not. Answers count like any review (km, traffic light, next review by FSRS).
 */
async function buildRevisitQueue(phaseId: string | undefined, now: Date): Promise<QueueItem[]> {
  const phase = phases.find((p) => p.id === phaseId)
  if (!phase) return []
  const senses = new Map(phaseCards(phase).map((s) => [s.id, s]))
  const cards = (await db.cards.where('senseId').anyOf([...senses.keys()]).toArray())
    .filter((c) => c.fsrs.state !== State.New)
    .sort((a, b) => retrievability(a.fsrs, now) - retrievability(b.fsrs, now))
    .slice(0, REVISIT_SESSION)
  return shuffled(cards).map((card) => ({ card, sense: senses.get(card.senseId) as Sense, isNew: false }))
}

/**
 * "Revisões" in the Autoescola: route cards already answered that pass the traveler's filters,
 * picked at random (or the weakest first) and shuffled. Answers count like any review.
 */
async function buildCustomQueue(request: RoundRequest | undefined, now: Date): Promise<QueueItem[]> {
  if (!request) return []
  const pool = routeCandidates(await db.cards.toArray()).filter((c) => matchesFilters(c, request.filters))
  return pickRound(pool, request.size, request.weakestFirst, now).map(({ card, sense }) => ({ card, sense, isNew: false }))
}

/**
 * "Treinar estas palavras" in the Oficina: the words in it now, as ordinary cards, due or not.
 * Answers count like any review (km, traffic light, next review by FSRS).
 */
async function buildWorkshopQueue(now: Date): Promise<QueueItem[]> {
  const [cards, reviews, workshops, senses] = await Promise.all([db.cards.toArray(), db.reviews.toArray(), db.workshops.toArray(), senseMap()])
  const ids = new Set(pickWeakWords(cards, reviews, now, WORKSHOP_SIZE, workshops))
  const items = cards
    .filter((c) => ids.has(c.senseId) && c.fsrs.state !== State.New && senses.has(c.senseId))
    .map((card) => ({ card, sense: senses.get(card.senseId) as Sense, isNew: false }))
  return shuffled(items)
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
  const [{ newRoom: room }, seen] = await Promise.all([dayPlan(now), db.cards.toCollection().primaryKeys()])
  const seenIds = new Set(seen)
  const started = pack.senses.some((s) => seenIds.has(`${s.id}#meaning`))
  const fresh: QueueItem[] = pack.senses
    .filter((s) => !seenIds.has(`${s.id}#meaning`))
    .slice(0, packNewRoom(room, started))
    .map((sense) => ({ card: newStudyCard(sense.id, 'pack', now), sense, isNew: true }))
  return [...reviews, ...fresh]
}

/** Spreads the new words evenly among the reviews (10 reviews + 5 new → two reviews, one new…). */
export function interleave<T>(reviews: T[], fresh: T[]): T[] {
  if (!fresh.length) return [...reviews]
  const every = Math.max(1, Math.round(reviews.length / fresh.length))
  const queue: T[] = []
  let r = 0
  let n = 0
  while (r < reviews.length || n < fresh.length) {
    for (let i = 0; i < every && r < reviews.length; i++) queue.push(reviews[r++])
    if (n < fresh.length) queue.push(fresh[n++])
  }
  return queue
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
export async function buildQueue(kind: SessionKind, now: Date, detourId?: number, phaseId?: string, packId?: string, round?: RoundRequest): Promise<QueueItem[]> {
  if (kind === 'custom') return buildCustomQueue(round, now)
  if (kind === 'detour') return detourId === undefined ? [] : buildDetourQueue(detourId, now)
  if (kind === 'city') return buildCityQueue(phaseId, now)
  if (kind === 'revisit') return buildRevisitQueue(phaseId, now)
  if (kind === 'workshop') return buildWorkshopQueue(now)
  if (kind === 'pack') return buildPackQueue(packId, now)
  const plan = await dayPlan(now)
  // The daily session brings the day's share of reviews (most at risk first); "Só revisão" brings them all.
  const due = kind === 'new' ? [] : await dueReviews(now)
  const reviews = kind === 'mixed' ? due.slice(0, plan.reviewsPlanned) : due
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

  return interleave(reviewItems, newItems)
}

/** Saves an answered card, its review entry and the day's totals in one transaction; returns the km gained. */
export async function saveAnswer(card: StudyCard, review: Omit<ReviewEntry, 'id'>, isNew: boolean): Promise<number> {
  const xp = await kmNow(cardKmKind(card.source, isNew))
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
  return xp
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
