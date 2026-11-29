import { Link } from 'react-router-dom'
import { FEATURES, featureStatus, milestoneText, type FeatureId } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { useDevMode } from '../dev.ts'

// A button for a feature of the panel: hidden before it shows up, locked (with what opens it)
// until its milestone, and a normal link once it is open.

export default function FeatureLink({ id, label, className = 'button' }: { id: FeatureId; label?: string; className?: string }) {
  const state = useTripState()
  const dev = useDevMode()
  if (!state) return null
  const feature = FEATURES.find((f) => f.id === id)!
  const status = featureStatus(feature, state.trip, dev)
  const text = label ?? `${feature.icon} ${feature.name}`
  if (status === 'hidden') return null
  if (status === 'open') return <Link className={className} to={feature.to}>{text}</Link>
  return (
    <span className={`${className} disabled feature-locked`} aria-disabled="true" title={`Abre ao ${milestoneText(feature.opens, state.homeCity)}`}>
      🔒 {text.replace(feature.icon, '').trim()}
      <small>Abre ao {milestoneText(feature.opens, state.homeCity)}</small>
    </span>
  )
}
