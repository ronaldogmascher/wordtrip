import { createEmptyCard, State } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { citiesA1 as cities } from '../content/en/journey.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { bossPool, hasPassed, isBorder, makeBossQuestions, nextTryAt, passMark, questionCount, upgradesEarned } from './boss.ts'
import { unlockedPhaseIds } from './progress.ts'

const now = new Date('2026-11-28T12:00:00Z')
const card = (senseId: string): StudyCard => ({
  id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
  source: 'route', fsrs: { ...createEmptyCard(now), state: State.Review, scheduled_days: 3 }, createdAt: now,
})
const attempt = (phaseId: string, passed: boolean, at = now): BossAttempt => ({ phaseId, at, correct: passed ? 18 : 10, total: 20, passed })

describe('boss rules', () => {
  it('the border is the last city of the leg and asks 50 questions', () => {
    expect(isBorder(cities[11], cities)).toBe(true)
    expect(questionCount(cities[11], cities)).toBe(50)
    expect(questionCount(cities[0], cities)).toBe(20)
  })
  it('needs 70% to win', () => {
    expect(passMark(20)).toBe(14)
    expect(hasPassed(14, 20)).toBe(true)
    expect(hasPassed(13, 20)).toBe(false)
    expect(passMark(50)).toBe(35)
    expect(passMark(10)).toBe(7)
    expect(passMark(8)).toBe(6)
  })
  it('asks only words already studied; the border asks the whole leg', () => {
    const cards = [phases[0].senses[0], phases[0].senses[1], phases[3].senses[0]].map((s) => card(s.id))
    expect(bossPool(cities[0], cities, phases, cards).map((s) => s.id)).toEqual([phases[0].senses[0].id, phases[0].senses[1].id])
    expect(bossPool(cities[11], cities, phases, cards)).toHaveLength(3)
  })
  it('makes different words, each with a sentence that has a blank', () => {
    const qs = makeBossQuestions(phases[0].senses, 20, () => 0.42)
    expect(qs).toHaveLength(20)
    expect(new Set(qs.map((q) => q.sense.id)).size).toBe(20)
    for (const q of qs) expect(q.sentence).toContain('____')
  })
  it('allows a second try right away, then waits 24 h, and closes once beaten', () => {
    expect(nextTryAt('en:a1:01', [], now)).toEqual(now)
    const lost = new Date(now.getTime() - 3600_000)
    expect(nextTryAt('en:a1:01', [attempt('en:a1:01', false, lost)], now)).toEqual(now)
    const twice = [attempt('en:a1:01', false, new Date(lost.getTime() - 600_000)), attempt('en:a1:01', false, lost)]
    expect(nextTryAt('en:a1:01', twice, now)).toEqual(new Date(lost.getTime() + 24 * 3600_000))
    expect(nextTryAt('en:a1:01', [...twice, attempt('en:a1:01', false, now)], now)).toEqual(now)
    expect(nextTryAt('en:a1:01', [attempt('en:a1:01', false, new Date('2026-11-20'))], now)).toEqual(now)
    expect(nextTryAt('en:a1:01', [attempt('en:a1:01', true)], now)).toBeNull()
  })
  it('gives a motorhome upgrade per border crossed', () => {
    expect(upgradesEarned([cities], [attempt('en:a1:01', true)])).toHaveLength(0)
    expect(upgradesEarned([cities], [attempt('en:a1:12', true)])).toHaveLength(1)
  })
})

describe('unlockedPhaseIds', () => {
  it('opens cities up to the first boss not beaten', () => {
    expect([...unlockedPhaseIds(cities, [])]).toEqual(['en:a1:01'])
    expect([...unlockedPhaseIds(cities, [attempt('en:a1:01', true), attempt('en:a1:02', false)])]).toEqual(['en:a1:01', 'en:a1:02'])
  })
})

describe('conversation boss', () => {
  it('finds the city words behind the missed lines', async () => {
    const { sensesForMissedLines } = await import('./boss.ts')
    const { phases } = await import('../content/index.ts')
    const costaRica = phases.find((p) => p.id === 'en:b1:01')!
    const missed = costaRica.bossTalks![0].turns.filter((t) => t.answer === 'lava' || t.answer === 'preserves' || (t.speaker === 'you' && !t.answer))
    expect(sensesForMissedLines(costaRica, missed).map((s) => s.lemma).sort()).toEqual(['lava', 'preserve'])
  })
})

describe('conversation boss variants', () => {
  it('turns blanks of words not studied yet into choices', async () => {
    const { choiceForUnstudied, pickBossTalk } = await import('./boss.ts')
    const costaRica = phases.find((p) => p.id === 'en:b1:01')!
    const talk = pickBossTalk(costaRica, () => 0)!
    const lava = costaRica.senses.find((s) => s.lemma === 'lava')!
    const none = choiceForUnstudied(costaRica, talk, new Set())
    const known = choiceForUnstudied(costaRica, talk, new Set([lava.id]))
    expect(none.turns.find((t) => t.answer === 'lava')?.choiceOnly).toBe(true)
    expect(known.turns.find((t) => t.answer === 'lava')?.choiceOnly).toBeFalsy()
    expect(pickBossTalk(costaRica, () => 0.99)).toBe(costaRica.bossTalks!.at(-1))
  })
})
