import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { db } from '../db/db.ts'
import { nextTryAt } from './boss.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from './attempts.ts'

describe('test attempts', () => {
  it('counts a test left in the middle as a lost try', async () => {
    await db.bossAttempts.clear()
    await startAttempt('en:a1:01', 20)
    const attempts = await db.bossAttempts.toArray()
    expect(attempts).toHaveLength(1)
    expect(attempts[0].passed).toBe(false)
    expect(leftLastTry('en:a1:01', attempts)).toBe(true)
  })
  it('completes the same try when the test ends', async () => {
    await db.bossAttempts.clear()
    const id = await startAttempt('en:a1:01', 20)
    await finishAttempt(id, 15, 20, true)
    const attempts = await db.bossAttempts.toArray()
    expect(attempts).toHaveLength(1)
    expect(attempts[0]).toMatchObject({ correct: 15, total: 20, passed: true, unfinished: false })
    expect(leftLastTry('en:a1:01', attempts)).toBe(false)
  })
  it('makes the boss wait 24 hours after two tries left in the middle', async () => {
    await db.bossAttempts.clear()
    await startAttempt('en:a1:02', 20)
    await startAttempt('en:a1:02', 20)
    const now = new Date()
    expect(nextTryAt('en:a1:02', await db.bossAttempts.toArray(), now)!.getTime()).toBeGreaterThan(now.getTime() + 23 * 3600_000)
  })
  it('estimates the time to book for a test', () => {
    expect(minutesFor(8)).toBe(5)
    expect(minutesFor(20)).toBe(10)
    expect(minutesFor(50)).toBe(25)
  })
})

describe('finishing a test inside a transaction without the days table', () => {
  it('saves the try and still marks the exercise of the day', async () => {
    const { db } = await import('../db/db.ts')
    const { localDate } = await import('../study/session.ts')
    await db.delete()
    await db.open()
    const id = await startAttempt('en:a1:01', 20)
    // The boss screen saves the result in a transaction over these tables only.
    await db.transaction('rw', db.bossAttempts, db.rewards, db.cards, async () => {
      await finishAttempt(id, 19, 20, true)
    })
    expect(await db.bossAttempts.get(id)).toMatchObject({ correct: 19, passed: true, unfinished: false })
    await new Promise((r) => setTimeout(r, 50))
    expect((await db.days.get(localDate(new Date())))?.exerciseDone).toBe(true)
  })
})
