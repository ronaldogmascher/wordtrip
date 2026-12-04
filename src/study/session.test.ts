import 'fake-indexeddb/auto'
import { Rating } from 'ts-fsrs'
import { beforeEach, describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { db, DEFAULT_SETTINGS } from '../db/db.ts'
import { applyReview, newStudyCard } from './scheduler.ts'
import { buildQueue, dailySplit, dayPlan, distractors, interleave, nextRecovery, packNewRoom, planToday } from './session.ts'

const now = new Date('2026-11-27T10:00:00')

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('day plan', () => {
  it('gives the empty review slots to new words on the first day, up to half the goal', async () => {
    const plan = await dayPlan(now)
    expect(plan).toMatchObject({ reviewsDue: 0, reviewsPlanned: 0, newRemaining: 7, recovery: false })
  })

  it('splits the daily goal 70/30, reviews rounded down', () => {
    expect(dailySplit(15)).toEqual({ reviews: 10, fresh: 5 })
    expect(dailySplit(50)).toEqual({ reviews: 35, fresh: 15 })
    expect(dailySplit(10)).toEqual({ reviews: 7, fresh: 3 })
  })

  it('plans the day: overflow reviews wait, done cards count', () => {
    expect(planToday(15, 30, 0, 0, false)).toEqual({ reviewsPlanned: 10, newRoom: 5 })
    expect(planToday(15, 30, 4, 2, false)).toEqual({ reviewsPlanned: 6, newRoom: 3 })
    expect(planToday(15, 8, 0, 0, false)).toEqual({ reviewsPlanned: 8, newRoom: 7 })
    expect(planToday(15, 40, 0, 0, true)).toEqual({ reviewsPlanned: 15, newRoom: 0 })
  })

  it('turns recovery on above the goal and off once reviews fit the day', () => {
    expect(nextRecovery(false, 15, 15)).toBe(false)
    expect(nextRecovery(false, 16, 15)).toBe(true)
    expect(nextRecovery(true, 11, 15)).toBe(true)
    expect(nextRecovery(true, 10, 15)).toBe(false)
  })

  it('keeps new cards paused while recovery is on and the backlog is still above the review slots', async () => {
    const senses = phases[0].senses
    const past = new Date('2026-11-01T10:00:00')
    const cards = senses.map((s) => applyReview(newStudyCard(s.id, 'route', past), Rating.Good, 8, true, past))
    await db.cards.bulkPut(cards)
    await db.settings.put({ ...DEFAULT_SETTINGS, recoveryActive: true })
    const plan = await dayPlan(now)
    expect(plan.reviewsDue).toBe(50)
    expect(plan.recovery).toBe(true)
    expect(plan.newRemaining).toBe(0)
  })
})

describe('session queue', () => {
  it('brings the day\'s share of reviews and spreads the new words among them', async () => {
    const past = new Date('2026-11-01T10:00:00')
    const reviewed = phases[0].senses.slice(0, 12).map((s) => applyReview(newStudyCard(s.id, 'route', past), Rating.Good, 8, true, past))
    await db.cards.bulkPut(reviewed)
    const queue = await buildQueue('mixed', now)
    expect(queue.filter((q) => !q.isNew)).toHaveLength(10)
    expect(queue.filter((q) => q.isNew)).toHaveLength(5)
    expect(queue.slice(0, 6).map((q) => q.isNew)).toEqual([false, false, true, false, false, true])
    expect(await buildQueue('reviews', now)).toHaveLength(12)
  })

  it('revisits a city: its studied words, due or not, at most one round', async () => {
    const reviewedAt = new Date('2026-11-26T10:00:00')
    const studied = phases[0].senses.slice(0, 25).map((s) => applyReview(newStudyCard(s.id, 'route', reviewedAt), Rating.Good, 8, true, reviewedAt))
    const other = applyReview(newStudyCard(phases[1].senses[0].id, 'route', reviewedAt), Rating.Good, 8, true, reviewedAt)
    await db.cards.bulkPut([...studied, other])
    const queue = await buildQueue('revisit', now, undefined, phases[0].id)
    expect(queue).toHaveLength(20)
    expect(queue.every((q) => !q.isNew && q.sense.id.length > 0 && studied.some((c) => c.senseId === q.card.senseId))).toBe(true)
  })

  it('interleaves evenly', () => {
    expect(interleave(['r', 'r', 'r', 'r'], ['n', 'n'])).toEqual(['r', 'r', 'n', 'r', 'r', 'n'])
    expect(interleave(['r'], [])).toEqual(['r'])
  })
})

describe('multiple choice', () => {
  it('returns three different wrong options', () => {
    const s = phases[0].senses[0]
    const opts = distractors(s)
    expect(opts).toHaveLength(3)
    expect(opts).not.toContain(s.lemma)
    expect(new Set(opts).size).toBe(3)
  })
})

describe('pack tasting', () => {
  it('gives 10 new words the first time, even past the daily limit', () => {
    expect(packNewRoom(0, false)).toBe(10)
    expect(packNewRoom(4, false)).toBe(10)
  })
  it('follows the daily limit once the pack was started', () => {
    expect(packNewRoom(0, true)).toBe(0)
    expect(packNewRoom(4, true)).toBe(4)
    expect(packNewRoom(30, true)).toBe(10)
  })
})
