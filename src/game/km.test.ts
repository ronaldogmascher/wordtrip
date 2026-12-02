import { describe, expect, it } from 'vitest'
import { cities } from '../content/index.ts'
import type { BossAttempt, ReviewEntry, StudyCard, StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { cardKmKind, kmFor, kmToReach, legKm, legStartKm, recomputeDays, travelerLeg } from './km.ts'

const win = (phaseId: string, at: string): BossAttempt => ({ phaseId, at: new Date(at), passed: true, correct: 20, total: 20 }) as BossAttempt

describe('km scale', () => {
  it('pays round km per answer, more on each leg', () => {
    expect(kmFor('review', 'A1')).toBe(3)
    expect(kmFor('fresh', 'A2')).toBe(3)
    expect(kmFor('other', 'B2')).toBe(4)
    expect(cardKmKind('pack', true)).toBe('other')
    expect(cardKmKind('route', true)).toBe('fresh')
    expect(cardKmKind('route', false)).toBe('review')
  })

  it('estimates the km of the route', () => {
    expect(kmToReach(cities[0], cities)).toBe(0)
    expect(kmToReach(cities[1], cities)).toBe(500)
    expect(legStartKm('A2', cities)).toBe(6000)
    expect(legStartKm('B1', cities)).toBe(15000)
    expect(legKm('A1', cities)).toBe(6000)
    expect(legKm('A2', cities)).toBe(9000)
  })

  it('knows the traveler\'s leg, also back in time', () => {
    const a1 = cities.filter((c) => c.cefr === 'A1')
    const attempts = a1.map((c) => win(c.phaseId, '2026-11-20T10:00:00'))
    expect(travelerLeg(cities, [])).toBe('A1')
    expect(travelerLeg(cities, attempts)).toBe('A2')
    expect(travelerLeg(cities, attempts, new Date('2026-11-19T10:00:00'))).toBe('A1')
  })

  it('recomputes the km of each day from the answers', () => {
    const day: StudyDay = { date: '2026-11-27', activeSeconds: 600, cardsReviewed: 3, newCards: 2, xp: 99, practiceAnswers: 4 }
    const at = (h: number) => new Date(`2026-11-27T${String(h).padStart(2, '0')}:00:00`)
    const review = (cardId: string, h: number) => ({ cardId, senseId: cardId, at: at(h) }) as ReviewEntry
    const cards = [{ id: 'a', source: 'route' }, { id: 'b', source: 'pack' }] as StudyCard[]
    const [result] = recomputeDays([day], [review('a', 9), review('a', 10), review('b', 11)], cards, [], cities, localDate)
    // a new (2) + a review (3) + pack card (1) + 4 practice answers (4)
    expect(result.xp).toBe(10)
  })
})
