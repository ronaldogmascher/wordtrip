import { describe, expect, it } from 'vitest'
import { packs } from '../content/index.ts'
import type { Purchase, StudyCard, StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { coveredDates, daysToCover, fuelLeft, ownsPack, packPrice, packProgress, packRefund, packSlug, shelfOnTime, SPARE_TIRE, sparesLeft, spentFuel } from './shop.ts'
import { streak } from './stats.ts'

const DAY = 86_400_000
const now = new Date(2026, 10, 28, 12)
const ago = (n: number) => localDate(new Date(+now - n * DAY))
const studyDay = (n: number, xp = 100): StudyDay => ({ date: ago(n), activeSeconds: 60, cardsReviewed: 5, newCards: 0, xp })
const spare = (usedFor?: string): Purchase => ({ itemId: SPARE_TIRE.id, cost: SPARE_TIRE.price, at: now, usedFor })

describe('fuel and purchases', () => {
  it('spends ⛽ from the km driven', () => {
    const days = [studyDay(1, 1200), studyDay(2, 900)]
    expect(fuelLeft(days, [])).toBe(2100)
    expect(fuelLeft(days, [{ itemId: packs[0].id, cost: packPrice(packs[0]), at: now }, spare()])).toBe(2100 - packPrice(packs[0]) - SPARE_TIRE.price)
  })

  it('knows owned packs and unused spare tires', () => {
    const purchases = [{ itemId: packs[0].id, cost: 1500, at: now }, spare(), spare(ago(3))]
    expect(ownsPack(packs[0].id, purchases)).toBe(true)
    expect(ownsPack(packs[1].id, purchases)).toBe(false)
    expect(sparesLeft(purchases)).toBe(1)
    expect([...coveredDates(purchases)]).toEqual([ago(3)])
  })

  it('recommends each shelf from its leg (every shelf can be bought)', () => {
    expect(shelfOnTime('basic', 'A1')).toBe(true)
    expect(shelfOnTime('daily', 'A1')).toBe(false)
    expect(shelfOnTime('daily', 'A2')).toBe(true)
    expect(shelfOnTime('premium', 'B1')).toBe(false)
    expect(shelfOnTime('daily', 'A1', 5999)).toBe(false)
    expect(shelfOnTime('daily', 'A1', 6000)).toBe(true)
  })

  it('gives back the price cut on packs bought before it', () => {
    const old: Purchase = { itemId: packs[0].id, cost: 600, at: now }
    expect(spentFuel([old, spare()])).toBe(packPrice(packs[0]) + SPARE_TIRE.price)
    expect(packRefund([old])).toBe(600 - packPrice(packs[0]))
  })

  it('links packs by a short name', () => {
    expect(packSlug(packs[0])).toBe('sports')
  })
})

describe('spare tires', () => {
  it('covers yesterday when it was missed', () => {
    expect(daysToCover([studyDay(2)], new Set(), 1, now)).toEqual([ago(1)])
  })

  it('needs nothing when yesterday had study', () => {
    expect(daysToCover([studyDay(1)], new Set(), 2, now)).toEqual([])
  })

  it('covers a two-day gap only with two spares', () => {
    expect(daysToCover([studyDay(3)], new Set(), 1, now)).toEqual([])
    expect(daysToCover([studyDay(3)], new Set(), 2, now)).toEqual([ago(1), ago(2)])
  })

  it('skips days already covered', () => {
    expect(daysToCover([studyDay(3)], new Set([ago(2)]), 1, now)).toEqual([ago(1)])
  })

  it('does nothing for a traveler who never studied', () => {
    expect(daysToCover([], new Set(), 2, now)).toEqual([])
  })

  it('keeps the streak across a covered day without counting it', () => {
    const days = [studyDay(0), studyDay(2), studyDay(3)]
    expect(streak(days, now)).toBe(1)
    expect(streak(days, now, new Set([ago(1)]))).toBe(3)
  })
})

describe('pack progress', () => {
  it('counts the words by light and opens the mini-boss at 80%', () => {
    const pack = packs[0]
    const learning = (senseId: string) => ({ senseId, fsrs: { state: 2, scheduled_days: 5, stability: 5 } }) as unknown as StudyCard
    expect(packProgress(pack, []).studied).toBe(0)
    const most = pack.senses.slice(0, 24).map((s) => learning(s.id))
    const p = packProgress(pack, most)
    expect(p.studied).toBe(24)
    expect(p.bossReady).toBe(true)
    expect(packProgress(pack, most.slice(0, 23)).bossReady).toBe(false)
  })
})

describe('streak calendar', () => {
  it('marks this month with done, spare, missed and today, starting on Sunday', async () => {
    const { monthCalendar } = await import('./stats.ts')
    // 2026-11-28 is a Saturday; November 2026 starts on a Sunday.
    const weeks = monthCalendar([studyDay(0), studyDay(3), studyDay(5)], new Set([ago(4)]), now)
    const cells = weeks.flat()
    expect(weeks.every((w) => w.length === 7)).toBe(true)
    expect(cells[0]?.day).toBe(1)
    const status = (n: number) => cells.find((c) => c?.date === ago(n))?.status
    expect(status(0)).toBe('done')
    expect(status(1)).toBe('missed')
    expect(status(4)).toBe('spare')
    expect(status(6)).toBe('before')
    expect(cells.find((c) => c?.day === 30)?.status).toBe('future')
  })

  it('shows today as pending until there is study', async () => {
    const { monthCalendar } = await import('./stats.ts')
    expect(monthCalendar([studyDay(1)], new Set(), now).flat().find((c) => c?.date === ago(0))?.status).toBe('today')
  })
})

describe('streak calendar week and practice', () => {
  it('shows this week from Sunday to Saturday', async () => {
    const { weekCalendar } = await import('./stats.ts')
    const week = weekCalendar([studyDay(0), studyDay(1)], new Set(), now)
    expect(week).toHaveLength(7)
    expect(week[6].date).toBe(ago(0)) // 2026-11-28 is a Saturday
    expect(week[5].status).toBe('done')
  })

  it('counts practice answers as a study day', async () => {
    const { streak } = await import('./stats.ts')
    const practice: StudyDay = { date: ago(1), activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0, practiceAnswers: 3 }
    expect(streak([studyDay(0), practice], now)).toBe(2)
  })

  it('looks back at earlier months', async () => {
    const { monthCalendar } = await import('./stats.ts')
    expect(monthCalendar([], new Set(), now, -1).flat().filter(Boolean)).toHaveLength(31) // October
  })
})
