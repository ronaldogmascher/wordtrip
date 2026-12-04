import type { Cefr, Pack, Shelf } from '../content/types.ts'
import { cities, packs } from '../content/index.ts'
import { legStartKm } from './km.ts'
import { type Purchase, type StudyCard, type StudyDay, isStudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { addLight, countsForBoss } from '../study/scheduler.ts'
import { fuel, totalKm, BOSS_READY_SHARE } from './progress.ts'
import { HOTEL, hotelFuel, hotelLedger } from './vacation.ts'
import { bonusKm, testFuel } from './bossBonus.ts'
import type { BossAttempt, SchoolLesson } from '../db/db.ts'
import { rivalFuel } from '../workshop/rival.ts'
import { DICTATION_PACK_PRICE } from '../dictation/packs.ts'

// "Parada no posto": the shop where ⛽ is spent on themed packs and spare tires. The route itself
// is always free; the shop only sells what is outside it. Kept free of the database so it is easy to test.

const DAY = 86_400_000

export interface ShelfInfo {
  shelf: Shelf
  icon: string
  name: string
  /** The leg recommended for the shelf (every shelf is open; before it the shelf shows a note). */
  opensAt: Cefr
  /** Price of each pack on the shelf, in ⛽. */
  price: number
}

export const SHELVES: ShelfInfo[] = [
  { shelf: 'basic', icon: '🧃', name: 'Básicos', opensAt: 'A1', price: 100 },
  { shelf: 'daily', icon: '🥨', name: 'Do dia a dia', opensAt: 'A2', price: 200 },
  { shelf: 'special', icon: '☕', name: 'Especiais', opensAt: 'B1', price: 300 },
  { shelf: 'premium', icon: '🎁', name: 'Premium', opensAt: 'B2', price: 400 },
]

/** What is coming on the shelves that have no packs yet (shown as "em breve"). */
export const COMING_SOON: Record<Shelf, string[]> = {
  basic: ['Família', 'Namoro e relacionamentos'],
  daily: ['Igreja e fé', 'Aeroporto', 'Saúde', 'Cozinha', 'Casa'],
  special: ['Inglês das ruas', 'Chat e internet', 'Trabalho e entrevista', 'Dinheiro e banco', 'Cinema e séries'],
  premium: ['Negócios', 'Tecnologia', 'Ciência', 'Política', 'Direito'],
}

/** The spare tire ("estepe"): covers one missed day so the streak is not lost. */
export const SPARE_TIRE = { id: 'spare-tire', icon: '🛞', name: 'Estepe', price: 150, max: 2 }

/** Questions in a pack's mini-boss. */
export const PACK_BOSS_QUESTIONS = 20

const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2']

export const shelfInfo = (shelf: Shelf) => SHELVES.find((s) => s.shelf === shelf) ?? SHELVES[0]

export const packPrice = (pack: Pack) => shelfInfo(pack.shelf).price

/**
 * Whether the traveler has reached the leg recommended for a shelf (or driven the km estimated to
 * get there). Every shelf is open to buy; this only decides the "Recomendado" note.
 */
export const shelfOnTime = (shelf: Shelf, currentLeg: Cefr, km = 0) =>
  LEVELS.indexOf(shelfInfo(shelf).opensAt) <= LEVELS.indexOf(currentLeg) || km >= shelfKm(shelf)

/** Km that count as having reached a shelf's leg: the estimated km at the start of the leg. */
export const shelfKm = (shelf: Shelf) => legStartKm(shelfInfo(shelf).opensAt, cities)

/**
 * ⛽ spent. A pack bought before the prices went down (word packs in v1.30, themed dictations in v1.32) counts at today's price, so the
 * difference comes back to the tank without touching the saved purchase.
 */
export const spentFuel = (purchases: Purchase[]) => purchases.reduce((sum, p) => {
  const pack = packs.find((x) => x.id === p.itemId)
  const now = pack ? packPrice(pack) : p.itemId.startsWith('en:dict:') ? DICTATION_PACK_PRICE : p.cost
  return sum + Math.min(p.cost, now)
}, 0)

/** ⛽ given back by the price cut (v1.30): what the packs cost then minus what they cost now. */
export const packRefund = (purchases: Purchase[]) => purchases.reduce((sum, p) => sum + p.cost, 0) - spentFuel(purchases)

/** Extra ⛽ beyond the km studied: placement km, test rewards, hotel days that expired unused and Oficina rival wins. */
export const fuelBonus = (days: StudyDay[], purchases: Purchase[], attempts: BossAttempt[], lessons: SchoolLesson[], now = new Date()) =>
  bonusKm(attempts) + testFuel(attempts) + hotelFuel(hotelLedger(days, purchases, coveredDates(purchases), now)) + rivalFuel(lessons)

/** ⛽ left to spend: every km driven (bonus included) minus what was bought. */
export const fuelLeft = (days: StudyDay[], purchases: Purchase[], bonus = 0) => fuel(totalKm(days, bonus), spentFuel(purchases))

export const ownsPack = (packId: string, purchases: Purchase[]) => purchases.some((p) => p.itemId === packId)

/** Spare tires bought and not used yet. */
export const sparesLeft = (purchases: Purchase[]) => purchases.filter((p) => p.itemId === SPARE_TIRE.id && !p.usedFor).length

/** The missed days that spare tires already covered. */
/** Days that keep the streak without study: spare tires used and days off (Descanso no hotel). */
export const coveredDates = (purchases: Purchase[]) =>
  new Set(purchases.filter((p) => (p.itemId === SPARE_TIRE.id || p.itemId === HOTEL.id) && p.usedFor).map((p) => p.usedFor as string))

/** Spare tires already used on a missed day. */
export const sparesUsed = (purchases: Purchase[]) => purchases.filter((p) => p.itemId === SPARE_TIRE.id && p.usedFor).length

/**
 * The missed days spare tires should cover now: the days between the last day with study and
 * today (today is still open). Only when there are enough spares for all of them; otherwise the
 * streak is lost anyway and the spares are kept for later.
 */
export function daysToCover(days: StudyDay[], covered: Set<string>, spares: number, now: Date): string[] {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  const missed: string[] = []
  let day = new Date(+now - DAY)
  // Covered days do not count; a gap longer than the spares cannot be bridged.
  for (let i = 0; i < 400 && missed.length <= spares; i++, day = new Date(+day - DAY)) {
    const date = localDate(day)
    if (studied.has(date)) return missed
    if (!covered.has(date)) missed.push(date)
  }
  return []
}

export interface PackProgress {
  total: number
  studied: number
  counts: { discovering: number; learning: number; learned: number }
  /** Words at least yellow, from 0 to 1. */
  share: number
  bossReady: boolean
}

export function packProgress(pack: Pack, cards: StudyCard[]): PackProgress {
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const counts = { discovering: 0, learning: 0, learned: 0 }
  let studied = 0
  let ready = 0
  for (const s of pack.senses) {
    const card = bySense.get(s.id)
    if (!card) continue
    studied++
    addLight(counts, card.fsrs)
    if (countsForBoss(card.fsrs)) ready++
  }
  const total = pack.senses.length
  const share = total ? ready / total : 0
  return { total, studied, counts, share, bossReady: share >= BOSS_READY_SHARE }
}

/** The boss attempt id of a pack's mini-boss, kept with the city bosses. */
export const packBossId = (packId: string) => `pack:${packId}`

/** The short name of a pack in links: `en:pack:sports` → `sports`. */
export const packSlug = (pack: Pack) => pack.id.replace(/^en:pack:/, '')

/** ⛽ amounts in Brazilian style: 1500 → "1.500". */
export const fmt = (n: number) => n.toLocaleString('pt-BR')
