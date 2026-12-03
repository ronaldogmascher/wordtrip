import { VERB_FORMS } from '../content/en/verbForms.ts'
import { canonical, levenshtein } from './answer.ts'
import { formSlot } from './examples.ts'

// Error patterns of the tests: every wrong answer of a boss or mini-boss is saved with a kind
// (3rd person without -s, irregular past…), so the app can say which rule trips the learner most
// and point to the matching Gramática topic.

export type ErrorKind =
  | 'third-person' | 'extra-s' | 'past' | 'irregular-past' | 'participle' | 'ing' | 'plural' | 'singular' | 'base-form'
  | 'spelling' | 'word' | 'choice'

/** One wrong answer of a test, saved with the try. */
export interface ExamMistake {
  senseId: string
  /** The word (or line) the question asked for. */
  expected: string
  typed: string
  kind: ErrorKind
}

export interface ErrorKindInfo {
  icon: string
  label: string
  /** The Gramática topic that trains it; without one, the words go to the Oficina. */
  topic?: string
  advice: string
}

export const ERROR_KINDS: Record<ErrorKind, ErrorKindInfo> = {
  'third-person': { icon: '🔁', label: '3ª pessoa sem -s', topic: 'present-simple', advice: 'Com he, she, it, o verbo ganha -s: she works.' },
  'extra-s': { icon: '🚫', label: '-s onde não vai', topic: 'present-negative', advice: "Com I, you, we, they e depois de can, will, to, don't/doesn't, o verbo fica sem -s." },
  past: { icon: '⏪', label: 'Passado com -ed', topic: 'past-simple', advice: 'Ação terminada: verbo regular + ed (walked).' },
  'irregular-past': { icon: '🧩', label: 'Passado irregular', topic: 'past-simple', advice: 'Verbo irregular não ganha -ed: go → went, see → saw.' },
  participle: { icon: '✅', label: 'Particípio', topic: 'present-perfect', advice: 'Depois de have/has e na voz passiva: have seen, was built.' },
  ing: { icon: '▶️', label: 'Forma com -ing', topic: 'present-continuous', advice: 'Depois de am/is/are e de like, love, enjoy: is eating.' },
  plural: { icon: '👥', label: 'Plural', topic: 'plural', advice: 'Mais de um: + s, + es, ou a forma irregular (children).' },
  singular: { icon: '👤', label: 'Plural onde era singular', topic: 'plural', advice: 'Com a, an, one, this, each, o substantivo fica no singular.' },
  'base-form': { icon: '🔤', label: 'Forma base do verbo', topic: 'future-will', advice: 'Depois de will, can, to e do/does, o verbo fica na forma base.' },
  spelling: { icon: '✏️', label: 'Ortografia', advice: 'A palavra certa, com letras trocadas ou faltando.' },
  word: { icon: '🔄', label: 'Palavra trocada', advice: 'Outra palavra no lugar: vale reforçar o vocabulário.' },
  choice: { icon: '💬', label: 'Fala escolhida errada', advice: 'Na conversa, a fala menos natural: vale rever as frases da cidade.' },
}

/** The kind of a wrong typed answer, compared with the lemma of the card. */
export function errorKind(lemma: string, typedRaw: string, expectedRaw: string): ErrorKind {
  const typed = canonical(typedRaw)
  const expected = canonical(expectedRaw)
  const base = lemma.toLowerCase()
  if (!base.includes(' ')) {
    const want = formSlot(base, expected)
    const got = typed === base ? 'base' : formSlot(base, typed)
    if (got !== null || want !== null) {
      switch (want) {
        case 'thirdPerson': return 'third-person'
        case 'past': return VERB_FORMS[base]?.irregular ? 'irregular-past' : 'past'
        case 'pastParticiple': return 'participle'
        case 'ing': return 'ing'
        case 'plural': return 'plural'
        case null:
          if (got === 'thirdPerson') return 'extra-s'
          if (got === 'plural') return 'singular'
          return 'base-form'
      }
    }
  }
  return levenshtein(typed, expected) <= 2 ? 'spelling' : 'word'
}

/** A wrong boss answer as it is saved with the try, with its kind of error. */
export const mistakeOf = (a: { question: { sense: { id: string; lemma: string }; answer: string }; typed: string }): ExamMistake =>
  ({ senseId: a.question.sense.id, expected: a.question.answer, typed: a.typed, kind: errorKind(a.question.sense.lemma, a.typed, a.question.answer) })

export interface ErrorPattern {
  kind: ErrorKind
  count: number
  /** Whole percent of all the mistakes. */
  share: number
  /** The answers that were asked, without repeats. */
  words: string[]
}

/** The mistakes grouped by kind, the most common first. */
export function errorPatterns(mistakes: ExamMistake[]): ErrorPattern[] {
  const groups = new Map<ErrorKind, ExamMistake[]>()
  for (const m of mistakes) groups.set(m.kind, [...(groups.get(m.kind) ?? []), m])
  return [...groups.entries()]
    .map(([kind, list]) => ({ kind, count: list.length, share: Math.round((list.length / mistakes.length) * 100), words: [...new Set(list.map((m) => m.expected))] }))
    .sort((a, b) => b.count - a.count)
}
