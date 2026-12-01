import { describe, expect, it } from 'vitest'
import type { BossAttempt } from '../db/db.ts'
import { BOSS_KM, bossKm, PERFECT_FIRST_TRY_FUEL, perfectFuel } from './bossBonus.ts'

const t = (phaseId: string, day: number, correct: number, passed: boolean): BossAttempt =>
  ({ phaseId, at: new Date(2026, 11, day), correct, total: 20, passed })

describe('boss bonus', () => {
  it('pays km once per boss beaten, more at the border', () => {
    const attempts = [t('en:a1:01', 1, 15, true), t('en:a1:01', 2, 20, true), t('en:a1:12', 3, 18, true), t('en:a1:02', 3, 5, false)]
    expect(bossKm(attempts)).toBe(BOSS_KM.city + BOSS_KM.border)
  })
  it('gives extra fuel only for a perfect first try', () => {
    expect(perfectFuel([t('en:a1:01', 1, 20, true)])).toBe(PERFECT_FIRST_TRY_FUEL)
    expect(perfectFuel([t('en:a1:01', 1, 10, false), t('en:a1:01', 2, 20, true)])).toBe(0)
    expect(perfectFuel([t('en:a1:01', 1, 19, true), t('en:a1:01', 2, 20, true)])).toBe(0)
  })
})
