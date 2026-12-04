import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import { canSpeak, speak, secondIcon, secondLabel } from '../study/speech.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { useExamGuard } from '../game/examGuard.ts'
import {
  BOSS_PASS, BOSS_ROUTES, BOSS_WORDS, bossRound, CHALLENGES, challengeOpen, directionsLessonId, ROUTE_ROUND, routeRound,
  TOWN, TRAIN_ROUND, wordRound, type DirectionsChallenge, type DirectionsQuestion, type Route,
} from '../directions/trail.ts'

// 🧭 Direções: the trail page, the word rounds, "Siga o caminho" (tap where the directions lead)
// and the mini boss. URLs: /direcoes · ?desafio=words&modo=palavras|caminho|chefao

type Mode = 'palavras' | 'caminho' | 'chefao'

export default function Directions() {
  useActiveTime(true)
  const [params] = useSearchParams()
  const challenge = CHALLENGES.find((c) => c.id === params.get('desafio'))
  const mode = params.get('modo') as Mode | null
  if (challenge && challenge.words.length && mode) return <Run key={`${challenge.id}-${mode}`} challenge={challenge} mode={mode} />
  return <Trail />
}

function Trail() {
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  if (!lessons) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const beaten = (id: string) => !!lessons.find((l) => l.id === directionsLessonId(id))?.passedAt
  return (
    <section className="screen">
      <p className="eyebrow">🚗 Autoescola · Prática livre</p>
      <h1>🧭 Direções</h1>
      <p className="muted">Pedir informação e, principalmente, entender a resposta: na rua, no hostel, no shopping, no táxi e no GPS. Cada desafio tem as palavras, o <strong>🗺️ Siga o caminho</strong> (você ouve ou lê as instruções e toca no lugar onde elas levam) e um mini chefão.</p>
      {CHALLENGES.map((c, i) => {
        const open = challengeOpen(i, beaten)
        const won = beaten(c.id)
        const soon = !c.words.length
        return (
          <details key={c.id} className={`card ipa-stage ${open ? '' : 'locked'} ${won ? 'won' : ''}`} open={open && !won}>
            <summary>
              <span className="ipa-stage-icon" aria-hidden="true">{open ? c.icon : soon ? '🚧' : '🔒'}</span>
              <span><strong>Desafio {i + 1} · {c.name}</strong><span className="muted"> · {won ? '🥇 mini chefão vencido' : open ? 'aberto' : soon ? 'em breve' : 'fechado'}</span></span>
            </summary>
            <p>{c.about}</p>
            {!open && !soon && <p className="muted">🔒 Abre quando você vencer o mini chefão do desafio {i}.</p>}
            {open && (
              <div className="stage-actions">
                <Link className="button" to={`/direcoes?desafio=${c.id}&modo=palavras`}>✍️ Treinar as palavras ({TRAIN_ROUND})</Link>
                <Link className="button" to={`/direcoes?desafio=${c.id}&modo=caminho`}>🗺️ Siga o caminho ({ROUTE_ROUND} rotas)</Link>
                <Link className={`button ${won ? 'boss-again' : 'primary'}`} to={`/direcoes?desafio=${c.id}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : 'Mini chefão'} ({BOSS_WORDS + BOSS_ROUTES} perguntas)</Link>
              </div>
            )}
          </details>
        )
      })}
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

function Run({ challenge, mode }: { challenge: DirectionsChallenge; mode: Mode }) {
  const boss = mode === 'chefao'
  const [round, setRound] = useState(0)
  const questions = useMemo(
    () => (boss ? bossRound(challenge) : mode === 'caminho' ? routeRound(challenge, ROUTE_ROUND) : wordRound(challenge, TRAIN_ROUND)),
    // A new round draws new questions.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [challenge, mode, round],
  )
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const [end, setEnd] = useState<{ won?: boolean } | null>(null)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => { void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) }) }, [])
  useExamGuard(boss && end === null, true)
  const title = boss ? `⚔️ Mini chefão · ${challenge.name}` : mode === 'caminho' ? '🗺️ Siga o caminho' : `✍️ ${challenge.name}`

  const answered = async (ok: boolean) => {
    void recordPractice('directions', challenge.id)
    if (soundEffects) (ok ? playCorrect : playWrong)()
    const total = right + (ok ? 1 : 0)
    if (ok) setRight(total)
    return total
  }
  const next = async (total: number) => {
    if (index + 1 < questions.length) return setIndex(index + 1)
    await markExerciseDone()
    if (!boss) return setEnd({})
    const won = total / questions.length >= BOSS_PASS
    const id = directionsLessonId(challenge.id)
    const previous = await db.schoolLessons.get(id)
    await db.schoolLessons.put({ id, best: Math.max(total, previous?.best ?? 0), total: questions.length, passedAt: previous?.passedAt ?? (won ? new Date() : undefined) })
    setEnd({ won })
  }

  if (end) {
    return (
      <section className="screen">
        <p className="eyebrow">{challenge.icon} {challenge.name}</p>
        <h1>{boss ? (end.won ? '🥇 Mini chefão vencido!' : 'Quase lá!') : 'Rodada concluída! 🧭'}</h1>
        <div className="card">
          <p><strong>{right}</strong> de {questions.length} certas{boss ? ` (para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          {boss && !end.won && <p>Treine mais um pouco as palavras e o Siga o caminho e tente de novo quando quiser.</p>}
          {!boss && <button className="button primary" onClick={() => { setEnd(null); setIndex(0); setRight(0); setRound((n) => n + 1) }}>🔁 Mais uma rodada</button>}
          <Link className="button" to="/direcoes">Voltar à trilha</Link>
        </div>
      </section>
    )
  }

  const q = questions[index]
  return (
    <section className="screen">
      <p className="eyebrow">{title}</p>
      <p className="muted">Pergunta {index + 1} de {questions.length}{boss ? '' : ` · ${right} certas`}</p>
      {q.type === 'word'
        ? <WordCard key={index} q={q} accent={accent} onAnswer={answered} onNext={next} last={index + 1 === questions.length} />
        : <RouteCard key={index} route={q.route} accent={accent} onAnswer={answered} onNext={next} last={index + 1 === questions.length} />}
    </section>
  )
}

type WordQ = Extract<DirectionsQuestion, { type: 'word' }>

function WordCard({ q, accent, onAnswer, onNext, last }: { q: WordQ; accent: Accent; onAnswer: (ok: boolean) => Promise<number>; onNext: (total: number) => void; last: boolean }) {
  const [picked, setPicked] = useState<string | null>(null)
  const [total, setTotal] = useState(0)
  useEffect(() => { if (q.kind === 'listen' && canSpeak()) speak(q.word.en, accent) }, [q, accent])
  const answered = picked !== null
  const ok = picked === q.answer
  const choose = async (o: string) => {
    if (answered) return
    setPicked(o)
    setTotal(await onAnswer(o === q.answer))
    if (canSpeak()) window.setTimeout(() => speak(q.word.en, accent), 400)
  }
  return (
    <div className="card study">
      {q.kind === 'see-pt' && <><p className="definition">Como se diz em inglês?</p><p className="big-prompt school-prompt"><span aria-hidden="true">{q.word.emoji}</span> {q.word.pt}</p></>}
      {q.kind === 'see-en' && <><p className="definition">O que significa?</p><p className="big-prompt school-prompt">{q.word.en}</p></>}
      {q.kind === 'listen' && (
        <>
          <p className="definition">Ouça e escolha:</p>
          <div className="audio-row">
            <button onClick={() => speak(q.word.en, accent)}>🔊 Ouvir</button>
            <button onClick={() => speak(q.word.en, accent, true)}>{secondIcon()} {secondLabel()}</button>
          </div>
        </>
      )}
      <div className="choices">
        {q.options.map((o) => (
          <button key={o} className={`choice ${answered && o === q.answer ? 'choice-right' : ''} ${answered && o === picked && !ok ? 'choice-wrong' : ''}`} onClick={() => void choose(o)} disabled={answered}>{o}</button>
        ))}
      </div>
      {answered && (
        <div className="reveal">
          <p className={`verdict ${ok ? 'ok' : 'wrong'}`}>{ok ? '✔ Correto!' : `✘ A resposta era "${q.answer}"`}</p>
          <p className="big-prompt school-prompt"><span aria-hidden="true">{q.word.emoji}</span> <strong>{q.word.en}</strong> = {q.word.pt}</p>
          <button className="button primary" onClick={() => onNext(total)}>{last ? 'Ver resultado' : 'Continuar'}</button>
        </div>
      )}
    </div>
  )
}

// Map units to SVG: Main Street at x 1, from y 0 (bottom, "you are here") up to the park.
const X = (x: number) => 10 + x * 100
const Y = (y: number) => 300 - y * 100

function RouteCard({ route, accent, onAnswer, onNext, last }: { route: Route; accent: Accent; onAnswer: (ok: boolean) => Promise<number>; onNext: (total: number) => void; last: boolean }) {
  const [picked, setPicked] = useState<string | null>(null)
  const [total, setTotal] = useState(0)
  useEffect(() => { if (canSpeak()) speak(route.text, accent) }, [route, accent])
  const answered = picked !== null
  const ok = picked === route.to
  const target = TOWN.find((p) => p.id === route.to)!
  const tap = async (id: string) => {
    if (answered) return
    setPicked(id)
    setTotal(await onAnswer(id === route.to))
  }
  return (
    <div className="card study">
      <p className="definition">Você está no 📍, olhando para cima do mapa. Siga as instruções e toque no lugar onde você chega.</p>
      <p className="big-prompt route-text">{route.text}</p>
      <div className="audio-row">
        <button onClick={() => speak(route.text, accent)}>🔊 Ouvir</button>
        <button onClick={() => speak(route.text, accent, true)}>{secondIcon()} {secondLabel()}</button>
      </div>
      <svg className="town-map" viewBox="0 0 220 320" role="group" aria-label="Mapa do bairro">
        {[[1, 0, 1, 2.6], [0, 1, 2, 1], [0, 2, 2, 2]].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} className="town-street" />
        ))}
        <text x={X(1)} y={Y(0) + 6} className="town-start" textAnchor="middle">📍</text>
        {TOWN.map((p) => {
          const state = answered && p.id === route.to ? 'right' : answered && p.id === picked ? 'wrong' : ''
          return (
            <g key={p.id} className={`town-place ${state}`} role="button" aria-label={p.pt} tabIndex={0}
              onClick={() => void tap(p.id)} onKeyDown={(e) => { if (e.key === 'Enter') void tap(p.id) }}>
              <circle cx={X(p.x)} cy={Y(p.y)} r={15} />
              <text x={X(p.x)} y={Y(p.y) + 6} textAnchor="middle">{p.emoji}</text>
            </g>
          )
        })}
      </svg>
      {answered && (
        <div className="reveal">
          <p className={`verdict ${ok ? 'ok' : 'wrong'}`}>{ok ? '✔ Você chegou!' : `✘ O caminho levava até ${target.pt} ${target.emoji}`}</p>
          <p className="muted">{route.pt}</p>
          <button className="button primary" onClick={() => onNext(total)}>{last ? 'Ver resultado' : 'Continuar'}</button>
        </div>
      )}
    </div>
  )
}
