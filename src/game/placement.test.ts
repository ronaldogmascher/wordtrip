import { describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { citiesA1 as cities, citiesA2 } from '../content/en/journey.ts'
import { currentPlacementLeg, PLACEMENT_ID, placementId, placementNextTry, placementState, skippedCards } from './placement.ts'

const now = new Date('2026-11-28T12:00:00Z')
const attempt = (passed: boolean) => ({ phaseId: PLACEMENT_ID, at: now, correct: passed ? 45 : 20, total: 50, passed })

describe('placement test', () => {
  it('gives two tries in total', () => {
    expect(placementState([])).toBe('open')
    expect(placementState([attempt(false)])).toBe('open')
    expect(placementState([attempt(false), attempt(false)])).toBe('used-up')
    expect(placementState([attempt(false), attempt(true)])).toBe('passed')
  })
  it('opens the second try 24 hours after the first', () => {
    expect(placementNextTry([], now)).toEqual(now)
    const later = new Date(now.getTime() + 23 * 3600_000)
    expect(placementNextTry([attempt(false)], later)!.getTime()).toBe(now.getTime() + 24 * 3600_000)
    const dayAfter = new Date(now.getTime() + 25 * 3600_000)
    expect(placementNextTry([attempt(false)], dayAfter)).toEqual(dayAfter)
    expect(placementNextTry([attempt(false), attempt(false)], dayAfter)).toBeNull()
  })
  it('adds the unseen A1 words as known cards with spread-out reviews', () => {
    const cards = skippedCards(cities, phases, [], now, () => 0.5)
    expect(cards).toHaveLength(600)
    for (const c of cards.slice(0, 5)) {
      expect(c.source).toBe('side-trip')
      expect(c.fsrs.due.getTime()).toBeGreaterThan(now.getTime() + 13 * 86_400_000)
    }
  })
})

describe('placement steps', () => {
  const legs = { A1: cities, A2: citiesA2 }
  const beat = (phaseId: string) => ({ phaseId, at: now, correct: 40, total: 50, passed: true })
  it('starts with A1 and moves to A2 once the A1 border is behind', () => {
    expect(currentPlacementLeg(legs, [])).toBe('A1')
    expect(currentPlacementLeg(legs, [beat(cities[cities.length - 1].phaseId)])).toBe('A2')
    expect(currentPlacementLeg(legs, [beat(cities[cities.length - 1].phaseId), beat(citiesA2[citiesA2.length - 1].phaseId)])).toBeNull()
  })
  it('keeps the tries of each step apart', () => {
    const a1 = { phaseId: placementId('A1'), at: now, correct: 20, total: 50, passed: false }
    expect(placementState([a1, a1], placementId('A1'))).toBe('used-up')
    expect(placementState([a1, a1], placementId('A2'))).toBe('open')
  })
})
