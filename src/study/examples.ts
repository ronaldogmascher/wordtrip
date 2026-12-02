import { VERB_FORMS } from '../content/en/verbForms.ts'

// A card can have several example sentences. Each time it shows up (new or review) it uses one the
// learner hasn't seen yet; once all were seen, a new round starts, never repeating the last one.

/** Index of the example to show, given the ones already seen in this round. */
export function pickExample(count: number, seen: number[] = [], random = Math.random): number {
  if (count <= 1) return 0
  const fresh = [...Array(count).keys()].filter((i) => !seen.includes(i))
  const last = seen[seen.length - 1]
  const pool = fresh.length ? fresh : [...Array(count).keys()].filter((i) => i !== last)
  return pool[Math.floor(random() * pool.length)]
}

/** The round after showing `index`: a full round starts over with only it. */
export function nextSeen(count: number, seen: number[] = [], index: number): number[] {
  const round = seen.length >= count ? [] : seen.filter((i) => i !== index)
  return [...round, index]
}

export type Slot = 'thirdPerson' | 'past' | 'pastParticiple' | 'ing' | 'plural'

const first = (form: string) => form.split(' / ')[0].split(' (')[0]

export const IRREGULAR_PLURALS: Record<string, string> = { man: 'men', woman: 'women', child: 'children', person: 'people', foot: 'feet', tooth: 'teeth', mouse: 'mice', fish: 'fish', life: 'lives', wife: 'wives', knife: 'knives', leaf: 'leaves', shelf: 'shelves', half: 'halves', wolf: 'wolves', thief: 'thieves', sheep: 'sheep' }

const plural = (w: string) => IRREGULAR_PLURALS[w] ??
  (/(s|x|z|ch|sh)$/.test(w) ? `${w}es` : /[^aeiou]y$/.test(w) ? `${w.slice(0, -1)}ies` : `${w}s`)

/** Which form of the lemma the answer is ("wants" → thirdPerson), if it is not the lemma itself. */
export function formSlot(lemma: string, answer: string): Slot | null {
  const a = answer.toLowerCase()
  if (a === lemma) return null
  const v = VERB_FORMS[lemma]
  if (v) {
    for (const slot of ['thirdPerson', 'ing', 'past', 'pastParticiple'] as const) if (first(v[slot]) === a) return slot
  }
  if (a === plural(lemma)) return 'plural'
  return null
}

/** The same form of another word, so wrong options don't give the answer away; null if unknown. */
export function inSlot(word: string, slot: Slot | null): string | null {
  if (!slot) return word
  if (slot === 'plural') return plural(word)
  const v = VERB_FORMS[word]
  return v ? first(v[slot]) : null
}
