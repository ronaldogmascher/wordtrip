import { cities } from '../content/index.ts'
import type { City } from '../content/types.ts'

// The starting point is the traveler's own city, so it can't be one of the trip's destinations
// (the route would pass through it twice). A neighborhood of that city is fine.

/** "São Paulo - SP", "sao paulo, sp" and "São Paulo/SP" all become "sao paulo". */
export function normalizeCityName(name: string): string {
  return name
    .split(/[-,/(]/)[0]
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/** The route city with this name (phase 1, the starting point itself, never counts). */
export function routeDestination(name: string, route: City[] = cities): City | undefined {
  const key = normalizeCityName(name)
  if (!key) return undefined
  return route.slice(1).find((c) => normalizeCityName(c.name) === key)
}
