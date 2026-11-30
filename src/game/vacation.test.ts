import { describe, expect, it } from 'vitest'
import { campDaysLeft, campRange, checkCamp, semesterOf, upcomingCamp } from './vacation.ts'

const now = new Date(2026, 10, 30, 10)
const camp = (date: string) => ({ itemId: 'camp-stop', cost: 0, at: now, usedFor: date })

describe('camp stop (vacation)', () => {
  it('splits the year in two semesters', () => {
    expect(semesterOf('2026-06-30')).toBe('2026-1')
    expect(semesterOf('2026-07-01')).toBe('2026-2')
  })
  it('lists days in a row across months', () => {
    expect(campRange('2026-11-29', 3)).toEqual(['2026-11-29', '2026-11-30', '2026-12-01'])
  })
  it('needs a 30-day streak and a start from tomorrow on', () => {
    expect(checkCamp('2026-12-05', 3, 29, [], now)).toBe('locked')
    expect(checkCamp('2026-11-30', 3, 30, [], now)).toBe('too-soon')
    expect(checkCamp('2026-12-01', 3, 30, [], now)).toBe('ok')
  })
  it('gives 7 days per semester and no day twice', () => {
    const used = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05'].map(camp)
    expect(campDaysLeft(used, '2026-12-20')).toBe(2)
    expect(checkCamp('2026-12-10', 3, 40, used, now)).toBe('too-many')
    expect(checkCamp('2026-12-10', 2, 40, used, now)).toBe('ok')
    expect(checkCamp('2026-12-05', 1, 40, used, now)).toBe('taken')
    // A new semester starts with 7 days again.
    expect(checkCamp('2026-12-30', 4, 40, used, now)).toBe('ok')
    expect(upcomingCamp([camp('2026-11-20'), ...used], now)).toHaveLength(5)
  })
})
