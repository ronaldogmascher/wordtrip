import { Link } from 'react-router-dom'
import HotelStay from '../components/HotelStay.tsx'

/** "Reserva no hotel": book the rest days earned with the streak. Opened from Autoescola's free practice. */
export default function Hotel() {
  return (
    <section className="screen">
      <p className="eyebrow">🏨 Descanso</p>
      <h1>Reserva no hotel</h1>
      <HotelStay />
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}
