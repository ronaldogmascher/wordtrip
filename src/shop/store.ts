import type { Pack } from '../content/types.ts'
import { DICTATION_PACK_PRICE, type DictationPack } from '../dictation/packs.ts'
import { db, type Purchase } from '../db/db.ts'
import { checkHotel, HOTEL, hotelLedger, hotelRange, type HotelCheck } from '../game/vacation.ts'
import { localDate } from '../study/session.ts'
import { featureStatus, tripState } from '../game/features.ts'
import { fuelBonus, coveredDates, daysToCover, fuelLeft, ownsPack, packPrice, SPARE_TIRE, sparesLeft } from '../game/shop.ts'

// The shop's writes to the database: buying with ⛽ and using spare tires.

export type BuyResult = 'ok' | 'no-fuel' | 'owned' | 'full'

async function buy(itemId: string, price: number, allowed: (purchases: Purchase[]) => BuyResult, free = false): Promise<BuyResult> {
  // Developer mode takes items for free, to test the packs.
  const cost = free ? 0 : price
  return db.transaction('rw', [db.purchases, db.days, db.bossAttempts, db.schoolLessons], async () => {
    const [purchases, days, attempts, lessons] = await Promise.all([db.purchases.toArray(), db.days.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray()])
    const check = allowed(purchases)
    if (check !== 'ok') return check
    if (fuelLeft(days, purchases, fuelBonus(days, purchases, attempts, lessons)) < cost) return 'no-fuel'
    await db.purchases.add({ itemId, cost, at: new Date() })
    return 'ok'
  })
}

export const buyPack = (pack: Pack, free = false) => buy(pack.id, packPrice(pack), (purchases) => (ownsPack(pack.id, purchases) ? 'owned' : 'ok'), free)

export const buySpareTire = (free = false) =>
  buy(SPARE_TIRE.id, SPARE_TIRE.price, (purchases) => (sparesLeft(purchases) >= SPARE_TIRE.max ? 'full' : 'ok'), free)

/**
 * Saves the streak on the days missed since the last study day: spare tires first, then days off
 * from the hotel (Descanso no hotel). Runs when the app opens. Returns the days it covered.
 */
export async function applySpareTires(now = new Date()): Promise<string[]> {
  return db.transaction('rw', db.purchases, db.days, db.bossAttempts, async () => {
    const [purchases, days, bosses] = await Promise.all([db.purchases.toArray(), db.days.toArray(), db.bossAttempts.toArray()])
    const spares = purchases.filter((p) => p.itemId === SPARE_TIRE.id && !p.usedFor)
    const covered = coveredDates(purchases)
    // Hotel days pile up from the start, but are only spent once the Hotel is on the panel.
    const hotelOpen = featureStatus('hotel', tripState(bosses)) === 'open'
    const hotel = hotelOpen ? hotelLedger(days, purchases, covered, now).balance : 0
    const dates = daysToCover(days, covered, spares.length + hotel, now)
    for (const [i, date] of dates.entries()) {
      if (i < spares.length) await db.purchases.update(spares[i].id as number, { usedFor: date })
      else await db.purchases.add({ itemId: HOTEL.id, cost: 0, at: now, usedFor: date })
    }
    return dates
  })
}

export const buyDictationPack = (pack: DictationPack, free = false) =>
  buy(pack.id, DICTATION_PACK_PRICE, (purchases) => (ownsPack(pack.id, purchases) ? 'owned' : 'ok'), free)

/** Books days off at the hotel, checking the rules again inside the transaction. */
export async function bookHotel(start: string, count: number, now = new Date()): Promise<HotelCheck> {
  return db.transaction('rw', db.purchases, db.days, async () => {
    const [purchases, days] = await Promise.all([db.purchases.toArray(), db.days.toArray()])
    const check = checkHotel(start, count, hotelLedger(days, purchases, coveredDates(purchases), now).balance, purchases, now)
    if (check !== 'ok') return check
    await db.purchases.bulkAdd(hotelRange(start, count).map((date) => ({ itemId: HOTEL.id, cost: 0, at: now, usedFor: date })))
    return 'ok'
  })
}

/** Cancels the days off still ahead (they go back to the balance); days already lived stay. */
export async function cancelHotel(now = new Date()) {
  const today = localDate(now)
  const ahead = (await db.purchases.where('itemId').equals(HOTEL.id).toArray()).filter((p) => (p.usedFor ?? '') > today)
  await db.purchases.bulkDelete(ahead.map((p) => p.id as number))
}
