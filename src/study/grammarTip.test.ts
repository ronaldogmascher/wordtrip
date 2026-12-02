import { describe, expect, it } from 'vitest'
import { grammarTip, letterDiff } from './grammarTip.ts'

describe('grammar tips', () => {
  it('teaches the form the sentence asked for', () => {
    expect(grammarTip('serve', 'serve', 'serves')?.title).toMatch(/3ª pessoa/)
    expect(grammarTip('go', 'goed', 'went')?.title).toBe('Passado irregular: go → went')
    expect(grammarTip('go', 'go', 'went')?.title).toBe('Passado irregular: go → went')
    expect(grammarTip('want', 'want', 'wanted')?.title).toBe('Passado → verbo + ed')
    expect(grammarTip('run', 'run', 'running')?.title).toMatch(/-ing/)
    expect(grammarTip('child', 'childs', 'children')?.title).toBe('Plural irregular: child → children')
    expect(grammarTip('serve', 'serves', 'serve')?.title).toBe('Aqui o verbo fica sem -s')
  })

  it('points to spelling, and says nothing for another word', () => {
    expect(grammarTip('water', 'watr', 'water')?.title).toBe('Atenção à ortografia')
    expect(grammarTip('water', 'juice', 'water')).toBeNull()
  })

  it('marks the missing letters', () => {
    expect(letterDiff('serve', 'serves').map((l) => (l.missing ? l.ch.toUpperCase() : l.ch)).join('')).toBe('serveS')
  })
})
