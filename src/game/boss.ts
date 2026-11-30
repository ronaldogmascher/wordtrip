import type { City, Dialogue, DialogueTurn, Phase, Sense } from '../content/types.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'

// Boss battles. Each city has a boss: written questions with no translation and no hint.
// The last city of a leg (the border) has the final boss, which covers the whole leg.
// Kept free of the database so it is easy to test.

export const CITY_BOSS_QUESTIONS = 20
export const BORDER_BOSS_QUESTIONS = 50
/** Share of right answers needed to win. */
export const BOSS_PASS_SHARE = 0.7
/** Tries in a row before the boss asks for a break. */
export const BOSS_TRIES_IN_A_ROW = 2
/** After using up the tries in a row, the boss can be faced again after this many hours. */
export const BOSS_RETRY_HOURS = 24

/** Visual motorhome upgrades, one per border crossed (A1, A2, B1, B2). */
export const MOTORHOME_UPGRADES = [
  { icon: '🧳', name: 'Bagageiro no teto', text: 'Agora cabe mais bagagem para a América do Sul.' },
  { icon: '🚲', name: 'Suporte de bicicletas', text: 'Para passear pela América Central, o México e os EUA.' },
  { icon: '☀️', name: 'Placas solares', text: 'Energia limpa para o Canadá, o Alasca e a chegada a Nova York.' },
  { icon: '✨', name: 'Pintura nova', text: 'Pronto para chegar em grande estilo a Nova York.' },
]

export interface BossQuestion {
  sense: Sense
  /** The example sentence with its blank (`____`). */
  sentence: string
  answer: string
  /** Other answers that also fit the blank. */
  accepted: string[]
  /** Portuguese translation of the full sentence, shown after answering. */
  pt?: string
}

export const isBorder = (city: City, leg: City[]) => leg[leg.length - 1]?.phaseId === city.phaseId

export const questionCount = (city: City, leg: City[]) => (isBorder(city, leg) ? BORDER_BOSS_QUESTIONS : CITY_BOSS_QUESTIONS)

// Rounded to a whole share first: 20 × 0.7 is 14.000000000000002 in floating point, not 14.
export const passMark = (total: number) => Math.ceil(Math.round(total * BOSS_PASS_SHARE * 1000) / 1000)

export const hasPassed = (correct: number, total: number) => total > 0 && correct >= passMark(total)

/** Words the boss asks about: the city's words already studied (the border asks the whole leg). */
export function bossPool(city: City, leg: City[], phases: Phase[], cards: StudyCard[]): Sense[] {
  const studied = new Set(cards.map((c) => c.senseId))
  const phaseIds = isBorder(city, leg) ? new Set(leg.map((c) => c.phaseId)) : new Set([city.phaseId])
  return phases.filter((p) => phaseIds.has(p.id)).flatMap((p) => p.senses).filter((s) => studied.has(s.id))
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Picks `count` different words and, for each, one of its example sentences at random. */
export function makeBossQuestions(pool: Sense[], count: number, rng: () => number = Math.random): BossQuestion[] {
  return shuffle(pool.filter((s) => s.examples.length > 0), rng)
    .slice(0, count)
    .map((sense) => {
      const example = sense.examples[Math.floor(rng() * sense.examples.length)]
      return { sense, sentence: example.text, answer: example.answer, accepted: example.accepted ?? [], pt: example.pt }
    })
}

/**
 * When the boss can be faced again. Losses come in rounds of BOSS_TRIES_IN_A_ROW tries: after
 * the first loss of a round the rematch is right away; after the last one it opens 24 h later.
 * Null once the boss was beaten.
 */
export function nextTryAt(phaseId: string, attempts: BossAttempt[], now: Date): Date | null {
  const mine = attempts.filter((a) => a.phaseId === phaseId)
  if (mine.some((a) => a.passed)) return null
  const last = mine.reduce<BossAttempt | undefined>((latest, a) => (!latest || a.at > latest.at ? a : latest), undefined)
  if (!last || mine.length % BOSS_TRIES_IN_A_ROW !== 0) return now
  const retry = new Date(last.at.getTime() + BOSS_RETRY_HOURS * 3600_000)
  return retry > now ? retry : now
}

/** Borders crossed so far, which is how many motorhome upgrades the traveler has. */
export function upgradesEarned(legs: City[][], attempts: BossAttempt[]) {
  const beaten = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  const crossed = legs.filter((leg) => leg.length > 0 && beaten.has(leg[leg.length - 1].phaseId)).length
  return MOTORHOME_UPGRADES.slice(0, crossed)
}

/**
 * B1 on, the boss is a conversation: the words of the city behind the lines the traveler missed,
 * so they come back for review like the words a written boss catches.
 */
export function sensesForMissedLines(phase: Phase, missed: DialogueTurn[]): Sense[] {
  const found = new Map<string, Sense>()
  for (const t of missed) {
    const sense = senseOfLine(phase, t)
    if (sense) found.set(sense.id, sense)
  }
  return [...found.values()]
}

/** The city word (or phrase) a line's blank practices, if any. */
export function senseOfLine(phase: Phase, t: DialogueTurn): Sense | undefined {
  const answer = t.answer?.toLowerCase()
  if (!answer) return undefined
  const words = [...phase.senses, ...(phase.phrases ?? [])]
  return words.find((s) => s.lemma.toLowerCase() === answer || s.examples.some((e) => e.answer.toLowerCase() === answer))
}

/** One of the city's boss conversations, at random, so a rematch is not the same chat. */
export function pickBossTalk(phase: Phase, rng: () => number = Math.random): Dialogue | undefined {
  const talks = phase.bossTalks ?? []
  return talks[Math.floor(rng() * talks.length)]
}

/**
 * The boss only asks to type words the traveler has already studied: a blank whose city word has
 * no card yet becomes multiple choice.
 */
export function choiceForUnstudied(phase: Phase, talk: Dialogue, studied: Set<string>): Dialogue {
  return {
    ...talk,
    turns: talk.turns.map((t) => {
      const sense = senseOfLine(phase, t)
      return sense && !studied.has(sense.id) ? { ...t, choiceOnly: true } : t
    }),
  }
}
