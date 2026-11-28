import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db } from '../db/db.ts'
import { coveredDates, sparesLeft } from '../game/shop.ts'
import { monthCalendar, streak, weekCalendar, type CalendarDay, type CalendarStatus } from '../game/stats.ts'

// The streak calendar on the home screen: this week's days with a flag each. Tapping it opens
// the whole month, with arrows to look at earlier months.

const ICON: Record<CalendarStatus, string> = { done: '🏁', spare: '🛞', missed: '🚩', today: '', future: '', before: '' }
const LABEL: Record<CalendarStatus, string> = {
  done: 'estudou', spare: 'salvo pelo estepe', missed: 'sem estudo', today: 'hoje', future: '', before: '',
}
const WEEK = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function Day({ cell }: { cell: CalendarDay }) {
  return (
    <span className={`calendar-day day-${cell.status}`} role="gridcell"
      aria-label={`${cell.day}${LABEL[cell.status] ? `: ${LABEL[cell.status]}` : ''}`}>
      <span className="calendar-number">{cell.day}</span>
      <span className="calendar-icon" aria-hidden="true">{ICON[cell.status]}</span>
    </span>
  )
}

export default function StreakCalendar() {
  const [open, setOpen] = useState(false)
  const [offset, setOffset] = useState(0)
  const data = useLiveQuery(async () => {
    const [days, purchases] = await Promise.all([db.days.toArray(), db.purchases.toArray()])
    return { days, covered: coveredDates(purchases), spares: sparesLeft(purchases), now: new Date() }
  })
  if (!data) return null
  const { days, covered, spares, now } = data
  const inARow = streak(days, now, covered)
  const shown = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const longMonth = shown.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  const month = longMonth[0].toUpperCase() + longMonth.slice(1)
  const cells: (CalendarDay | null)[] = open ? monthCalendar(days, covered, now, offset).flat() : weekCalendar(days, covered, now)

  return (
    <div className="card streak-calendar">
      <button className="calendar-toggle" aria-expanded={open} onClick={() => { setOpen(!open); setOffset(0) }}>
        <span>🔥 <strong>{inARow} {inARow === 1 ? 'dia seguido' : 'dias seguidos'}</strong></span>
        <span className="muted">{open ? 'Recolher ▴' : 'Ver o mês ▾'}</span>
      </button>
      {open && (
        <div className="calendar-nav">
          <button aria-label="Mês anterior" onClick={() => setOffset(offset - 1)}>◀</button>
          <span className="calendar-month">{month}</span>
          <button aria-label="Próximo mês" disabled={offset >= 0} onClick={() => setOffset(offset + 1)}>▶</button>
        </div>
      )}
      <div className="calendar-grid" role="grid" aria-label={open ? `Sequência de ${month}` : 'Sequência desta semana'}>
        {WEEK.map((d, i) => <span key={`h${i}`} className="calendar-head" aria-hidden="true">{d}</span>)}
        {cells.map((cell, i) => (cell ? <Day key={cell.date} cell={cell} /> : <span key={`b${i}`} aria-hidden="true" />))}
      </div>
      {open && <p className="muted calendar-legend">🏁 estudou · 🛞 salvo pelo estepe · 🚩 sem estudo. Estepes guardados: {spares}. Vale qualquer estudo: cards, Autoescola, IPA, gramática e Oficina.</p>}
    </div>
  )
}
