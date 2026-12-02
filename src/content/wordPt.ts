import { SYNONYM_PT } from './en/synonymPt.ts'
import { allSenses, packs } from './index.ts'
import type { PartOfSpeech, Sense } from './types.ts'

let byLemma: Map<string, Sense[]> | undefined
const lemmaIndex = () => {
  if (!byLemma) {
    byLemma = new Map()
    for (const s of [...allSenses(), ...packs.flatMap((p) => p.senses)]) {
      if (s.kind) continue
      const key = s.lemma.toLowerCase()
      byLemma.set(key, [...(byLemma.get(key) ?? []), s])
    }
  }
  return byLemma
}

/** Portuguese for a synonym or antonym shown on a card: its own card's translation when it is a
 * word of the content (same part of speech first), otherwise the hand-written table. */
export function synonymPt(word: string, pos: PartOfSpeech): string | undefined {
  const senses = lemmaIndex().get(word.toLowerCase())
  if (senses?.length) return (senses.find((s) => s.pos === pos) ?? senses[0]).translationPt
  return SYNONYM_PT[word]
}
