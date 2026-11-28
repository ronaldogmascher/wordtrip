import type { City } from './types.ts'

// The country of each city on the route, for the small flags on the map.

export type Country = 'BR' | 'US' | 'UK' | 'AR' | 'CL' | 'BO' | 'PE' | 'EC' | 'CO' | 'PA' | 'CR' | 'GT' | 'MX' | 'CA'

/** Regions that are countries (or Canada); every other region is a Brazilian (A1) or US state. */
const REGION_COUNTRY: Record<string, Country> = {
  Argentina: 'AR', Chile: 'CL', Bolívia: 'BO', Peru: 'PE', Equador: 'EC', Colômbia: 'CO', Panamá: 'PA',
  'Costa Rica': 'CR', Guatemala: 'GT', México: 'MX', Canadá: 'CA',
}

export function countryOf(city: Pick<City, 'region' | 'cefr'>): Country {
  return REGION_COUNTRY[city.region] ?? (city.cefr === 'A1' ? 'BR' : 'US')
}
