import { Rating } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { applyReview, newStudyCard } from './scheduler.ts'
import { matchesFilters, NO_FILTERS, parseRoundQuery, pickRound, roundQuery, routeCandidates, type RoundCandidate } from './customRound.ts'

const now = new Date('2026-12-06T10:00:00')

/** A route card answered once: right (yellow) or wrong (red). */
function answered(senseId: string, right: boolean, at = now) {
  return applyReview(newStudyCard(senseId, 'route', at), right ? Rating.Good : Rating.Again, right ? 8 : 0, right, at)
}

describe('Revisões: custom review rounds', () => {
  const a1 = phases.find((p) => p.cefr === 'A1')!.senses
  const a2 = phases.find((p) => p.cefr === 'A2')!.senses

  it('only takes route cards already answered, with their level and light', () => {
    const cards = [answered(a1[0].id, true), answered(a2[0].id, false), newStudyCard(a1[1].id, 'route', now), answered('ex:1', true)]
    const out = routeCandidates(cards)
    expect(out.map((c) => [c.sense.id, c.cefr, c.light])).toEqual([
      [a1[0].id, 'A1', 'learning'],
      [a2[0].id, 'A2', 'discovering'],
    ])
  })

  it('filters by level, light and theme; an empty filter lets everything pass', () => {
    const [yellowA1, redA2] = routeCandidates([answered(a1[0].id, true), answered(a2[0].id, false)])
    expect(matchesFilters(yellowA1, NO_FILTERS)).toBe(true)
    expect(matchesFilters(yellowA1, { ...NO_FILTERS, levels: ['A2'] })).toBe(false)
    expect(matchesFilters(redA2, { ...NO_FILTERS, levels: ['A2'], lights: ['discovering'] })).toBe(true)
    expect(matchesFilters(redA2, { ...NO_FILTERS, lights: ['learned'] })).toBe(false)
    expect(matchesFilters(yellowA1, { ...NO_FILTERS, topics: [yellowA1.sense.topics[0]] })).toBe(true)
  })

  it('picks at random, a different order each time', () => {
    const pool = routeCandidates(a1.slice(0, 30).map((s) => answered(s.id, true)))
    const first = pickRound(pool, 20, false, now).map((c) => c.sense.id)
    expect(first).toHaveLength(20)
    expect(new Set(first).size).toBe(20)
    const orders = new Set(Array.from({ length: 5 }, () => pickRound(pool, 20, false, now).map((c) => c.sense.id).join()))
    expect(orders.size).toBeGreaterThan(1)
  })

  it('with "weakest first", takes the cards most at risk of being forgotten, still shuffled', () => {
    const old = new Date('2026-09-01T10:00:00')
    const weak = a1.slice(0, 5).map((s) => answered(s.id, true, old))
    const fresh = a1.slice(5, 15).map((s) => answered(s.id, true, now))
    const pool: RoundCandidate[] = routeCandidates([...fresh, ...weak])
    const picked = pickRound(pool, 5, true, now).map((c) => c.sense.id).sort()
    expect(picked).toEqual(weak.map((c) => c.senseId).sort())
  })

  it('carries the choices through the URL', () => {
    const query = roundQuery({ levels: ['A1', 'A2'], lights: ['learned'], topics: ['food'] }, 30, true)
    expect(parseRoundQuery(new URLSearchParams(query))).toEqual({
      filters: { levels: ['A1', 'A2'], lights: ['learned'], topics: ['food'] }, size: 30, weakestFirst: true,
    })
    expect(parseRoundQuery(new URLSearchParams('tipo=custom'))).toEqual({ filters: NO_FILTERS, size: 20, weakestFirst: false })
  })
})
