import type { SchoolLesson } from '../db/db.ts'
import { distinct } from '../game/distinct.ts'
import { exerciseKey, makeExercise, makeFirstNumbersExercise, makeYearExercise, type Category, type Exercise, type Level } from './exercises.ts'

// The numbers trail: seven stages, each closed by a mini boss, and a final boss that puts a badge
// on the Mural de conquistas. Unlike the IPA and dictation trails it doesn't wait for the trip
// (numbers don't depend on the words studied): a stage opens when the previous mini boss is beaten.
// Colors stay in the free practice. Kept free of React and of the database so it is easy to test.

type Make = (uk: boolean, rng: () => number) => Exercise

export interface NumberStage {
  id: string
  icon: string
  name: string
  /** One or two lines for the trail page. */
  about: string
  make: Make
  /** The harder version used by the final boss. */
  hard: Make
}

const mix = (category: Category, levels: Level[]): Make => (uk, rng) =>
  makeExercise(category, levels[Math.floor(rng() * levels.length)], uk, rng)
const bigOrYear = (levels: Level[]): Make => (uk, rng) => (rng() < 0.4 ? makeYearExercise(uk, rng) : mix('numbers', levels)(uk, rng))

export const NUMBER_STAGES: NumberStage[] = [
  { id: 'to100', icon: '🔢', name: 'Números até 100 e as centenas', make: makeFirstNumbersExercise, hard: makeFirstNumbersExercise,
    about: 'De zero a cem, as centenas até mil (one hundred, two hundred… one thousand) e os nomes dos grandes: million, billion e trillion. Cuidado com as pegadinhas: thirteen × thirty, fifteen × fifty.' },
  { id: 'times', icon: '🕒', name: 'Horas', make: mix('times', [1, 2]), hard: mix('times', [2, 3]),
    about: 'Horas cheias, e meia, e quinze e de 5 em 5 minutos, do jeito digital (seven forty-five) e do tradicional (a quarter to eight).' },
  { id: 'dates', icon: '📅', name: 'Datas', make: mix('dates', [1, 2]), hard: mix('dates', [2]),
    about: 'Dia e mês em inglês, com os ordinais: first, second, third, twenty-first…' },
  { id: 'prices', icon: '💵', name: 'Preços', make: mix('prices', [1, 2]), hard: mix('prices', [2, 3]),
    about: 'Dólares e centavos, do cafezinho ao aluguel do carro.' },
  { id: 'big', icon: '🏙️', name: 'Números grandes e anos', make: bigOrYear([2, 3]), hard: bigOrYear([3]),
    about: 'Centenas, milhares, milhões e anos, que se dizem em pares: 1985 = nineteen eighty-five.' },
  { id: 'measures', icon: '📏', name: 'Medidas', make: mix('measures', [1, 2]), hard: mix('measures', [2, 3]),
    about: 'Quilômetros e milhas, quilos e libras, litros e galões: as medidas que aparecem na estrada.' },
  { id: 'math', icon: '➗', name: 'Contas', make: mix('math', [1, 2]), hard: mix('math', [2, 3]),
    about: 'Contas faladas: plus, minus, times e divided by. Ouça a conta e digite o resultado.' },
]

export const FINAL_BOSS = {
  id: 'final', icon: '🏆', name: 'Chefão dos números',
  about: 'Um pouco de cada etapa, no nível mais difícil. Quem vence ganha o 🔢 Selo dos números no Mural de conquistas.',
}
export const NUMBERS_BADGE = '🔢 Selo dos números'

export const TRAIN_ROUND = 10
export const BOSS_ROUND = 10
export const FINAL_ROUND = 14
/** Answers right to beat a boss (the same 70% as every test). */
export const BOSS_PASS = 0.7
/** Practice answers in a stage before its mini boss shows up. */
export const BOSS_AFTER = 10

export const numberLessonId = (stageId: string) => `num:${stageId}`
const lesson = (stageId: string, lessons: SchoolLesson[]) => lessons.find((l) => l.id === numberLessonId(stageId))
export const numberBeaten = (stageId: string, lessons: SchoolLesson[]) => !!lesson(stageId, lessons)?.passedAt
export const numberTrained = (stageId: string, lessons: SchoolLesson[]) => lesson(stageId, lessons)?.trained ?? 0

/** Whether the stage at this index is open: the first one always, the others after the previous mini boss. */
export const numberStageOpen = (index: number, lessons: SchoolLesson[]) =>
  index === 0 || (index < NUMBER_STAGES.length && numberBeaten(NUMBER_STAGES[index - 1].id, lessons))
/** The final boss opens when all seven mini bosses are beaten. */
export const finalOpen = (lessons: SchoolLesson[]) => NUMBER_STAGES.every((s) => numberBeaten(s.id, lessons))

/** A training round or mini boss of one stage. */
export const stageQuestions = (stage: NumberStage, count: number, uk: boolean, rng: () => number = Math.random) =>
  distinct(count, () => stage.make(uk, rng), exerciseKey)

/** The final boss: two questions of each stage, the harder kind, shuffled. */
export function finalQuestions(uk: boolean, rng: () => number = Math.random): Exercise[] {
  const list = NUMBER_STAGES.flatMap((s) => distinct(2, () => s.hard(uk, rng), exerciseKey))
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list.slice(0, FINAL_ROUND)
}
