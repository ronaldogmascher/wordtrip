import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { InfoIcon } from './Info.tsx'
import { db, isStudyDay, STREAK_BOTH_FROM, STREAK_MIN_SECONDS, STREAK_RULE_FROM } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { coveredDates, sparesLeft } from '../game/shop.ts'
import { hotelDates } from '../game/vacation.ts'
import { monthCalendar, streak, weekCalendar, type CalendarDay, type CalendarStatus } from '../game/stats.ts'

// The streak calendar on the home screen: this week's days with a flag each. Tapping it opens
// the whole month, with arrows to look at earlier months.

const ICON: Record<CalendarStatus, string> = { done: '🏁', spare: '🛞', camp: '🏨', missed: '🚩', today: '', future: '', before: '' }
const LABEL: Record<CalendarStatus, string> = {
  done: 'estudou', spare: 'salvo pelo estepe', camp: 'descanso no hotel', missed: 'sem estudo', today: 'hoje', future: '', before: '',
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
    return { days, covered: coveredDates(purchases), camp: hotelDates(purchases), spares: sparesLeft(purchases), now: new Date() }
  })
  if (!data) return null
  const { days, covered, camp, spares, now } = data
  const inARow = streak(days, now, covered)
  const shown = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const longMonth = shown.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  const month = longMonth[0].toUpperCase() + longMonth.slice(1)
  const today = localDate(now)
  const todayRecord = days.find((d) => d.date === today) ?? { date: today, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
  const todayCounts = isStudyDay(todayRecord)
  const finished = !!todayRecord.sessionDone || !!todayRecord.exerciseDone
  const minutesLeft = Math.max(1, Math.ceil((STREAK_MIN_SECONDS - todayRecord.activeSeconds) / 60))
  const cells: (CalendarDay | null)[] = open ? monthCalendar(days, covered, now, offset, camp).flat() : weekCalendar(days, covered, now, camp)

  return (
    <div className="card streak-calendar">
      <div className="calendar-top">
        <button className="calendar-toggle" aria-expanded={open} onClick={() => { setOpen(!open); setOffset(0) }}>
          <span>🔥 <strong>{inARow} {inARow === 1 ? 'dia seguido' : 'dias seguidos'}</strong></span>
          <span className="muted">{open ? 'Recolher ▴' : 'Ver o mês ▾'}</span>
        </button>
        <InfoIcon>A sua sequência de dias estudando. O dia vale com 10 minutos de estudo e pelo menos um exercício terminado (uma sessão, uma aula, um treino). Estepes e dias de descanso no hotel cobrem os dias sem estudo.</InfoIcon>
      </div>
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
      {today >= STREAK_RULE_FROM && (todayCounts
        ? <p className="streak-today ok">✅ Ofensiva de hoje garantida!</p>
        : <p className="streak-today">⏳ Para garantir a ofensiva de hoje: {today < STREAK_BOTH_FROM
          ? <>termine a Sessão do dia ou estude mais <strong>{minutesLeft} min</strong>.</>
          : <>{todayRecord.activeSeconds < STREAK_MIN_SECONDS && <>estude mais <strong>{minutesLeft} min</strong>{!finished && ' e '}</>}{!finished && <>termine um exercício inteiro (uma sessão, uma aula, um treino…)</>}.</>}</p>)}
      {open && <p className="muted calendar-legend">🏁 estudou · 🛞 salvo pelo estepe · 🏨 descanso no hotel · 🚩 sem estudo. Estepes guardados: {spares}. O dia vale quando você termina a Sessão do dia ou soma {STREAK_MIN_SECONDS / 60} minutos de estudo ativo (cards, Autoescola, IPA, gramática, ditado, Oficina e chefões).</p>}
    </div>
  )
}
