import { describe, expect, it } from 'vitest'
import { pickCheer, weekMinutes, type CheerStats } from './cheers.ts'

const now = new Date(2026, 10, 30, 10)
const base: CheerStats = { streak: 0, learned: 0, words: 0, km: 0, weekMinutes: 0, lastWeekMinutes: 0, now }

describe('motivational pop-ups', () => {
  it('shows nothing when nothing new happened', () => {
    expect(pickCheer(base, new Set())).toBeNull()
  })
  it('celebrates the biggest milestone reached, once', () => {
    expect(pickCheer({ ...base, streak: 8 }, new Set())?.id).toBe('streak:7')
    expect(pickCheer({ ...base, streak: 8 }, new Set(['streak:7']))).toBeNull()
    expect(pickCheer({ ...base, streak: 30 }, new Set())?.text).toContain('Parada para acampar')
  })
  it('puts last month’s report first, then the other news', () => {
    const s = { ...base, streak: 3, learned: 12, lastMonthWithStudy: '2026-10' }
    expect(pickCheer(s, new Set())?.id).toBe('report:2026-10')
    expect(pickCheer(s, new Set(['report:2026-10']))?.id).toBe('streak:3')
    expect(pickCheer(s, new Set(['report:2026-10', 'streak:3']))?.id).toBe('learned:10')
  })
  it('cheers a better week than the one before', () => {
    expect(pickCheer({ ...base, weekMinutes: 90, lastWeekMinutes: 60 }, new Set())?.id).toBe('week:2026-11-30')
    expect(pickCheer({ ...base, weekMinutes: 50, lastWeekMinutes: 60 }, new Set())).toBeNull()
  })
  it('adds up the minutes of this week and the week before', () => {
    const day = (date: string, minutes: number) => ({ date, activeSeconds: minutes * 60, cardsReviewed: 0, newCards: 0, xp: 0 })
    expect(weekMinutes([day('2026-11-30', 10), day('2026-11-24', 20), day('2026-11-23', 30)], now)).toEqual({ week: 30, lastWeek: 30 })
  })
})
