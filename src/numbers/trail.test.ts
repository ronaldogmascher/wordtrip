import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, DEFAULT_SETTINGS, type SchoolLesson } from '../db/db.ts'
import { mainWords } from './deck.ts'
import { phraseIpa } from './ipa.ts'
import { answerNumberCard, resetOldNumbersTrail, saveNumberBoss } from './store.ts'
import {
  askItem, BOSS_ROUND, bossReady, bossRound, CORE_STAGES, DECK_SIZE, deckOf, FINAL_ROUND, finalOpen, finalQuestions, NUMBER_STAGES, numberBeaten,
  numberLessonId, numberStageOpen, gateOpen, ADVANCED_CHALLENGE, NUMBER_CHALLENGES, opensAfter, stageById, trainingRound,
} from './trail.ts'

const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
const beaten = (...ids: string[]): SchoolLesson[] => ids.map((id) => ({ id: numberLessonId(id), best: 15, total: 20, passedAt: new Date() }))
const noTrip = { reachedCefr: new Set<'A2' | 'B1'>(), km: 0 }

describe('numbers trail', () => {
  it('has six challenges with eleven levels, each opened by the mini boss before it; the last two also wait for the trip', () => {
    expect(NUMBER_STAGES.map((s) => s.id)).toEqual(['numbers1', 'numbers2', 'prices', 'times', 'dates', 'years', 'measures', 'conversions', 'math1', 'math2', 'geometry'])
    expect(NUMBER_CHALLENGES.map((c) => c.stages.map((s) => s.id))).toEqual([['numbers1', 'numbers2'], ['prices'], ['times'], ['dates', 'years'], ['measures', 'conversions'], ['math1']])
    expect(ADVANCED_CHALLENGE.stages.map((s) => s.id)).toEqual(['math2', 'geometry'])
    const open = (id: string, lessons: SchoolLesson[]) => numberStageOpen(stageById(id)!, lessons)
    expect(open('numbers1', [])).toBe(true)
    expect(open('numbers2', [])).toBe(false)
    expect(open('prices', [])).toBe(false)
    expect(open('numbers2', beaten('numbers1'))).toBe(true)
    expect(open('prices', beaten('numbers1'))).toBe(true)
    expect(open('times', beaten('numbers1'))).toBe(false)
    expect(open('measures', beaten('numbers1', 'prices', 'times', 'dates'))).toBe(true)
    expect(open('years', beaten('numbers1', 'prices', 'times', 'dates'))).toBe(true)
    expect(opensAfter('numbers1').map((s) => s.id)).toEqual(['numbers2', 'prices'])
    const core = beaten(...CORE_STAGES.map((s) => s.id))
    expect(CORE_STAGES).toHaveLength(9)
    // The trip never locks a level: it only shows a recommendation.
    expect(open('math2', core)).toBe(true)
    expect(open('geometry', core)).toBe(false)
    expect(open('geometry', [...core, ...beaten('math2')])).toBe(true)
    expect(gateOpen(stageById('math2')!, noTrip)).toBe(false)
    expect(gateOpen(stageById('math2')!, { reachedCefr: new Set(['A2']), km: 0 })).toBe(true)
    expect(gateOpen(stageById('math2')!, { reachedCefr: new Set(), km: 6000 })).toBe(true)
    expect(finalOpen(core.slice(1))).toBe(false)
    expect(finalOpen(core)).toBe(true)
  })

  it('has decks of 30 different cards, in both accents', () => {
    for (const uk of [false, true]) {
      for (const stage of NUMBER_STAGES) {
        const deck = deckOf(stage, uk)
        expect(deck, stage.id).toHaveLength(DECK_SIZE)
        expect(new Set(deck.map((d) => d.id)).size, stage.id).toBe(DECK_SIZE)
        expect(new Set(deck.map((d) => d.shown)).size, stage.id).toBe(DECK_SIZE)
        expect(new Set(deck.map((d) => mainWords(d.words))).size, stage.id).toBe(DECK_SIZE)
        for (const item of deck) {
          if (item.modes.includes('listen') || item.modes.includes('write')) expect(item.check?.(item.typed ?? item.shown), `${stage.id} ${item.id}`).toBe(true)
          // Quiz cards end with an English sentence to memorize, not a number: no IPA line.
          if (!item.modes.includes('quiz')) expect(phraseIpa(item.words, uk ? 'UK' : 'US'), item.words).not.toBeNull()
          else expect(item.choices?.length, item.id).toBe(4)
        }
      }
    }
  })

  it('asks every card in each of its ways, with the right answer among four options', () => {
    const rng = seeded(5)
    for (const stage of NUMBER_STAGES) {
      const deck = deckOf(stage, false)
      for (const item of deck) for (const mode of item.modes) {
        const q = askItem(stage, item, deck, mode, rng)
        if (q.mode === 'choice') {
          expect(q.options, `${item.id} ${mode}`).toContain(q.answer)
          expect(new Set(q.options).size, `${item.id} ${mode}`).toBe(4)
        } else expect(q.check!(q.answer), `${item.id} ${mode}`).toBe(true)
      }
    }
  })

  it('trains the whole deck and never repeats a card in a round', () => {
    const rng = seeded(9)
    for (const stage of NUMBER_STAGES) {
      const training = trainingRound(stage, false, [], rng)
      expect(new Set(training.map((q) => q.itemId)).size).toBe(DECK_SIZE)
      const boss = bossRound(stage, true, rng)
      expect(new Set(boss.map((q) => q.itemId)).size).toBe(BOSS_ROUND)
    }
    const final = finalQuestions(false, rng)
    expect(final).toHaveLength(FINAL_ROUND)
    expect(new Set(final.map((q) => `${q.category}|${q.itemId}`)).size).toBe(FINAL_ROUND)
  })

  it('accepts a decimal comma in prices, with a note', () => {
    const stage = NUMBER_STAGES.find((s) => s.id === 'prices')!
    const item = deckOf(stage, false).find((d) => d.id === 'c1299')!
    expect(item.words).toBe('twelve ninety-nine, or twelve dollars and ninety-nine cents')
    expect(item.check!('12.99')).toBe(true)
    expect(item.check!('12,99')).toBe(true)
    expect(item.note!('12,99')).toMatch(/ponto/)
    expect(item.note!('12.99')).toBeUndefined()
    const uk = deckOf(stage, true).find((d) => d.id === 'c1299')!
    expect(uk.shown).toBe('£12.99')
    expect(uk.words).toBe('twelve ninety-nine, or twelve pounds ninety-nine')
  })
})

describe('numbers trail store', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('opens the mini boss when 80% of the deck is yellow or green', async () => {
    const stage = NUMBER_STAGES[0]
    const deck = deckOf(stage, false)
    const now = new Date('2026-12-01T10:00:00')
    // A right answer makes a card yellow, and every yellow card counts (23 of 30 is not 80% yet).
    for (const item of deck.slice(0, 23)) await answerNumberCard(stage.id, item.id, 'good', now)
    expect(bossReady(stage, await db.numberCards.toArray())).toBe(false)
    await answerNumberCard(stage.id, deck[23].id, 'good', now)
    expect(bossReady(stage, await db.numberCards.toArray())).toBe(true)
  })

  it('keeps a boss beaten once beaten', async () => {
    expect(await saveNumberBoss('numbers1', 13, 20)).toBe(false)
    expect(await saveNumberBoss('numbers1', 14, 20)).toBe(true)
    expect(await saveNumberBoss('numbers1', 2, 20)).toBe(false)
    expect(numberBeaten('numbers1', await db.schoolLessons.toArray())).toBe(true)
  })

  it('clears the old trail once and takes back the km of its answers', async () => {
    await db.settings.put({ ...DEFAULT_SETTINGS, kmScale: 2 })
    await db.days.bulkPut([
      { date: '2026-11-28', activeSeconds: 900, cardsReviewed: 0, newCards: 0, xp: 40, practiceAnswers: 40, exerciseDone: true },
      { date: '2026-11-29', activeSeconds: 900, cardsReviewed: 0, newCards: 0, xp: 30, practiceAnswers: 30, exerciseDone: true },
    ])
    await db.schoolLessons.bulkPut([
      { id: 'num:to100', best: 9, total: 10, trained: 20, passedAt: new Date('2026-11-29T12:00:00') },
      { id: 'num:times', best: 5, total: 10, trained: 10 },
      { id: 'ipa:fishing', best: 9, total: 10, passedAt: new Date() },
    ])
    expect(await resetOldNumbersTrail()).toBe(true)
    const days = await db.days.toArray()
    // 20 + 10 practice answers and one boss round of 10 come off, the latest day first.
    expect(days.map((d) => [d.date, d.practiceAnswers, d.xp])).toEqual([['2026-11-28', 30, 30], ['2026-11-29', 0, 0]])
    expect(days.every((d) => d.exerciseDone && d.activeSeconds === 900)).toBe(true)
    expect((await db.schoolLessons.toArray()).map((l) => l.id)).toEqual(['ipa:fishing'])
    expect(await resetOldNumbersTrail()).toBe(false)
  })
})
