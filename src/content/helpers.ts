import { VERB_FORMS } from './en/verbForms.ts'
import type { Area, Cefr, Dialogue, GapSentence, PartOfSpeech, Sense, Topic } from './types.ts'

const POS_CODE: Record<PartOfSpeech, string> = {
  noun: 'n',
  verb: 'v',
  adjective: 'adj',
  adverb: 'adv',
  pronoun: 'pron',
  preposition: 'prep',
  conjunction: 'conj',
  interjection: 'interj',
  expression: 'expr',
}

export function slug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

interface SenseFields {
  definition: string
  definitionPt: string
  translationPt: string
  examples: GapSentence[]
  synonyms: string[]
  antonym?: string
  topics: Topic[]
  /** Defaults to `general`. */
  area?: Area
  /** Defaults to `A1`. */
  cefr?: Cefr
  /** Sense number for words with several senses. Defaults to 1. */
  n?: number
  /** Word family, when it differs from the lemma (e.g. `charger` → `charge`). */
  family?: string
  /** A short tip in Portuguese, shown with the answer. */
  note?: string
}

/** Builds an English sense with a stable id like `en:charge:v:1`. */
export function sense(lemma: string, pos: PartOfSpeech, ipaUS: string, ipaUK: string, f: SenseFields): Sense {
  const key = slug(lemma)
  return {
    id: `en:${key}:${POS_CODE[pos]}:${f.n ?? 1}`,
    familyId: `en:fam:${slug(f.family ?? lemma)}`,
    lemma,
    pos,
    ipaUS,
    ipaUK,
    cefr: f.cefr ?? 'A1',
    definition: f.definition,
    definitionPt: f.definitionPt,
    translationPt: f.translationPt,
    examples: f.examples,
    forms: pos === 'verb' ? VERB_FORMS[lemma] : undefined,
    synonyms: f.synonyms,
    antonym: f.antonym,
    topics: f.topics,
    area: f.area ?? 'general',
    note: f.note,
  }
}

interface PhraseFields {
  /** English explanation of when the phrase is used. */
  definition: string
  /** The situation in Portuguese. */
  definitionPt: string
  /** What the phrase means, in Portuguese. */
  translationPt: string
  /** The phrase in a sentence, with one blank, its accepted answers and wrong options. */
  example: GapSentence & { wrong: string[] }
  note?: string
  topics: Topic[]
  cefr: Cefr
}

/** An everyday phrase, with a stable id like `en:phr:i-m-running-late`. */
export function phrase(text: string, ipaUS: string, ipaUK: string, f: PhraseFields): Sense {
  return {
    id: `en:phr:${slug(text)}`,
    familyId: `en:fam:phr:${slug(text)}`,
    lemma: text,
    pos: 'expression',
    ipaUS,
    ipaUK,
    cefr: f.cefr,
    definition: f.definition,
    definitionPt: f.definitionPt,
    translationPt: f.translationPt,
    examples: [f.example],
    synonyms: [],
    topics: f.topics,
    area: 'general',
    kind: 'phrase',
    note: f.note,
  }
}

/** A city's mini-dialogue, studied as one card with a stable id like `en:dlg:costa-rica`. */
export function dialogue(key: string, title: string, f: { cefr: Cefr; summaryPt: string; topics: Topic[]; dialogue: Dialogue }): Sense {
  // The blanks also serve as the card's example sentences (the dictionary and the tests read them).
  const examples: GapSentence[] = f.dialogue.turns
    .filter((t) => t.answer !== undefined)
    .map((t) => ({ text: t.text, answer: t.answer as string, accepted: t.accepted, wrong: t.wrong, pt: t.pt }))
  return {
    id: `en:dlg:${slug(key)}`,
    familyId: `en:fam:dlg:${slug(key)}`,
    lemma: title,
    pos: 'expression',
    ipaUS: '',
    ipaUK: '',
    cefr: f.cefr,
    definition: f.dialogue.scene,
    definitionPt: f.dialogue.scenePt,
    translationPt: f.summaryPt,
    examples,
    synonyms: [],
    topics: f.topics,
    area: 'general',
    kind: 'dialogue',
    dialogue: f.dialogue,
  }
}

/** `sense` with a fixed level, for the phases of one leg (A2, B1, B2). */
export const senseAt = (cefr: Cefr) => (lemma: string, pos: PartOfSpeech, ipaUS: string, ipaUK: string, f: SenseFields): Sense =>
  sense(lemma, pos, ipaUS, ipaUK, { cefr, ...f })
