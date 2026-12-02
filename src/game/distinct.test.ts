import { describe, expect, it } from 'vitest'
import { distinct } from './distinct.ts'
import { exerciseKey, makeSession } from '../numbers/exercises.ts'

describe('rounds without repeated questions', () => {
  it('skips items already drawn', () => {
    let n = 0
    expect(distinct(3, () => [1, 1, 2, 2, 3][n++], String)).toEqual([1, 2, 3])
  })

  it('never repeats a question in a free numbers practice', () => {
    for (let r = 0; r < 20; r++) {
      const keys = makeSession(['numbers', 'times', 'math'], 1, false, 10).map(exerciseKey)
      expect(new Set(keys).size).toBe(10)
    }
  })
})
