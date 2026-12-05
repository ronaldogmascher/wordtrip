import type { Card as FsrsCard } from 'ts-fsrs'
import type { SchoolLesson } from '../db/db.ts'
import { countsForBoss, lightOf } from '../study/scheduler.ts'
import { DECKS, mainWords, type AskMode, type DeckItem } from './deck.ts'
import type { Category, Exercise } from './exercises.ts'

// The numbers trail: six challenges with ten levels in all, each level a deck of 30 cards with its own traffic light (like a shop
// pack). Training goes through the whole deck; when 80% of it is yellow or green, the stage's mini
// boss shows up (20 questions, 70% to win) and beating it opens the levels that come after it
// (`after`). The last two math levels also wait for the trip (A2 and B1, or enough km).
// After the eight core levels comes the final boss, which puts a badge on the Mural de conquistas.
// Kept free of React and of the database so it is easy to test.

export interface NumberStage {
  id: string
  icon: string
  name: string
  /** One or two lines for the trail page. */
  about: string
  category: Category
  /** The challenge (a folding block on the trail page) this level belongs to, from 1; 7 is the advanced box. */
  challenge: number
  /** The level whose mini boss opens this one (none for the very first). */
  after?: string
  /** Opens only after the trip reaches this point (besides the mini boss before it). */
  /** Where the trip should be for this level to feel easy: a recommendation, not a lock. */
  gate?: { cefr: 'A2' | 'B1'; km: number; text: string }
}

export const NUMBER_STAGES: NumberStage[] = [
  { id: 'numbers1', icon: '🔢', name: 'Números 1: até 100 e as centenas', category: 'numbers', challenge: 1,
    about: 'De zero a cem e as centenas até mil. Cuidado com as pegadinhas: thirteen × thirty, fifteen × fifty.' },
  { id: 'numbers2', icon: '🧮', name: 'Números 2: milhares, milhões e o zero "oh"', category: 'numbers', challenge: 1, after: 'numbers1',
    about: 'Milhares, milhões, bilhões e trilhões, os decimais com point e os números falados algarismo por algarismo (quarto 204 = two oh four, telefone, 007).' },
  { id: 'prices', icon: '💵', name: 'Preços', category: 'prices', challenge: 2, after: 'numbers1',
    about: 'Dólares e centavos (ou libras e pence, no sotaque britânico), do jeito completo e do jeito do dia a dia (twelve ninety-nine), dos centavos aos milhares.' },
  { id: 'times', icon: '🕒', name: 'Horas', category: 'times', challenge: 3, after: 'prices',
    about: 'Horas cheias, e meia, e quinze, de 5 em 5 minutos, a.m. e p.m., meio-dia e meia-noite, do jeito digital (seven forty-five) e do tradicional (a quarter to eight).' },
  { id: 'dates', icon: '📅', name: 'Datas 1: dia, mês e ordinais', category: 'dates', challenge: 4, after: 'times',
    about: 'Dia e mês com os ordinais (first, second, third, twenty-first…), os andares e os endereços.' },
  { id: 'years', icon: '🗓️', name: 'Datas 2: anos, décadas e séculos', category: 'dates', challenge: 4, after: 'dates',
    about: 'Anos em pares (1985 = nineteen eighty-five, 1905 = nineteen oh five), since e between, décadas, séculos, BC e AD.' },
  { id: 'measures', icon: '📏', name: 'Medidas', category: 'measures', challenge: 5, after: 'dates',
    about: 'Quilômetros e milhas, metros e jardas, altura, peso, litros e galões, temperatura e velocidade, sempre com a conversão.' },
  { id: 'conversions', icon: '🔁', name: 'Medidas 2: conversões', category: 'measures', challenge: 5, after: 'measures',
    about: 'Quantos km tem uma milha? 75 °F é frio ou calor? Você está acima do limite da placa? Perguntas de escolher, com a frase em inglês para memorizar e a tabela de cada medida.' },
  { id: 'math1', icon: '➕', name: 'Contas 1: as quatro operações', category: 'math', challenge: 6, after: 'measures',
    about: 'Contas fáceis faladas (plus, minus, times, divided by), com os algarismos na tela, e as frações (a half, a quarter, two thirds).' },
  { id: 'math2', icon: '✖️', name: 'Contas 2: porcentagem, potência e raiz', category: 'math', challenge: 7, after: 'math1',
    about: 'Porcentagem, ao quadrado e ao cubo, potência, raiz, média, decimais, negativos e os sinais > < ≠.',
    gate: { cefr: 'A2', km: 6000, text: 'chegar ao A2 (depois da fronteira do Brasil) ou ter 6.000 km' } },
  { id: 'geometry', icon: '📐', name: 'Contas 3: geometria', category: 'math', challenge: 7, after: 'math2',
    about: 'Metros quadrados e cúbicos, as formas, os sólidos e as medidas de comprimento, largura, altura e profundidade.',
    gate: { cefr: 'B1', km: 15000, text: 'chegar ao B1 (depois da fronteira da América do Sul) ou ter 15.000 km' } },
]

/**
 * The challenges of the trail page, each a folding block with its levels inside. The advanced box
 * holds the levels that wait for the trip (more advanced content goes there too); it stays out of
 * the final boss.
 */
const ALL_CHALLENGES = [
  { number: 1, icon: '🔢', name: 'Números', title: 'Desafio 1 · Números' },
  { number: 2, icon: '💵', name: 'Preços', title: 'Desafio 2 · Preços' },
  { number: 3, icon: '🕒', name: 'Horas', title: 'Desafio 3 · Horas' },
  { number: 4, icon: '📅', name: 'Datas', title: 'Desafio 4 · Datas' },
  { number: 5, icon: '📏', name: 'Medidas', title: 'Desafio 5 · Medidas' },
  { number: 6, icon: '➕', name: 'Contas', title: 'Desafio 6 · Contas' },
  { number: 7, icon: '🏔️', name: 'Desafio avançado', title: 'Desafio avançado', advanced: true },
].map((c) => ({ ...c, stages: NUMBER_STAGES.filter((s) => s.challenge === c.number) }))
export const NUMBER_CHALLENGES = ALL_CHALLENGES.filter((c) => !c.advanced)
export const ADVANCED_CHALLENGE = ALL_CHALLENGES.find((c) => c.advanced)!
/** "Desafio 4 · Datas 2: …" or "Desafio avançado · Contas 3: …", for Provas and headers. */
export const stageTitle = (stage: NumberStage) => `${stage.challenge === ADVANCED_CHALLENGE.number ? 'Desafio avançado' : `Desafio ${stage.challenge}`} · ${stage.name}`

export const stageById = (id: string) => NUMBER_STAGES.find((s) => s.id === id)

/** The stages the final boss asks about: all but the advanced box. */
export const CORE_STAGES = NUMBER_STAGES.filter((s) => s.challenge !== ADVANCED_CHALLENGE.number)

export const FINAL_BOSS = {
  id: 'final', icon: '🏆', name: 'Chefão dos números',
  about: `Um pouco de cada nível dos ${NUMBER_CHALLENGES.length} desafios. Quem vence ganha o 🔢 Selo dos números no Mural de conquistas.`,
}
export const NUMBERS_BADGE = '🔢 Selo dos números'

export const DECK_SIZE = 30
export const BOSS_ROUND = 20
export const FINAL_ROUND = 20
/** Share of the deck in yellow or green that brings the mini boss. */
export const BOSS_READY_SHARE = 0.8
/** Answers right to beat a boss (the same 70% as every test). */
export const BOSS_PASS = 0.7

export const numberLessonId = (stageId: string) => `num:${stageId}`
/** The card of one deck item: `num:numbers1:n13`. */
export const numberCardId = (stageId: string, itemId: string) => `num:${stageId}:${itemId}`

const lesson = (stageId: string, lessons: SchoolLesson[]) => lessons.find((l) => l.id === numberLessonId(stageId))
export const numberBeaten = (stageId: string, lessons: SchoolLesson[]) => !!lesson(stageId, lessons)?.passedAt

export const deckOf = (stage: NumberStage, uk: boolean) => DECKS[stage.id](uk)

/** Where the trip is, for the stages that wait for it. */
export interface TrailTrip { reachedCefr: Set<'A2' | 'B1'>; km: number }

/** Whether the trip has reached the point recommended for a level (only a hint: it never locks). */
export const gateOpen = (stage: NumberStage, trip: TrailTrip) => !stage.gate || trip.reachedCefr.has(stage.gate.cefr) || trip.km >= stage.gate.km

/** Whether a level is open: the first one always, the others after the mini boss before them. The trip never locks a level. */
export const numberStageOpen = (stage: NumberStage, lessons: SchoolLesson[]) => !stage.after || numberBeaten(stage.after, lessons)

/** The levels a mini boss opens. */
export const opensAfter = (stageId: string) => NUMBER_STAGES.filter((s) => s.after === stageId)

/** The final boss opens when the core mini bosses are beaten. */
export const finalOpen = (lessons: SchoolLesson[]) => CORE_STAGES.every((s) => numberBeaten(s.id, lessons))

/** Traffic-light counts of a stage's deck. */
export function deckLights(stage: NumberStage, cards: { id: string; fsrs: FsrsCard }[]) {
  const byId = new Map(cards.map((c) => [c.id, c]))
  // Cards never answered have no light; `unseen` counts them, `ready` counts the cards that count for the mini boss.
  const counts = { discovering: 0, learning: 0, learned: 0, unseen: 0, ready: 0 }
  for (const item of deckOf(stage, false)) {
    const card = byId.get(numberCardId(stage.id, item.id))
    const light = card && lightOf(card.fsrs)
    if (light) counts[light]++
    else if (!card) counts.unseen++
    if (card && countsForBoss(card.fsrs)) counts.ready++
  }
  return counts
}

/** Whether 80% of the deck is yellow or green. */
export function bossReady(stage: NumberStage, cards: { id: string; fsrs: FsrsCard }[]) {
  const c = deckLights(stage, cards)
  return c.ready >= Math.ceil(DECK_SIZE * BOSS_READY_SHARE)
}

type Rng = () => number

function shuffle<T>(items: T[], rng: Rng): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** The right option plus three wrong ones: classic confusions first, then the closest items of the deck. */
function options(right: string, item: DeckItem, deck: DeckItem[], label: (i: DeckItem) => string, rng: Rng, confusions: string[] = []): string[] {
  const near = deck.filter((d) => d.id !== item.id)
    .map((d) => ({ d, gap: Math.abs((d.value ?? 0) - (item.value ?? 0)) + rng() * 0.01 }))
    .sort((a, b) => a.gap - b.gap)
    .map(({ d }) => label(d))
  const wrong = [...new Set([...confusions, ...near.slice(0, 6)])].filter((o) => o !== right)
  return shuffle([right, ...shuffle(wrong.slice(0, 5), rng).slice(0, 3)], rng)
}

/** One question about a deck item, in the given way of asking. */
export function askItem(stage: NumberStage, item: DeckItem, deck: DeckItem[], mode: AskMode, rng: Rng = Math.random): Exercise {
  const said = mainWords(item.words)
  const base = { category: stage.category, words: item.words, tip: item.tip, reveal: item.reveal, input: item.input, note: item.note, itemId: item.id, pt: item.pt, guide: item.guide }
  if (mode === 'quiz' && item.choices) {
    return { ...base, instruction: 'Escolha a resposta certa.', shown: item.shown, mode: 'choice', answer: item.choices[0], options: shuffle(item.choices, rng) }
  }
  if (mode === 'read') {
    return { ...base, instruction: 'Como se diz em inglês?', shown: item.shown, mode: 'choice', answer: said, options: options(said, item, deck, (d) => mainWords(d.words), rng, item.confusions) }
  }
  if (mode === 'hear') {
    return { ...base, instruction: 'Ouça e escolha o que foi dito.', shown: '', speech: item.speech ?? said, mode: 'choice', answer: item.shown, options: options(item.shown, item, deck, (d) => d.shown, rng) }
  }
  const typed = item.typed ?? item.shown
  const check = item.check ?? ((t: string) => t.trim() === typed)
  if (mode === 'listen') {
    return { ...base, instruction: item.question ? 'Ouça a conta e digite o resultado.' : 'Ouça e digite em algarismos.', shown: item.question ?? '', speech: item.speech ?? said, mode: 'type', answer: typed, check }
  }
  return { ...base, instruction: item.question ? 'Leia a conta e digite o resultado.' : 'Escreva em algarismos.', shown: item.question ? said.replace(/ is [^,]+$/, '') : said, mode: 'type', answer: typed, check }
}

const pickMode = (item: DeckItem, rng: Rng): AskMode => item.modes[Math.floor(rng() * item.modes.length)]

/** A training round: the whole deck, the reddest cards first, each asked in one of its ways. */
export function trainingRound(stage: NumberStage, uk: boolean, cards: { id: string; fsrs: FsrsCard }[], rng: Rng = Math.random): Exercise[] {
  const deck = deckOf(stage, uk)
  const byId = new Map(cards.map((c) => [c.id, c]))
  const rank = (item: DeckItem) => {
    const card = byId.get(numberCardId(stage.id, item.id))
    return card ? { discovering: 0, learning: 1, learned: 2 }[lightOf(card.fsrs) ?? 'discovering'] : 0
  }
  const ordered = shuffle(deck, rng).sort((a, b) => rank(a) - rank(b))
  return ordered.map((item) => askItem(stage, item, deck, pickMode(item, rng), rng))
}

/** A mini boss: 20 different cards of the deck, mixed ways of asking. */
export function bossRound(stage: NumberStage, uk: boolean, rng: Rng = Math.random): Exercise[] {
  const deck = deckOf(stage, uk)
  return shuffle(deck, rng).slice(0, BOSS_ROUND).map((item) => askItem(stage, item, deck, pickMode(item, rng), rng))
}

/** The final boss: cards from every core stage, as even as possible, shuffled; no card twice. */
export function finalQuestions(uk: boolean, rng: Rng = Math.random): Exercise[] {
  const perStage = Math.ceil(FINAL_ROUND / CORE_STAGES.length)
  const list = CORE_STAGES.flatMap((stage) => {
    const deck = deckOf(stage, uk)
    return shuffle(deck, rng).slice(0, perStage).map((item) => askItem(stage, item, deck, pickMode(item, rng), rng))
  })
  return shuffle(list, rng).slice(0, FINAL_ROUND)
}
