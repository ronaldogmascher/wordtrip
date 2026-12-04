import { studyTime } from '../game/duration.ts'
import ErrorPatterns from '../components/ErrorPatterns.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import LightBadge from '../components/LightBadge.tsx'
import ShareButton from '../components/ShareButton.tsx'
import Fold from '../components/Fold.tsx'
import PeriodReports, { TotalReport } from '../components/PeriodReports.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { routeCities } from '../game/route.ts'
import { weeklyCard } from '../share/cards.ts'
import { allSenses, packs } from '../content/index.ts'
import { medalFor, testStats, type TestStats } from '../game/testStats.ts'
import { isBorder } from '../game/boss.ts'
import type { City } from '../content/types.ts'
import { db, isStudyDay } from '../db/db.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { levelOf, totalKm } from '../game/progress.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { TRAIL_ICON, trailBossRecords } from '../game/trailBosses.ts'
import { coveredDates, sparesLeft, sparesUsed } from '../game/shop.ts'
import { accuracy, forecast, lastWeek, hardestWords, lightCounts, minutesPerDay, streak, topicStats, type DayBar } from '../game/stats.ts'
import { LIGHTS } from '../study/lights.ts'
import { addLight, lightOf, type Light } from '../study/scheduler.ts'

// Dashboard: how the learner is doing — words by traffic light, streak, study time, upcoming
// reviews, accuracy, hardest words and topics. Everything comes from the local database.

const ORDER: Light[] = ['discovering', 'learning', 'learned']
const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

const duration = (seconds: number) => studyTime(seconds / 60)

export default function Dashboard() {
  const data = useLiveQuery(async () => {
    const [cards, reviews, days, ipaCards, bosses, profile, purchases, lessons] = await Promise.all([
      db.cards.toArray(), db.reviews.toArray(), db.days.toArray(), db.ipaCards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.purchases.toArray(), db.schoolLessons.toArray(),
    ])
    const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
    const route = routeCities(profile?.homeCity)
    const city = route.find((c) => !beaten.has(c.phaseId)) ?? route[route.length - 1]
    return { cards, reviews, days, ipaCards, city, route, tests: testStats(bosses), mistakes: bosses.flatMap((b) => b.mistakes ?? []), trails: trailBossRecords(lessons), bonus: bonusKm(bosses), covered: coveredDates(purchases), usedSpares: sparesUsed(purchases), spares: sparesLeft(purchases), now: new Date() }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { cards, reviews, days, ipaCards, city, route, tests, trails, bonus, covered, usedSpares, spares, now } = data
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
  // Sounds never trained have no light, like words never seen.
  const ipaCounts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  for (const c of ipaCards) addLight(ipaCounts, c.fsrs)

  return (
    <section className="screen">
      <p className="eyebrow">📊 Dashboard</p>
      <h1>Sua evolução</h1>
      <TotalReport />
      {cards.length === 0 ? (
        <div className="card">
          <p>Ainda não há números para mostrar. Estude as primeiras palavras e volte aqui para ver sua evolução.</p>
          <Link className="button primary" to="/estudar">Estudar agora</Link>
        </div>
      ) : (
        <>
          <Fold title="🚦 Suas palavras" open>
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
          </Fold>

          <Fold title="🔥 Constância">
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
          </Fold>

          <Fold title="⏱️ Tempo de estudo">
            <p className="muted">Minutos estudados nos últimos 7 dias.</p>
            <Bars bars={minutesPerDay(days, now)} unit="min" />
          </Fold>

          <Fold title="📅 Revisões dos próximos dias">
            <p className="muted">Quantas palavras voltam em cada dia. Hoje inclui as atrasadas.</p>
            <Bars bars={forecast(cards, now)} unit="revisões" />
          </Fold>

          <Fold title="🎯 Acertos">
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
          </Fold>

          <Fold title="🔍 Padrões de erro nas provas">
            {data.mistakes.length === 0 ? (
              <p className="muted">Depois da próxima prova (chefão ou mini chefão de pacote), aparece aqui que tipo de erro você mais comete, como o -s da 3ª pessoa ou os verbos irregulares, com o atalho para treinar.</p>
            ) : (
              <>
                <p className="muted">Os erros de todas as provas desde a versão 1.27, agrupados por tipo ({data.mistakes.length} no total).</p>
                <ErrorPatterns mistakes={data.mistakes} limit={6} />
              </>
            )}
          </Fold>

          <Fold title="🧗 Palavras mais difíceis">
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
          </Fold>

          <Fold title="🏷️ Por tema">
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
          </Fold>

          <Fold title="🏕️ Trilha de IPA">
            <div className="stat-tiles">
              {ORDER.map((light) => (
                <div key={light} className={`stat-tile state-${light}`}>
                  <span className="stat-number"><span className="stat-icon" aria-hidden="true">{LIGHTS[light].icon}</span> {ipaCounts[light]}</span>
                  <span>{LIGHTS[light].label}</span>
                </div>
              ))}
            </div>
            <Link className="button" to="/ipa">Ir para a Trilha de IPA</Link>
          </Fold>
        </>
      )}
      {(tests.length > 0 || trails.length > 0) && <TestsCard tests={tests} trails={trails} route={route} />}
      <PeriodReports />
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

/** One line of tries, oldest first: ✔ passed, ✘ failed, 🚪 left in the middle. */
function TryRow({ label, tries }: { label: string; tries: TestStats['tries'] }) {
  return (
    <span className="test-tries" aria-label={label}>
      <span className="muted">{label}:</span>
      {tries.map((x, i) => (
        <span key={i} className={`test-try ${x.passed ? 'ok' : 'wrong'}`} title={x.at.toLocaleDateString('pt-BR')}>
          {x.unfinished ? '🚪' : x.passed ? '✔' : '✘'} {x.pct}%
        </span>
      ))}
    </span>
  )
}

/** Every test taken: tries, best and average score and the evolution, try by try. */
/** Share of right answers, rounded down so a 69.5% never shows as the 70% that passes. */
const scorePct = (right: number, total: number) => (total > 0 ? Math.floor((right / total) * 100) : 0)

function TestsCard({ tests, trails, route }: { tests: TestStats[]; trails: ReturnType<typeof trailBossRecords>; route: City[] }) {
  return (
    <Fold title="📝 Provas">
      <p className="muted">Todas as provas que você fez, da mais recente para a mais antiga. 🏆 chefão de cidade vencido · medalha da melhor nota: 🥉 abaixo de 40%, 🥈 de 40% a 69%, 🥇 70% ou mais · ✔ aprovado · ✘ não passou · 🚪 saiu no meio.</p>
      {tests.length === 0 && trails.length === 0 && <p className="muted">Nenhuma prova ainda.</p>}
      <TestGroup title="⚔️ Chefões das cidades" tests={tests.filter((t) => t.id.startsWith('en:'))} route={route} open />
      <TestGroup title="📋 Autoescola, nivelamento e pacotes" tests={tests.filter((t) => !t.id.startsWith('en:'))} route={route} />
      {(['Gramática', 'IPA', 'Ditado', 'Números', 'Direções'] as const).map((trail) => {
        const list = trails.filter((t) => t.trail === trail)
        return list.length > 0 && (
          <details key={trail} className="month-group">
            <summary>{TRAIL_ICON[trail]} Trilha {trail === 'IPA' ? 'de IPA' : trail === 'Ditado' ? 'do ditado' : trail === 'Direções' ? 'de Direções' : trail === 'Gramática' ? 'de Gramática' : 'dos números'} <span className="muted">({list.length})</span></summary>
            <ul className="test-stats">
              {list.map((t) => (
                <li key={t.id}>
                  <strong>{t.name}</strong> {medalFor(scorePct(t.best, t.total))}
                  <span className="muted"> · melhor {scorePct(t.best, t.total)}%{t.passedAt ? ` · vencido em ${t.passedAt.toLocaleDateString('pt-BR')}` : ' · ainda não vencido'}</span>
                </li>
              ))}
            </ul>
          </details>
        )
      })}
    </Fold>
  )
}

/** One kind of test, folded, newest first. */
function TestGroup({ title, tests, route, open = false }: { title: string; tests: TestStats[]; route: City[]; open?: boolean }) {
  if (tests.length === 0) return null
  return (
    <details className="month-group" open={open}>
      <summary>{title} <span className="muted">({tests.length})</span></summary>
      <ul className="test-stats">
        {tests.map((t) => (
          <li key={t.id}>
            <strong>{testName(t.id, route)}</strong> {t.passed && t.id.startsWith('en:') ? '🏆' : medalFor(t.best)}
            <span className="muted"> · {t.passed ? `passou na ${t.tries.length}ª tentativa` : `${t.tries.length} ${t.tries.length === 1 ? 'tentativa' : 'tentativas'}`} · melhor {t.best}% · média {t.average}%</span>
            <TryRow label={t.passed ? `Até passar (${t.tries.length})` : 'Tentativas'} tries={t.tries} />
            {t.retakes.length > 0 && <TryRow label={`Refeitas depois de aprovado (${t.retakes.length})`} tries={t.retakes} />}
          </li>
        ))}
      </ul>
    </details>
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
