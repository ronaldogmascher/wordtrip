import { isStudyDay, type Purchase, type StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'

// "Descanso no hotel": days off earned with the streak. Every EARN_EVERY_DAYS days studied in a row
// earn one day (holding at most MAX_DAYS). A day not used within 6 months turns into ⛽. Days can be
// scheduled from tomorrow on, and a missed day with no spare tire left uses one by itself.
// Each day used is stored as a free purchase (`hotel-day`) with the date in `usedFor`, so it travels
// with the backup and the sync; what was earned is worked out again from the study history.

export const HOTEL = {
  id: 'hotel-day',
  icon: '🏨',
  name: 'Descanso no hotel',
  earnEveryDays: 28,
  maxDays: 7,
  expiresAfterDays: 182,
  fuelPerExpiredDay: 500,
}

const DAY = 86_400_000
const plusDays = (date: string, n: number) => {
  const [y, m, d] = date.split('-').map(Number)
  return localDate(new Date(y, m - 1, d + n))
}

export const hotelDates = (purchases: Purchase[]) =>
  new Set(purchases.filter((p) => p.itemId === HOTEL.id && p.usedFor).map((p) => p.usedFor as string))

export interface HotelLedger {
  /** Days off held now (scheduled ones already taken out). */
  balance: number
  /** Days that expired unused (each one became ⛽). */
  expired: number
  /** Study days in a row still needed for the next day off. */
  nextIn: number
}

/**
 * Replays the history: the streak earns days, scheduled or automatic days off spend the oldest
 * day held, and days older than 6 months expire. `covered` is every day kept by a spare tire or a
 * day off (they keep a run going without adding to it).
 */
export function hotelLedger(days: StudyDay[], purchases: Purchase[], covered: Set<string>, now: Date): HotelLedger {
  const today = localDate(now)
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  const first = [...studied].sort()[0]
  const uses = purchases.filter((p) => p.itemId === HOTEL.id).map((p) => localDate(p.at)).sort()
  const held: string[] = []
  let expired = 0
  let run = 0
  let u = 0
  const dropExpired = (date: string) => {
    while (held.length && plusDays(held[0], HOTEL.expiresAfterDays) < date) { held.shift(); expired++ }
  }
  const spendUntil = (date: string) => {
    for (; u < uses.length && uses[u] <= date; u++) { dropExpired(uses[u]); held.shift() }
  }
  for (let date = first ?? today; first && date <= today; date = plusDays(date, 1)) {
    if (studied.has(date)) {
      run++
      if (run % HOTEL.earnEveryDays === 0) { dropExpired(date); if (held.length < HOTEL.maxDays) held.push(date) }
    } else if (!covered.has(date) && date !== today) run = 0
    spendUntil(date)
  }
  spendUntil('9999-12-31')
  dropExpired(today)
  return { balance: held.length, expired, nextIn: HOTEL.earnEveryDays - (run % HOTEL.earnEveryDays) }
}

/** ⛽ from days off that expired unused. */
export const hotelFuel = (ledger: HotelLedger) => ledger.expired * HOTEL.fuelPerExpiredDay

/** `count` days in a row from `start` (both `YYYY-MM-DD`). */
export const hotelRange = (start: string, count: number) => Array.from({ length: count }, (_, i) => plusDays(start, i))

export type HotelCheck = 'ok' | 'none' | 'too-soon' | 'too-many' | 'taken'

/** Whether `count` days off from `start` can be scheduled now. */
export function checkHotel(start: string, count: number, balance: number, purchases: Purchase[], now: Date): HotelCheck {
  if (balance <= 0) return 'none'
  if (!start || start <= localDate(now)) return 'too-soon'
  if (count > balance) return 'too-many'
  const taken = hotelDates(purchases)
  if (hotelRange(start, count).some((d) => taken.has(d))) return 'taken'
  return 'ok'
}

/** Days off still ahead (after today), in order. */
export const upcomingHotel = (purchases: Purchase[], now: Date) => [...hotelDates(purchases)].filter((d) => d > localDate(now)).sort()

export const daysFrom = (date: string, now: Date) => Math.round((new Date(`${date}T12:00:00`).getTime() - now.getTime()) / DAY)
