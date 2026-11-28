import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { coveredDates, sparesLeft } from '../game/shop.ts'
import { monthCalendar, streak, type CalendarStatus } from '../game/stats.ts'

// The streak calendar on the home screen: this month's days with a flag for each one.

const ICON: Record<CalendarStatus, string> = { done: '🏁', spare: '🛞', missed: '🚩', today: '', future: '', before: '' }
const LABEL: Record<CalendarStatus, string> = {
  done: 'estudou', spare: 'salvo pelo estepe', missed: 'sem estudo', today: 'hoje', future: '', before: '',
}
const WEEK = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

export default function StreakCalendar() {
  const data = useLiveQuery(async () => {
    const [days, purchases] = await Promise.all([db.days.toArray(), db.purchases.toArray()])
    const covered = coveredDates(purchases)
    const now = new Date()
    return { weeks: monthCalendar(days, covered, now), inARow: streak(days, now, covered), spares: sparesLeft(purchases), now }
  })
  if (!data) return null
  const { weeks, inARow, spares, now } = data
  const longMonth = now.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  const month = longMonth[0].toUpperCase() + longMonth.slice(1)

  return (
    <div className="card streak-calendar">
      <h2>🔥 {inARow} {inARow === 1 ? 'dia seguido' : 'dias seguidos'}</h2>
      <p className="muted calendar-month">{month}</p>
      <div className="calendar-grid" role="grid" aria-label={`Sequência de ${month}`}>
        {WEEK.map((d, i) => <span key={`h${i}`} className="calendar-head" aria-hidden="true">{d}</span>)}
        {weeks.flat().map((cell, i) =>
          cell ? (
            <span key={cell.date} className={`calendar-day day-${cell.status}`} role="gridcell"
              aria-label={`${cell.day}${LABEL[cell.status] ? `: ${LABEL[cell.status]}` : ''}`}>
              <span className="calendar-number">{cell.day}</span>
              <span className="calendar-icon" aria-hidden="true">{ICON[cell.status]}</span>
            </span>
          ) : <span key={`b${i}`} aria-hidden="true" />,
        )}
      </div>
      <p className="muted calendar-legend">🏁 estudou · 🛞 salvo pelo estepe · 🚩 sem estudo. Estepes guardados: {spares}</p>
    </div>
  )
}
