import type { SchoolLesson } from '../db/db.ts'
import { reached, type Milestone, type TripState } from '../game/features.ts'
import { words, type DictationItem } from './dictation.ts'

// The dictation trail: eight stages from short sentences to two sentences in a row, each one
// closed by a mini boss. A stage opens when the previous mini boss is beaten; the trip milestone
// is only a recommendation (the sentences always come from the words already studied).
// Kept free of React and of the database so it is easy to test.

export interface DictationStage {
  id: string
  icon: string
  name: string
  /** One or two lines for the trail page. */
  about: string
  /** The trip milestone (a beaten boss) recommended for the stage: a hint, never a lock. */
  opens: Milestone
  /** Whether a sentence fits the stage. */
  fits: (item: DictationItem) => boolean
  /** The 🐢 slow button is there (the early stages). */
  slow: boolean
  /** How many times a sentence can be heard; undefined = as many as needed. */
  maxPlays?: number
  /** Two sentences are read as one dictation. */
  pairs?: boolean
  /** Sentences that complete a round when too few fit (the everyday phrases are still few). */
  fallback?: (item: DictationItem) => boolean
}

const count = (item: DictationItem) => words(item.text).length
/** I'm, don't, it's, can't, we're, I've, you'll, she'd… */
export const hasContraction = (text: string) => /\b[a-z]+['’](m|s|t|re|ve|ll|d)\b/i.test(text)

export const STAGES: DictationStage[] = [
  { id: 'short', icon: '🚲', name: 'Frases curtas', opens: 'en:a1:04', slow: true,
    about: 'Frases de 4 a 6 palavras. Ouça quantas vezes quiser, inclusive devagar 🐢.',
    fits: (d) => count(d) >= 4 && count(d) <= 6 },
  { id: 'medium', icon: '🛵', name: 'Frases médias', opens: 'en:a1:06', slow: true,
    about: 'Frases de 7 a 9 palavras: segure a frase inteira na cabeça antes de escrever.',
    fits: (d) => count(d) >= 7 && count(d) <= 9 },
  { id: 'contractions', icon: '🔗', name: 'Contrações', opens: 'en:a1:08', slow: true,
    about: "I'm, don't, it's, can't… No áudio elas parecem uma palavra só. Escreva com o apóstrofo.",
    fits: (d) => hasContraction(d.text) && count(d) <= 12 },
  { id: 'long', icon: '🚗', name: 'Frases longas', opens: 'en:a1:12', slow: true,
    about: 'Frases de 10 palavras ou mais. Dica: escreva em pedaços, ouvindo de novo.',
    fits: (d) => count(d) >= 10 },
  { id: 'speed', icon: '⏩', name: 'Velocidade normal', opens: 'en:a2:04', slow: false, maxPlays: 2,
    about: 'Sem o 🐢: cada frase toca no ritmo normal e pode ser ouvida só 2 vezes, como numa conversa de verdade.',
    fits: (d) => count(d) >= 6 },
  { id: 'questions', icon: '❓', name: 'Perguntas e respostas', opens: 'en:a2:08', slow: false, maxPlays: 2,
    about: 'Perguntas (e as falas dos mini-diálogos, quando você chegar a eles). Repare na entonação que sobe.',
    fits: (d) => d.text.trim().endsWith('?') || !!d.fromDialogue },
  { id: 'phrases', icon: '💬', name: 'Frases do dia a dia', opens: 'en:a2:10', slow: false, maxPlays: 2,
    about: 'Expressões prontas que se ouve na rua, no hotel, no restaurante (e, enquanto elas forem poucas, frases curtas das últimas cidades).',
    fits: (d) => !!d.everyday, fallback: (d) => !d.everyday && count(d) >= 4 && count(d) <= 8 },
  { id: 'pairs', icon: '📜', name: 'Duas frases seguidas', opens: 'en:b1:01', slow: false, maxPlays: 2, pairs: true,
    about: 'Um trechinho de duas frases de uma vez só.',
    fits: (d) => count(d) >= 4 && count(d) <= 8 },
]

export const TRAIN_ROUND = 10
export const BOSS_ROUND = 8
/** Words right, over all the boss's sentences, to beat it (the same 70% as every test). */
export const BOSS_PASS = 0.7
/** Sentences practiced in a stage before its mini boss shows up. */
export const BOSS_AFTER = TRAIN_ROUND

export const stageLessonId = (stageId: string) => `dict:${stageId}`
export const stageBeaten = (stageId: string, lessons: SchoolLesson[]) =>
  !!lessons.find((l) => l.id === stageLessonId(stageId))?.passedAt

/** Whether the stage at this index is open: the first always, the others after the previous mini boss. */
export function stageOpen(index: number, lessons: SchoolLesson[]): boolean {
  if (!STAGES[index]) return false
  return index === 0 || stageBeaten(STAGES[index - 1].id, lessons)
}

/** Whether the trip has reached the point recommended for the stage. */
export const stageOnTime = (index: number, trip: TripState) => reached(STAGES[index].opens, trip)

/**
 * A round for a stage: the sentences that fit it, shuffled; for the two-sentence stage, pairs of
 * sentences joined into one text.
 */
export function stageRound(stage: DictationStage, pool: DictationItem[], size: number, rng: () => number = Math.random): DictationItem[] {
  const fitting = shuffle(pool.filter(stage.fits), rng)
  const fallback = stage.fallback
  if (fallback && fitting.length < size) fitting.push(...shuffle(pool.filter((item) => fallback(item) && !fitting.includes(item)), rng).slice(0, size - fitting.length))
  if (!stage.pairs) return fitting.slice(0, size)
  const out: DictationItem[] = []
  for (let i = 0; i + 1 < fitting.length && out.length < size; i += 2) {
    const [a, b] = [fitting[i], fitting[i + 1]]
    out.push({ senseId: a.senseId, text: `${a.text} ${b.text}`, pt: a.pt && b.pt ? `${a.pt} ${b.pt}` : undefined })
  }
  return out
}

/** Mini boss result: words right over all words of all its sentences. */
export function bossAccuracy(results: { right: number; total: number }[]): number {
  const total = results.reduce((s, r) => s + r.total, 0)
  return total ? results.reduce((s, r) => s + r.right, 0) / total : 0
}

// Free practice grows with the trail.
export type FreeMode = 'mixed' | 'topic' | 'hardest'
export const FREE_MODES: { id: FreeMode; icon: string; name: string; about: string; afterStage: string }[] = [
  { id: 'mixed', icon: '🔀', name: 'Misturado', about: 'Frases de todas as palavras que você já estudou, a maioria das últimas cidades.', afterStage: 'short' },
  { id: 'topic', icon: '🗂️', name: 'Por assunto', about: 'Escolha um assunto (comida, viagem, trabalho…) entre os que você já estudou.', afterStage: 'medium' },
  { id: 'hardest', icon: '🎯', name: 'As que mais errei', about: 'As frases e palavras em que você mais tropeçou nos ditados.', afterStage: 'contractions' },
]
export const freeModeOpen = (mode: FreeMode, lessons: SchoolLesson[]) =>
  stageBeaten(FREE_MODES.find((m) => m.id === mode)!.afterStage, lessons)

function shuffle<T>(list: T[], rng: () => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
