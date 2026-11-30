import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db } from '../db/db.ts'
import { coveredDates } from '../game/shop.ts'
import { streak } from '../game/stats.ts'
import { CAMP_STOP, campDaysLeft, upcomingCamp, type CampCheck } from '../game/vacation.ts'
import { cancelCamp, scheduleCamp } from '../shop/store.ts'
import { localDate } from '../study/session.ts'

// "Parada para acampar": schedule planned days off that keep the streak (Dashboard).

const MESSAGES: Record<Exclude<CampCheck, 'ok'>, string> = {
  locked: `A parada é conquistada com ${CAMP_STOP.unlockStreak} dias seguidos de estudo.`,
  'too-soon': 'Agende com pelo menos um dia de antecedência: a parada começa amanhã ou depois.',
  'too-many': 'Não há dias suficientes neste semestre para essa parada.',
  taken: 'Um desses dias já está agendado.',
}

const pretty = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })

export default function CampStop() {
  const data = useLiveQuery(async () => {
    const [days, purchases] = await Promise.all([db.days.toArray(), db.purchases.toArray()])
    const now = new Date()
    return { streakNow: streak(days, now, coveredDates(purchases)), left: campDaysLeft(purchases, localDate(now)), upcoming: upcomingCamp(purchases, now), now }
  })
  const [start, setStart] = useState('')
  const [count, setCount] = useState(1)
  const [message, setMessage] = useState<string | null>(null)
  if (!data) return null
  const { streakNow, left, upcoming, now } = data
  const tomorrow = localDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1))
  const unlocked = streakNow >= CAMP_STOP.unlockStreak

  return (
    <div className="card">
      <h2>{CAMP_STOP.icon} {CAMP_STOP.name}</h2>
      <p>Férias planejadas: nos dias da parada você não precisa estudar e a sequência continua. São {CAMP_STOP.daysPerSemester} dias por semestre, liberados para quem chega a {CAMP_STOP.unlockStreak} dias seguidos, e agendados com pelo menos um dia de antecedência.</p>
      {upcoming.length > 0 && (
        <>
          <p>🏕️ Parada agendada: {upcoming.map(pretty).join(', ')}.</p>
          <button onClick={() => void cancelCamp()}>Cancelar os dias agendados</button>
        </>
      )}
      {!unlocked ? (
        <p className="muted">🔒 Faltam {CAMP_STOP.unlockStreak - streakNow} dias seguidos para liberar. Agora: {streakNow}.</p>
      ) : left === 0 ? (
        <p className="muted">Os {CAMP_STOP.daysPerSemester} dias deste semestre já foram usados ou agendados.</p>
      ) : (
        <form className="camp-form" onSubmit={async (e) => {
          e.preventDefault()
          const result = await scheduleCamp(start, Math.min(count, left))
          setMessage(result === 'ok' ? '⛺ Parada agendada. Bom descanso!' : MESSAGES[result])
        }}>
          <label>Começa em <input type="date" min={tomorrow} value={start} onChange={(e) => setStart(e.target.value)} required /></label>
          <label>Dias
            <select value={Math.min(count, left)} onChange={(e) => setCount(Number(e.target.value))}>
              {Array.from({ length: left }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
          </label>
          <button className="primary" type="submit">Agendar a parada</button>
          <p className="muted">Você ainda tem {left} {left === 1 ? 'dia' : 'dias'} neste semestre. As revisões esperam por você; na volta, o modo recuperação ajuda a pôr tudo em dia.</p>
        </form>
      )}
      {message && <p className="shop-message" role="status">{message}</p>}
    </div>
  )
}
