import { formSlot } from '../study/examples.ts'
import { describe, expect, it } from 'vitest'
import { allSenses, cities, packs, phaseCards, phases } from './index.ts'
import { TOPICS } from './types.ts'

describe('content', () => {
  const senses = allSenses()

  it('has unique sense ids across all phases', () => {
    const ids = phases.flatMap((p) => p.senses.map((s) => s.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has 50 senses in every shipped phase', () => {
    for (const p of phases) expect(p.senses, p.id).toHaveLength(50)
  })

  it('plans 80 cities in four legs, numbered in order', () => {
    expect(cities).toHaveLength(80)
    expect(['A1', 'A2', 'B1', 'B2'].map((cefr) => cities.filter((c) => c.cefr === cefr).length)).toEqual([12, 12, 26, 30])
    cities.forEach((c, i) => expect(c.number).toBe(i + 1))
    expect(new Set(cities.map((c) => c.phaseId)).size).toBe(80)
  })

  it('has content for every available city', () => {
    for (const c of cities.filter((c) => c.available)) expect(phases.some((p) => p.id === c.phaseId), c.phaseId).toBe(true)
  })

  it('links every shipped phase to a city on the map', () => {
    for (const p of phases) {
      const city = cities.find((c) => c.phaseId === p.id)
      expect(city?.available, p.id).toBe(true)
    }
  })

  it.each(senses.map((s) => [s.id, s] as const))('%s is well formed', (_id, s) => {
    expect(s.definition.length).toBeGreaterThan(5)
    expect(s.definitionPt.length).toBeGreaterThan(5)
    expect(s.translationPt.length).toBeGreaterThan(1)
    expect(s.ipaUS).not.toMatch(/\//)
    expect(s.ipaUK).not.toMatch(/\//)
    expect(s.topics.length).toBeGreaterThan(0)
    for (const t of s.topics) expect(TOPICS).toContain(t)
    expect(s.examples.length).toBeGreaterThan(0)
    // Mini-dialogues are checked with the boss conversations below.
    if (s.kind === 'dialogue') return
    for (const ex of s.examples) {
      expect(ex.text.split('____')).toHaveLength(2)
      if (s.kind === 'phrase') {
        // An everyday phrase: the blank is one word of the phrase, with its own wrong options.
        expect(s.lemma.toLowerCase()).toContain(ex.answer.toLowerCase())
        expect(ex.wrong).toHaveLength(3)
        for (const w of ex.wrong ?? []) expect([ex.answer, ...(ex.accepted ?? [])]).not.toContain(w)
      } else expect(ex.answer.toLowerCase().includes(s.lemma.toLowerCase()) || formSlot(s.lemma, ex.answer) !== null, ex.text).toBe(true)
    }
    // The answer must not be given away by the definition.
    const answerWord = s.kind === 'phrase' ? s.examples[0].answer : s.lemma
    expect(s.definition.toLowerCase().split(/\W+/)).not.toContain(answerWord.toLowerCase())
  })
})

describe('dialogues', () => {
  const scenes = phases.flatMap((p) => [
    ...(p.dialogues ?? []).map((s) => [`${p.id} ${s.lemma}`, s.dialogue!] as const),
    ...(p.bossTalks ?? []).map((d, i) => [`${p.id} boss ${i + 1}`, d] as const),
  ])

  it('gives every B1 city several mini-dialogues and boss conversations', () => {
    for (const p of phases.filter((p) => p.cefr === 'B1')) {
      expect(p.dialogues?.length ?? 0, p.id).toBeGreaterThanOrEqual(2)
      for (const d of p.dialogues ?? []) expect(d.kind, d.id).toBe('dialogue')
      expect(p.bossTalks?.length ?? 0, p.id).toBeGreaterThanOrEqual(2)
      // Enough lines for a fair boss: at least 8 answers in every conversation.
      for (const d of p.bossTalks ?? []) expect(d.turns.filter((t) => t.speaker === 'you').length, p.id).toBeGreaterThanOrEqual(8)
      expect(p.phrases?.length ?? 0, p.id).toBeGreaterThanOrEqual(8)
    }
  })

  it('gives every B2 city idioms, a long dialogue and argument bosses', () => {
    for (const p of phases.filter((p) => p.cefr === 'B2')) {
      expect(p.phrases?.length ?? 0, p.id).toBeGreaterThanOrEqual(12)
      expect(p.dialogues?.length ?? 0, p.id).toBeGreaterThanOrEqual(1)
      // The long dialogue: at least 10 answers.
      for (const d of p.dialogues ?? []) expect(d.dialogue!.turns.filter((t) => t.speaker === 'you').length, d.id).toBeGreaterThanOrEqual(10)
      expect(p.bossTalks?.length ?? 0, p.id).toBeGreaterThanOrEqual(2)
      for (const d of p.bossTalks ?? []) expect(d.turns.filter((t) => t.speaker === 'you').length, p.id).toBeGreaterThanOrEqual(10)
    }
  })

  it.each(scenes)('%s is well formed', (_name, d) => {
    expect(d.scene.length).toBeGreaterThan(10)
    expect(d.scenePt.length).toBeGreaterThan(10)
    expect(d.partner.name.length).toBeGreaterThan(2)
    expect(d.turns.some((t) => t.speaker === 'you')).toBe(true)
    for (const t of d.turns) {
      expect(t.pt.length, t.text).toBeGreaterThan(3)
      expect(t.pt, t.text).not.toContain('____')
      const blanks = t.text.split('____').length - 1
      if (t.speaker === 'them') {
        expect(blanks, t.text).toBe(0)
        expect(t.answer, t.text).toBeUndefined()
        continue
      }
      // The traveler's line: a blank with its word, or a whole line chosen among wrong ones.
      expect(t.wrong, t.text).toHaveLength(3)
      if (blanks === 0) expect(t.answer, t.text).toBeUndefined()
      else {
        expect(blanks, t.text).toBe(1)
        expect(t.answer?.length, t.text).toBeGreaterThan(0)
      }
      const right = blanks ? [t.answer, ...(t.accepted ?? [])] : [t.text]
      for (const w of t.wrong ?? []) expect(right, t.text).not.toContain(w)
      expect(new Set(t.wrong).size).toBe(3)
    }
  })
})

describe('shop packs', () => {
  it('has 30 senses in every pack, with ids that are unique across the route and the packs', () => {
    for (const p of packs) expect(p.senses, p.id).toHaveLength(30)
    const ids = [...phases, ...packs].flatMap((p) => p.senses.map((s) => s.id))
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(packs.map((p) => p.id)).size).toBe(packs.length)
  })

  it('gives every pack a boss and a souvenir', () => {
    for (const p of packs) {
      expect(p.boss.name.length, p.id).toBeGreaterThan(3)
      expect(p.souvenir.name.length, p.id).toBeGreaterThan(3)
      expect(p.about.length, p.id).toBeGreaterThan(20)
    }
  })
})

describe('verb forms', () => {
  it('gives every verb its forms', () => {
    for (const s of allSenses().filter((s) => s.pos === 'verb')) expect(s.forms, s.id).toBeDefined()
  })
})

describe('city stories', () => {
  it('gives every available city a boss and a curiosity in both languages', async () => {
    const { STORIES } = await import('./en/stories.ts')
    const { allCities } = await import('./en/journey.ts')
    for (const city of allCities.filter((c) => c.available)) {
      const story = STORIES[city.phaseId]
      expect(story, city.name).toBeTruthy()
      expect(story.boss.name.length).toBeGreaterThan(3)
      expect(story.curiosity.pt.length).toBeGreaterThan(40)
      expect(story.curiosity.en.length).toBeGreaterThan(40)
    }
  })
})

// Mini-dialogues and boss conversations repeat the lesson sentence of each word they ask about,
// so the learner meets the same sentence again inside a bigger, real-life context.
describe('dialogues echo the lessons', () => {
  const words = (t: string) => t.toLowerCase().replace(/’/g, "'").replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean)
  /** Length of the longest run of words the two texts share. */
  const sharedRun = (a: string[], b: string[]) => {
    let best = 0
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < b.length; j++) {
        let k = 0
        while (a[i + k] !== undefined && a[i + k] === b[j + k]) k++
        best = Math.max(best, k)
      }
    return best
  }
  for (const phase of phases.filter((p) => p.dialogues?.length || p.bossTalks?.length)) {
    it(`${phase.id} reuses the lesson sentences in its dialogues`, () => {
      const lessons = phaseCards(phase).filter((s) => s.kind !== 'dialogue')
      const talks = [...(phase.dialogues ?? []).map((d) => d.dialogue!), ...(phase.bossTalks ?? [])]
      for (const turn of talks.flatMap((d) => d.turns)) {
        if (turn.speaker !== 'you' || !turn.answer) continue
        const answer = turn.answer.toLowerCase()
        const sense = lessons.find((s) => s.lemma.toLowerCase() === answer || s.examples.some((e) => e.answer.toLowerCase() === answer))
        if (!sense) continue // a word from an earlier city
        const said = words(turn.text.replace('____', turn.answer))
        const best = Math.max(...sense.examples.map((e) => sharedRun(said, words(e.text.replace('____', e.answer)))))
        // A phrase is short: three words in a row, or the whole phrase, is enough. A word needs four.
        const enough = sense.kind === 'phrase' ? Math.min(3, words(sense.lemma).length) : 4
        expect(best, `"${turn.text}" should repeat the lesson of ${sense.lemma}`).toBeGreaterThanOrEqual(enough)
      }
    })
  }
})

describe('extra example sentences', () => {
  it('belong to real cards, have one blank and an answer that fits the word', async () => {
    const { EXTRA_EXAMPLES } = await import('./en/examples/index.ts')
    const { allSenses } = await import('./index.ts')
    const byId = new Map(allSenses().map((s) => [s.id, s]))
    for (const [id, list] of Object.entries(EXTRA_EXAMPLES)) {
      expect(byId.has(id), id).toBe(true)
      for (const e of list) {
        expect(e.text.split('____'), e.text).toHaveLength(2)
        expect(e.answer.length).toBeGreaterThan(0)
        expect(e.pt?.length, e.text).toBeGreaterThan(0)
      }
    }
  })

  it('give every A1, A2 and early B1 card (up to Memphis) at least three sentences, all different', async () => {
    const { phases } = await import('./index.ts')
    for (const phase of phases.filter((p) => /^en:a[12]:/.test(p.id) || /^en:b1:(0\d|1[0-4])$/.test(p.id))) {
      for (const s of phase.senses) {
        expect(s.examples.length, s.id).toBeGreaterThanOrEqual(3)
        expect(new Set(s.examples.map((e) => e.text)).size, `${s.id} ${s.examples.map((e) => e.text).join(' | ')}`).toBe(s.examples.length)
      }
    }
  })
})
