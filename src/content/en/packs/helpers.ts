import { sense } from '../../helpers.ts'
import type { PartOfSpeech, Sense, Tense, Topic } from '../../types.ts'

/** Compact sense for a shop pack: one example sentence. Pack words are A2 level. */
export function word(
  lemma: string, pos: PartOfSpeech, ipaUS: string, ipaUK: string, translationPt: string,
  definition: string, definitionPt: string,
  [text, answer, pt, tense]: [string, string, string, Tense?],
  topics: Topic[], synonyms: string[] = [], antonym?: string,
): Sense {
  return sense(lemma, pos, ipaUS, ipaUK, {
    cefr: 'A2', definition, definitionPt, translationPt,
    examples: [{ text, answer, pt, ...(tense ? { tense } : {}) }],
    synonyms, antonym, topics,
  })
}
