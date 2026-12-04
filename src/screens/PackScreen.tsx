import SaveNudge from '../components/SaveNudge.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import LightBadge from '../components/LightBadge.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { packs } from '../content/index.ts'
import type { Pack } from '../content/types.ts'
import { db, type StudyCard } from '../db/db.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { useDevMode } from '../dev.ts'
import { hasPassed, makeBossQuestions, nextTryAt, passMark, type BossQuestion } from '../game/boss.ts'
import { fmt, fuelBonus, fuelLeft, ownsPack, PACK_BOSS_QUESTIONS, packBossId, packPrice, packProgress, packSlug, shelfInfo } from '../game/shop.ts'
import { buyPack } from '../shop/store.ts'
import { LIGHTS } from '../study/lights.ts'
import { lightOf, type Light } from '../study/scheduler.ts'
import { timeUntil } from '../study/when.ts'
import { BossQuestionCard, TestPatterns, type Answer } from './Boss.tsx'
import { mistakeOf } from '../study/errorKind.ts'
import { BuyButton } from './Shop.tsx'
import ExamGate from '../components/ExamGate.tsx'
import { useExamGuard } from '../game/examGuard.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'

// One shop pack: its words, a study button and the mini-boss. Beating the mini-boss gives the
// pack's souvenir, a fridge magnet that sticks to the motorhome next to the postcards.

const ORDER: Light[] = ['discovering', 'learning', 'learned']

export default function PackScreen() {
  const { slug } = useParams()
  const pack = packs.find((p) => packSlug(p) === slug)
  const dev = useDevMode()
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [attemptId, setAttemptId] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number } | null>(null)
  useExamGuard(attemptId !== null && result === null)
  const [message, setMessage] = useState<string | null>(null)

  const data = useLiveQuery(async () => {
    const [days, purchases, cards, attempts, lessons] = await Promise.all([db.days.toArray(), db.purchases.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray()])
    return { fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, attempts, lessons)), owned: !!pack && ownsPack(pack.id, purchases), cards, attempts, now: new Date() }
  }, [slug])

  if (!pack) return <section className="screen"><p>Pacote não encontrado.</p><Link to="/loja">Voltar à lojinha</Link></section>
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const bossId = packBossId(pack.id)
  const title = `Mini-chefão · ${pack.name}`

  if (result) {
    const retryAt = nextTryAt(bossId, data.attempts, data.now)
    const retryNow = !result.passed && retryAt !== null && retryAt <= data.now
    const tryAgain = () => { setQuestions(null); setAnswers([]); setResult(null); setAttemptId(null) }
    return <PackBossResult pack={pack} answers={answers} passed={result.passed} correct={result.correct} retryNow={retryNow} onRetry={tryAgain} onBack={tryAgain} />
  }

  if (questions) {
    const finish = async (all: Answer[]) => {
      const correct = all.filter((a) => a.check !== 'wrong').length
      const passed = hasPassed(correct, all.length)
      const now = new Date()
      await db.transaction('rw', [db.bossAttempts, db.cards, db.reviews], async () => {
        const mistakes = all.filter((a) => a.check === 'wrong').map(mistakeOf)
        if (attemptId !== null) await finishAttempt(attemptId, correct, all.length, passed, mistakes)
        else await db.bossAttempts.add({ phaseId: bossId, at: now, correct, total: all.length, passed, mistakes })
        // The words the mini-boss caught count as wrong answers (🔴, review right away).
        await markExamMisses(all.filter((a) => a.check === 'wrong').map((a) => a.question.sense.id), now)
      })
      setResult({ passed, correct })
    }
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    return (
      <BossQuestionCard
        key={answers.length}
        title={title}
        question={questions[answers.length]}
        number={answers.length + 1}
        total={questions.length}
        dev={dev}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length) void finish(all)
        }}
      />
    )
  }

  const { owned, cards, attempts, now, fuel } = data
  const progress = packProgress(pack, cards)
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const beaten = attempts.find((a) => a.phaseId === bossId && a.passed)
  const tryAt = nextTryAt(bossId, attempts, now)
  // Developer mode asks every word of the pack, studied or not.
  const pool = pack.senses.filter((s) => dev || bySense.has(s.id))
  const count = Math.min(PACK_BOSS_QUESTIONS, pool.length)
  const shelf = shelfInfo(pack.shelf)
  const start = async () => {
    setAttemptId(await startAttempt(bossId, count))
    setQuestions(makeBossQuestions(pool, count))
  }

  return (
    <section className="screen">
      <p className="eyebrow">🏪 Lojinha do posto · {shelf.icon} {shelf.name}</p>
      <h1>{pack.icon} {pack.name}</h1>
      <p>{pack.about}</p>

      {!owned ? (
        <div className="card">
          <h2>🛒 Este pacote ainda não é seu</h2>
          <p>São {pack.senses.length} palavras de nível A2, com frase de exemplo, pronúncia e tradução. Elas entram na sua repetição espaçada com a etiqueta 🏪 e têm um mini-chefão que dá um ímã de geladeira para o motorhome.</p>
          {message && <p className="shop-message" role="status">{message}</p>}
          <BuyButton label={`Comprar · ${fmt(packPrice(pack))} ⛽`} price={packPrice(pack)} fuel={fuel} free={dev}
            onBuy={async () => {
              const result = await buyPack(pack, dev)
              if (result === 'no-fuel') setMessage('Combustível insuficiente.')
            }} />
          <p className="muted">Você tem ⛽ {fmt(fuel)}.</p>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>📚 Suas palavras do pacote</h2>
            <div className="stat-tiles">
              {ORDER.map((light) => (
                <div key={light} className={`stat-tile state-${light}`}>
                  <span className="stat-number"><span className="stat-icon" aria-hidden="true">{LIGHTS[light].icon}</span> {progress.counts[light]}</span>
                  <span>{LIGHTS[light].label}</span>
                </div>
              ))}
            </div>
            <StackedBar counts={progress.counts} total={progress.total} />
            <p className="muted">{progress.studied} de {progress.total} palavras estudadas. As novas do pacote contam nas palavras novas da meta do dia, e as revisões entram também na Sessão do dia.</p>
            <Link className="button primary" to={`/estudar?tipo=pack&pacote=${packSlug(pack)}`}>Estudar o pacote</Link>
          </div>

          <div className="card">
            <h2>⚔️ {title}</h2>
            <div className="boss-character">
              <span className="boss-character-icon" aria-hidden="true">{pack.boss.icon}</span>
              <div>
                <p className="muted">Seu adversário</p>
                <strong>{pack.boss.name}</strong>
                <p>{pack.boss.about}</p>
              </div>
            </div>
            {beaten ? (
              <p>🥇 Você venceu o mini-chefão em {beaten.at.toLocaleDateString('pt-BR')} e ganhou o <strong>{pack.souvenir.icon} {pack.souvenir.name}</strong>, que está colado no motorhome.</p>
            ) : (
              <>
                {leftLastTry(bossId, attempts) && <p className="muted">🚪 Você saiu da última tentativa no meio, e ela contou como derrota.</p>}
                <p>{PACK_BOSS_QUESTIONS} perguntas escritas com as palavras do pacote, sem tradução e sem dica. Acerte {passMark(PACK_BOSS_QUESTIONS)} (70%) e ganhe o <strong>{pack.souvenir.icon} {pack.souvenir.name}</strong>.</p>
                {dev ? (
                  <button className="primary" onClick={() => void start()}>🛠️ Enfrentar (modo desenvolvedor)</button>
                ) : !progress.bossReady ? (
                  <p className="muted">O mini-chefão aparece quando 80% das palavras do pacote estiverem amarelas ou verdes. Agora: {Math.round(progress.share * 100)}%.</p>
                ) : tryAt && tryAt > now ? (
                  <p className="muted">⏳ Revanche liberada {timeUntil(tryAt, now)}.</p>
                ) : (
                  <ExamGate label="Enfrentar o mini-chefão" minutes={minutesFor(count)} onStart={start} />
                )}
              </>
            )}
          </div>
        </>
      )}

      <details className="card pack-words">
        <summary><strong>Ver as {pack.senses.length} palavras</strong></summary>
        <ul>
          {pack.senses.map((s) => {
            const card: StudyCard | undefined = bySense.get(s.id)
            return (
              <li key={s.id}>
                <span><strong>{s.lemma}</strong> <span className="muted">· {s.translationPt}</span></span>
                {card && <LightBadge light={lightOf(card.fsrs)} />}
              </li>
            )
          })}
        </ul>
      </details>

      <Link className="button" to="/loja">Voltar à lojinha</Link>
    </section>
  )
}

function PackBossResult({ pack, answers, passed, correct, retryNow, onRetry, onBack }: {
  pack: Pack; answers: Answer[]; passed: boolean; correct: number; retryNow: boolean; onRetry: () => void; onBack: () => void
}) {
  const missed = answers.filter((a) => a.check === 'wrong')
  return (
    <section className="screen">
      <h1>{passed ? '🥇 Mini-chefão vencido!' : '💥 Não foi dessa vez'}</h1>
      <div className="card">
        <p className="muted">{pack.boss.icon} {passed ? `Você venceu ${pack.boss.name}!` : `${pack.boss.name} venceu desta vez. Revise e volte para a revanche.`}</p>
        <p><strong>{correct}</strong> de {answers.length} acertos ({Math.round((correct / answers.length) * 100)}%). Precisava de {passMark(answers.length)} (70%).</p>
        <TestPatterns mistakes={missed.map(mistakeOf)} />
        <SaveNudge />
        {passed ? (
          <div className="magnet magnet-big">
            <span className="magnet-icon" aria-hidden="true">{pack.souvenir.icon}</span>
            <span>Você ganhou o <strong>{pack.souvenir.name}</strong>! Ele já está colado no motorhome, ao lado dos cartões-postais.</span>
          </div>
        ) : (
          <>
            <p>{retryNow ? 'Você ainda tem mais uma tentativa agora, com perguntas novas.' : 'Foram 2 derrotas seguidas: o mini-chefão espera 24 horas pela revanche.'} As palavras que escaparam já voltaram para a sua revisão:</p>
            <ul className="missed">
              {missed.map((a) => <li key={a.question.sense.id}><strong>{a.question.answer}</strong> <span className="muted">· {a.question.sense.translationPt}</span></li>)}
            </ul>
          </>
        )}
        {retryNow && <button className="button primary" onClick={onRetry}>⚔️ Tentar de novo</button>}
        <button className={retryNow ? '' : 'primary'} onClick={onBack}>Voltar ao pacote</button>
      </div>
    </section>
  )
}
