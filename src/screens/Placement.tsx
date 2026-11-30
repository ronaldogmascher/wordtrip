import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ExamGate from '../components/ExamGate.tsx'
import { phases } from '../content/index.ts'
import { citiesA1 as cities } from '../content/en/journey.ts'
import { db } from '../db/db.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'
import { makeBossQuestions, passMark, hasPassed, type BossQuestion } from '../game/boss.ts'
import { PLACEMENT_ID, PLACEMENT_QUESTIONS, PLACEMENT_RETRY_HOURS, PLACEMENT_TRIES, placementNextTry, placementState, skippedCards } from '../game/placement.ts'
import { timeUntil } from '../study/when.ts'
import { BossQuestionCard, type Answer } from './Boss.tsx'

// Prova de nivelamento: 50 questions drawn from the whole A1 leg, two tries in total (the second one
// 24 hours after the first). Passing finishes every A1 city; failing starts the trip from the first city.

export default function Placement() {
  const data = useLiveQuery(async () => ({ attempts: await db.bossAttempts.toArray(), now: new Date() }))
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [attemptId, setAttemptId] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number } | null>(null)
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>

  const state = placementState(data.attempts)
  const tries = data.attempts.filter((a) => a.phaseId === PLACEMENT_ID).length

  if (result) {
    const share = Math.round((result.correct / answers.length) * 100)
    return (
      <section className="screen">
        <h1>{result.passed ? '🏆 Aprovado no nivelamento!' : '📘 Resultado do nivelamento'}</h1>
        <div className="card">
          <p><strong>{result.correct}</strong> de {answers.length} acertos ({share}%). Precisava de {passMark(answers.length)} (70%).</p>
          {result.passed ? (
            <p>Você já domina o básico: todas as cidades do Brasil (A1) foram concluídas e as palavras delas entram como revisões leves, espalhadas pelas próximas semanas. O trecho A2 já está aberto no mapa.</p>
          ) : state === 'open' ? (
            <p>Não foi dessa vez, mas você ainda tem mais uma tentativa, com perguntas novas, daqui a {PLACEMENT_RETRY_HOURS} horas. Até lá, faça alguns exercícios das cidades do Brasil para pegar o jeito do app.</p>
          ) : (
            <p>Sem problema! Você começa pela primeira cidade e, no seu ritmo, vai rapidinho pelas palavras que já conhece.</p>
          )}
          <Link className="button primary" to="/mapa">Ver o mapa</Link>
        </div>
      </section>
    )
  }

  if (questions) {
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    const finish = async (all: Answer[]) => {
      const correct = all.filter((a) => a.check !== 'wrong').length
      const passed = hasPassed(correct, all.length)
      const now = new Date()
      await db.transaction('rw', db.bossAttempts, db.cards, async () => {
        if (attemptId !== null) await finishAttempt(attemptId, correct, all.length, passed)
        if (passed) {
          // Every A1 city counts as done, and its unseen words become known cards.
          await db.bossAttempts.bulkAdd(cities.map((c) => ({ phaseId: c.phaseId, at: now, correct, total: all.length, passed: true })))
          await db.cards.bulkPut(skippedCards(cities, phases, await db.cards.toArray(), now))
        }
      })
      setResult({ passed, correct })
    }
    return (
      <BossQuestionCard
        key={answers.length}
        title="Prova de nivelamento · A1"
        question={questions[answers.length]}
        number={answers.length + 1}
        total={questions.length}
        dev={false}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length) void finish(all)
        }}
      />
    )
  }

  const pool = phases.filter((p) => cities.some((c) => c.phaseId === p.id)).flatMap((p) => p.senses)
  const nextTry = placementNextTry(data.attempts, data.now)
  const start = async () => {
    setAttemptId(await startAttempt(PLACEMENT_ID, PLACEMENT_QUESTIONS))
    setQuestions(makeBossQuestions(pool, PLACEMENT_QUESTIONS))
  }
  return (
    <section className="screen">
      <p className="eyebrow">📝 Prova de nivelamento</p>
      <h1>Já sabe o básico? Pule o Brasil!</h1>
      <div className="card boss-intro">
        <p>{PLACEMENT_QUESTIONS} perguntas escritas, sorteadas entre as 600 palavras do trecho A1 (Brasil). Sem tradução e sem dica.</p>
        <ul>
          <li>Acerte {passMark(PLACEMENT_QUESTIONS)} de {PLACEMENT_QUESTIONS} (70%): as 12 cidades do Brasil ficam concluídas.</li>
          <li>Você tem {PLACEMENT_TRIES} tentativas no total, e a segunda abre {PLACEMENT_RETRY_HOURS} horas depois da primeira. Se não passar, a viagem começa pela primeira cidade, normalmente.</li>
          <li>Os acertos ficam escondidos durante a prova. No fim você vê o total, o percentual e se passou.</li>
        </ul>
        <p className="warning">✍️ <strong>A prova só aceita a palavra exata do card.</strong> Uma resposta que estaria certa na vida real, como um sinônimo, "airplane" no lugar de "plane" ou "How are you doing?" no lugar de "How are you?", pode contar como erro. Por isso, recomendamos fazer antes alguns exercícios das cidades do Brasil: você pega o jeito do app, conhece o estilo das frases e esquenta os motores.</p>
        {leftLastTry(PLACEMENT_ID, data.attempts) && <p className="muted">🚪 Você saiu da última tentativa no meio, e ela contou como reprovação.</p>}
        {state === 'passed' && <p>✅ Você já passou no nivelamento.</p>}
        {state === 'used-up' && <p className="muted">As {PLACEMENT_TRIES} tentativas já foram usadas. Siga pelo mapa, cidade por cidade.</p>}
        {nextTry && nextTry > data.now && <p className="muted">⏳ A segunda tentativa abre {timeUntil(nextTry, data.now)}. Enquanto isso, treine nas cidades do Brasil.</p>}
        {nextTry && nextTry <= data.now && (
          <ExamGate label={tries === 0 ? 'Começar a prova' : 'Fazer a segunda tentativa'} minutes={minutesFor(PLACEMENT_QUESTIONS)} onStart={start} />
        )}
        <Link className="button" to="/">Agora não</Link>
      </div>
    </section>
  )
}
