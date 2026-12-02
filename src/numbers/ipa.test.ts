import { describe, expect, it } from 'vitest'
import { CATEGORIES, makeExercise, makeFirstNumbersExercise, makeYearExercise } from './exercises.ts'
import { phraseIpa } from './ipa.ts'

describe('numbers IPA', () => {
  it('has the pronunciation of every answer the trail can give', () => {
    let seed = 1
    const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < 400; i++) {
      for (const c of CATEGORIES) for (const level of [1, 2, 3] as const) for (const uk of [false, true]) {
        const e = makeExercise(c.id, level, uk, rng)
        expect(phraseIpa(e.words, uk ? 'UK' : 'US'), e.words).not.toBeNull()
      }
      expect(phraseIpa(makeFirstNumbersExercise(false, rng).words, 'US')).not.toBeNull()
      expect(phraseIpa(makeYearExercise(true, rng).words, 'UK')).not.toBeNull()
    }
  })

  it('reads ordinals and times with their commas', () => {
    expect(phraseIpa('twenty-first', 'US')).toBe('ˈtwɛnti fɝːst')
    expect(phraseIpa('six thirty-five, or twenty-five to seven', 'UK')).toBe('sɪks ˈθɜːti faɪv, ɔː ˈtwɛnti faɪv tə ˈsɛvən')
    expect(phraseIpa('noon, or midday, or twelve p.m.', 'US')).toBe('nuːn, ɔːr ˌmɪdˈdeɪ, ɔːr twɛlv ˌpiːˈɛm')
  })
})
