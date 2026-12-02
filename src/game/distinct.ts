// Every test and round in the app shows each question at most once. Random generators (numbers,
// grammar) can draw the same question twice, so they go through this helper.

/** `count` items from `make`, none sharing a key; gives up on a key after a few tries (tiny pools). */
export function distinct<T>(count: number, make: (i: number) => T, key: (item: T) => string, triesEach = 30): T[] {
  const seen = new Set<string>()
  const out: T[] = []
  for (let i = 0; out.length < count && i < count * triesEach; i++) {
    const item = make(out.length)
    const k = key(item)
    if (seen.has(k)) continue
    seen.add(k)
    out.push(item)
  }
  return out
}
