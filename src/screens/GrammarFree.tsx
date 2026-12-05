import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import GrammarQuestion from '../components/GrammarQuestion.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize, FREE_CAP, FREE_MIN } from '../components/roundSize.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { grammarTopicOpens, milestoneText, reached } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { makeSession, TOPICS, type GrammarMode, type GrammarQuestion as Question } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import { challengeOf, freeTopics, GROUPS, type Topic } from '../grammar/trail.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone } from '../study/practice.ts'

// 📝 Gramática → Treino livre: mix the topics already beaten on the trail into one round, with
// the size and the way of answering. A topic opens here when its mini boss is beaten.

const ALL_TOPICS = [...TOPICS, ...RULE_TOPICS]

export default function GrammarFree() {
  useActiveTime(true)
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  const tripInfo = useTripState()
  const dev = useDevMode()
  // A link from the test error patterns ("?tema=past-simple") opens with that topic chosen.
  const [params] = useSearchParams()
  const linked = ALL_TOPICS.find((t) => t.id === params.get('tema'))?.id
  const [selected, setSelected] = useState<Topic[]>(linked ? [linked] : [])
  // The box at the top explains the last topic tapped.
  const [last, setLast] = useState<Topic | undefined>(linked)
  const [mode, setMode] = useState<GrammarMode>('choice')
  const [session, setSession] = useState<Question[] | null>(null)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [size, setSize] = useState(FREE_MIN)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => { void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) }) }, [])

  if (!lessons || !tripInfo) return <section className="screen"><p className="muted">Carregando…</p></section>
  const unlocked = freeTopics(lessons)
  const isOpen = (t: Topic) => dev || unlocked.has(t)
  const chosen = selected.filter(isOpen)
  // How many different sentences the chosen topics can make right now (up to FREE_CAP).
  const max = chosen.length ? makeSession(chosen, FREE_CAP).length : 0
  const early = (t: Topic) => !dev && !reached(grammarTopicOpens(t), tripInfo.trip)

  const toggle = (t: Topic) => {
    setLast(t)
    setSelected(selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t])
  }
  function start() {
    setSession(makeSession(chosen, clampSize(size, max)))
    setIndex(0)
    setScore(0)
  }

  if (session) {
    const question = session[index]
    if (!question) {
      return (
        <section className="screen">
          <h1>📝 Treino livre</h1>
          <div className="card">
            <h2>Fim do treino!</h2>
            <p><strong>{score}</strong> de {session.length} certas.</p>
            <button className="button primary" onClick={start}>Treinar de novo</button>
            <button className="button" onClick={() => setSession(null)}>Escolher outros assuntos</button>
          </div>
        </section>
      )
    }
    return (
      <section className="screen">
        <p className="muted">Frase {index + 1} de {session.length} · {score} certas</p>
        <GrammarQuestion
          key={index}
          question={question}
          mode={mode}
          accent={accent}
          soundEffects={soundEffects}
          onNext={(ok) => {
            if (ok) setScore((s) => s + 1)
            if (index === session.length - 1) void markExerciseDone()
            setIndex((i) => i + 1)
          }}
        />
      </section>
    )
  }

  const lastInfo = last && ALL_TOPICS.find((t) => t.id === last)
  return (
    <section className="screen">
      <p className="eyebrow">📝 Gramática</p>
      <h1>🎯 Treino livre</h1>
      <div className="grammar-legend" role="status">
        {lastInfo ? (
          <>
            <p><strong>{lastInfo.icon} {lastInfo.label}:</strong> {challengeOf(lastInfo.id)?.short ?? lastInfo.rule}</p>
            {early(lastInfo.id) && <p>💡 Recomendado ao {milestoneText(grammarTopicOpens(lastInfo.id), tripInfo.homeCity)}.</p>}
          </>
        ) : (
          <p>Toque nos assuntos para montar o seu baralho. Cada assunto abre aqui quando você vence o mini chefão dele na trilha.</p>
        )}
      </div>
      {GROUPS.map((group) => (
        <details key={group.id} className="card settings-block" open={!!linked && group.challenges.some((ch) => ch.topic === linked)}>
          <summary><h2>{group.icon} {group.name} <span className="muted">· {group.challenges.filter((ch) => isOpen(ch.topic)).length} de {group.challenges.length} disponíveis para treino</span></h2></summary>
          <div className="chips">
            {group.challenges.map((ch) => {
              const info = ALL_TOPICS.find((t) => t.id === ch.topic)!
              return isOpen(ch.topic)
                ? <button key={ch.topic} className="chip" aria-pressed={selected.includes(ch.topic)} onClick={() => toggle(ch.topic)}>{info.icon} {info.label}</button>
                : <button key={ch.topic} className="chip" disabled title="Vença o mini chefão na trilha para abrir">🔒 {info.label}</button>
            })}
          </div>
        </details>
      ))}
      <div className="card settings-group">
        <h2>Como responder</h2>
        <p className="muted">As regrinhas, os conectivos e as armadilhas são sempre de escolher.</p>
        <div className="segmented" role="group" aria-label="Como responder">
          <button aria-pressed={mode === 'choice'} onClick={() => setMode('choice')}>Escolher</button>
          <button aria-pressed={mode === 'type'} onClick={() => setMode('type')}>Digitar</button>
        </div>
        {chosen.length > 0 && <RoundSize value={size} max={max} unit="frases" onChange={setSize} />}
        {chosen.length
          ? <button className="button primary" onClick={start}>Começar ({clampSize(size, max)} frases)</button>
          : <button className="button primary" disabled>{unlocked.size || dev ? 'Começar (selecione 1 ou + assuntos)' : 'Vença um mini chefão na trilha para começar'}</button>}
      </div>
      <Link className="button" to="/gramatica">Voltar à trilha</Link>
    </section>
  )
}
