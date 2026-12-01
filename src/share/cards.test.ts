import { describe, expect, it } from 'vitest'
import { achievementCard, APP_URL, postcardCard, weeklyCard } from './cards.ts'

describe('share cards', () => {
  it('builds a postcard with the boss and a link to the app', () => {
    const card = postcardCard({ name: 'Buenos Aires', icon: '💃', landmark: 'Tango em San Telmo', number: 13 }, 'Don Carlitos', 'Montevidéu')
    expect(card.title).toBe('Partindo de Buenos Aires rumo a Montevidéu!')
    expect(postcardCard({ name: 'Nova York', icon: '🗽', landmark: 'Times Square', number: 80 }).title).toBe('Cheguei em Nova York!')
    expect(card.lines).toContain('Venci o chefão: Don Carlitos ⚔️')
    expect(card.text).toContain(APP_URL)
    expect(card.file).toBe('wordtrip-buenos-aires')
  })

  it('builds the weekly summary with four numbers', () => {
    const card = weeklyCard({ city: 'Lima', minutes: 95, answers: 300, streak: 1, learned: 40, km: 2100 })
    expect(card.stats).toHaveLength(4)
    expect(card.stats?.[1].label).toBe('dia seguido')
    expect(card.text).toContain('2100 km')
  })

  it('has a card for every achievement', () => {
    expect(achievementCard('license').title).toContain('CNH')
    expect(achievementCard('sharp-ear').title).toContain('Ouvido afiado')
    expect(achievementCard('leg', 'América do Sul').file).toBe('wordtrip-trecho-america-do-sul')
  })
})
