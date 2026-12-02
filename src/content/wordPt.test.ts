import { describe, expect, it } from 'vitest'
import { allSenses, packs } from './index.ts'
import { synonymPt } from './wordPt.ts'

describe('synonym translations', () => {
  it('has Portuguese for every synonym and antonym on a card', () => {
    const missing = [...allSenses(), ...packs.flatMap((p) => p.senses)]
      .flatMap((s) => [...s.synonyms, ...(s.antonym ? [s.antonym] : [])].map((w) => [w, s.pos] as const))
      .filter(([w, pos]) => !synonymPt(w, pos))
      .map(([w]) => w)
    expect([...new Set(missing)]).toEqual([])
  })

  it('picks the sense with the same part of speech', () => {
    expect(synonymPt('close', 'verb')).toBe('fechar')
    expect(synonymPt('fire', 'verb')).toBe('demitir')
  })
})
