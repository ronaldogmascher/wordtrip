import { describe, expect, it } from 'vitest'
import { realTries, testStats } from './testStats.ts'

const day = (n: number) => new Date(2026, 10, n, 12)

describe('test stats', () => {
  it('groups tries per test with best, average and evolution', () => {
    const stats = testStats([
      { phaseId: 'en:a1:01', at: day(1), correct: 10, total: 20, passed: false },
      { phaseId: 'en:a1:01', at: day(2), correct: 16, total: 20, passed: true },
      { phaseId: 'school:cnh', at: day(3), correct: 0, total: 30, passed: false, unfinished: true },
    ])
    expect(stats.map((s) => s.id)).toEqual(['school:cnh', 'en:a1:01'])
    expect(stats[1]).toMatchObject({ passed: true, best: 80, average: 65 })
    expect(stats[1].tries.map((t) => t.pct)).toEqual([50, 80])
    expect(stats[0].tries[0].unfinished).toBe(true)
  })
  it('leaves out the cities finished by a placement test', () => {
    const at = day(5)
    const attempts = [
      { phaseId: 'placement:A1', at, correct: 40, total: 50, passed: true },
      { phaseId: 'en:a1:01', at, correct: 40, total: 50, passed: true },
      { phaseId: 'en:a1:02', at: day(6), correct: 40, total: 50, passed: true, skipped: true },
    ]
    expect(realTries(attempts).map((a) => a.phaseId)).toEqual(['placement:A1'])
  })
})
