import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, type SchoolLesson } from '../db/db.ts'
import { makeYearExercise } from './exercises.ts'
import { addTrained, saveNumberBoss } from './store.ts'
import { FINAL_ROUND, finalOpen, finalQuestions, NUMBER_STAGES, numberBeaten, numberLessonId, numberStageOpen, numberTrained, stageQuestions } from './trail.ts'

const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
const beaten = (...ids: string[]): SchoolLesson[] => ids.map((id) => ({ id: numberLessonId(id), best: 8, total: 10, passedAt: new Date() }))

describe('numbers trail', () => {
  it('has seven stages that open one after the other, then the final boss', () => {
    expect(NUMBER_STAGES.map((s) => s.id)).toEqual(['to100', 'times', 'dates', 'prices', 'big', 'measures', 'math'])
    expect(numberStageOpen(0, [])).toBe(true)
    expect(numberStageOpen(1, [])).toBe(false)
    expect(numberStageOpen(1, beaten('to100'))).toBe(true)
    expect(numberStageOpen(2, beaten('to100'))).toBe(false)
    expect(finalOpen(beaten('to100', 'times', 'dates', 'prices', 'big', 'measures'))).toBe(false)
    expect(finalOpen(beaten(...NUMBER_STAGES.map((s) => s.id)))).toBe(true)
  })

  it('makes questions of the stage kind', () => {
    const rng = seeded(7)
    expect(stageQuestions(NUMBER_STAGES[1], 10, false, rng).every((q) => q.category === 'times')).toBe(true)
    expect(stageQuestions(NUMBER_STAGES[0], 30, false, rng).every((q) => q.category === 'numbers')).toBe(true)
    const final = finalQuestions(false, rng)
    expect(final).toHaveLength(FINAL_ROUND)
    expect(new Set(final.map((q) => q.category)).size).toBeGreaterThanOrEqual(5)
  })

  it('asks years in pairs', () => {
    const rng = seeded(3)
    for (let i = 0; i < 30; i++) {
      const q = makeYearExercise(false, rng)
      if (q.mode === 'type') expect(q.check!(q.answer)).toBe(true)
      else expect(q.options).toContain(q.answer)
    }
  })
})

describe('numbers trail store', () => {
  beforeEach(async () => { await db.schoolLessons.clear() })

  it('counts practice answers and keeps them when a boss is saved', async () => {
    await addTrained('to100', 10)
    expect(await addTrained('to100', 10)).toBe(20)
    expect(await saveNumberBoss('to100', 6, 10)).toBe(false)
    let lessons = await db.schoolLessons.toArray()
    expect(numberTrained('to100', lessons)).toBe(20)
    expect(numberBeaten('to100', lessons)).toBe(false)
    expect(await saveNumberBoss('to100', 7, 10)).toBe(true)
    expect(await saveNumberBoss('to100', 2, 10)).toBe(false)
    lessons = await db.schoolLessons.toArray()
    expect(numberBeaten('to100', lessons)).toBe(true)
    expect(lessons[0].best).toBe(7)
  })
})

describe('first numbers stage', () => {
  it('covers 0–100, the hundreds up to a thousand and the big names', async () => {
    const { makeFirstNumbersExercise } = await import('./exercises.ts')
    const { numberToWords } = await import('./words.ts')
    expect(numberToWords(1_000_000_000_000)).toBe('one trillion')
    const rng = seeded(11)
    const words = new Set(Array.from({ length: 300 }, () => makeFirstNumbersExercise(false, rng).words))
    expect(words.has('one trillion')).toBe(true)
    expect(words.has('seven hundred')).toBe(true)
  })
})
