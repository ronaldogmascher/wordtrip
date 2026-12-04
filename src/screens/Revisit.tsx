import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useParams } from 'react-router-dom'
import { db } from '../db/db.ts'
import { routeCities } from '../game/route.ts'
import { bestPct } from '../game/testStats.ts'
import { REVISIT_SESSION } from '../study/session.ts'

/** "Revisitar a cidade": a city whose boss was beaten, to train its words again or retake the boss. */
export default function Revisit() {
  const { phaseId } = useParams()
  const profile = useLiveQuery(() => db.profile.get('me'))
  const attempts = useLiveQuery(() => db.bossAttempts.toArray())
  const city = routeCities(profile?.homeCity).find((c) => c.phaseId === phaseId)
  const best = city && attempts ? bestPct(city.phaseId, attempts) : undefined
  if (!city) return <section className="screen"><p className="muted">Cidade não encontrada.</p><Link className="button" to="/mapa">Voltar ao mapa</Link></section>
  return (
    <section className="screen">
      <p className="eyebrow">🗺️ Revisitar a cidade</p>
      <h1>{city.icon} {city.name}</h1>
      <div className="card">
        <h2>📚 Treinar as palavras de {city.name}</h2>
        <p>Até {REVISIT_SESSION} palavras da cidade que você já estudou, primeiro as que estão mais perto de serem esquecidas. Vale como uma revisão normal: rende km, muda a cor do semáforo e, se errar, a palavra volta para a fila de revisão calculada pelo app.</p>
        <Link className="button primary" to={`/estudar?tipo=revisit&cidade=${city.phaseId}`}>Treinar as palavras</Link>
      </div>
      <div className="card">
        <h2>🏆 Refazer a prova do chefão</h2>
        <p>A prova do chefão com perguntas novas, para ver como você está. As refeitas aparecem separadas no Dashboard e não valem prêmio nem espera.</p>
        {best !== undefined && <p>Seu melhor aproveitamento nesta prova: <strong>{best}%</strong></p>}
        <Link className="button" to={`/chefao/${city.phaseId}`}>🔁 Refazer a prova do chefão</Link>
      </div>
      <Link className="button" to="/mapa">Voltar ao mapa</Link>
    </section>
  )
}
