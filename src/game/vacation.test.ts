import { describe, expect, it } from 'vitest'
import { checkHotel, HOTEL, hotelFuel, hotelLedger, hotelRange } from './vacation.ts'
import { localDate } from '../study/session.ts'

const start = new Date(2026, 0, 1, 10)
const dateAt = (i: number) => localDate(new Date(2026, 0, 1 + i))
const studyDays = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => ({ date: dateAt(from + i), activeSeconds: 900, cardsReviewed: 20, newCards: 5, xp: 50, sessionDone: true }))
const use = (i: number, on: number) => ({ itemId: HOTEL.id, cost: 0, at: new Date(2026, 0, 1 + i, 9), usedFor: dateAt(on) })

describe('Descanso no hotel', () => {
  it('earns one day every 28 days in a row', () => {
    const at = (i: number) => new Date(2026, 0, 1 + i, 20)
    expect(hotelLedger(studyDays(0, 27), [], new Set(), at(26))).toMatchObject({ balance: 0, nextIn: 1 })
    expect(hotelLedger(studyDays(0, 28), [], new Set(), at(27))).toMatchObject({ balance: 1, nextIn: 28 })
    expect(hotelLedger(studyDays(0, 56), [], new Set(), at(55)).balance).toBe(2)
  })
  it('starts the count again after a missed day', () => {
    const days = [...studyDays(0, 20), ...studyDays(21, 49)]
    expect(hotelLedger(days, [], new Set(), new Date(2026, 0, 49, 20)).balance).toBe(1)
  })
  it('holds at most 7 days', () => {
    expect(hotelLedger(studyDays(0, 28 * 9), [], new Set(), new Date(2026, 0, 28 * 9, 20)).balance).toBe(7)
  })
  it('spends a day for each day off', () => {
    const covered = new Set([dateAt(30)])
    expect(hotelLedger(studyDays(0, 30), [use(29, 30)], covered, new Date(2026, 0, 30, 20)).balance).toBe(0)
  })
  it('turns days not used in 6 months into fuel', () => {
    const ledger = hotelLedger(studyDays(0, 28), [], new Set(), new Date(2026, 8, 1))
    expect(ledger).toMatchObject({ balance: 0, expired: 1 })
    expect(hotelFuel(ledger)).toBe(500)
  })
  it('checks a new booking', () => {
    expect(checkHotel('2026-01-05', 1, 0, [], start)).toBe('none')
    expect(checkHotel('2026-01-01', 1, 2, [], start)).toBe('too-soon')
    expect(checkHotel('2026-01-05', 3, 2, [], start)).toBe('too-many')
    expect(checkHotel('2026-01-05', 2, 2, [use(0, 5)], start)).toBe('taken')
    expect(checkHotel('2026-01-05', 2, 2, [], start)).toBe('ok')
    expect(hotelRange('2026-01-31', 2)).toEqual(['2026-01-31', '2026-02-01'])
  })
})
