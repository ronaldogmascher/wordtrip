import { describe, expect, it } from 'vitest'
import { getSense } from '../content/index.ts'
import { checkDictation, dictationScore, dictationSentences, pickDictations, words } from './dictation.ts'

describe('dictation', () => {
  it('compares words without case, punctuation or curly apostrophes', () => {
    expect(words('Don’t touch that frog. It’s poisonous!')).toEqual(["don't", 'touch', 'that', 'frog', "it's", 'poisonous'])
    const c = checkDictation("don't touch that frog its poisonous", 'Don’t touch that frog. It’s poisonous!')
    expect(c.words.map((w) => w.status)).toEqual(['ok', 'ok', 'ok', 'ok', 'typo', 'ok'])
    expect(c.accuracy).toBe(1)
  })

  it('marks wrong, missing and extra words', () => {
    const c = checkDictation('the forest is very so dense', 'The forest is so dense.')
    expect(c.words.map((w) => w.status)).toEqual(['ok', 'ok', 'ok', 'extra', 'ok', 'ok'])
    expect(c.right).toBe(5)
    expect(c.total).toBe(6)
    const m = checkDictation('the forest dance', 'The forest is so dense.')
    expect(m.words.map((w) => w.status)).toEqual(['ok', 'ok', 'missing', 'missing', 'wrong'])
    expect(checkDictation('', 'The forest is so dense.').right).toBe(0)
    expect(dictationScore(checkDictation('a b c d e', 'The forest is so dense.'))).toBe(0)
  })

  it('keeps the sentence words as written, for showing the answer', () => {
    const c = checkDictation('walk quietly', 'Walk quietly, or the birds will fly away.')
    expect(c.words.filter((w) => w.status === 'missing').map((w) => w.expected)).toEqual(['or', 'the', 'birds', 'will', 'fly', 'away.'])
  })

  it('uses full example sentences, without quotes, digits or very short ones', () => {
    const quiet = getSense('en:quietly:adv:1')!
    expect(dictationSentences(quiet).map((d) => d.text)).toContain('Walk quietly, or the birds will fly away.')
    // Its first sentence has digits ("42 years"), so only the extra ones are used.
    const erupt = getSense('en:erupt:v:1')!
    const texts = dictationSentences(erupt).map((d) => d.text)
    expect(texts.length).toBeGreaterThan(0)
    expect(texts.some((t) => /\d/.test(t))).toBe(false)
  })

  it('picks the words seen longest ago first, one sentence each', () => {
    const senses = new Map(['en:quietly:adv:1', 'en:dense:adj:1', 'en:erupt:v:1'].map((id) => [id, getSense(id)!]))
    const picked = pickDictations([
      { senseId: 'en:dense:adj:1', lastSeen: new Date('2026-11-20') },
      { senseId: 'en:erupt:v:1', lastSeen: new Date('2026-10-01') },
      { senseId: 'en:quietly:adv:1', lastSeen: new Date('2026-11-01') },
    ], senses, 5, () => 0.5)
    expect(picked.map((p) => p.senseId)).toEqual(['en:erupt:v:1', 'en:quietly:adv:1', 'en:dense:adj:1'])
  })

  it('follows the trip: most of the round comes from the last cities reached', () => {
    const ids = ['en:quietly:adv:1', 'en:dense:adj:1']
    const senses = new Map(ids.map((id) => [id, getSense(id)!]))
    const studied = [
      { senseId: 'en:quietly:adv:1', lastSeen: new Date('2026-10-01') },
      { senseId: 'en:dense:adj:1', lastSeen: new Date('2026-11-20') },
    ]
    // Without `recent` the older word comes first; with it, the recent one leads the round.
    expect(pickDictations(studied, senses, 1, () => 0.5).map((p) => p.senseId)).toEqual(['en:quietly:adv:1'])
    expect(pickDictations(studied, senses, 2, () => 0.5, new Set(['en:dense:adj:1'])).map((p) => p.senseId))
      .toEqual(['en:dense:adj:1', 'en:quietly:adv:1'])
  })
})

describe('dictation check shows what was typed', () => {
  it('keeps the typed words as typed, next to the right ones', () => {
    const check = checkDictation('Take a bottle of water wit You', 'Take a bottle of water with you.')
    const wit = check.words.find((w) => w.expected === 'with')!
    expect(wit).toMatchObject({ typed: 'wit', status: 'typo' })
    expect(check.words.at(-1)).toMatchObject({ typed: 'You', expected: 'you.', status: 'ok' })
  })
})
