import { describe, expect, it } from 'vitest'
import { errorKind, errorPatterns, type ExamMistake } from './errorKind.ts'

describe('error kinds', () => {
  it('names the grammar slip behind a wrong form', () => {
    expect(errorKind('work', 'work', 'works')).toBe('third-person')
    expect(errorKind('work', 'works', 'work')).toBe('extra-s')
    expect(errorKind('walk', 'walk', 'walked')).toBe('past')
    expect(errorKind('go', 'goed', 'went')).toBe('irregular-past')
    expect(errorKind('go', 'go', 'going')).toBe('ing')
    expect(errorKind('city', 'city', 'cities')).toBe('plural')
    expect(errorKind('city', 'cities', 'city')).toBe('singular')
  })
  it('tells a spelling slip from another word', () => {
    expect(errorKind('beach', 'beech', 'beach')).toBe('spelling')
    expect(errorKind('beach', 'river', 'beach')).toBe('word')
  })
})

describe('error patterns', () => {
  const m = (kind: ExamMistake['kind'], expected: string): ExamMistake => ({ senseId: expected, expected, typed: '', kind })
  it('groups the mistakes by kind with their share, most common first', () => {
    const patterns = errorPatterns([m('third-person', 'works'), m('third-person', 'goes'), m('third-person', 'works'), m('irregular-past', 'went')])
    expect(patterns[0]).toMatchObject({ kind: 'third-person', count: 3, share: 75, words: ['works', 'goes'] })
    expect(patterns[1]).toMatchObject({ kind: 'irregular-past', count: 1, share: 25 })
  })
})
