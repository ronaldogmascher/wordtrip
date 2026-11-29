import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FEATURES, featureStatus, milestoneText, type FeatureId } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { useDevMode } from '../dev.ts'

// Wraps the screen of a panel feature: until its milestone, a link straight to it shows what it is
// and what opens it, instead of the screen.

export default function FeatureGate({ id, children }: { id: FeatureId; children: ReactNode }) {
  const state = useTripState()
  const dev = useDevMode()
  if (!state) return null
  const feature = FEATURES.find((f) => f.id === id)!
  if (featureStatus(feature, state.trip, dev) === 'open') return <>{children}</>
  return (
    <section className="screen">
      <h1>{feature.icon} {feature.name}</h1>
      <div className="card">
        <p>{feature.about}</p>
        <p>🔒 Esta peça do motorhome abre ao <strong>{milestoneText(feature.opens, state.homeCity)}</strong>.</p>
        <Link className="button primary" to="/garagem">Ver a Garagem</Link>
        <Link className="button" to="/">Voltar ao início</Link>
      </div>
    </section>
  )
}
