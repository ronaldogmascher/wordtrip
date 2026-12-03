import Fold from './Fold.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { monthName } from '../game/cheers.ts'
import { monthReport, reportMonths, reportYears, totalReport, yearReport, type MonthReport } from '../game/reports.ts'
import { coveredDates } from '../game/shop.ts'
import { studyTime } from '../game/duration.ts'

// Dashboard: the all-time total on top, then the reports per period: one per month and one per
// year, the newest open, each compared with the period before.

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

function Delta({ now, before, unit = '', format }: { now: number; before?: number; unit?: string; format?: (n: number) => string }) {
  if (before === undefined || now === before) return null
  const up = now > before
  const diff = Math.abs(now - before)
  return <span className={up ? 'delta up' : 'delta down'}> {up ? '▲' : '▼'} {format ? format(diff) : `${diff.toLocaleString('pt-BR')}${unit}`}</span>
}

function Report({ r, prev, label }: { r: MonthReport; prev?: MonthReport; label?: string }) {
  return (
    <ul className="report-list">
      <li>📅 <strong>{r.studyDays}</strong> {r.studyDays === 1 ? 'dia' : 'dias'} de estudo<Delta now={r.studyDays} before={prev?.studyDays} />{r.coveredDays > 0 && <span className="muted"> · {r.coveredDays} salvos por estepe ou parada</span>}</li>
      <li>🔥 Maior sequência{label ? ` ${label}` : ''}: <strong>{r.bestStreak}</strong> {r.bestStreak === 1 ? 'dia' : 'dias'}</li>
      <li>⏱️ <strong>{studyTime(r.minutes)}</strong> de estudo<Delta now={r.minutes} before={prev?.minutes} format={studyTime} /></li>
      <li>🛣️ <strong>{r.km.toLocaleString('pt-BR')}</strong> km rodados<Delta now={r.km} before={prev?.km} unit=" km" /></li>
      <li>🆕 <strong>{r.newWords}</strong> palavras novas<Delta now={r.newWords} before={prev?.newWords} /></li>
      <li>🎯 <strong>{r.answers}</strong> respostas, {pct(r.correct, r.answers)}% de acertos</li>
      {r.tests > 0 && <li>📝 {r.tests} {r.tests === 1 ? 'prova' : 'provas'}, {r.testsPassed} {r.testsPassed === 1 ? 'aprovada' : 'aprovadas'}{r.cities > 0 && ` · ${r.cities} ${r.cities === 1 ? 'cidade vencida' : 'cidades vencidas'}`}</li>}
      {r.trailBosses.length > 0 && (
        <li>
          <details className="report-trails">
            <summary>🏕️ Trilhas: {r.trailBosses.length} {r.trailBosses.length === 1 ? 'mini chefão vencido' : 'mini chefões vencidos'}</summary>
            <ul>{r.trailBosses.map((b, i) => <li key={i}>{b}</li>)}</ul>
          </details>
        </li>
      )}
    </ul>
  )
}

async function loadReports() {
  const [days, reviews, attempts, purchases, lessons] = await Promise.all([db.days.toArray(), db.reviews.toArray(), db.bossAttempts.toArray(), db.purchases.toArray(), db.schoolLessons.toArray()])
  const now = new Date()
  const covered = coveredDates(purchases)
  return {
    total: totalReport(days, reviews, attempts, covered, now, lessons),
    months: reportMonths(days).map((m) => monthReport(m, days, reviews, attempts, covered, now, lessons)),
    years: reportYears(days).map((y) => yearReport(y, days, reviews, attempts, covered, now, lessons)),
  }
}

/** "Acumulado histórico": everything since the first day, open when the Dashboard opens. */
export function TotalReport() {
  const data = useLiveQuery(loadReports)
  if (!data?.total) return null
  return (
    <Fold title="🧭 Acumulado histórico" className="manual" open>
      <p className="muted">Tudo o que você fez desde o primeiro dia de viagem.</p>
      <Report r={data.total} label="da viagem" />
    </Fold>
  )
}

const capitalized = (text: string) => text[0].toUpperCase() + text.slice(1)

/** "Relatório por período": monthly and yearly reports, each compared with the one before. */
export default function PeriodReports() {
  const data = useLiveQuery(loadReports)
  if (!data || data.months.length === 0) return null
  const { months, years } = data
  return (
    <Fold title="🗓️ Relatório por período" className="manual">
      <p className="muted">Um resumo de cada mês e de cada ano, comparado com o período anterior (▲ a mais, ▼ a menos).</p>
      <details className="month-group">
        <summary>📅 Mensal</summary>
        {years.map((y, yi) => (
          <details key={y.month} className="month-group" open={yi === 0}>
            <summary>{y.month} <span className="muted">({months.filter((r) => r.month.startsWith(y.month)).length} meses)</span></summary>
            {months.map((r, i) => r.month.startsWith(y.month) && (
              <details key={r.month} className="month-group" open={i === 0}>
                <summary>{capitalized(monthName(r.month))}{r.current && ' (em andamento)'}</summary>
                <Report r={r} prev={months[i + 1]} label="no mês" />
              </details>
            ))}
          </details>
        ))}
      </details>
      <details className="month-group">
        <summary>📆 Anual</summary>
        {years.map((r, i) => (
          <details key={r.month} className="month-group" open={i === 0}>
            <summary>{r.month}{r.current && ' (em andamento)'}</summary>
            <Report r={r} prev={years[i + 1]?.month === String(Number(r.month) - 1) ? years[i + 1] : undefined} label="no ano" />
          </details>
        ))}
      </details>
    </Fold>
  )
}
