import { VERB_FORMS } from '../content/en/verbForms.ts'
import { formSlot, IRREGULAR_PLURALS } from './examples.ts'
import { canonical, levenshtein } from './answer.ts'

// A short lesson after a wrong answer: which form the sentence asked for ("3ª pessoa → verbo + s")
// or, for a spelling slip, which letters were missing. Only in lessons; tests show just the answer.

export interface GrammarTip {
  /** The rule, in one line. */
  title: string
  /** A short extra note, when the rule needs one. */
  note?: string
}

/** What the learner typed, as a form of the lemma: 'base', a slot, or null when it is another word. */
function typedForm(lemma: string, typed: string) {
  if (typed === lemma) return 'base' as const
  return formSlot(lemma, typed)
}

/**
 * The tip for a wrong answer, or null when there is nothing to teach (another word altogether).
 * `typed` and `expected` are compared in their standard form (case, contractions).
 */
export function grammarTip(lemma: string, typedRaw: string, expectedRaw: string): GrammarTip | null {
  const typed = canonical(typedRaw)
  const expected = canonical(expectedRaw)
  const base = lemma.toLowerCase()
  if (!typed || typed === expected || base.includes(' ')) return null
  const want = formSlot(base, expected)
  const got = typedForm(base, typed)
  const verb = VERB_FORMS[base]
  if (got !== null || want !== null) {
    switch (want) {
      case 'thirdPerson':
        return { title: '3ª pessoa do singular (he, she, it) → verbo + s' }
      case 'past':
        return verb?.irregular
          ? { title: `Passado irregular: ${base} → ${expected}`, note: 'Verbo irregular não ganha -ed: vale decorar a forma.' }
          : { title: 'Passado → verbo + ed' }
      case 'pastParticiple':
        return { title: `Particípio: ${base} → ${expected}`, note: 'Usado com have/has (I have ' + expected + ') e na voz passiva.' }
      case 'ing':
        return { title: 'Forma com -ing → verbo + ing', note: `Depois de be (I am ${expected}) e de like, love, enjoy.` }
      case 'plural':
        return IRREGULAR_PLURALS[base]
          ? { title: `Plural irregular: ${base} → ${expected}` }
          : { title: 'Plural → + s' }
      case null:
        if (got === 'thirdPerson') return { title: 'Aqui o verbo fica sem -s', note: `Com I, you, we, they e depois de can, will, to, do/does: ${expected}` }
        if (got === 'plural') return { title: 'Aqui é singular, sem -s' }
        return { title: `Aqui vai a forma base: ${expected}` }
    }
    if (verb && got !== null) return { title: `A frase pede outra forma do verbo: ${expected}` }
  }
  // Same word, letters off: show which.
  if (levenshtein(typed, expected) <= 2) return { title: 'Atenção à ortografia' }
  return null
}

/** The answer letter by letter, marking the ones the learner left out or got wrong. */
export function letterDiff(typedRaw: string, expectedRaw: string): { ch: string; missing: boolean }[] {
  const a = typedRaw.trim().toLowerCase()
  const b = expectedRaw.trim()
  const bl = b.toLowerCase()
  // Longest common subsequence: letters of the answer not in it are marked.
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === bl[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const out: { ch: string; missing: boolean }[] = []
  let i = 0
  let j = 0
  while (j < b.length) {
    if (i < a.length && a[i] === bl[j]) { out.push({ ch: b[j], missing: false }); i++; j++ }
    else if (i < a.length && dp[i + 1][j] >= dp[i][j + 1]) i++
    else { out.push({ ch: b[j], missing: true }); j++ }
  }
  return out
}

