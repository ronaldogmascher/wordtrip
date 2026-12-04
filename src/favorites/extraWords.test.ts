import { describe, expect, it } from 'vitest'
import type { PracticeAnswer, SchoolLesson } from '../db/db.ts'
import { allExtraWords, extraGroup, seenExtraWords } from './extraWords.ts'
import { searchSenses } from './favorites.ts'

const at = new Date()

describe('side-trail words', () => {
  it('have unique ids and a translation', () => {
    const words = allExtraWords()
    expect(new Set(words.map((w) => w.id)).size).toBe(words.length)
    expect(words.every((w) => w.translationPt)).toBe(true)
  })

  it('count as seen only after their trail was played', () => {
    expect(seenExtraWords([], [])).toEqual([])
    const colors: PracticeAnswer[] = [{ at, source: 'numbers', detail: 'free', km: 1 }]
    const found = searchSenses('verm', seenExtraWords([], colors))
    expect(found.map((w) => w.lemma)).toContain('red')
    expect(extraGroup(found[0].id)).toBe('🎨 Cores')
  })

  it('show a word met in two trails once', () => {
    const lessons: SchoolLesson[] = [{ id: 'colors', best: 1, total: 1 }]
    const colors: PracticeAnswer[] = [{ at, source: 'numbers', detail: 'free', km: 1 }]
    expect(seenExtraWords(lessons, colors).filter((w) => w.lemma === 'red')).toHaveLength(1)
  })

  it('bring the Direções words of the challenges trained', () => {
    const practice: PracticeAnswer[] = [{ at, source: 'directions', detail: 'words', km: 1 }]
    const seen = seenExtraWords([], practice)
    expect(seen.length).toBeGreaterThan(0)
    expect(seen.every((w) => extraGroup(w.id) === '🧭 Direções')).toBe(true)
  })
})
