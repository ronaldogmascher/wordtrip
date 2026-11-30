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
    </ul>
  )
}

export default function MonthlyReports() {
  const data = useLiveQuery(async () => {
    const [days, reviews, attempts, purchases] = await Promise.all([db.days.toArray(), db.reviews.toArray(), db.bossAttempts.toArray(), db.purchases.toArray()])
    const now = new Date()
    const covered = coveredDates(purchases)
    return reportMonths(days).map((m) => monthReport(m, days, reviews, attempts, covered, now))
  })
  if (!data || data.length === 0) return null
  return (
    <Fold title="🗓️ Relatórios do mês" className="manual">
      <p className="muted">Um resumo de cada mês, comparado com o mês anterior (▲ a mais, ▼ a menos).</p>
      {data.map((r, i) => (
        <details key={r.month} open={i === 0}>
          <summary>{monthName(r.month)[0].toUpperCase() + monthName(r.month).slice(1)}{r.current && ' (em andamento)'}</summary>
          <Report r={r} prev={data[i + 1]} />
        </details>
      ))}
    </Fold>
  )
}
