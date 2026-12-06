import { describe, expect, it } from 'vitest'
import { normalize, plain, searchManual, type ManualEntry } from './search.ts'
import { manualEntries } from './topics.ts'

const entries: ManualEntry[] = [
  { id: 'a', path: ['A viagem', 'Chefões'], text: 'O chefão aparece com 80%.\nVencendo, a próxima cidade abre.' },
  { id: 'b', path: ['Autoescola', 'IPA'], text: 'Com 80% dos sons, aparece o chefão do desafio.' },
  { id: 'c', path: ['Ajustes', 'Tema'], text: 'Claro ou escuro.' },
]

describe('manual search', () => {
  it('ignores accents and case', () => {
    expect(normalize('Chefão REVISÃO')).toBe('chefao revisao')
    expect(searchManual(entries, 'CHEFAO').map((h) => h.id)).toEqual(['a', 'b'])
  })

  it('needs every word of the query, in any order', () => {
    expect(searchManual(entries, 'cidade chefão').map((h) => h.id)).toEqual(['a'])
  })

  it('returns nothing for a query that is too short or has no match', () => {
    expect(searchManual(entries, 'c')).toEqual([])
    expect(searchManual(entries, 'pizza')).toEqual([])
  })

  it('shows the line that holds the word', () => {
    expect(searchManual(entries, 'próxima')[0].snippet).toBe('Vencendo, a próxima cidade abre.')
  })

  it('drops bold marks', () => {
    expect(plain('**Já sei:** pula')).toBe('Já sei: pula')
  })

  it('finds topics in the real manual, with unique ids', () => {
    const all = manualEntries()
    expect(new Set(all.map((e) => e.id)).size).toBe(all.length)
    const paths = searchManual(all, 'chefão').map((h) => h.path.join(' › '))
    expect(paths).toContain('🗺️ A viagem › ⚔️ Chefões das cidades')
    expect(searchManual(all, 'velocidade da fala').some((h) => h.path[0] === '⚙️ Ajustes')).toBe(true)
  })
})
