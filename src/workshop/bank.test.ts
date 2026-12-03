import { createEmptyCard } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { ReviewEntry, StudyCard } from '../db/db.ts'
import { rivalChallenge } from './rival.ts'
import { fixedWords, pickWeakWords } from './workshop.ts'

const now = new Date('2026-12-02T12:00:00Z')
const day = (d: number) => new Date(now.getTime() - d * 86400000)
const card = (senseId: string, lapses: number): StudyCard => ({
  id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
  source: 'route', fsrs: { ...createEmptyCard(now), lapses, stability: 1 }, createdAt: now,
})
const review = (senseId: string, at: Date, correct: boolean) =>
  ({ cardId: `${senseId}#meaning`, senseId, at, mode: 'choice', selfScore: 0, finalScore: 0, correct, typo: false, usedTranslation: false }) as ReviewEntry

describe('Oficina words leaving and Zé Ferrugem bank', () => {
  it('takes a word out of the Oficina after two right reviews in a row since it went through it', () => {
    const cards = [card('get', 2), card('take', 2)]
    const workshops = [{ at: day(5), senseIds: ['get', 'take'] }]
    const reviews = [review('get', day(4), true), review('get', day(2), true), review('take', day(4), true), review('take', day(2), false), review('get', day(10), false)]
    expect([...fixedWords(cards, reviews, workshops)]).toEqual(['get'])
    expect(pickWeakWords(cards, reviews, now, 10, workshops)).toEqual(['take'])
    // One right answer is not enough yet.
    expect(fixedWords(cards, [review('get', day(4), true)], workshops).size).toBe(0)
    // A new Oficina session starts the count again.
    expect(fixedWords(cards, reviews, [...workshops, { at: day(1), senseIds: ['get'] }]).size).toBe(0)
  })

  it('counts words that went through the Oficina for the rival, even after they left', () => {
    const passed = Array.from({ length: 7 }, (_, i) => `old${i}`)
    const weakNow = [card('w1', 3), card('w2', 2), card('w3', 1)]
    const cards = [...passed.map((id) => card(id, 0)), ...weakNow]
    const c = rivalChallenge(cards, [], [], now, () => true, [{ at: day(30), senseIds: passed }])!
    expect(c.senseIds).toEqual([...passed, 'w1', 'w2', 'w3'])
    expect(rivalChallenge(cards, [], [], now, () => true, [{ at: day(30), senseIds: passed.slice(0, 6) }])).toBeNull()
  })
})
