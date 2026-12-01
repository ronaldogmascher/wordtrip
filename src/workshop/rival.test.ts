import 'fake-indexeddb/auto'
import { createEmptyCard } from 'ts-fsrs'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, type SchoolLesson, type StudyCard } from '../db/db.ts'
import { RIVAL_FUEL, rivalBadges, rivalChallenge, rivalFuel, taunt } from './rival.ts'
import { saveRival, startRival } from './rivalStore.ts'

const now = new Date('2026-12-01T12:00:00Z')
const card = (senseId: string, lapses: number): StudyCard => ({
  id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
  source: 'route', fsrs: { ...createEmptyCard(now), lapses, stability: 1 }, createdAt: now,
})
const weak = (n: number, from = 0) => Array.from({ length: n }, (_, i) => card(`w${from + i}`, 20 - i))

describe('rivalChallenge', () => {
  it('waits for ten weak words', () => {
    expect(rivalChallenge(weak(9), [], [], now)).toBeNull()
    const c = rivalChallenge(weak(12), [], [], now)!
    expect(c).toMatchObject({ round: 1, started: false })
    expect(c.senseIds).toHaveLength(10)
    expect(c.senseIds[0]).toBe('w0')
  })

  it('keeps the words of a started challenge until it is won, then needs ten new ones', () => {
    const started: SchoolLesson = { id: 'rival:1', best: 5, total: 10, senseIds: weak(10).map((c) => c.senseId) }
    expect(rivalChallenge(weak(10, 50), [], [started], now)).toMatchObject({ round: 1, started: true, senseIds: started.senseIds })
    const won = { ...started, passedAt: now }
    expect(rivalChallenge([...weak(10), ...weak(9, 50)], [], [won], now)).toBeNull()
    expect(rivalChallenge([...weak(10), ...weak(10, 50)], [], [won], now)).toMatchObject({ round: 2, started: false })
    expect(rivalFuel([won])).toBe(RIVAL_FUEL)
    expect(rivalBadges([won])[0].text).toContain('Zé Ferrugem')
  })

  it('names three words in the taunt', () => {
    expect(taunt(1, ['get', 'take', 'make', 'like'])).toContain('"get", "take" e "make"')
  })
})

describe('rival store', () => {
  beforeEach(async () => { await db.schoolLessons.clear() })

  it('locks the words and stays won once won', async () => {
    await startRival(1, ['a', 'b'])
    await startRival(1, ['x', 'y'])
    expect((await db.schoolLessons.get('rival:1'))?.senseIds).toEqual(['a', 'b'])
    expect(await saveRival(1, 6, 10)).toBe(false)
    expect(await saveRival(1, 8, 10)).toBe(true)
    expect(await saveRival(1, 1, 10)).toBe(false)
    const row = await db.schoolLessons.get('rival:1')
    expect(row?.passedAt).toBeDefined()
    expect(row?.best).toBe(8)
    expect(row?.senseIds).toEqual(['a', 'b'])
  })
})
