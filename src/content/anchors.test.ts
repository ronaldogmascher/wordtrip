import { describe, expect, it } from 'vitest'
import { phases } from './index.ts'
import { SUGGESTED_ANCHORS } from './en/anchorsA1.ts'

describe('suggested anchors', () => {
  const a1 = phases.filter((p) => p.cefr === 'A1').flatMap((p) => p.senses)

  it('has one for every A1 word, and only for them', () => {
    expect(a1).toHaveLength(600)
    expect(a1.filter((s) => !SUGGESTED_ANCHORS[s.id]).map((s) => s.id)).toEqual([])
    expect(Object.keys(SUGGESTED_ANCHORS)).toHaveLength(600)
  })

  it('starts with the word and says what it sounds like', () => {
    const bad = a1.filter((s) => !SUGGESTED_ANCHORS[s.id].toLowerCase().startsWith(`${s.lemma.toLowerCase()} soa como "`))
    expect(bad.map((s) => s.id)).toEqual([])
  })
})
