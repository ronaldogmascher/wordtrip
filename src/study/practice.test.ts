import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../db/db.ts'
import { recordPractice } from './practice.ts'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('practice log', () => {
  it('logs each answer with its time, trail and km, and counts it for the day', async () => {
    const at = new Date(2026, 11, 2, 10, 0)
    const km = await recordPractice('numbers', 'numbers1', at)
    await recordPractice('ipa', undefined, at)
    const log = await db.practiceLog.toArray()
    expect(log.map((l) => [l.source, l.detail, l.km])).toEqual([['numbers', 'numbers1', km], ['ipa', undefined, km]])
    expect(log[0].at).toEqual(at)
    const day = await db.days.get('2026-12-02')
    expect(day?.practiceAnswers).toBe(2)
    expect(day?.xp).toBe(km * 2)
    expect(await db.practiceLog.where('source').equals('numbers').count()).toBe(1)
  })
})
