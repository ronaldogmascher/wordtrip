import type { Purchase } from '../db/db.ts'
import { localDate } from '../study/session.ts'

// "Parada para acampar": planned days off. A traveler who keeps a 30-day streak earns 7 days per
// semester, scheduled at least one day ahead; those days keep the streak like a spare tire does.
// Each day off is stored as a free purchase (`camp-stop`) with the date in `usedFor`, so it travels
// with the backup and the sync like the spare tires.

export const CAMP_STOP = { id: 'camp-stop', icon: '⛺', name: 'Parada para acampar', daysPerSemester: 7, unlockStreak: 30 }

/** `2026-1` (January to June) or `2026-2` (July to December). */
export const semesterOf = (date: string) => `${date.slice(0, 4)}-${Number(date.slice(5, 7)) <= 6 ? 1 : 2}`

export const campDates = (purchases: Purchase[]) =>
  new Set(purchases.filter((p) => p.itemId === CAMP_STOP.id && p.usedFor).map((p) => p.usedFor as string))

/** Days off still free in the semester of `date`. */
export function campDaysLeft(purchases: Purchase[], date: string) {
  const semester = semesterOf(date)
  const used = [...campDates(purchases)].filter((d) => semesterOf(d) === semester).length
  return Math.max(0, CAMP_STOP.daysPerSemester - used)
}

/** `count` days in a row from `start` (both `YYYY-MM-DD`). */
export function campRange(start: string, count: number): string[] {
  const [y, m, d] = start.split('-').map(Number)
  return Array.from({ length: count }, (_, i) => localDate(new Date(y, m - 1, d + i)))
}

export type CampCheck = 'ok' | 'locked' | 'too-soon' | 'too-many' | 'taken'

/** Whether `count` days off from `start` can be scheduled now. */
export function checkCamp(start: string, count: number, streakNow: number, purchases: Purchase[], now: Date): CampCheck {
  if (streakNow < CAMP_STOP.unlockStreak) return 'locked'
  if (!start || start <= localDate(now)) return 'too-soon'
  const dates = campRange(start, count)
  const taken = campDates(purchases)
  if (dates.some((d) => taken.has(d))) return 'taken'
  const bySemester = new Map<string, number>()
  for (const d of dates) bySemester.set(semesterOf(d), (bySemester.get(semesterOf(d)) ?? 0) + 1)
  for (const [semester, n] of bySemester) if (n > campDaysLeft(purchases, `${semester.slice(0, 4)}-${semester.endsWith('1') ? '01' : '07'}-01`)) return 'too-many'
  return 'ok'
}

/** Days off still ahead (after today), in order. */
export const upcomingCamp = (purchases: Purchase[], now: Date) =>
  [...campDates(purchases)].filter((d) => d > localDate(now)).sort()
