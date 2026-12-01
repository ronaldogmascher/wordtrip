import type { ReactNode } from 'react'

/** Items grouped by month, newest month first and newest item first inside each month. */
function groupByMonth<T>(items: T[], dateOf: (item: T) => Date | undefined): { key: string; label: string; items: T[] }[] {
  const groups = new Map<string, T[]>()
  const dated = items.filter((i) => dateOf(i)).sort((a, b) => dateOf(b)!.getTime() - dateOf(a)!.getTime())
  for (const item of dated) {
    const d = dateOf(item)!
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    groups.set(key, [...(groups.get(key) ?? []), item])
  }
  return [...groups].map(([key, list]) => {
    const label = dateOf(list[0])!.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    return { key, label: label.charAt(0).toUpperCase() + label.slice(1), items: list }
  })
}

/**
 * A folding list split by month (the newest month starts open), so a long collection of
 * postcards or conquests opens a dozen months at most instead of everything at once.
 */
export default function MonthGroups<T>({ items, dateOf, render }: { items: T[]; dateOf: (item: T) => Date | undefined; render: (item: T) => ReactNode }) {
  return (
    <div className="month-groups">
      {groupByMonth(items, dateOf).map((g, i) => (
        <details key={g.key} className="month-group" open={i === 0}>
          <summary>{g.label} <span className="muted">({g.items.length})</span></summary>
          {g.items.map(render)}
        </details>
      ))}
    </div>
  )
}
