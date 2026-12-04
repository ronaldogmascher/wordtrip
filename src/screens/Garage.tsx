import { Link } from 'react-router-dom'
import Fold from '../components/Fold.tsx'
import { FEATURES, featuresInOrder, featureStatus, milestoneText } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { useDevMode } from '../dev.ts'

// Garagem: every part of the motorhome's panel, the ones installed and the ones still to come,
// each with the milestone that opens it.

export default function Garage() {
  const state = useTripState()
  const dev = useDevMode()
  if (!state) return null
  const { trip, homeCity } = state
  const open = FEATURES.filter((f) => featureStatus(f, trip, dev) === 'open').length
  return (
    <section className="screen">
      <p className="eyebrow">🎛️ Garagem</p>
      <h1>O painel do motorhome</h1>
      <div className="card">
        <p>O motorhome começa com um painel simples e ganha uma peça nova a cada conquista: a CNH e os chefões das cidades. Assim você foca no seu nível agora, sem um monte de botões de uma vez.</p>
        <p><strong>{open} de {FEATURES.length}</strong> peças instaladas.</p>
      </div>
      <Fold title="🎛️ Peças do painel" open>
        <ul className="garage-list">
          {featuresInOrder().map((f) => {
            const status = featureStatus(f, trip, dev)
            return (
              <li key={f.id}>
                <span className="garage-icon" aria-hidden="true">{status === 'open' ? f.icon : '🔒'}</span>
                <span>
                  <strong>{status === 'open' ? <Link to={f.to}>{f.name}</Link> : f.name}</strong>
                  {status === 'open' ? ' · ✅ instalada' : <span className="muted"> · abre ao {milestoneText(f.opens, homeCity)}</span>}
                  <br /><span className="muted">{f.about}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </Fold>
    </section>
  )
}
