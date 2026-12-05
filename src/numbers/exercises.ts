import type { GuideId } from './guides.ts'
import { distinct } from '../game/distinct.ts'
import {
  dateToWords, formatPrice, formatTime, MONTHS_PT, measureToWords, numberToWords, OPERATIONS, priceToWords,
  timeToWords, UNITS, yearToWords,
} from './words.ts'

// Random practice questions for numbers, times, prices, dates, measures and spoken math.

export type Category = 'numbers' | 'times' | 'prices' | 'dates' | 'measures' | 'math' | 'colors'
export type Level = 1 | 2 | 3

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: 'numbers', label: 'Números', icon: '🔢' },
  { id: 'times', label: 'Horas', icon: '🕒' },
  { id: 'prices', label: 'Preços', icon: '💵' },
  { id: 'dates', label: 'Datas', icon: '📅' },
  { id: 'measures', label: 'Medidas', icon: '📏' },
  { id: 'math', label: 'Contas', icon: '➗' },
  { id: 'colors', label: 'Cores', icon: '🎨' },
]

export const LEVELS: { id: Level; label: string }[] = [
  { id: 1, label: 'Fácil' },
  { id: 2, label: 'Médio' },
  { id: 3, label: 'Difícil' },
]

export interface Exercise {
  category: Category
  /** What the question asks, in Portuguese. */
  instruction: string
  /** Text shown on the card (empty for listening questions). */
  shown: string
  /** Text read aloud by the browser voice, if any. */
  speech?: string
  mode: 'type' | 'choice'
  /** The right answer as shown after answering. */
  answer: string
  /** Choice questions: the options, one of them equal to `answer`. */
  options?: string[]
  /** Type questions: how to compare what was typed with the answer. */
  check?: (typed: string) => boolean
  /** The answer in words, shown and read after answering. */
  words: string
  tip?: string
  /** Color questions: the CSS color painted on the card. */
  swatch?: string
  /** Shown after answering: the whole thing in digits (math: "4 ÷ 4 = 1"). */
  reveal?: string
  /** Keyboard for typed answers (defaults by category). */
  input?: 'numeric' | 'decimal' | 'time' | 'text'
  /** A remark for a typed answer accepted as right (a decimal comma). */
  note?: (typed: string) => string | undefined
  /** Trail questions: the deck card asked. */
  itemId?: string
  /** Quiz questions: the translation of `words`. */
  pt?: string
  /** A conversion table folded under the answer. */
  guide?: GuideId
}

type Rng = () => number

const int = (rng: Rng, min: number, max: number) => Math.floor(rng() * (max - min + 1)) + min
const pick = <T,>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)]

function shuffle<T>(rng: Rng, items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** The right answer plus up to three different wrong ones, shuffled. */
function choices(rng: Rng, answer: string, candidates: string[]): string[] {
  const wrong = [...new Set(candidates.filter((c) => c !== answer))]
  return shuffle(rng, [answer, ...shuffle(rng, wrong).slice(0, 3)])
}

const digitsOnly = (text: string) => text.replace(/\D/g, '')

/** Reads "$1,299.99", "1299.99" or "1299,99" as cents. */
export function parsePrice(text: string): number | null {
  const t = text.replace(/[$£\s]/g, '')
  let normalized: string
  if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(t)) normalized = t.replace(/,/g, '')
  else if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t)) normalized = t.replace(/\./g, '').replace(',', '.')
  else normalized = t.replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  const [whole, frac = ''] = normalized.split('.')
  return Number(whole) * 100 + Number(frac.padEnd(2, '0'))
}

function numberMax(level: Level): number {
  return level === 1 ? 100 : level === 2 ? 1000 : 1_000_000
}

function numberQuestion(rng: Rng, level: Level, uk: boolean): Exercise {
  const max = numberMax(level)
  let n = int(rng, 0, max)
  // Hard level: mostly round-ish big numbers, like prices of cars or populations.
  if (level === 3 && rng() < 0.6) n = int(rng, 1, 999) * pick(rng, [100, 1000])
  return numberExercise(rng, n, uk)
}

const BIG_NAMES: [number, string][] = [[1_000, 'one thousand'], [1_000_000, 'one million'], [1_000_000_000, 'one billion'], [1_000_000_000_000, 'one trillion']]

/**
 * The first numbers stage: 0 to 100 most of the time, the hundreds up to a thousand (100, 200…
 * 1,000) and the names of the big ones (a million, a billion, a trillion).
 */
export function makeFirstNumbersExercise(uk: boolean, rng: Rng = Math.random): Exercise {
  const roll = rng()
  if (roll < 0.6) return numberExercise(rng, int(rng, 0, 100), uk)
  if (roll < 0.88) return numberExercise(rng, int(rng, 1, 10) * 100, uk)
  const [n, words] = pick(rng, BIG_NAMES.slice(1))
  return {
    category: 'numbers', instruction: 'Como se diz este número?', shown: n.toLocaleString('en-US'), mode: 'choice',
    answer: words, options: choices(rng, words, BIG_NAMES.map(([, w]) => w)), words,
    tip: 'thousand = mil · million = milhão · billion = bilhão (mil milhões) · trillion = trilhão',
  }
}

function numberExercise(rng: Rng, n: number, uk: boolean): Exercise {
  const words = numberToWords(n, uk)
  if (rng() < 0.5) {
    return {
      category: 'numbers', instruction: 'Ouça e digite o número em algarismos.', shown: '', speech: words,
      mode: 'type', answer: n.toLocaleString('en-US'), check: (t) => digitsOnly(t) === String(n), words,
    }
  }
  // Classic confusions: 13/30, 15/50, one digit off, a zero more or less.
  const confusions = [n + 1, Math.max(0, n - 1), n * 10, Math.floor(n / 10), n + 10, n + 100]
  if (n >= 13 && n <= 19) confusions.push((n - 10) * 10)
  if (n % 10 === 0 && n >= 30 && n <= 90) confusions.push(n / 10 + 10)
  return {
    category: 'numbers', instruction: 'Como se diz este número?', shown: n.toLocaleString('en-US'), mode: 'choice',
    answer: words, options: choices(rng, words, confusions.filter((c) => c <= 999_999_999).map((c) => numberToWords(c, uk))),
    words,
  }
}

/** Noon and midnight: 12:00 has its own words, besides "twelve o'clock". */
function noonQuestion(rng: Rng): Exercise {
  const noon = rng() < 0.5
  const answer = noon ? 'noon' : 'midnight'
  const words = noon ? "noon, or midday, or twelve p.m." : 'midnight, or twelve a.m.'
  if (rng() < 0.4) {
    return {
      category: 'times', instruction: 'Ouça e digite a hora.', shown: '', speech: `It's ${answer}.`,
      mode: 'type', answer: '12:00', check: (t) => digitsOnly(t) !== '' && ['1200', '0000', '2400'].includes(digitsOnly(t).padStart(4, '0')),
      words, tip: 'noon (ou midday) = meio-dia; midnight = meia-noite.',
    }
  }
  return {
    category: 'times', instruction: `Como se diz ${noon ? 'meio-dia' : 'meia-noite'}?`, shown: noon ? '12:00' : '00:00', mode: 'choice', answer,
    options: choices(rng, answer, [noon ? 'midnight' : 'noon', 'half past twelve', 'a quarter to one', 'twelve thirty']), words,
    tip: 'noon (ou midday) = meio-dia; midnight = meia-noite. Também se diz "twelve o\'clock".',
  }
}

function timeQuestion(rng: Rng, level: Level): Exercise {
  if (rng() < 0.12) return noonQuestion(rng)
  const h = int(rng, 1, 12)
  const m = level === 1 ? pick(rng, [0, 15, 30, 45]) : level === 2 ? int(rng, 0, 11) * 5 : int(rng, 0, 59)
  const { digital, traditional } = timeToWords(h, m)
  const shown = formatTime(h, m)
  // A comma and "or" make the voice pause between the two ways of saying it.
  const both = digital === traditional ? digital : `${digital}, or ${traditional}`
  if (rng() < 0.5) {
    const said = rng() < 0.5 ? digital : traditional
    return {
      category: 'times', instruction: 'Ouça e digite a hora.', shown: '', speech: `It's ${said}.`,
      mode: 'type', answer: shown, check: (t) => digitsOnly(t).replace(/^0/, '') === digitsOnly(shown), words: both,
      tip: 'Em inglês, "half past seven" = 7:30 e "a quarter to eight" = 7:45.',
    }
  }
  const useTraditional = m !== 0 && rng() < 0.6
  const answer = useTraditional ? traditional : digital
  const others = [[h, (m + 15) % 60], [h % 12 + 1, m], [h, (m + 30) % 60], [h === 1 ? 12 : h - 1, m]].map(([hh, mm]) => {
    const w = timeToWords(hh, mm)
    return useTraditional ? w.traditional : w.digital
  })
  return {
    category: 'times', instruction: 'Como se diz esta hora?', shown, mode: 'choice', answer,
    options: choices(rng, answer, others), words: both,
  }
}

function priceQuestion(rng: Rng, level: Level, uk: boolean): Exercise {
  const dollars = level === 1 ? int(rng, 1, 20) : level === 2 ? int(rng, 10, 500) : int(rng, 500, 25_000)
  const cents = dollars * 100 + (rng() < 0.7 ? pick(rng, [99, 50, 95, 25, 49]) : int(rng, 0, 99))
  const words = priceToWords(cents, uk)
  const shown = formatPrice(cents, uk)
  return {
    category: 'prices', instruction: 'Ouça o preço e digite o valor (ex.: 12.99).', shown: '', speech: `It costs ${words}.`,
    mode: 'type', answer: shown, check: (t) => parsePrice(t) === cents, words,
    tip: `Na fala do dia a dia também se diz só os números: "twelve ninety-nine" = ${uk ? '£' : '$'}12.99.`,
  }
}

function dateQuestion(rng: Rng, level: Level, uk: boolean): Exercise {
  const month = int(rng, 0, 11)
  const day = level === 1 ? int(rng, 1, 10) : int(rng, 1, 28)
  const answer = dateToWords(month, day, uk)
  const others = [
    dateToWords(month, day % 28 + 1, uk), dateToWords((month + 1) % 12, day, uk),
    dateToWords(month, day > 3 ? day - 2 : day + 3, uk), dateToWords((month + 11) % 12, day, uk),
  ]
  return {
    category: 'dates', instruction: 'Como se diz esta data em inglês?', shown: `${day} de ${MONTHS_PT[month]}`,
    mode: 'choice', answer, options: choices(rng, answer, others), words: answer,
    tip: uk ? undefined : 'Nos EUA a data escrita vem com o mês primeiro: 3/7 é 7 de março!',
  }
}

function measureQuestion(rng: Rng, level: Level, uk: boolean): Exercise {
  const unit = pick(rng, level === 1 ? UNITS.slice(0, 7) : UNITS)
  const amount = level === 3 ? int(rng, 1, 2000) : int(rng, 1, 100)
  const answer = measureToWords(amount, unit, uk)
  const others = shuffle(rng, UNITS.filter((u) => u !== unit)).slice(0, 3).map((u) => measureToWords(amount, u, uk))
  return {
    category: 'measures', instruction: 'Como se diz esta medida?', shown: `${amount.toLocaleString('en-US')} ${unit.symbol}`,
    mode: 'choice', answer, options: choices(rng, answer, others), words: answer,
    tip: `${unit.symbol} = ${unit.pt}`,
  }
}

function mathQuestion(rng: Rng, level: Level, uk: boolean): Exercise {
  const op = pick(rng, level === 1 ? OPERATIONS.slice(0, 2) : OPERATIONS)
  const top = level === 1 ? 10 : level === 2 ? 20 : 100
  let a = int(rng, 1, top)
  let b = int(rng, 1, top)
  let result: number
  if (op.symbol === '+') result = a + b
  else if (op.symbol === '−') {
    if (b > a) [a, b] = [b, a]
    result = a - b
  } else if (op.symbol === '×') {
    b = int(rng, 2, level === 3 ? 12 : 10)
    result = a * b
  } else {
    b = int(rng, 2, 10)
    result = int(rng, 1, level === 3 ? 20 : 10)
    a = b * result
  }
  const question = `What is ${numberToWords(a, uk)} ${op.words} ${numberToWords(b, uk)}?`
  return {
    category: 'math', instruction: 'Ouça a conta e digite o resultado.', shown: '', speech: question, mode: 'type',
    answer: String(result), check: (t) => digitsOnly(t) === String(result) && t.trim() !== '',
    words: `${numberToWords(a, uk)} ${op.words} ${numberToWords(b, uk)} is ${numberToWords(result, uk)}`,
    tip: 'plus = mais · minus = menos · times = vezes · divided by = dividido por',
  }
}

/** Years, said in pairs ("nineteen eighty-five"), except 2000–2009 ("two thousand five"). */
export function makeYearExercise(uk: boolean, rng: Rng = Math.random): Exercise {
  const year = rng() < 0.3 ? int(rng, 2000, 2030) : int(rng, 1500, 1999)
  const words = yearToWords(year, uk)
  const tip = 'Os anos se dizem em pares: 1985 = nineteen eighty-five. De 2000 a 2009: two thousand (and) five.'
  if (rng() < 0.5) {
    return {
      category: 'numbers', instruction: 'Ouça e digite o ano em algarismos.', shown: '', speech: `In ${words}.`,
      mode: 'type', answer: String(year), check: (t) => digitsOnly(t) === String(year), words, tip,
    }
  }
  const others = [year + 1, year - 10, year + 100, year - 1, year + 20].map((y) => yearToWords(y, uk))
  return { category: 'numbers', instruction: 'Como se diz este ano?', shown: String(year), mode: 'choice', answer: words, options: choices(rng, words, others), words, tip }
}

/** Colors: [American spelling, British spelling, Portuguese, CSS color]. Basic ones first. */
export const COLORS: [string, string, string, string][] = [
  ['red', 'red', 'vermelho', '#dc2626'],
  ['blue', 'blue', 'azul', '#2563eb'],
  ['green', 'green', 'verde', '#16a34a'],
  ['yellow', 'yellow', 'amarelo', '#facc15'],
  ['black', 'black', 'preto', '#111111'],
  ['white', 'white', 'branco', '#ffffff'],
  ['orange', 'orange', 'laranja', '#f97316'],
  ['pink', 'pink', 'rosa', '#f472b6'],
  ['purple', 'purple', 'roxo', '#7e22ce'],
  ['brown', 'brown', 'marrom', '#7c4a1e'],
  ['gray', 'grey', 'cinza', '#9ca3af'],
  // Level 2 and up
  ['light blue', 'light blue', 'azul-claro', '#93c5fd'],
  ['dark green', 'dark green', 'verde-escuro', '#14532d'],
  ['navy blue', 'navy blue', 'azul-marinho', '#1e3a8a'],
  ['beige', 'beige', 'bege', '#e8d8b8'],
  ['gold', 'gold', 'dourado', '#d4a017'],
  ['silver', 'silver', 'prateado', '#c0c0c0'],
  ['turquoise', 'turquoise', 'turquesa', '#14b8a6'],
  ['dark red', 'dark red', 'vermelho-escuro', '#7f1d1d'],
  ['light green', 'light green', 'verde-claro', '#86efac'],
]
const BASIC_COLORS = 11

/** Level 1: pick the name of a basic color. Level 2: more shades. Level 3: type the name. */
function colorQuestion(rng: Rng, level: Level, uk: boolean): Exercise {
  const pool = level === 1 ? COLORS.slice(0, BASIC_COLORS) : COLORS
  const color = pick(rng, pool)
  const name = (c: (typeof COLORS)[number]) => (uk ? c[1] : c[0])
  const answer = name(color)
  const base = { category: 'colors' as const, shown: '', swatch: color[3], words: `It's ${answer}.`, tip: `${answer} = ${color[2]}` }
  if (level === 3) {
    const spellings = new Set([color[0], color[1]])
    return {
      ...base, instruction: 'Que cor é esta? Digite o nome em inglês.', mode: 'type', answer,
      check: (t) => spellings.has(t.trim().toLowerCase().replace(/-/g, ' ').replace(/\s+/g, ' ')),
    }
  }
  return { ...base, instruction: 'Que cor é esta?', mode: 'choice', answer, options: choices(rng, answer, pool.map(name)) }
}

const GENERATORS: Record<Category, (rng: Rng, level: Level, uk: boolean) => Exercise> = {
  numbers: numberQuestion,
  times: (rng, level) => timeQuestion(rng, level),
  prices: priceQuestion,
  dates: dateQuestion,
  measures: measureQuestion,
  math: mathQuestion,
  colors: colorQuestion,
}

export function makeExercise(category: Category, level: Level, uk: boolean, rng: Rng = Math.random): Exercise {
  return GENERATORS[category](rng, level, uk)
}

/** A practice session: `count` questions from the chosen categories, mixed. */
export function makeSession(categories: Category[], level: Level, uk: boolean, count = 10, rng: Rng = Math.random): Exercise[] {
  return distinct(count, (i) => makeExercise(categories[i % categories.length], level, uk, rng), exerciseKey)
    .sort(() => rng() - 0.5)
}

/** What makes two questions the same (for rounds without repeats). */
export function exerciseKey(e: Exercise): string {
  return `${e.category}|${e.shown}|${e.speech ?? ''}|${e.answer}`
}

/**
 * Formats typed digits as a clock, filling from the right like a cash machine:
 * "7" → "00:07", "745" → "07:45", "1230" → "12:30". Extra digits are ignored.
 */
export function maskTime(typed: string): string {
  const digits = typed.replace(/\D/g, '').replace(/^0+/, '').slice(0, 4)
  if (!digits) return ''
  const padded = digits.padStart(4, '0')
  return `${padded.slice(0, 2)}:${padded.slice(2)}`
}
