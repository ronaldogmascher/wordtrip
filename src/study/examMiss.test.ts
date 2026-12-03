import 'fake-indexeddb/auto'
import { Rating } from 'ts-fsrs'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../db/db.ts'
import { studyTime } from '../game/duration.ts'
import { markExamMisses } from './examMiss.ts'
import { applyReview, lightOf, newStudyCard } from './scheduler.ts'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('boss misses', () => {
  it('turn the caught words red and log them as mistakes', async () => {
    const start = new Date('2026-12-01T10:00:00')
    let card = newStudyCard('en-test-1', 'route', start)
    card = applyReview(card, Rating.Good, 8, true, start)
    card = applyReview(card, Rating.Good, 8, true, new Date('2026-12-02T10:00:00'))
    await db.cards.put(card)
    expect(lightOf(card.fsrs)).toBe('learning')
    const now = new Date('2026-12-03T10:00:00')
    await db.transaction('rw', [db.cards, db.reviews], () => markExamMisses(['en-test-1'], now))
    const after = await db.cards.get(card.id)
    expect(lightOf(after!.fsrs)).toBe('discovering')
    const reviews = await db.reviews.toArray()
    expect(reviews).toHaveLength(1)
    expect(reviews[0]).toMatchObject({ senseId: 'en-test-1', correct: false, exam: true })
  })
})

describe('study time', () => {
  it('shows minutes, then hours and minutes, then hours', () => {
    expect(studyTime(33)).toBe('33 min')
    expect(studyTime(125)).toBe('2h05min')
    expect(studyTime(73 * 60 + 20)).toBe('73 horas')
  })
})
