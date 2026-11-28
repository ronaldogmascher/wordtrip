import { describe, expect, it } from 'vitest'
import { VERB_FORMS } from './en/verbForms.ts'
import { allSenses } from './index.ts'
import { formIpa, ipaOf } from './pronounce.ts'

describe('pronunciation of related words', () => {
  it('has IPA for every form of every verb in the content', () => {
    const verbs = new Set(allSenses().filter((s) => s.pos === 'verb' && s.ipaUS).map((s) => s.lemma))
    for (const lemma of Object.keys(VERB_FORMS).filter((l) => verbs.has(l))) {
      for (const key of ['thirdPerson', 'past', 'pastParticiple', 'ing'] as const) {
        expect(formIpa(lemma, key, 'US'), `${lemma} ${key}`).toBeTruthy()
        expect(formIpa(lemma, key, 'UK'), `${lemma} ${key}`).toBeTruthy()
      }
    }
  })

  it('has IPA for every synonym and antonym', () => {
    for (const s of allSenses()) {
      for (const w of [...s.synonyms, ...(s.antonym ? [s.antonym] : [])]) expect(ipaOf(w, 'US'), w).toBeTruthy()
    }
  })

  it('derives regular forms from the lemma and keeps irregular ones', () => {
    expect(formIpa('want', 'past', 'US')).toBe('wɑːntɪd')
    expect(formIpa('read', 'past', 'UK')).toBe('red')
    expect(formIpa('go', 'past', 'US')).toBe('went')
  })
})
