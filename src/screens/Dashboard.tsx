import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import LightBadge from '../components/LightBadge.tsx'
import ShareButton from '../components/ShareButton.tsx'
import HotelStay from '../components/HotelStay.tsx'
import MonthlyReports from '../components/MonthlyReports.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { routeCities } from '../game/route.ts'
import { weeklyCard } from '../share/cards.ts'
import { allSenses, packs } from '../content/index.ts'
import { testStats, type TestStats } from '../game/testStats.ts'
import { isBorder } from '../game/boss.ts'
import type { City } from '../content/types.ts'
import { db, isStudyDay } from '../db/db.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { levelOf, totalKm } from '../game/progress.ts'
import { placementBonus } from '../game/placement.ts'
import { coveredDates, sparesLeft, sparesUsed } from '../game/shop.ts'
import { accuracy, forecast, lastWeek, hardestWords, lightCounts, minutesPerDay, streak, topicStats, type DayBar } from '../game/stats.ts'
import { SOUNDS } from '../ipa/sounds.ts'
import { LIGHTS } from '../study/lights.ts'
import { lightOf, type Light } from '../study/scheduler.ts'

// Dashboard: how the learner is doing — words by traffic light, streak, study time, upcoming
// reviews, accuracy, hardest words and topics. Everything comes from the local database.

const ORDER: Light[] = ['discovering', 'learning', 'learned']
const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

function duration(seconds: number): string {
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`
}

export default function Dashboard() {
  const data = useLiveQuery(async () => {
    const [cards, reviews, days, ipaCards, bosses, profile, purchases] = await Promise.all([
      db.cards.toArray(), db.reviews.toArray(), db.days.toArray(), db.ipaCards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.purchases.toArray(),
    ])
    const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
    const route = routeCities(profile?.homeCity)
    const city = route.find((c) => !beaten.has(c.phaseId)) ?? route[route.length - 1]
    return { cards, reviews, days, ipaCards, city, route, tests: testStats(bosses), bonus: placementBonus(bosses), covered: coveredDates(purchases), usedSpares: sparesUsed(purchases), spares: sparesLeft(purchases), now: new Date() }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { cards, reviews, days, ipaCards, city, route, tests, bonus, covered, usedSpares, spares, now } = data
  const inARow = streak(days, now, covered)
  const senses = new Map(allSenses().map((s) => [s.id, s]))
  const counts = lightCounts(cards)
  const km = totalKm(days, bonus)
  const { level } = levelOf(km)
  const studiedDays = days.filter(isStudyDay).length
  const totalSeconds = days.reduce((sum, d) => sum + d.activeSeconds, 0)
  const acc = accuracy(reviews, now)
  const hard = hardestWords(cards, reviews, senses)
  const topics = topicStats(cards, reviews, senses)
  const ipaReady = ipaCards.filter((c) => lightOf(c.fsrs) !== 'discovering').length

  return (
    <section className="screen">
      <p className="eyebrow">📊 Dashboard</p>
      <h1>Sua evolução</h1>
      {cards.length === 0 ? (
        <div className="card">
          <p>Ainda não há números para mostrar. Estude as primeiras palavras e volte aqui para ver sua evolução.</p>
          <Link className="button primary" to="/estudar">Estudar agora</Link>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>🚦 Suas palavras</h2>
            <div className="stat-tiles">
              {ORDER.map((light) => (
                <div key={light} className={`stat-tile state-${light}`}>
                  <span className="stat-number"><span className="stat-icon" aria-hidden="true">{LIGHTS[light].icon}</span> {counts[light]}</span>
                  <span>{LIGHTS[light].label}</span>
                </div>
              ))}
            </div>
            <StackedBar counts={counts} total={cards.length} />
            <p className="muted">{cards.length} palavras estudadas até agora.</p>
          </div>

          <div className="card">
            <h2>🔥 Constância</h2>
            <div className="stat-tiles">
              <div className="stat-tile"><span className="stat-number">{inARow}</span><span>dias seguidos</span></div>
              <div className="stat-tile"><span className="stat-number">{studiedDays}</span><span>dias de estudo</span></div>
              <div className="stat-tile"><span className="stat-number">{duration(totalSeconds)}</span><span>no total</span></div>
            </div>
            <p className="muted">🛣️ {km} km rodados · nível {level} · 🛞 {spares} {spares === 1 ? 'estepe' : 'estepes'} no motorhome{usedSpares > 0 && ` (${usedSpares} já ${usedSpares === 1 ? 'usado' : 'usados'})`}</p>
            <ShareButton
              card={weeklyCard({ city: city.name, streak: inARow, learned: counts.learned, ...lastWeek(days, now) })}
              label="📤 Compartilhar o resumo da semana"
            />
          </div>

          <HotelStay />
          <MonthlyReports />

          <div className="card">
            <h2>⏱️ Tempo de estudo</h2>
            <p className="muted">Minutos estudados nos últimos 7 dias.</p>
            <Bars bars={minutesPerDay(days, now)} unit="min" />
          </div>

          <div className="card">
            <h2>📅 Revisões dos próximos dias</h2>
            <p className="muted">Quantas palavras voltam em cada dia. Hoje inclui as atrasadas.</p>
            <Bars bars={forecast(cards, now)} unit="revisões" />
          </div>

          <div className="card">
            <h2>🎯 Acertos</h2>
            {acc.answers === 0 ? (
              <p className="muted">Nenhuma resposta nos últimos 30 dias.</p>
            ) : (
              <>
                <div className="stat-tiles">
                  <div className="stat-tile"><span className="stat-number">{pct(acc.correct, acc.answers)}%</span><span>de acertos</span></div>
                  <div className="stat-tile"><span className="stat-number">{acc.answers}</span><span>respostas</span></div>
                  <div className="stat-tile"><span className="stat-number">{pct(acc.withTranslation, acc.answers)}%</span><span>com tradução</span></div>
                </div>
                <p className="muted">Nos últimos 30 dias. Usar a tradução não é problema: ela serve para o app saber quando mostrar a palavra de novo.</p>
              </>
            )}
          </div>

          <div className="card">
            <h2>🧗 Palavras mais difíceis</h2>
            {hard.length === 0 ? (
              <p className="muted">Nenhuma palavra difícil por enquanto. Quando você errar ou esquecer alguma, ela aparece aqui.</p>
            ) : (
              <>
                <ol className="hard-words">
                  {hard.map(({ sense, card, mistakes }) => (
                    <li key={card.id}>
                      <span>
                        <Link to={`/dicionario/${encodeURIComponent(sense.lemma)}`}><strong>{sense.lemma}</strong></Link>
                        {sense.translationPt && <span className="muted"> · {sense.translationPt}</span>}
                      </span>
                      <span className="hard-meta">
                        <span className="muted">{mistakes} {mistakes === 1 ? 'erro' : 'erros'}</span>
                        <LightBadge light={lightOf(card.fsrs)} />
                      </span>
                    </li>
                  ))}
                </ol>
                <Link className="button" to="/oficina">🔧 Reforçar na Oficina</Link>
              </>
            )}
          </div>

          <div className="card">
            <h2>🏷️ Por tema</h2>
            <ul className="topic-stats">
              {topics.map((t) => (
                <li key={t.topic}>
                  <p className="topic-line">
                    <strong>{TOPIC_PT[t.topic]}</strong>
                    <span className="muted">{t.total} {t.total === 1 ? 'palavra' : 'palavras'}{t.answers > 0 && ` · ${pct(t.correct, t.answers)}% de acertos`}</span>
                  </p>
                  <StackedBar counts={t.counts} total={t.total} />
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2>🏕️ Trilha de IPA</h2>
            <p>{ipaReady} de {SOUNDS.length} sons em 🟡 Aprendendo ou 🟢 Aprendido.</p>
            <div className="progress" aria-hidden="true"><div style={{ width: `${pct(ipaReady, SOUNDS.length)}%` }} /></div>
            <Link className="button" to="/ipa">Ir para a Trilha de IPA</Link>
          </div>
        </>
      )}
      {tests.length > 0 && <TestsCard tests={tests} route={route} />}
    </section>
  )
}

/** Name of a test from its id: city and border bosses, pack mini-bosses, the CNH and placement tests. */
function testName(id: string, route: City[]): string {
  if (id === 'school:cnh') return '🪪 Prova da CNH'
  if (id.startsWith('placement:')) return `📝 Nivelamento ${id.slice('placement:'.length)}`
  if (id.startsWith('pack:')) return `🏪 Mini-chefão · ${packs.find((p) => p.id === id.slice('pack:'.length))?.name ?? 'pacote'}`
  const city = route.find((c) => c.phaseId === id)
  if (!city) return id
  const leg = route.filter((c) => c.cefr === city.cefr)
  return isBorder(city, leg) ? `🛂 Chefão da fronteira · ${city.name}` : `⚔️ Chefão de ${city.name}`
}

/** Every test taken: tries, best and average score and the evolution, try by try. */
function TestsCard({ tests, route }: { tests: TestStats[]; route: City[] }) {
  return (
    <div className="card">
      <h2>📝 Provas</h2>
      <p className="muted">Todas as provas que você fez, da mais recente para a mais antiga. ✔ aprovado · ✘ não passou · 🚪 saiu no meio.</p>
      <ul className="test-stats">
        {tests.map((t) => (
          <li key={t.id}>
            <strong>{testName(t.id, route)}</strong> {t.passed ? '🏁' : ''}
            <span className="muted"> · {t.tries.length} {t.tries.length === 1 ? 'tentativa' : 'tentativas'} · melhor {t.best}% · média {t.average}%</span>
            <span className="test-tries" aria-label="Evolução das notas">
              {t.tries.map((x, i) => (
                <span key={i} className={`test-try ${x.passed ? 'ok' : 'wrong'}`} title={x.at.toLocaleDateString('pt-BR')}>
                  {x.unfinished ? '🚪' : x.passed ? '✔' : '✘'} {x.pct}%
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Bars({ bars, unit }: { bars: DayBar[]; unit: string }) {
  const max = Math.max(1, ...bars.map((b) => b.value))
  return (
    <div className="bars" role="img" aria-label={bars.map((b) => `${b.label}: ${b.value} ${unit}`).join(', ')}>
      {bars.map((b) => (
        <div key={b.date} className="bar-col">
          <span className="bar-value">{b.value}</span>
          <div className="bar-track"><div className="bar-fill" style={{ height: `${(b.value / max) * 100}%` }} /></div>
          <span className="bar-label">{b.label}</span>
        </div>
      ))}
    </div>
  )
}
