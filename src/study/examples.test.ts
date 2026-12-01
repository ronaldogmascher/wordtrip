import { describe, expect, it } from 'vitest'
import { formSlot, inSlot, nextSeen, pickExample } from './examples.ts'

describe('example rotation', () => {
  it('shows every sentence once before repeating, never the last one twice in a row', () => {
    let seen: number[] = []
    const shown: number[] = []
    for (let i = 0; i < 3; i++) {
      const idx = pickExample(3, seen)
      shown.push(idx)
      seen = nextSeen(3, seen, idx)
    }
    expect([...shown].sort()).toEqual([0, 1, 2])
    const fourth = pickExample(3, seen)
    expect(fourth).not.toBe(shown[2])
    expect(nextSeen(3, seen, fourth)).toEqual([fourth])
  })
  it('a single sentence is always index 0', () => {
    expect(pickExample(1, [0])).toBe(0)
  })
})

describe('wrong options in the same form', () => {
  it('detects the form of the answer and applies it to other words', () => {
    expect(formSlot('want', 'wants')).toBe('thirdPerson')
    expect(inSlot('make', 'thirdPerson')).toBe('makes')
    expect(formSlot('go', 'went')).toBe('past')
    expect(inSlot('take', 'past')).toBe('took')
    expect(formSlot('dog', 'dogs')).toBe('plural')
    expect(inSlot('city', 'plural')).toBe('cities')
    expect(formSlot('want', 'want')).toBeNull()
  })
})

describe('sayAs', () => {
  it('respells heteronyms only when the IPA asks for the other sound', async () => {
    const { sayAs } = await import('./speech.ts')
    expect(sayAs('live', 'lɪv')).toBe('liv')
    expect(sayAs('live', 'laɪv')).toBe('live')
    expect(sayAs('read', 'red')).toBe('red')
    expect(sayAs('read', 'riːd')).toBe('read')
    expect(sayAs('read')).toBe('read')
  })
})
