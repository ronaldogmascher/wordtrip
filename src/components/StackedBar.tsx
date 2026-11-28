import { LIGHTS } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// A bar split by traffic-light color: green, then yellow, then red.

const ORDER: Light[] = ['discovering', 'learning', 'learned']
const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

export default function StackedBar({ counts, total }: { counts: Record<Light, number>; total: number }) {
  const label = ORDER.map((l) => `${counts[l]} ${LIGHTS[l].label}`).join(', ')
  return (
    <div className="trail-bar stacked" role="img" aria-label={label}>
      <span className="learned" style={{ width: `${pct(counts.learned, total)}%` }} />
      <span className="learning" style={{ width: `${pct(counts.learning, total)}%` }} />
      <span className="discovering" style={{ width: `${pct(counts.discovering, total)}%` }} />
    </div>
  )
}
