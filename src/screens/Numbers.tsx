import { useLiveQuery } from 'dexie-react-hooks'
import { phraseIpa } from '../numbers/ipa.ts'
import Flag from '../components/Flag.tsx'
import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { CATEGORIES, LEVELS, makeSession, maskTime, type Category, type Exercise, type Level } from '../numbers/exercises.ts'
import { addTrained, saveNumberBoss } from '../numbers/store.ts'
import {
  BOSS_AFTER, BOSS_PASS, BOSS_ROUND, FINAL_BOSS, finalOpen, finalQuestions, NUMBER_STAGES, NUMBERS_BADGE, numberBeaten,
  numberStageOpen, numberTrained, stageQuestions, TRAIN_ROUND, type NumberStage,
} from '../numbers/trail.ts'
import { checkAnswer } from '../study/answer.ts'
import { canSpeak, speak } from '../study/speech.ts'

// 🔢 Números: a trail of seven stages (numbers to 100, times, dates, prices, big numbers and
// years, measures, spoken math), each closed by a mini boss, then a final boss that puts a badge
// on the Mural de conquistas. Below the trail, the free practice (with colors).
// URLs: /numeros (the trail) · ?etapa=times (training) · ?etapa=times&modo=chefao (mini boss) ·
// ?etapa=final (final boss) · ?livre=1 (free practice).

const SESSION_SIZE = 10

function useAudioSettings() {
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => {
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
  }, [])
  return { accent, soundEffects }
}

export default function Numbers() {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const [params] = useSearchParams()
  const location = useLocation()
  const stageId = params.get('etapa')
  const stage = NUMBER_STAGES.find((s) => s.id === stageId)
  // A new URL starts a new round.
  if (stageId === FINAL_BOSS.id) return <StageRun key={location.search} boss />
  if (stage) return <StageRun key={location.search} stage={stage} boss={params.get('modo') === 'chefao'} />
  if (params.get('livre')) return <FreePractice />
  return <Trail />
}

/** The trail page: seven stages, the final boss and the way to the free practice. */
function Trail() {
  const dev = useDevMode()
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  if (!lessons) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const isOpen = (i: number) => dev || numberStageOpen(i, lessons)
  const finalWon = numberBeaten(FINAL_BOSS.id, lessons)
  const finalReady = dev || finalOpen(lessons)
  return (
    <section className="screen">
      <p className="eyebrow">🚗 Autoescola · Prática livre</p>
      <h1>🔢 Trilha dos números</h1>
      <p className="muted">Números, horas, datas, preços e medidas em inglês, com áudio. São {NUMBER_STAGES.length} etapas, e cada uma termina num mini chefão: treine {BOSS_AFTER} respostas na etapa e ele aparece. Vencendo com {Math.round(BOSS_PASS * 100)}%, a próxima etapa abre. As perguntas mudam a cada rodada.</p>
      {NUMBER_STAGES.map((s, i) => {
        const open = isOpen(i)
        const won = numberBeaten(s.id, lessons)
        const done = numberTrained(s.id, lessons)
        return (
          <details key={s.id} className={`card ipa-stage ${open ? '' : 'locked'}`} open={open && !won}>
            <summary>
              <span className="ipa-stage-icon" aria-hidden="true">{open ? s.icon : '🔒'}</span>
              <span>
                <strong>Etapa {i + 1} · {s.name}</strong>
                <span className="muted"> · {won ? '🏆 mini chefão vencido' : open ? `${Math.min(done, BOSS_AFTER)} de ${BOSS_AFTER} respostas treinadas` : 'fechada'}</span>
              </span>
            </summary>
            <p>{s.about}</p>
            {!open && <p className="muted">🔒 Abre quando você vencer o mini chefão da etapa {i}.</p>}
            {open && (
              <div className="stage-actions">
                <Link className="button" to={`/numeros?etapa=${s.id}`}>✍️ Treinar ({TRAIN_ROUND} perguntas)</Link>
                {done >= BOSS_AFTER || won || dev
                  ? <Link className="button primary" to={`/numeros?etapa=${s.id}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : 'Mini chefão'} ({BOSS_ROUND} perguntas)</Link>
                  : <p className="muted">O mini chefão aparece depois de {BOSS_AFTER} respostas treinadas nesta etapa.</p>}
              </div>
            )}
          </details>
        )
      })}
      <div className={`card ipa-stage ${finalReady ? '' : 'locked'}`}>
        <h2>{finalReady ? FINAL_BOSS.icon : '🔒'} {FINAL_BOSS.name}</h2>
        <p>{FINAL_BOSS.about}</p>
        {finalWon && <p>🏅 Você já tem o <strong>{NUMBERS_BADGE}</strong>.</p>}
        {finalReady
          ? <Link className="button primary" to={`/numeros?etapa=${FINAL_BOSS.id}`}>⚔️ {finalWon ? 'Enfrentar de novo' : 'Enfrentar o chefão final'}</Link>
          : <p className="muted">🔒 Abre quando você vencer os {NUMBER_STAGES.length} mini chefões.</p>}
      </div>
      <div className="card">
        <h2>🎨 Treino livre</h2>
        <p className="muted">Escolha o que treinar e o nível, incluindo as cores. Não mexe na trilha.</p>
        <Link className="button" to="/numeros?livre=1">Abrir o treino livre</Link>
      </div>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

/** A run of questions; the running score is hidden in boss fights. */
function Run({ questions, boss, eyebrow, onEnd }: { questions: Exercise[]; boss?: boolean; eyebrow: string; onEnd: (right: number) => void }) {
  const { accent, soundEffects } = useAudioSettings()
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  return (
    <section className="screen">
      <p className="eyebrow">{eyebrow}</p>
      <p className="muted">Pergunta {index + 1} de {questions.length}{boss ? '' : ` · ${score} certas`}</p>
      <div className="progress" aria-hidden="true"><div style={{ width: `${(index / questions.length) * 100}%` }} /></div>
      <Question
        key={index}
        exercise={questions[index]}
        accent={accent}
        soundEffects={soundEffects}
        onNext={(ok) => {
          const right = score + (ok ? 1 : 0)
          setScore(right)
          if (index + 1 >= questions.length) {
            void markExerciseDone()
            onEnd(right)
          } else setIndex((i) => i + 1)
        }}
      />
    </section>
  )
}

/** Training or mini boss of a stage, or (no stage) the final boss. */
function StageRun({ stage, boss }: { stage?: NumberStage; boss: boolean }) {
  const [round, setRound] = useState(0)
  const [questions, setQuestions] = useState<Exercise[] | null>(null)
  const [end, setEnd] = useState<{ right: number; won?: boolean; bossReady?: boolean } | null>(null)
  useEffect(() => {
    void getSettings().then(({ accent }) => setQuestions(stage
      ? stageQuestions(stage, boss ? BOSS_ROUND : TRAIN_ROUND, accent === 'UK')
      : finalQuestions(accent === 'UK')))
  }, [stage, boss, round])
  const index = stage ? NUMBER_STAGES.indexOf(stage) : -1
  const name = stage ? `Etapa ${index + 1} · ${stage.name}` : FINAL_BOSS.name
  const icon = stage?.icon ?? FINAL_BOSS.icon
  if (!questions) return <section className="screen"><p className="muted">Preparando as perguntas…</p></section>
  if (end) {
    const next = NUMBER_STAGES[index + 1]
    return (
      <section className="screen">
        <p className="eyebrow">{icon} {name}</p>
        <h1>{boss ? (end.won ? (stage ? '🏆 Mini chefão vencido!' : '🏅 Chefão final vencido!') : 'Quase lá!') : 'Treino concluído! 🔢'}</h1>
        <div className="card">
          <p><strong>{end.right}</strong> de {questions.length} certas{boss ? ` (para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          {boss && end.won && next && <p>Abriu a próxima etapa: <strong>{next.icon} {next.name}</strong>.</p>}
          {boss && end.won && stage && !next && <p>Abriu o <strong>{FINAL_BOSS.icon} {FINAL_BOSS.name}</strong>!</p>}
          {boss && end.won && !stage && <p>O <strong>{NUMBERS_BADGE}</strong> foi para o Mural de conquistas, no fim do mapa. 🎉</p>}
          {boss && !end.won && <p>Treine mais um pouco e tente de novo quando quiser.</p>}
          {!boss && stage && (end.bossReady
            ? <Link className="button primary" to={`/numeros?etapa=${stage.id}&modo=chefao`}>⚔️ Mini chefão</Link>
            : <p className="muted">O mini chefão aparece depois de {BOSS_AFTER} respostas treinadas nesta etapa.</p>)}
          {!boss && <button className={`button ${end.bossReady ? '' : 'primary'}`} onClick={() => { setEnd(null); setQuestions(null); setRound((r) => r + 1) }}>✍️ Treinar de novo</button>}
          <Link className={`button ${boss ? 'primary' : ''}`} to="/numeros">Voltar à trilha</Link>
        </div>
      </section>
    )
  }
  return (
    <Run key={round} questions={questions} boss={boss} eyebrow={`${boss ? '⚔️' : icon} ${name}`}
      onEnd={(right) => {
        const id = stage?.id ?? FINAL_BOSS.id
        if (!boss) return void addTrained(id, questions.length).then((t) => setEnd({ right, bossReady: t >= BOSS_AFTER }))
        void saveNumberBoss(id, right, questions.length).then((won) => setEnd({ right, won }))
      }} />
  )
}

/** Free practice: any categories (colors too) at any level. It doesn't touch the trail. */
function FreePractice() {
  const { accent } = useAudioSettings()
  const [selected, setSelected] = useState<Category[]>(['numbers', 'times'])
  const [level, setLevel] = useState<Level>(1)
  const [session, setSession] = useState<Exercise[] | null>(null)
  const [round, setRound] = useState(0)
  const [right, setRight] = useState<number | null>(null)

  const toggle = (c: Category) =>
    setSelected((cur) => (cur.includes(c) ? (cur.length > 1 ? cur.filter((x) => x !== c) : cur) : [...cur, c]))

  function start() {
    setSession(makeSession(selected, level, accent === 'UK', SESSION_SIZE))
    setRight(null)
    setRound((r) => r + 1)
  }

  if (!session) {
    return (
      <section className="screen">
        <p className="eyebrow">🔢 Números · Treino livre</p>
        <h1>🎨 Treino livre</h1>
        <p className="muted">Treino livre de números, horas, preços, datas, medidas, contas faladas e cores, com áudio. As perguntas mudam a cada sessão.</p>
        <div className="card settings-group">
          <h2>O que treinar</h2>
          <div className="chips">
            {CATEGORIES.map((c) => (
              <button key={c.id} className="chip" aria-pressed={selected.includes(c.id)} onClick={() => toggle(c.id)}>
                {c.icon} {c.label}
              </button>
            ))}
          </div>
          <h2>Nível</h2>
          <div className="segmented" role="group" aria-label="Nível">
            {LEVELS.map((l) => (
              <button key={l.id} aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>{l.label}</button>
            ))}
          </div>
          <p className="muted">Fácil: números até 100 e horas cheias. Médio: até 1.000 e de 5 em 5 minutos. Difícil: até 1 milhão e qualquer minuto. Cores: as básicas no fácil, mais tons no médio e digitando o nome no difícil.</p>
          <button className="button primary" onClick={start}>Começar ({SESSION_SIZE} perguntas)</button>
        </div>
        <Link className="button" to="/numeros">Voltar à trilha</Link>
      </section>
    )
  }

  if (right !== null) {
    return (
      <section className="screen">
        <h1>🎨 Treino livre</h1>
        <div className="card">
          <h2>Fim da sessão!</h2>
          <p><strong>{right}</strong> de {session.length} certas.</p>
          <button className="button primary" onClick={start}>Treinar de novo</button>
          <div className="row">
            <button className="button" onClick={() => setSession(null)}>Mudar o treino</button>
            <Link className="button" to="/numeros">Voltar à trilha</Link>
          </div>
        </div>
      </section>
    )
  }

  return <Run key={round} questions={session} eyebrow="🎨 Treino livre" onEnd={setRight} />
}

function Question({ exercise, accent, soundEffects, onNext }: {
  exercise: Exercise
  accent: Accent
  soundEffects: boolean
  onNext: (correct: boolean) => void
}) {
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const answered = result !== null

  // Listening questions are read aloud as soon as they appear.
  useEffect(() => {
    if (exercise.speech && canSpeak()) speak(exercise.speech, accent)
  }, [exercise, accent])

  const ipa = phraseIpa(exercise.words, accent)

  function submit(answer: string) {
    setTyped(answer)
    const ok = exercise.mode === 'choice'
      ? answer === exercise.answer
      : (exercise.check?.(answer) ?? checkAnswer(answer, exercise.answer) !== 'wrong')
    setResult(ok)
    void recordPractice()
    if (soundEffects) {
      if (ok) playCorrect()
      else playWrong()
    }
    if (canSpeak()) window.setTimeout(() => speak(exercise.words, accent), soundEffects ? 450 : 0)
  }

  return (
    <div className="card study">
      <p className="definition">{exercise.instruction}</p>
      {exercise.shown && <p className={`big-prompt ${promptFit(exercise.shown)}`}>{exercise.shown}</p>}
      {exercise.swatch && <div className="swatch" style={{ background: exercise.swatch }} role="img" aria-label="Cor da pergunta" />}
      {exercise.speech && canSpeak() && (
        <div className="audio-row">
          <button onClick={() => speak(exercise.speech!, accent)}>🔊 Ouvir</button>
          <button onClick={() => speak(exercise.speech!, accent, true)}>🐢 Devagar</button>
        </div>
      )}

      {!answered && (exercise.mode === 'choice' ? (
        <div className="choices">
          {exercise.options!.map((o) => (
            <button key={o} className="choice" onClick={() => submit(o)}>{o}</button>
          ))}
        </div>
      ) : (
        <form className="typing" onSubmit={(e) => { e.preventDefault(); submit(typed) }}>
          <input
            autoFocus
            // Times use a 00:00 mask, so the number pad is enough; prices need "." or ",".
            inputMode={exercise.category === 'prices' ? 'decimal' : exercise.category === 'colors' ? 'text' : 'numeric'}
            autoCapitalize="off"
            autoComplete="off"
            className={exercise.category === 'times' ? 'time-input' : undefined}
            value={typed}
            onChange={(e) => setTyped(exercise.category === 'times' ? maskTime(e.target.value) : e.target.value)}
            placeholder={exercise.category === 'times' ? '00:00' : 'Sua resposta'}
            aria-label="Sua resposta"
          />
          <button className="primary" type="submit">Responder</button>
        </form>
      ))}

      {answered && (
        <div className="reveal">
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>
            {result ? '✔ Correto!' : `✘ ${typed.trim() ? `Você respondeu "${typed}". ` : ''}A resposta era "${exercise.answer}"`}
          </p>
          <p className="sentence">{exercise.words}</p>
          {ipa && <p className="ipa muted"><Flag country={accent} /> /{ipa}/</p>}
          {canSpeak() && (
            <div className="audio-row">
              <button onClick={() => speak(exercise.words, accent)}>🔊 Ouvir a resposta</button>
              <button onClick={() => speak(exercise.words, accent, true)}>🐢 Devagar</button>
            </div>
          )}
          {exercise.tip && <p className="muted">💡 {exercise.tip}</p>}
          <button className="button primary" onClick={() => onNext(result)}>Continuar</button>
        </div>
      )}
    </div>
  )
}

/** Long numbers (a trillion has 17 characters) get a smaller font so they fit a phone screen. */
function promptFit(text: string) {
  if (text.length > 13) return 'big-prompt-xlong'
  if (text.length > 9) return 'big-prompt-long'
  return ''
}
