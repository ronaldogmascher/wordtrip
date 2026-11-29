import { describe, expect, it } from 'vitest'
import { isStudyDay, STREAK_MIN_SECONDS, type StudyDay } from '../db/db.ts'
import { streak } from './stats.ts'

const day = (date: string, extra: Partial<StudyDay> = {}): StudyDay => ({ date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0, ...extra })

describe('streak rule: a day needs real study', () => {
  it('one card or a few minutes are not enough', () => {
    expect(isStudyDay(day('2026-12-01', { cardsReviewed: 1, activeSeconds: 40 }))).toBe(false)
    expect(isStudyDay(day('2026-12-01', { practiceAnswers: 5, activeSeconds: STREAK_MIN_SECONDS - 1 }))).toBe(false)
  })

  it('finishing the daily session or 10 minutes of study make the day', () => {
    expect(isStudyDay(day('2026-12-01', { sessionDone: true, cardsReviewed: 3 }))).toBe(true)
    expect(isStudyDay(day('2026-12-01', { activeSeconds: STREAK_MIN_SECONDS }))).toBe(true)
  })

  it('keeps the old rule for the days before the change', () => {
    expect(isStudyDay(day('2026-11-29', { cardsReviewed: 1 }))).toBe(true)
    const days = [day('2026-11-28', { cardsReviewed: 1 }), day('2026-11-29', { practiceAnswers: 1 }), day('2026-11-30', { sessionDone: true })]
    expect(streak(days, new Date(2026, 10, 30, 20))).toBe(3)
  })
})
