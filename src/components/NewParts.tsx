import { Link } from 'react-router-dom'
import { featuresOpenedBy, type Milestone } from '../game/features.ts'

// "🆕 Peças novas no painel": what a milestone (the CNH or a boss) just installed in the motorhome.
// The Autoescola trails no longer wait for the trip, so only the panel parts are listed here.

export default function NewParts({ milestone }: { milestone: Milestone }) {
  const features = featuresOpenedBy(milestone)
  if (!features.length) return null
  return (
    <div className="card new-parts">
      <h3>🆕 Peças novas no painel</h3>
      <ul>
        {features.map((f) => <li key={f.id}><Link to={f.to}>{f.icon} {f.name}</Link>: {f.about}</li>)}
      </ul>
      <p className="muted"><Link to="/garagem">🎛️ Ver a Garagem</Link></p>
    </div>
  )
}
