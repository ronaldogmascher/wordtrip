import Fold from './Fold.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { monthName } from '../game/cheers.ts'
import { monthReport, reportMonths, type MonthReport } from '../game/reports.ts'
import { coveredDates } from '../game/shop.ts'

// Dashboard: one report per month studied, the newest open, each compared with the month before.

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

function Delta({ now, before, unit = '' }: { now: number; before?: number; unit?: string }) {
  if (before === undefined || now === before) return null
  const up = now > before
  return <span className={up ? 'delta up' : 'delta down'}> {up ? '▲' : '▼'} {Math.abs(now - before).toLocaleString('pt-BR')}{unit}</span>
}

function Report({ r, prev }: { r: MonthReport; prev?: MonthReport }) {
  return (
    <ul className="report-list">
      <li>📅 <strong>{r.studyDays}</strong> dias de estudo<Delta now={r.studyDays} before={prev?.studyDays} />{r.coveredDays > 0 && <span className="muted"> · {r.coveredDays} salvos por estepe ou parada</span>}</li>
      <li>🔥 Maior sequência no mês: <strong>{r.bestStreak}</strong> dias</li>
      <li>⏱️ <strong>{r.minutes}</strong> minutos de estudo<Delta now={r.minutes} before={prev?.minutes} unit=" min" /></li>
      <li>🛣️ <strong>{r.km.toLocaleString('pt-BR')}</strong> km rodados<Delta now={r.km} before={prev?.km} unit=" km" /></li>
      <li>🆕 <strong>{r.newWords}</strong> palavras novas<Delta now={r.newWords} before={prev?.newWords} /></li>
      <li>🎯 <strong>{r.answers}</strong> respostas, {pct(r.correct, r.answers)}% de acertos</li>
      {r.tests > 0 && <li>📝 {r.tests} {r.tests === 1 ? 'prova' : 'provas'}, {r.testsPassed} {r.testsPassed === 1 ? 'aprovada' : 'aprovadas'}{r.cities > 0 && ` · ${r.cities} ${r.cities === 1 ? 'cidade vencida' : 'cidades vencidas'}`}</li>}
      {r.trailBosses.length > 0 && <li>🏕️ Trilhas: {r.trailBosses.length} {r.trailBosses.length === 1 ? 'mini chefão vencido' : 'mini chefões vencidos'} <span className="muted">({r.trailBosses.join(', ')})</span></li>}
    </ul>
  )
}

export default function MonthlyReports() {
  const data = useLiveQuery(async () => {
    const [days, reviews, attempts, purchases, lessons] = await Promise.all([db.days.toArray(), db.reviews.toArray(), db.bossAttempts.toArray(), db.purchases.toArray(), db.schoolLessons.toArray()])
    const now = new Date()
    const covered = coveredDates(purchases)
    return reportMonths(days).map((m) => monthReport(m, days, reviews, attempts, covered, now, lessons))
  })
  if (!data || data.length === 0) return null
  return (
    <Fold title="🗓️ Relatórios do mês" className="manual">
      <p className="muted">Um resumo de cada mês, comparado com o mês anterior (▲ a mais, ▼ a menos).</p>
      {[...new Set(data.map((r) => r.month.slice(0, 4)))].map((year, y) => (
        <details key={year} className="month-group" open={y === 0}>
          <summary>{year} <span className="muted">({data.filter((r) => r.month.startsWith(year)).length} meses)</span></summary>
          {data.map((r, i) => r.month.startsWith(year) && (
            <details key={r.month} className="month-group" open={i === 0}>
              <summary>{monthName(r.month)[0].toUpperCase() + monthName(r.month).slice(1)}{r.current && ' (em andamento)'}</summary>
              <Report r={r} prev={data[i + 1]} />
            </details>
          ))}
        </details>
      ))}
    </Fold>
  )
}
