import { describe, expect, it } from 'vitest'
import { words } from './dictation.ts'
import { dictationPacks, masteredCount, packRound, sentenceId } from './packs.ts'

describe('dictation packs', () => {
  it('have 20 sentences each, without digits or quotes, and unique ids', () => {
    expect(new Set(dictationPacks.map((p) => p.id)).size).toBe(dictationPacks.length)
    for (const p of dictationPacks) {
      expect(p.sentences, p.id).toHaveLength(20)
      for (const s of p.sentences) {
        expect(s.text, p.id).not.toMatch(/[0-9“”"]/)
        expect(words(s.text).length, s.text).toBeGreaterThanOrEqual(4)
        expect(s.pt.length, s.text).toBeGreaterThan(5)
      }
    }
  })

  it('brings the sentences not mastered first', () => {
    const p = dictationPacks[0]
    const best = new Map(p.sentences.map((_, i) => [sentenceId(p, i), 1]))
    best.set(sentenceId(p, 4), 0.5)
    best.delete(sentenceId(p, 7))
    expect(packRound(p, best, 2, () => 0.5).map((i) => i.senseId)).toEqual([sentenceId(p, 7), sentenceId(p, 4)])
    expect(masteredCount(p, best)).toBe(18)
  })
})
