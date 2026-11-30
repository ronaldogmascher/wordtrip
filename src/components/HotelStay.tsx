import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db } from '../db/db.ts'
import { coveredDates, fmt } from '../game/shop.ts'
import { HOTEL, hotelLedger, upcomingHotel, type HotelCheck } from '../game/vacation.ts'
import { bookHotel, cancelHotel } from '../shop/store.ts'
import { localDate } from '../study/session.ts'

// "Descanso no hotel": days off earned with the streak, booked on the "Reserva no hotel" screen.

const MESSAGES: Record<Exclude<HotelCheck, 'ok'>, string> = {
  none: 'Você ainda não tem dias de hotel.',
  'too-soon': 'Reserve com pelo menos um dia de antecedência: o descanso começa amanhã ou depois.',
  'too-many': 'Você não tem tantos dias de hotel.',
  taken: 'Um desses dias já está reservado.',
}

const pretty = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })

export default function HotelStay() {
  const data = useLiveQuery(async () => {
    const [days, purchases] = await Promise.all([db.days.toArray(), db.purchases.toArray()])
    const now = new Date()
    return { ...hotelLedger(days, purchases, coveredDates(purchases), now), upcoming: upcomingHotel(purchases, now), now }
  })
  const [start, setStart] = useState('')
  const [count, setCount] = useState(1)
  const [message, setMessage] = useState<string | null>(null)
  if (!data) return null
  const { balance, nextIn, upcoming, now } = data
  const tomorrow = localDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1))
  const weeks = HOTEL.earnEveryDays / 7

  return (
    <div className="card">
      <h2>{HOTEL.icon} {HOTEL.name}</h2>
      <p>Folgas ganhas com a constância: a cada {weeks} semanas seguidas de estudo você ganha 1 dia de hotel (guardando até {HOTEL.maxDays}). No dia de hotel você não precisa estudar e a sequência continua. Reserve com um dia de antecedência; se faltar um dia sem estudo e não houver estepe, o app usa um dia de hotel sozinho. Dia não usado em 6 meses vira {fmt(HOTEL.fuelPerExpiredDay)} ⛽.</p>
      <p><strong>{balance}</strong> {balance === 1 ? 'dia guardado' : 'dias guardados'} · próximo dia em {nextIn} {nextIn === 1 ? 'dia' : 'dias'} de estudo seguidos{balance >= HOTEL.maxDays && ' (você já está no limite)'}</p>
      {upcoming.length > 0 && (
        <>
          <p>🛎️ Reservado: {upcoming.map(pretty).join(', ')}.</p>
          <button onClick={() => void cancelHotel()}>Cancelar as reservas</button>
        </>
      )}
      {balance > 0 && (
        <form className="camp-form" onSubmit={async (e) => {
          e.preventDefault()
          const result = await bookHotel(start, Math.min(count, balance))
          setMessage(result === 'ok' ? '🏨 Reserva feita. Bom descanso!' : MESSAGES[result])
        }}>
          <label>Começa em <input type="date" min={tomorrow} value={start} onChange={(e) => setStart(e.target.value)} required /></label>
          <label>Dias
            <select value={Math.min(count, balance)} onChange={(e) => setCount(Number(e.target.value))}>
              {Array.from({ length: balance }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
          </label>
          <button className="primary" type="submit">Reservar</button>
        </form>
      )}
      {message && <p className="shop-message" role="status">{message}</p>}
    </div>
  )
}
