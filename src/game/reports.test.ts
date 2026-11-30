import { describe, expect, it } from 'vitest'
import { lastMonthWithStudy, monthReport, reportMonths } from './reports.ts'

const now = new Date(2026, 11, 3, 10)
const day = (date: string, minutes = 20) => ({ date, activeSeconds: minutes * 60, cardsReviewed: 30, newCards: 5, xp: 100, sessionDone: true })
const days = [day('2026-11-01'), day('2026-11-02'), day('2026-11-04'), day('2026-11-05'), day('2026-11-06'), day('2026-12-01')]
const review = (at: Date, correct: boolean) => ({ cardId: 'c', senseId: 's', at, mode: 'typing' as const, selfScore: 8, finalScore: 8, correct, typo: false, usedTranslation: false, usedHint: false, knownShortcut: false, durationMs: 1000 })

describe('monthly report', () => {
  it('lists the months with study, newest first', () => {
    expect(reportMonths(days)).toEqual(['2026-12', '2026-11'])
    expect(lastMonthWithStudy(days, now)).toBe('2026-11')
    expect(lastMonthWithStudy(days, new Date(2027, 1, 1))).toBeUndefined()
  })
  it('sums up the month', () => {
    const reviews = [review(new Date(2026, 10, 2), true), review(new Date(2026, 10, 2), false), review(new Date(2026, 11, 1), true)]
    const attempts = [
      { phaseId: 'en:a1:01', at: new Date(2026, 10, 5), correct: 18, total: 20, passed: true },
      { phaseId: 'en:a1:02', at: new Date(2026, 10, 6), correct: 10, total: 20, passed: false },
    ]
    const r = monthReport('2026-11', days, reviews, attempts, new Set(['2026-11-03']), now)
    expect(r).toMatchObject({ current: false, studyDays: 5, coveredDays: 1, bestStreak: 5, minutes: 100, km: 500, newWords: 25, answers: 2, correct: 1, cities: 1, tests: 2, testsPassed: 1 })
    expect(monthReport('2026-12', days, reviews, attempts, new Set(), now).current).toBe(true)
  })
})
