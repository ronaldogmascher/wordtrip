import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, getSettings } from '../db/db.ts'
import { KM_SCALE_VERSION, migrateKm } from './kmMigration.ts'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('km migration', () => {
  it('recomputes the saved km once with the current scale', async () => {
    await db.days.put({ date: '2026-11-27', activeSeconds: 600, cardsReviewed: 0, newCards: 0, xp: 500, practiceAnswers: 3 })
    expect(await migrateKm()).toBe(true)
    expect((await db.days.get('2026-11-27'))?.xp).toBe(3)
    expect((await getSettings()).kmScale).toBe(KM_SCALE_VERSION)
    expect(await migrateKm()).toBe(false)
  })
})
