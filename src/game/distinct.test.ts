import { describe, expect, it } from 'vitest'
import { distinct } from './distinct.ts'
import { NUMBER_STAGES, stageQuestions } from '../numbers/trail.ts'
import { exerciseKey } from '../numbers/exercises.ts'

describe('rounds without repeated questions', () => {
  it('skips items already drawn', () => {
    let n = 0
    expect(distinct(3, () => [1, 1, 2, 2, 3][n++], String)).toEqual([1, 2, 3])
  })

  it('never repeats a question in a numbers round', () => {
    for (const stage of NUMBER_STAGES) {
      for (let r = 0; r < 20; r++) {
        const keys = stageQuestions(stage, 10, false).map(exerciseKey)
        expect(new Set(keys).size).toBe(10)
      }
    }
  })
})
