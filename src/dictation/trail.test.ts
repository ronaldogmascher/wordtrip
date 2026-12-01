import { describe, expect, it } from 'vitest'
import type { SchoolLesson } from '../db/db.ts'
import { phases, phaseCards } from '../content/index.ts'
import { dictationSentences } from './dictation.ts'
import { bossAccuracy, freeModeOpen, hasContraction, STAGES, stageLessonId, stageOpen, stageRound } from './trail.ts'

const beaten = (...ids: string[]): SchoolLesson[] => ids.map((id) => ({ id: stageLessonId(id), best: 8, total: 8, passedAt: new Date() }))
const trip = (...bosses: string[]) => ({ license: true, beaten: new Set(bosses) })
const item = (text: string, extra = {}) => ({ senseId: 'x', text, ...extra })

describe('dictation trail', () => {
  it('opens a stage only after the previous mini boss and the trip milestone', () => {
    expect(stageOpen(0, [], trip())).toBe(false)
    expect(stageOpen(0, [], trip('en:a1:04'))).toBe(true)
    // Trip far enough, but the previous mini boss is not beaten.
    expect(stageOpen(1, [], trip('en:a1:04', 'en:a1:06'))).toBe(false)
    // Mini boss beaten, but the trip has not reached the stage yet.
    expect(stageOpen(1, beaten('short'), trip('en:a1:04'))).toBe(false)
    expect(stageOpen(1, beaten('short'), trip('en:a1:04', 'en:a1:06'))).toBe(true)
  })

  it('grows the free practice with the mini bosses', () => {
    expect(freeModeOpen('mixed', [])).toBe(false)
    expect(freeModeOpen('mixed', beaten('short'))).toBe(true)
    expect(freeModeOpen('topic', beaten('short'))).toBe(false)
    expect(freeModeOpen('hardest', beaten('short', 'medium', 'contractions'))).toBe(true)
  })

  it('picks sentences that fit each stage', () => {
    const pool = [
      item('I like green tea.'),
      item('We are going to the beach with our friends today.'),
      item("I don't know where it is."),
      item('Where is the bus station?'),
      item('Could I get the check, please?', { everyday: true }),
    ]
    const by = (id: string) => stageRound(STAGES.find((s) => s.id === id)!, pool, 10).map((d) => d.text)
    expect(by('short')).toContain('I like green tea.')
    expect(by('short')).not.toContain('We are going to the beach with our friends today.')
    expect(by('long')).toEqual(['We are going to the beach with our friends today.'])
    expect(by('contractions')).toEqual(["I don't know where it is."])
    expect(by('questions').sort()).toEqual(['Could I get the check, please?', 'Where is the bus station?'])
    // The everyday phrase comes first; short sentences complete the round while phrases are few.
    expect(by('phrases')[0]).toBe('Could I get the check, please?')
  })

  it('joins two sentences in the last stage', () => {
    const pool = [item('I like green tea.'), item('She has two cats.')]
    const round = stageRound(STAGES[STAGES.length - 1], pool, 5, () => 0)
    expect(round).toHaveLength(1)
    expect(round[0].text.split('.').filter(Boolean)).toHaveLength(2)
  })

  it('spots contractions', () => {
    expect(hasContraction("I'm tired")).toBe(true)
    expect(hasContraction('We can’t go')).toBe(true)
    expect(hasContraction("The traveler's bag")).toBe(true)
    expect(hasContraction('I am tired')).toBe(false)
  })

  it('scores the mini boss by all its words', () => {
    expect(bossAccuracy([{ right: 4, total: 5 }, { right: 3, total: 5 }])).toBe(0.7)
    expect(bossAccuracy([])).toBe(0)
  })

  it('has enough sentences for every stage along the route', () => {
    // All the sentences of the cities up to each stage's milestone, as if every word was studied.
    for (const stage of STAGES) {
      const upTo = phases.findIndex((p) => p.id === stage.opens)
      const pool = phases.slice(0, upTo + 1).flatMap((p) => phaseCards(p).flatMap(dictationSentences))
      expect(stageRound(stage, pool, 100).length, stage.id).toBeGreaterThanOrEqual(20)
    }
  })
})
