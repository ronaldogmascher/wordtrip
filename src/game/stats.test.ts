import { createEmptyCard, State } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { Sense } from '../content/types.ts'
import type { ReviewEntry, StudyCard, StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { accuracy, forecast, hardestWords, lightCounts, minutesPerDay, streak, topicStats } from './stats.ts'

const now = new Date(2026, 11, 5, 12)
const DAY = 86_400_000
const day = (offset: number, extra: Partial<StudyDay> = {}): StudyDay => ({
  date: localDate(new Date(+now + offset * DAY)), activeSeconds: 600, cardsReviewed: 10, newCards: 2, xp: 20, exerciseDone: true, ...extra,
})
const card = (id: string, extra: Partial<StudyCard['fsrs']> = {}): StudyCard => ({
  id: `${id}#meaning`, senseId: id, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0, source: 'phase',
  fsrs: { ...createEmptyCard(now), ...extra }, createdAt: now,
} as unknown as StudyCard)
const review = (senseId: string, correct: boolean, offsetDays = 0): ReviewEntry => ({
  cardId: `${senseId}#meaning`, senseId, at: new Date(+now + offsetDays * DAY), mode: 'choice', selfScore: 5, finalScore: 5,
  correct, typo: false, usedTranslation: !correct, usedHint: false, knownShortcut: false, durationMs: 1000,
} as ReviewEntry)
const senses = new Map<string, Sense>([
  ['a', { id: 'a', lemma: 'apple', topics: ['food'] } as unknown as Sense],
  ['b', { id: 'b', lemma: 'bus', topics: ['transport'] } as unknown as Sense],
])

describe('stats', () => {
  it('counts cards by traffic light', () => {
    const counts = lightCounts([card('a'), card('b', { state: State.Review, scheduled_days: 30 }), card('c', { state: State.Relearning, missed: true })])
    // A card never answered ('a') has no light.
    expect(counts).toEqual({ discovering: 1, learning: 0, learned: 1 })
  })

  it('counts the streak from today or yesterday', () => {
    expect(streak([day(0), day(-1), day(-2), day(-4)], now)).toBe(3)
    expect(streak([day(-1), day(-2)], now)).toBe(2)
    expect(streak([day(-2)], now)).toBe(0)
  })

  it('lists minutes for the last 7 days, oldest first', () => {
    const bars = minutesPerDay([day(0, { activeSeconds: 900 })], now)
    expect(bars).toHaveLength(7)
    expect(bars[6].value).toBe(15)
    expect(bars[0].value).toBe(0)
  })

  it('puts overdue reviews in today', () => {
    const bars = forecast([card('a', { due: new Date(+now - 3 * DAY) }), card('b', { due: new Date(+now + 2 * DAY) })], now)
    expect(bars[0].value).toBe(1)
    expect(bars[2].value).toBe(1)
  })

  it('measures accuracy over the last 30 days', () => {
    expect(accuracy([review('a', true), review('a', false), review('a', false, -40)], now)).toEqual({ answers: 2, correct: 1, withTranslation: 1 })
  })

  it('ranks the hardest words by mistakes', () => {
    const hard = hardestWords([card('a'), card('b', { lapses: 1 })], [review('a', false), review('a', false), review('b', true)], senses)
    expect(hard.map((h) => h.sense.lemma)).toEqual(['apple', 'bus'])
    expect(hard[0].mistakes).toBe(2)
  })

  it('groups cards and answers by topic', () => {
    const topics = topicStats([card('a'), card('b')], [review('a', true), review('a', false)], senses)
    expect(topics.find((t) => t.topic === 'food')).toMatchObject({ total: 1, answers: 2, correct: 1 })
  })
})

describe('lastWeek', () => {
  it('sums the last 7 days only', async () => {
    const { lastWeek } = await import('./stats.ts')
    const week = lastWeek([day(0, { xp: 100, activeSeconds: 600 }), day(-6, { xp: 50 }), day(-7, { xp: 999 })], now)
    expect(week.km).toBe(150)
    expect(week.minutes).toBe(20)
  })
})
