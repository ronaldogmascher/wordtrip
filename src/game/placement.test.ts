import { describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { citiesA1 as cities, citiesA2 } from '../content/en/journey.ts'
import { currentPlacementLeg, PLACEMENT_ID, placementBonus, placementId, placementPerfectFuel, placementNextTry, placementState, skippedCards } from './placement.ts'

const now = new Date('2026-11-28T12:00:00Z')
const attempt = (passed: boolean) => ({ phaseId: PLACEMENT_ID, at: now, correct: passed ? 45 : 20, total: 50, passed })

describe('placement test', () => {
  it('gives five tries in total', () => {
    expect(placementState([])).toBe('open')
    expect(placementState([attempt(false)])).toBe('open')
    expect(placementState(Array(4).fill(attempt(false)))).toBe('open')
    expect(placementState(Array(5).fill(attempt(false)))).toBe('used-up')
    expect(placementState([attempt(false), attempt(true)])).toBe('passed')
  })
  it('spreads the tries out: right away, 1 day, 1 week, 1 month', () => {
    const h = 3600_000
    expect(placementNextTry([], now)).toEqual(now)
    expect(placementNextTry([attempt(false)], now)).toEqual(now)
    const two = [attempt(false), attempt(false)]
    expect(placementNextTry(two, now)!.getTime()).toBe(now.getTime() + 24 * h)
    expect(placementNextTry([...two, attempt(false)], now)!.getTime()).toBe(now.getTime() + 24 * 7 * h)
    expect(placementNextTry([...two, attempt(false), attempt(false)], now)!.getTime()).toBe(now.getTime() + 24 * 30 * h)
    const later = new Date(now.getTime() + 25 * h)
    expect(placementNextTry(two, later)).toEqual(later)
    expect(placementNextTry(Array(5).fill(attempt(false)), later)).toBeNull()
  })
  it('gives the km of the skipped leg for each step passed, and extra ⛽ for a perfect score', () => {
    expect(placementBonus([])).toBe(0)
    expect(placementBonus([attempt(false)])).toBe(0)
    expect(placementBonus([attempt(true)])).toBe(6000)
    const perfectA2 = { phaseId: placementId('A2'), at: now, correct: 50, total: 50, passed: true }
    expect(placementBonus([attempt(true), perfectA2])).toBe(6000 + 9000)
    expect(placementPerfectFuel([attempt(true), perfectA2])).toBe(900)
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
    expect(placementState(Array(5).fill(a1), placementId('A1'))).toBe('used-up')
    expect(placementState(Array(5).fill(a1), placementId('A2'))).toBe('open')
  })
})
