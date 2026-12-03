import { LIGHTS } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

/** Small pill (nothing for a card never answered) with the traffic-light color of a word; `compact` shows only the dot (label on hover and for screen readers). */
export default function LightBadge({ light, compact = false }: { light?: Light; compact?: boolean }) {
  // A word never answered has no light yet.
  if (!light) return null
  const { icon, label } = LIGHTS[light]
  if (compact) {
    return (
      <span className={`light-badge light-compact light-${light}`} title={label} role="img" aria-label={label}>
        <span className="light-dot" aria-hidden="true">{icon}</span>
      </span>
    )
  }
  return (
    <span className={`light-badge light-${light}`}>
      <span className="light-dot" aria-hidden="true">{icon}</span>
      {label}
    </span>
  )
}
