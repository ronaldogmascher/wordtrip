import { describe, expect, it } from 'vitest'
import type { BossAttempt } from '../db/db.ts'
import { FEATURES, featureStatus, grammarTopicOpens, ipaStageMilestone, milestoneText, nextFeature, reached, tripState } from './features.ts'

const won = (phaseId: string): BossAttempt => ({ phaseId, at: new Date(), correct: 10, total: 10, passed: true })

describe('panel that grows with the trip', () => {
  it('a traveler from zero needs the CNH; the others start with it', () => {
    expect(tripState([], 'zero').license).toBe(false)
    expect(tripState([won('school:cnh')], 'zero').license).toBe(true)
    expect(tripState([], 'beginner').license).toBe(true)
  })

  it('opens Revisões at the end of A1 (the Foz do Iguaçu boss)', () => {
    const licensed = tripState([won('school:cnh')], 'zero')
    expect(featureStatus('reviews', licensed)).toBe('locked')
    expect(featureStatus('reviews', tripState([won('en:a1:12')], 'zero'))).toBe('open')
  })

  it('shows features locked before opening them, like a shop window', () => {
    const start = tripState([], 'zero')
    expect(featureStatus('numbers', start)).toBe('open')
    expect(featureStatus('caravan', start)).toBe('hidden')
    const licensed = tripState([won('school:cnh')], 'zero')
    expect(featureStatus('caravan', licensed)).toBe('locked')
    expect(featureStatus('sync', licensed)).toBe('locked')
    expect(featureStatus('export', licensed)).toBe('hidden')
    const saoPaulo = tripState([won('school:cnh'), won('en:a1:01')], 'zero')
    expect(featureStatus('caravan', saoPaulo)).toBe('open')
    expect(featureStatus('export', saoPaulo)).toBe('locked')
    expect(featureStatus('export', tripState(['01', '02', '03', '04', '05', '06', '07'].map((n) => won(`en:a1:${n}`)), 'zero'))).toBe('open')
  })

  it('developer mode opens everything', () => {
    expect(FEATURES.every((f) => featureStatus(f, tripState([], 'zero'), true) === 'open')).toBe(true)
  })

  it('the IPA trail follows the trip: stage 1 free, 2 with the CNH, then one boss per stage', () => {
    expect(ipaStageMilestone(0)).toBe('start')
    expect(ipaStageMilestone(1)).toBe('license')
    expect(ipaStageMilestone(2)).toBe('en:a1:01')
    expect(ipaStageMilestone(4)).toBe('en:a1:03')
  })

  it('grammar topics open by level', () => {
    const rio = tripState([won('en:a1:01'), won('en:a1:02')], 'beginner')
    expect(reached(grammarTopicOpens('present-simple'), rio)).toBe(true)
    expect(reached(grammarTopicOpens('present-perfect'), rio)).toBe(false)
  })

  it('names milestones with the traveler’s home city and points to the next part', () => {
    expect(milestoneText('license')).toBe('tirar a CNH')
    expect(milestoneText('en:a1:01', 'Santo André')).toBe('vencer o chefão de Santo André')
    expect(milestoneText('en:a1:02')).toBe('vencer o chefão de São Paulo')
    expect(nextFeature(tripState([won('school:cnh')], 'zero'))?.opens).toBe('en:a1:01')
  })
})
