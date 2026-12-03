import type { GapSentence, Tense } from '../../types.ts'

// Extra example sentences, added to each card's own one: the card shows a different sentence each
// time it comes back. Forms grow with the trip (third person -s and plurals from the start, past
// tense near the end of A1, perfect tenses from A2 on).

const TENSES: Record<string, Tense> = { p: 'present simple', c: 'present continuous', s: 'past simple', r: 'past continuous', f: 'future (will)', i: 'imperative', m: 'modal verb' }

/** `x('She ____ two cats.', 'has', 'Ela tem dois gatos.', 'p')`; the last letter is the tense (none for no verb). */
export const x = (text: string, answer: string, pt: string, tense?: keyof typeof TENSES): GapSentence =>
  ({ text, answer, pt, ...(tense ? { tense: TENSES[tense] } : {}) })

export type ExtraExamples = Record<string, GapSentence[]>
