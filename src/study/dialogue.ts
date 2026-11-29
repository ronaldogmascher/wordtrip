import type { Dialogue, DialogueTurn } from '../content/types.ts'
import { checkAnswer, type AnswerCheck } from './answer.ts'

// Mini-dialogues and boss conversations: how each of the traveler's lines is answered and checked.
// Kept free of React so it is easy to test.

export interface TurnResult {
  /** Index of the turn in the dialogue. */
  turn: number
  given: string
  check: AnswerCheck
}

/** The traveler's lines, the ones that are answered. */
export const yourTurns = (d: Dialogue) => d.turns.map((t, i) => ({ t, i })).filter(({ t }) => t.speaker === 'you')

export const hasGap = (t: DialogueTurn) => t.text.includes('____')

/**
 * Whether a line is typed: only blanks, only once the card has moved on to typing (or in the boss),
 * and never the blanks marked as too open to type.
 */
export const isTyped = (t: DialogueTurn, typing: boolean) => typing && hasGap(t) && !t.choiceOnly

/** What the line looks like once answered: the blank filled in, or the whole line. */
export const filled = (t: DialogueTurn) => (hasGap(t) ? t.text.replace('____', t.answer ?? '') : t.text)

/** The right option and the wrong ones, shuffled. */
export function turnOptions(t: DialogueTurn, random = Math.random): string[] {
  const right = hasGap(t) ? (t.answer ?? '') : t.text
  return [right, ...(t.wrong ?? [])].sort(() => random() - 0.5)
}

/** Checks an answer: typed blanks accept every word that fits (with small typos); choices are exact. */
export function checkTurn(t: DialogueTurn, given: string, typed: boolean): AnswerCheck {
  if (!hasGap(t)) return given === t.text ? 'correct' : 'wrong'
  const answers = [t.answer ?? '', ...(t.accepted ?? [])]
  if (!typed) return given === t.answer ? 'correct' : 'wrong'
  const order: AnswerCheck[] = ['correct', 'typo', 'wrong']
  return answers.map((a) => checkAnswer(given, a)).sort((a, b) => order.indexOf(a) - order.indexOf(b))[0]
}

/** Right lines (typos count as right) out of all the traveler's lines. */
export const rightCount = (results: TurnResult[]) => results.filter((r) => r.check !== 'wrong').length
