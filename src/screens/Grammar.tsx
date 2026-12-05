import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import GrammarQuestion from '../components/GrammarQuestion.tsx'
import Recommend from '../components/Recommend.tsx'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { useExamGuard } from '../game/examGuard.ts'
import { grammarTopicOpens, milestoneText, reached } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { makeSession, TOPICS } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import {
  BOSS_AFTER, BOSS_PASS, BOSS_ROUND, grammarBeaten, grammarChallengeOpen, grammarLessonId, GROUPS, TRAIN_ROUND,
  trainedByTopic, type Topic,
} from '../grammar/trail.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone } from '../study/practice.ts'

// 📝 Gramática: the trail page (four groups, each a chain of challenges with a mini boss), the
// training and mini boss rounds, and the way to the free practice page (/gramatica/livre).
// URLs: /gramatica · ?tema=past-simple&modo=treino|chefao

type Mode = 'treino' | 'chefao'
const ALL_TOPICS = [...TOPICS, ...RULE_TOPICS]
const topicInfo = (t: string) => ALL_TOPICS.find((x) => x.id === t)

export default function Grammar() {
  useActiveTime(true)
  const [params] = useSearchParams()
  const topic = topicInfo(params.get('tema') ?? '')?.id
  const mode = params.get('modo') as Mode | null
  if (topic && (mode === 'treino' || mode === 'chefao')) return <Run key={`${topic}-${mode}`} topic={topic} boss={mode === 'chefao'} />
  return <Trail />
}

function Trail() {
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  const practice = useLiveQuery(() => db.practiceLog.where('source').equals('grammar').toArray())
  const tripInfo = useTripState()
  const dev = useDevMode()
  if (!lessons || !practice || !tripInfo) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const trained = trainedByTopic(practice)
  const early = (t: Topic) => !dev && !reached(grammarTopicOpens(t), tripInfo.trip)
  // Only the next challenge to beat starts open (in the first group that still has one), so the
  // page stays short; the rest open with a tap.
  const nextGroup = GROUPS.find((g) => g.challenges.some((ch) => !grammarBeaten(ch.topic, lessons)))
  const nextTopic = nextGroup?.challenges.find((ch) => !grammarBeaten(ch.topic, lessons))?.topic

  return (
    <section className="screen">
      <p className="eyebrow">🚗 Autoescola · Prática livre</p>
      <h1>📝 Gramática</h1>
      <p className="muted">Quatro trilhas, cada uma com desafios em ordem: treine {TRAIN_ROUND} frases, enfrente o mini chefão ({Math.round(BOSS_PASS * 100)}% para vencer) e o próximo desafio do grupo abre, sem esperar a viagem. Cada assunto vencido entra no treino livre, lá embaixo, para misturar como quiser.</p>
      {GROUPS.map((group) => {
        const wonCount = group.challenges.filter((ch) => grammarBeaten(ch.topic, lessons)).length
        const allWon = wonCount === group.challenges.length
        return (
          <details key={group.id} className="card settings-block grammar-group" open={group === nextGroup}>
            <summary><h2>{group.icon} {group.name} <span className="muted">· {allWon ? '🥇 todos vencidos' : `${wonCount} de ${group.challenges.length} vencidos`}</span></h2></summary>
            <p className="muted">{group.about}</p>
            {group.challenges.map((ch, i) => {
              const info = topicInfo(ch.topic)!
              const open = dev || grammarChallengeOpen(group, i, lessons)
              const won = grammarBeaten(ch.topic, lessons)
              const done = trained.get(ch.topic) ?? 0
              return (
                <details key={ch.topic} className={`ipa-stage grammar-challenge ${open ? '' : 'locked'} ${won ? 'won' : ''}`} open={ch.topic === nextTopic}>
                  <summary>
                    <span className="ipa-stage-icon" aria-hidden="true">{open ? info.icon : '🔒'}</span>
                    <span><strong>Desafio {i + 1} · {info.label}</strong><span className="muted"> · {won ? '🥇 mini chefão vencido' : open ? `${Math.min(done, BOSS_AFTER)} de ${BOSS_AFTER} frases treinadas` : 'fechado'}</span></span>
                  </summary>
                  <p>{info.rule}</p>
                  {!open && <p className="muted">🔒 Abre quando você vencer o mini chefão do desafio {i}.</p>}
                  {open && !won && early(ch.topic) && <Recommend when={milestoneText(grammarTopicOpens(ch.topic), tripInfo.homeCity)} why="É quando este assunto começa a aparecer nas frases da viagem." />}
                  {open && (
                    <div className="stage-actions">
                      <Link className="button" to={`/gramatica?tema=${ch.topic}&modo=treino`}>✍️ Treinar ({TRAIN_ROUND} frases)</Link>
                      {done >= BOSS_AFTER || won || dev
                        ? <Link className={`button ${won ? 'boss-again' : 'primary'}`} to={`/gramatica?tema=${ch.topic}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : 'Mini chefão'} ({BOSS_ROUND} perguntas)</Link>
                        : <p className="muted">O mini chefão aparece depois de {BOSS_AFTER} frases treinadas neste desafio.</p>}
                    </div>
                  )}
                </details>
              )
            })}
          </details>
        )
      })}
      <div className="card">
        <h2>🎯 Treino livre</h2>
        <p>Misture os assuntos que você já venceu num baralho só, escolhendo a quantidade e se quer escolher ou digitar a resposta.</p>
        <Link className="button primary" to="/gramatica/livre">Abrir o treino livre</Link>
      </div>
      <Link className="button" to="/">Voltar</Link>
    </section>
  )
}

function Run({ topic, boss }: { topic: Topic; boss: boolean }) {
  const info = topicInfo(topic)!
  const [round, setRound] = useState(0)
  const questions = useMemo(
    () => makeSession([topic], boss ? BOSS_ROUND : TRAIN_ROUND),
    // A new round draws new sentences.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [topic, boss, round],
  )
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const [end, setEnd] = useState<{ won?: boolean } | null>(null)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => { void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) }) }, [])
  useExamGuard(boss && end === null, true)

  async function next(ok: boolean) {
    const total = right + (ok ? 1 : 0)
    setRight(total)
    if (index + 1 < questions.length) return setIndex(index + 1)
    await markExerciseDone()
    if (!boss) return setEnd({})
    const won = total / questions.length >= BOSS_PASS
    const id = grammarLessonId(topic)
    const previous = await db.schoolLessons.get(id)
    await db.schoolLessons.put({ id, best: Math.max(total, previous?.best ?? 0), total: questions.length, passedAt: previous?.passedAt ?? (won ? new Date() : undefined) })
    setEnd({ won })
  }

  if (end) {
    return (
      <section className="screen">
        <p className="eyebrow">📝 Gramática · {info.label}</p>
        <h1>{boss ? (end.won ? '🥇 Mini chefão vencido!' : 'Quase lá!') : 'Treino concluído! 📝'}</h1>
        <div className="card">
          <p><strong>{right}</strong> de {questions.length} certas{boss ? ` (${Math.floor((right / questions.length) * 100)}%; para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          {boss && end.won && <p>O próximo desafio do grupo abriu, e este assunto entrou no treino livre.</p>}
          {boss && !end.won && <p>Treine mais um pouco e tente de novo quando quiser.</p>}
          {!boss && <button className="button primary" onClick={() => { setEnd(null); setIndex(0); setRight(0); setRound((n) => n + 1) }}>🔁 Mais uma rodada</button>}
          <Link className="button" to="/gramatica">Voltar à trilha</Link>
        </div>
      </section>
    )
  }

  const question = questions[index]
  return (
    <section className="screen">
      <p className="eyebrow">{boss ? `⚔️ Mini chefão · ${info.label}` : `✍️ ${info.label}`}</p>
      <p className="muted">Frase {index + 1} de {questions.length}{boss ? '' : ` · ${right} certas`}</p>
      <GrammarQuestion key={`${round}-${index}`} question={question} mode="choice" accent={accent} soundEffects={soundEffects} onNext={(ok) => void next(ok)} />
    </section>
  )
}
