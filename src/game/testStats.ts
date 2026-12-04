import type { BossAttempt } from '../db/db.ts'

// Numbers for the "Provas" card of the Dashboard: every test taken (city and border bosses, pack
// mini-bosses, the CNH test and the placement tests), with tries, best and average score and the
// evolution of the scores. Pure functions, so they are easy to test.

export interface TestTry {
  at: Date
  /** Score from 0 to 100. */
  pct: number
  passed: boolean
  /** Left in the middle (counts as a loss). */
  unfinished: boolean
}

export interface TestStats {
  id: string
  /** Tries until the first pass (all of them while not passed yet). */
  tries: TestTry[]
  /** Tries taken after passing, to improve the score: kept apart so "how many to pass" stays true. */
  retakes: TestTry[]
  passed: boolean
  best: number
  average: number
  last: Date
}

const pctOf = (a: BossAttempt) => (a.total ? Math.round((a.correct / a.total) * 100) : 0)

/** Real tries only: cities finished by a placement test are not tries (older ones share its time). */
export function realTries(attempts: BossAttempt[]): BossAttempt[] {
  const placements = new Set(attempts.filter((a) => a.phaseId.startsWith('placement:')).map((a) => a.at.getTime()))
  return attempts.filter((a) => !a.skipped && (a.phaseId.startsWith('placement:') || !placements.has(a.at.getTime())))
}

/** One entry per test, the most recent first; each test's tries in the order they happened. */
export function testStats(attempts: BossAttempt[]): TestStats[] {
  const byTest = new Map<string, BossAttempt[]>()
  for (const a of realTries(attempts)) byTest.set(a.phaseId, [...(byTest.get(a.phaseId) ?? []), a])
  return [...byTest.entries()]
    .map(([id, list]) => {
      const sorted = [...list].sort((a, b) => a.at.getTime() - b.at.getTime())
      const all = sorted.map((a) => ({ at: a.at, pct: pctOf(a), passed: a.passed, unfinished: !!a.unfinished }))
      const firstPass = all.findIndex((t) => t.passed)
      const tries = firstPass < 0 ? all : all.slice(0, firstPass + 1)
      const retakes = firstPass < 0 ? [] : all.slice(firstPass + 1)
      return {
        id,
        tries,
        retakes,
        passed: firstPass >= 0,
        best: Math.max(...all.map((t) => t.pct)),
        average: Math.round(tries.reduce((sum, t) => sum + t.pct, 0) / tries.length),
        last: sorted[sorted.length - 1].at,
      }
    })
    .sort((a, b) => b.last.getTime() - a.last.getTime())
}

/** Best score (%) in one test, real tries only (finished or not); undefined if never taken. */
export function bestPct(testId: string, attempts: BossAttempt[]): number | undefined {
  const tries = realTries(attempts).filter((a) => a.phaseId === testId && a.total > 0)
  return tries.length ? Math.max(...tries.map(pctOf)) : undefined
}

/** The medal of a best score: 🥉 below 40%, 🥈 below the 70% that passes, 🥇 from 70% on. */
export function medalFor(pct: number): string {
  return pct >= 70 ? '🥇' : pct >= 40 ? '🥈' : '🥉'
}
