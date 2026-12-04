import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { db } from '../db/db.ts'
import type { Sense } from '../content/types.ts'
import { byTopic, pickRound, plain, searchSenses, toggleFavorite } from './favorites.ts'

const s = (id: string, lemma: string, translationPt: string, topics: Sense['topics'] = []): Sense =>
  ({ id, lemma, translationPt, topics, pos: 'noun', definition: '', examples: [{ text: '____', answer: lemma }] }) as unknown as Sense

const grill = s('g', 'grill', 'grelhar', ['food'])
const coffee = s('c', 'coffee', 'café', ['food'])
const green = s('gr', 'green', 'verde')
const go = s('go', 'go', 'ir', ['actions'])

describe('favorites', () => {
  it('drops accents and case', () => expect(plain(' Café ')).toBe('cafe'))

  it('finds English words first, then Portuguese ones, by the start of a word', () => {
    expect(searchSenses('gr', [go, green, grill, coffee]).map((x) => x.lemma)).toEqual(['green', 'grill'])
    expect(searchSenses('cafe', [grill, coffee]).map((x) => x.lemma)).toEqual(['coffee'])
    expect(searchSenses('g', [grill, coffee, green, go]).map((x) => x.lemma)).toEqual(['go', 'green', 'grill'])
    expect(searchSenses('ver', [grill, green]).map((x) => x.lemma)).toEqual(['green'])
    expect(searchSenses('  ', [grill])).toEqual([])
  })

  it('groups by theme in alphabetical order, words without a theme last', () => {
    const groups = byTopic([grill, coffee, green, go], { food: 'comida', actions: 'ações do dia a dia' } as never)
    expect(groups.map((g) => g.name)).toEqual(['ações do dia a dia', 'comida', 'Outras'])
    expect(groups[1].senses.map((x) => x.lemma)).toEqual(['coffee', 'grill'])
  })

  it('picks a round without repeats', () => {
    const round = pickRound([grill, coffee, green, go], 3)
    expect(round).toHaveLength(3)
    expect(new Set(round).size).toBe(3)
  })

  it('stars and unstars', async () => {
    await toggleFavorite('g')
    expect(await db.favorites.get('g')).toBeTruthy()
    await toggleFavorite('g')
    expect(await db.favorites.get('g')).toBeUndefined()
  })
})
