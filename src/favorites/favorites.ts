import { db } from '../db/db.ts'
import type { Sense, Topic } from '../content/types.ts'

// ⭐ Favoritos: word senses the traveler stars on the card or in the Dictionary, to find them
// again and train them freely. Training favorites does not change the review schedule.

/** Stars or unstars a sense. */
export async function toggleFavorite(senseId: string, now = new Date()) {
  await db.transaction('rw', db.favorites, async () => {
    if (await db.favorites.get(senseId)) await db.favorites.delete(senseId)
    else await db.favorites.put({ senseId, at: now })
  })
}

/** Lowercase without accents, so "cafe" finds "café". */
export function plain(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

/** Whether some word of the text starts with the query ("gre" finds "grelhar" and "pão grelhado"). */
function wordStarts(text: string, query: string): boolean {
  const t = plain(text)
  return t.startsWith(query) || t.split(/[\s,;/()-]+/).some((w) => w.startsWith(query))
}

/** Seen senses whose English word or Portuguese translation starts with the query, English matches first. */
export function searchSenses(query: string, senses: Sense[], limit = 8): Sense[] {
  const q = plain(query)
  if (!q) return []
  const en = senses.filter((s) => wordStarts(s.lemma, q))
  const pt = senses.filter((s) => !en.includes(s) && s.translationPt && wordStarts(s.translationPt, q))
  return [...byLemma(en), ...byLemma(pt)].slice(0, limit)
}

/** Alphabetical by the English word. */
export function byLemma(senses: Sense[]): Sense[] {
  return [...senses].sort((a, b) => a.lemma.localeCompare(b.lemma, 'en') || a.id.localeCompare(b.id))
}

/** Favorites grouped by theme (a sense with two themes shows in both), themes in alphabetical order of their names. */
export function byTopic(senses: Sense[], names: Record<Topic, string>): { topic: Topic | null; name: string; senses: Sense[] }[] {
  const groups = new Map<Topic | null, Sense[]>()
  for (const s of senses) {
    const topics: (Topic | null)[] = s.topics?.length ? s.topics : [null]
    for (const t of topics) groups.set(t, [...(groups.get(t) ?? []), s])
  }
  return [...groups.entries()]
    .map(([topic, list]) => ({ topic, name: topic ? names[topic] : 'Outras', senses: byLemma(list) }))
    .sort((a, b) => (a.topic === null ? 1 : b.topic === null ? -1 : a.name.localeCompare(b.name, 'pt')))
}

/** A random round of `size` senses that can be trained (they need a sentence with a gap). */
export function pickRound(senses: Sense[], size: number, random = Math.random): Sense[] {
  const usable = senses.filter((s) => s.kind !== 'dialogue' && s.examples.length > 0)
  const copy = [...usable]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, size)
}
