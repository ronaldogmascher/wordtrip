import { describe, expect, it } from 'vitest'
import { slotFor } from './recorder.ts'

describe('voice recordings', () => {
  it('keeps the first recording and replaces the latest', () => {
    expect(slotFor([])).toBe('first')
    expect(slotFor([{ slot: 'first' }])).toBe('latest')
    expect(slotFor([{ slot: 'first' }, { slot: 'latest' }])).toBe('latest')
    // If the first one was deleted, the next recording becomes the new first.
    expect(slotFor([{ slot: 'latest' }])).toBe('first')
  })
})
