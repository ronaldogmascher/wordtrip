import { describe, expect, it } from 'vitest'
import { normalizeCityName, routeDestination } from './homeCity.ts'

describe('starting city', () => {
  it('ignores accents, case and the state after the name', () => {
    expect(normalizeCityName('  São Paulo - SP ')).toBe('sao paulo')
    expect(normalizeCityName('sao paulo, sp')).toBe('sao paulo')
    expect(normalizeCityName('Foz do Iguaçu/PR')).toBe('foz do iguacu')
  })

  it('finds a destination of the trip, in any leg', () => {
    expect(routeDestination('são paulo')?.name).toBe('São Paulo')
    expect(routeDestination('Rio de Janeiro - RJ')?.name).toBe('Rio de Janeiro')
    expect(routeDestination('buenos aires')?.name).toBe('Buenos Aires')
  })

  it('lets any other city or a neighborhood through', () => {
    expect(routeDestination('Santo André')).toBeUndefined()
    expect(routeDestination('Mooca, São Paulo')).toBeUndefined()
    expect(routeDestination('')).toBeUndefined()
    expect(routeDestination('Sua cidade')).toBeUndefined()
  })
})
