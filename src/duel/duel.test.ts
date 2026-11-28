import { describe, expect, it } from 'vitest'
import { getSense, phases } from '../content/index.ts'
import type { StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { caravanInvite, challengeOf, challengeProgress, CHALLENGES, weekStart } from './caravan.ts'
import { decodeDuel, duelLink, DUEL_QUESTIONS, encodeDuel, makeDuelQuestions, outcomeOf, type Duel } from './duel.ts'

function seeded(seed = 7) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) / 2147483647)
}

const studied = new Set(phases[0].senses.slice(0, 30).map((s) => s.id))

describe('duel', () => {
  it('needs at least 10 studied words', () => {
    expect(makeDuelQuestions(new Set([phases[0].senses[0].id]), phases)).toBeNull()
  })

  it('asks 10 different studied words, each with 4 options including the answer', () => {
    const questions = makeDuelQuestions(studied, phases, seeded())!
    expect(questions).toHaveLength(DUEL_QUESTIONS)
    expect(new Set(questions.map((q) => q.senseId)).size).toBe(DUEL_QUESTIONS)
    for (const q of questions) {
      expect(studied.has(q.senseId)).toBe(true)
      const answer = getSense(q.senseId)!.examples[q.example].answer
      expect(q.options).toHaveLength(4)
      expect(q.options).toContain(answer)
      expect(new Set(q.options).size).toBe(4)
    }
  })

  it('survives the trip through a link, accents included', () => {
    const duel: Duel = { id: 'abc12345', from: 'João Ünïcode', score: 8, questions: makeDuelQuestions(studied, phases, seeded())! }
    const link = duelLink('https://example.com/wordtrip/', duel)
    expect(link).toMatch(/^https:\/\/example\.com\/wordtrip\/#\/duelo\?d=[A-Za-z0-9_-]+$/)
    expect(decodeDuel(encodeDuel(duel))).toEqual(duel)
  })

  it('rejects broken links', () => {
    expect(decodeDuel('not-a-duel')).toBeNull()
    expect(decodeDuel(encodeDuel({ id: 'x', from: 'A', score: 1, questions: [] }))).toBeNull()
  })

  it('compares scores', () => {
    expect(outcomeOf(8, 7)).toBe('win')
    expect(outcomeOf(6, 7)).toBe('loss')
    expect(outcomeOf(7, 7)).toBe('tie')
  })
})

describe('caravan', () => {
  const sunday = new Date(2026, 10, 29, 20)
  const day = (date: Date, xp: number): StudyDay => ({ date: localDate(date), activeSeconds: 600, cardsReviewed: 40, newCards: 5, xp })

  it('runs weeks from Monday to Sunday', () => {
    expect(localDate(weekStart(sunday))).toBe('2026-11-23')
    expect(localDate(weekStart(new Date(2026, 10, 23, 8)))).toBe('2026-11-23')
  })

  it('gives everybody the same challenge in a week, and a new one the next week', () => {
    expect(challengeOf(sunday)).toEqual(challengeOf(new Date(2026, 10, 23, 1)))
    expect(challengeOf(new Date(2026, 10, 30))).not.toEqual(challengeOf(sunday))
    expect(CHALLENGES).toContainEqual(challengeOf(sunday))
  })

  it('counts only this week toward the challenge', () => {
    const days = [day(new Date(2026, 10, 23), 500), day(new Date(2026, 10, 28), 700), day(new Date(2026, 10, 22), 9000)]
    expect(challengeProgress({ kind: 'km', goal: 1, text: '' }, days, sunday)).toBe(1200)
    expect(challengeProgress({ kind: 'days', goal: 1, text: '' }, days, sunday)).toBe(2)
    expect(challengeProgress({ kind: 'minutes', goal: 1, text: '' }, days, sunday)).toBe(20)
  })

  it('writes the invite with the app link', () => {
    expect(caravanInvite('https://example.com/wordtrip/', 'Ana')).toContain('https://example.com/wordtrip/')
  })
})
