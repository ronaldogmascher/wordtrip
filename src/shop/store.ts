import type { Pack } from '../content/types.ts'
import { DICTATION_PACK_PRICE, type DictationPack } from '../dictation/packs.ts'
import { db, type Purchase } from '../db/db.ts'
import { placementBonus } from '../game/placement.ts'
import { streak } from '../game/stats.ts'
import { CAMP_STOP, campRange, checkCamp, type CampCheck } from '../game/vacation.ts'
import { localDate } from '../study/session.ts'
import { coveredDates, daysToCover, fuelLeft, ownsPack, packPrice, SPARE_TIRE, sparesLeft } from '../game/shop.ts'

// The shop's writes to the database: buying with ⛽ and using spare tires.

export type BuyResult = 'ok' | 'no-fuel' | 'owned' | 'full'

async function buy(itemId: string, price: number, allowed: (purchases: Purchase[]) => BuyResult, free = false): Promise<BuyResult> {
  // Developer mode takes items for free, to test the packs.
  const cost = free ? 0 : price
  return db.transaction('rw', db.purchases, db.days, db.bossAttempts, async () => {
    const [purchases, days, attempts] = await Promise.all([db.purchases.toArray(), db.days.toArray(), db.bossAttempts.toArray()])
    const check = allowed(purchases)
    if (check !== 'ok') return check
    if (fuelLeft(days, purchases, placementBonus(attempts)) < cost) return 'no-fuel'
    await db.purchases.add({ itemId, cost, at: new Date() })
    return 'ok'
  })
}

export const buyPack = (pack: Pack, free = false) => buy(pack.id, packPrice(pack), (purchases) => (ownsPack(pack.id, purchases) ? 'owned' : 'ok'), free)

export const buySpareTire = (free = false) =>
  buy(SPARE_TIRE.id, SPARE_TIRE.price, (purchases) => (sparesLeft(purchases) >= SPARE_TIRE.max ? 'full' : 'ok'), free)

/**
 * Uses spare tires on the days missed since the last study day, so the streak survives.
 * Runs when the app opens. Returns the days it covered.
 */
export async function applySpareTires(now = new Date()): Promise<string[]> {
  return db.transaction('rw', db.purchases, db.days, async () => {
    const [purchases, days] = await Promise.all([db.purchases.toArray(), db.days.toArray()])
    const spares = purchases.filter((p) => p.itemId === SPARE_TIRE.id && !p.usedFor)
    const dates = daysToCover(days, coveredDates(purchases), spares.length, now)
    for (const [i, date] of dates.entries()) await db.purchases.update(spares[i].id as number, { usedFor: date })
    return dates
  })
}

export const buyDictationPack = (pack: DictationPack, free = false) =>
  buy(pack.id, DICTATION_PACK_PRICE, (purchases) => (ownsPack(pack.id, purchases) ? 'owned' : 'ok'), free)

/** Schedules days off (Parada para acampar) after checking the rules again inside the transaction. */
export async function scheduleCamp(start: string, count: number, now = new Date()): Promise<CampCheck> {
  return db.transaction('rw', db.purchases, db.days, async () => {
    const [purchases, days] = await Promise.all([db.purchases.toArray(), db.days.toArray()])
    const check = checkCamp(start, count, streak(days, now, coveredDates(purchases)), purchases, now)
    if (check !== 'ok') return check
    await db.purchases.bulkAdd(campRange(start, count).map((date) => ({ itemId: CAMP_STOP.id, cost: 0, at: now, usedFor: date })))
    return 'ok'
  })
}

/** Cancels the days off still ahead; days already lived stay. */
export async function cancelCamp(now = new Date()) {
  const today = localDate(now)
  const ahead = (await db.purchases.where('itemId').equals(CAMP_STOP.id).toArray()).filter((p) => (p.usedFor ?? '') > today)
  await db.purchases.bulkDelete(ahead.map((p) => p.id as number))
}
