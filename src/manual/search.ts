// Search over the manual's text: plain functions, no React.

/** One searchable place in the manual: its path (group › topic) and its plain text. */
export type ManualEntry = { id: string; path: string[]; text: string }

export type ManualHit = { id: string; path: string[]; snippet: string }

/** Lowercase and without accents, so "chefao" finds "chefão" and "Revisão" finds "revisao". */
export const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Drops the **bold** marks used in the manual's bullets. */
export const plain = (s: string) => s.replace(/\*\*/g, '')

export const MIN_QUERY_LENGTH = 2

const SNIPPET_MAX = 90

/**
 * Entries whose text holds every word of the query (in any order), in manual order. Each hit
 * carries a short snippet: the first sentence or bullet line that holds the first word.
 */
export function searchManual(entries: ManualEntry[], query: string): ManualHit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.join('').length < MIN_QUERY_LENGTH) return []
  const hits: ManualHit[] = []
  for (const entry of entries) {
    const text = normalize(entry.text)
    if (!words.every((w) => text.includes(w))) continue
    hits.push({ id: entry.id, path: entry.path, snippet: snippetFor(entry.text, words[0]) })
  }
  return hits
}

function snippetFor(text: string, word: string): string {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
  const line = lines.find((l) => normalize(l).includes(word)) ?? lines[0] ?? ''
  if (line.length <= SNIPPET_MAX) return line
  const start = Math.max(0, normalize(line).indexOf(word) - 30)
  const end = start + SNIPPET_MAX
  return `${start > 0 ? '…' : ''}${line.slice(start, end).trim()}${end < line.length ? '…' : ''}`
}
