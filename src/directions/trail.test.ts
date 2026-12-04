import { describe, expect, it } from 'vitest'
import { bossRound, BOSS_ROUTES, BOSS_WORDS, CHALLENGES, challengeOpen, routeRound, TOWN, wordRound } from './trail.ts'

describe('directions trail', () => {
  const first = CHALLENGES[0]
  it('has 30 different words and routes that end at a place of the map', () => {
    expect(first.words).toHaveLength(30)
    expect(new Set(first.words.map((w) => w.en)).size).toBe(30)
    expect(new Set(first.words.map((w) => w.pt)).size).toBe(30)
    for (const r of first.routes) expect(TOWN.some((p) => p.id === r.to), r.text).toBe(true)
    expect(new Set(TOWN.map((p) => p.id)).size).toBe(TOWN.length)
  })
  it('builds rounds with the right answer among four options', () => {
    for (const q of wordRound(first, 10)) {
      if (q.type !== 'word') throw new Error('word expected')
      expect(q.options).toHaveLength(4)
      expect(q.options).toContain(q.answer)
      expect(new Set(q.options).size).toBe(4)
    }
    expect(routeRound(first, 6)).toHaveLength(6)
    expect(bossRound(first)).toHaveLength(BOSS_WORDS + BOSS_ROUTES)
  })
  it('opens a challenge with the mini boss before it, never the map', () => {
    expect(challengeOpen(0, () => false)).toBe(true)
    // The next challenges are still being written.
    expect(challengeOpen(1, () => true)).toBe(false)
  })
})
