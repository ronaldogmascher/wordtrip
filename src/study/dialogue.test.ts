import { describe, expect, it } from 'vitest'
import type { DialogueTurn } from '../content/types.ts'
import { checkTurn, filled, isTyped, rightCount, turnOptions } from './dialogue.ts'

const gap: DialogueTurn = { speaker: 'you', text: 'It’s important to ____ the forest.', answer: 'preserve', accepted: ['protect'], wrong: ['preserved', 'preserving', 'preservation'], pt: '' }
const line: DialogueTurn = { speaker: 'you', text: 'Count me in!', wrong: ['Count with me!', 'Count me on!', 'Count on me in!'], pt: '' }

describe('dialogue turns', () => {
  it('types only blanks, once the card is on typing, and never open blanks', () => {
    expect(isTyped(gap, false)).toBe(false)
    expect(isTyped(gap, true)).toBe(true)
    expect(isTyped({ ...gap, choiceOnly: true }, true)).toBe(false)
    expect(isTyped(line, true)).toBe(false)
  })

  it('accepts every word that fits when typing, spelled exactly', () => {
    expect(checkTurn(gap, 'protect', true)).toBe('correct')
    expect(checkTurn(gap, 'preserv', true)).toBe('wrong')
    expect(checkTurn(gap, 'destroy', true)).toBe('wrong')
  })

  it('checks choices exactly', () => {
    expect(checkTurn(gap, 'preserve', false)).toBe('correct')
    expect(checkTurn(gap, 'preserved', false)).toBe('wrong')
    expect(checkTurn(line, 'Count me in!', false)).toBe('correct')
    expect(checkTurn(line, 'Count me on!', false)).toBe('wrong')
  })

  it('offers the right option among the wrong ones', () => {
    expect(turnOptions(gap).sort()).toEqual(['preservation', 'preserve', 'preserved', 'preserving'])
    expect(turnOptions(line)).toContain('Count me in!')
    expect(filled(gap)).toBe('It’s important to preserve the forest.')
  })

  it('counts typos as right', () => {
    expect(rightCount([{ turn: 1, given: 'a', check: 'typo' }, { turn: 3, given: 'b', check: 'wrong' }])).toBe(1)
  })
})
