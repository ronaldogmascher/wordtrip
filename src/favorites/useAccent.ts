import { useLiveQuery } from 'dexie-react-hooks'
import { getSettings, type Accent } from '../db/db.ts'

/** The accent chosen in Ajustes (US until the settings load). */
export function useAccent(): Accent {
  return useLiveQuery(async () => (await getSettings()).accent) ?? 'US'
}
