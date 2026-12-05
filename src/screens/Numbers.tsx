import ConversionGuide from '../components/ConversionGuide.tsx'
import Recommend from '../components/Recommend.tsx'
import { useExamGuard } from '../game/examGuard.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { phraseIpa } from '../numbers/ipa.ts'
import Flag from '../components/Flag.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize, FREE_CAP, FREE_MIN } from '../components/roundSize.ts'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { db, getSettings, type Accent, type NumberCard, type SchoolLesson } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { CATEGORIES, LEVELS, makeSession, maskTime, type Category, type Exercise, type Level } from '../numbers/exercises.ts'
import { answerNumberCard, previewNumberCard, saveNumberBoss, type NumberRating } from '../numbers/store.ts'
import {
  BOSS_PASS, BOSS_READY_SHARE, numberCardId, BOSS_ROUND, bossReady, bossRound, CORE_STAGES, DECK_SIZE, deckLights, FINAL_BOSS, finalOpen, finalQuestions,
  ADVANCED_CHALLENGE, NUMBER_CHALLENGES, NUMBER_STAGES, NUMBERS_BADGE, stageTitle, numberBeaten, numberStageOpen, gateOpen, opensAfter, stageById, trainingRound, type NumberStage, type TrailTrip,
} from '../numbers/trail.ts'
import { cities } from '../content/index.ts'
import { totalKm } from '../game/progress.ts'
import { LIGHTS } from '../study/lights.ts'
import { checkAnswer } from '../study/answer.ts'
import { canSpeak, speak, speakWays, secondIcon, secondLabel } from '../study/speech.ts'
import LightBadge from '../components/LightBadge.tsx'
import { lightOf } from '../study/scheduler.ts'
import { timeUntil } from '../study/when.ts'
import { portugueseFor } from '../numbers/portuguese.ts'

// 🔢 Números: a trail of ten stages (numbers, times, dates, years, prices, measures and three of
// spoken math), each a deck of 30 cards with traffic lights and closed by a mini boss, then a final
// boss that puts a badge on the Mural de conquistas. Below the trail, the free practice (with colors).
// URLs: /numeros (the trail) · ?etapa=times (training) · ?etapa=times&modo=chefao (mini boss) ·
// ?etapa=final (final boss) · ?livre=1 (free practice).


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

/** The last city of a leg, whose boss takes the trip to the next one. */
const legEnd = (cefr: 'A1' | 'A2') => cities.filter((c) => c.cefr === cefr).at(-1)?.phaseId

/** The trail page: ten stages, the final boss and the way to the free practice. */
function Trail() {
  const dev = useDevMode()
  const data = useLiveQuery(async () => {
    const [lessons, cards, bosses, days] = await Promise.all([db.schoolLessons.toArray(), db.numberCards.toArray(), db.bossAttempts.toArray(), db.days.toArray()])
    const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
    const reachedCefr = new Set<'A2' | 'B1'>()
    if (beaten.has(legEnd('A1') ?? '')) reachedCefr.add('A2')
    if (beaten.has(legEnd('A2') ?? '')) reachedCefr.add('B1')
    const trip: TrailTrip = { reachedCefr, km: totalKm(days) }
    return { lessons, cards, trip }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const { lessons, cards, trip } = data
  const isOpen = (s: NumberStage) => dev || numberStageOpen(s, lessons)
  const early = (s: NumberStage) => !gateOpen(s, trip)
  const finalWon = numberBeaten(FINAL_BOSS.id, lessons)
  const finalReady = dev || finalOpen(lessons)
  return (
    <section className="screen">
      <p className="eyebrow">🚗 Autoescola · Prática livre</p>
      <h1>🔢 Trilha dos números</h1>
      <p className="muted">Números, horas, datas, preços, medidas e contas em inglês, com áudio. São {NUMBER_CHALLENGES.length} desafios e o {ADVANCED_CHALLENGE.title}, cada nível com um baralho de {DECK_SIZE} cards e o semáforo de cada card, como nos pacotes da lojinha. O treino passa pelo baralho inteiro, misturando ouvir, escolher e escrever. Quando {Math.round(BOSS_READY_SHARE * 100)}% do baralho estiver em 🟡 ou 🟢, aparece o mini chefão ({BOSS_ROUND} perguntas); vencendo com {Math.round(BOSS_PASS * 100)}%, abre o que vem depois.</p>
      {NUMBER_CHALLENGES.map((c) => <ChallengeBlock key={c.number} challenge={c} isOpen={isOpen} early={early} lessons={lessons} cards={cards} dev={dev} />)}
      <div className={`card ipa-stage ${finalReady ? '' : 'locked'}`}>
        <h2>{finalReady ? FINAL_BOSS.icon : '🔒'} {FINAL_BOSS.name}</h2>
        <p>{FINAL_BOSS.about}</p>
        {finalWon && <p>🥇 Você já tem o <strong>{NUMBERS_BADGE}</strong>.</p>}
        {finalReady
          ? <Link className="button primary" to={`/numeros?etapa=${FINAL_BOSS.id}`}>⚔️ {finalWon ? 'Enfrentar de novo' : 'Enfrentar o chefão final'}</Link>
          : <p className="muted">🔒 Abre quando você vencer os mini chefões dos {NUMBER_CHALLENGES.length} desafios ({CORE_STAGES.length} níveis).</p>}
      </div>
      <ChallengeBlock challenge={ADVANCED_CHALLENGE} isOpen={isOpen} early={early} lessons={lessons} cards={cards} dev={dev}
        intro="Os níveis que esperam a viagem chegar mais longe. Ficam fora do chefão final." />
      <div className="card">
        <h2>🎨 Treino livre</h2>
        <p className="muted">Escolha o que treinar, o nível e a quantidade, incluindo as cores. Não mexe na trilha.</p>
        <Link className="button" to="/numeros?livre=1">Abrir o treino livre</Link>
      </div>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

type Challenge = typeof NUMBER_CHALLENGES[number]

/** A folding block of the trail page with its levels inside. */
function ChallengeBlock({ challenge: c, isOpen, early, lessons, cards, dev, intro }: {
  challenge: Challenge; isOpen: (s: NumberStage) => boolean; early: (s: NumberStage) => boolean; lessons: SchoolLesson[]; cards: NumberCard[]; dev: boolean; intro?: string
}) {
  const open = c.stages.some(isOpen)
  const wonCount = c.stages.filter((s) => numberBeaten(s.id, lessons)).length
  const allWon = wonCount === c.stages.length
  const focus = c.stages.find((s) => isOpen(s) && !numberBeaten(s.id, lessons))
  return (
    <details className={`card ipa-stage ${open ? '' : 'locked'} ${allWon ? 'won' : ''}`} open={open && !allWon}>
      <summary>
        <span className="ipa-stage-icon" aria-hidden="true">{open ? c.icon : '🔒'}</span>
        <span>
          <strong>{c.title}</strong>
          <span className="muted"> · {allWon ? '🥇 vencido' : open ? (c.stages.length > 1 ? `${wonCount} de ${c.stages.length} níveis vencidos` : 'aberto') : 'fechado'}</span>
        </span>
      </summary>
      {intro && <p className="muted">{intro}</p>}
      {c.stages.map((s) => <Level key={s.id} stage={s} single={c.stages.length === 1} open={isOpen(s)} early={early(s)} focus={s.id === focus?.id} lessons={lessons} cards={cards} dev={dev} />)}
    </details>
  )
}

/** One level inside a challenge block: its deck, its lights and the way to its mini boss. In a
 * challenge with several levels each one folds, and only the level in focus (the first open one
 * whose mini boss is not beaten yet) starts unfolded, so the eye goes straight to it. */
function Level({ stage: s, single, open, early, focus, lessons, cards, dev }: {
  stage: NumberStage; single: boolean; open: boolean; early: boolean; focus: boolean; lessons: SchoolLesson[]; cards: NumberCard[]; dev: boolean
}) {
  const won = numberBeaten(s.id, lessons)
  const lights = deckLights(s, cards)
  const ready = won || dev || bossReady(s, cards)
  const before = s.after ? stageById(s.after) : undefined
  const body = (
    <>
      {single && won && <p className="muted">🥇 mini chefão vencido</p>}
      <p>{s.about}</p>
      {!open && (
        <p className="muted">🔒 Abre quando você vencer o mini chefão de {before?.name.split(':')[0]}.</p>
      )}
      {early && s.gate && <Recommend when={s.gate.text} />}
      {open && (
        <>
          <p className="trail-counts">
            <span className="state-discovering">{LIGHTS.discovering.icon} {lights.discovering}</span>
            <span className="state-learning">{LIGHTS.learning.icon} {lights.learning}</span>
            <span className="state-learned">{LIGHTS.learned.icon} {lights.learned}</span>
            <span className="trail-seen">{DECK_SIZE - lights.unseen} de {DECK_SIZE} vistos</span>
          </p>
          <div className="stage-actions">
            <Link className={`button ${ready || won ? '' : 'primary'}`} to={`/numeros?etapa=${s.id}`}>✍️ Treinar o baralho ({DECK_SIZE} cards)</Link>
            {ready && <Link className={`button ${won ? 'boss-again' : 'primary'}`} to={`/numeros?etapa=${s.id}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : 'Mini chefão'} ({BOSS_ROUND} perguntas)</Link>}
          </div>
        </>
      )}
    </>
  )
  const classes = `number-level ${open ? '' : 'locked'} ${won ? 'won' : ''}`
  if (single) return <div className={classes}>{body}</div>
  return (
    <details className={classes} open={focus}>
      <summary>
        <span className="level-icon" aria-hidden="true">{open ? s.icon : '🔒'}</span>
        <span>{s.name} <span className="muted">· {won ? '🥇 mini chefão vencido' : open ? 'aberto' : 'fechado'}</span></span>
      </summary>
      {body}
    </details>
  )
}

/** A run of questions; the running score is hidden in boss fights. Training rounds also rate each card. */
function Run({ questions, trail, boss, rate, eyebrow, deck, onAnswer, onEnd }: {
  questions: Exercise[]; trail: string; boss?: boolean; rate?: boolean; eyebrow: string
  /** Training rounds of a stage: its id, so each question shows its deck card's light. */
  deck?: string
  onAnswer?: (exercise: Exercise, rating: NumberRating) => Promise<void> | void
  onEnd: (right: number) => void
}) {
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
        trail={trail}
        accent={accent}
        soundEffects={soundEffects}
        rate={rate}
        cardId={deck && questions[index].itemId ? numberCardId(deck, questions[index].itemId!) : undefined}
        onNext={(ok, rating) => {
          const right = score + (ok ? 1 : 0)
          setScore(right)
          // The card is saved before the end screen reads the deck's lights.
          void Promise.resolve(onAnswer?.(questions[index], rating)).then(() => {
            if (index + 1 >= questions.length) {
              void markExerciseDone()
              onEnd(right)
            } else setIndex((i) => i + 1)
          })
        }}
      />
    </section>
  )
}

/** Training or mini boss of a stage, or (no stage) the final boss. */
function StageRun({ stage, boss }: { stage?: NumberStage; boss: boolean }) {
  const [round, setRound] = useState(0)
  const [questions, setQuestions] = useState<Exercise[] | null>(null)
  const [end, setEnd] = useState<{ right: number; won?: boolean; bossReady?: boolean; finalOpened?: boolean } | null>(null)
  useExamGuard(boss && questions !== null && end === null, true)
  useEffect(() => {
    void Promise.all([getSettings(), db.numberCards.toArray()]).then(([{ accent }, cards]) => {
      const uk = accent === 'UK'
      setQuestions(!stage ? finalQuestions(uk) : boss ? bossRound(stage, uk) : trainingRound(stage, uk, cards))
    })
  }, [stage, boss, round])
  const name = stage ? stageTitle(stage) : FINAL_BOSS.name
  const icon = stage?.icon ?? FINAL_BOSS.icon
  if (!questions) return <section className="screen"><p className="muted">Preparando as perguntas…</p></section>
  if (end) {
    const opened = stage ? opensAfter(stage.id) : []
    return (
      <section className="screen">
        <p className="eyebrow">{icon} {name}</p>
        <h1>{boss ? (end.won ? (stage ? '🥇 Mini chefão vencido!' : '🥇 Chefão final vencido!') : 'Quase lá!') : 'Treino concluído! 🔢'}</h1>
        <div className="card">
          <p><strong>{end.right}</strong> de {questions.length} certas{boss ? ` (para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          {boss && end.won && opened.map((o) => <p key={o.id}>Abriu: <strong>{o.icon} {o.name}</strong>.</p>)}
          {boss && end.won && end.finalOpened && <p>Abriu o <strong>{FINAL_BOSS.icon} {FINAL_BOSS.name}</strong>!</p>}
          {boss && end.won && !stage && <p>O <strong>{NUMBERS_BADGE}</strong> foi para o Mural de conquistas, no fim do mapa. 🎉</p>}
          {boss && !end.won && <p>Treine mais um pouco e tente de novo quando quiser.</p>}
          <SaveNudge />
          {!boss && stage && (end.bossReady
            ? <Link className="button primary" to={`/numeros?etapa=${stage.id}&modo=chefao`}>⚔️ Mini chefão</Link>
            : <p className="muted">O mini chefão aparece quando {Math.ceil(DECK_SIZE * BOSS_READY_SHARE)} dos {DECK_SIZE} cards estiverem em 🟡 ou 🟢. Os cards que você acertou voltam a ficar no ponto depois de alguns minutos: treine de novo para firmar.</p>)}
          {!boss && <button className={`button ${end.bossReady ? '' : 'primary'}`} onClick={() => { setEnd(null); setQuestions(null); setRound((r) => r + 1) }}>✍️ Treinar de novo</button>}
          <Link className={`button ${boss ? 'primary' : ''}`} to="/numeros">Voltar à trilha</Link>
        </div>
      </section>
    )
  }
  return (
    <Run key={round} questions={questions} trail={stage?.id ?? FINAL_BOSS.id} boss={boss} rate={!boss} deck={!boss ? stage?.id : undefined} eyebrow={`${boss ? '⚔️' : icon} ${name}`}
      onAnswer={(exercise, rating) => (!boss && stage && exercise.itemId ? answerNumberCard(stage.id, exercise.itemId, rating) : undefined)}
      onEnd={(right) => {
        if (!boss && stage) return void db.numberCards.toArray().then((cards) => setEnd({ right, bossReady: bossReady(stage, cards) }))
        void (async () => {
          const wasOpen = finalOpen(await db.schoolLessons.toArray())
          const won = await saveNumberBoss(stage?.id ?? FINAL_BOSS.id, right, questions.length)
          const finalOpened = !!stage && !wasOpen && finalOpen(await db.schoolLessons.toArray())
          setEnd({ right, won, finalOpened })
        })()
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
  const [size, setSize] = useState(FREE_MIN)
  // How many different questions these choices can make right now (up to FREE_CAP).
  const max = useMemo(() => makeSession(selected, level, accent === 'UK', FREE_CAP).length, [selected, level, accent])

  const toggle = (c: Category) =>
    setSelected((cur) => (cur.includes(c) ? (cur.length > 1 ? cur.filter((x) => x !== c) : cur) : [...cur, c]))

  function start() {
    setSession(makeSession(selected, level, accent === 'UK', clampSize(size, max)))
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
          <RoundSize value={size} max={max} unit="perguntas" onChange={setSize} />
          <button className="button primary" onClick={start}>Começar ({clampSize(size, max)} perguntas)</button>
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

  return <Run key={round} questions={session} trail="free" eyebrow="🎨 Treino livre" onEnd={setRight} />
}

const RATINGS: { id: NumberRating; label: string }[] = [
  { id: 'wrong', label: 'Errei' },
  { id: 'hard', label: 'Difícil' },
  { id: 'good', label: 'Bom' },
  { id: 'easy', label: 'Fácil' },
]

/** The last rating of a right answer, so a run of easy cards needs only "Continuar". */
let lastRating: NumberRating = 'good'

function Question({ exercise, trail, accent, soundEffects, rate, cardId, onNext }: {
  exercise: Exercise
  /** Which part of the trail, for the practice log: a stage id, `final` or `free`. */
  trail: string
  accent: Accent
  soundEffects: boolean
  /** Training rounds: after a right answer, the learner says how easy it was (wrong is always "Errei"). */
  rate?: boolean
  /** The deck card asked (training rounds), for its light and when it comes back. */
  cardId?: string
  onNext: (correct: boolean, rating: NumberRating) => void
}) {
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const [rating, setRating] = useState<NumberRating>(lastRating)
  const card = useLiveQuery(() => (cardId ? db.numberCards.get(cardId) : undefined), [cardId])
  const [answeredAt, setAnsweredAt] = useState<Date | null>(null)
  const other: Accent = accent === 'US' ? 'UK' : 'US'
  const answered = result !== null
  const input = exercise.input ?? (exercise.category === 'times' ? 'time' : exercise.category === 'prices' ? 'decimal' : exercise.category === 'colors' ? 'text' : 'numeric')

  // Listening questions are read aloud as soon as they appear.
  useEffect(() => {
    if (exercise.speech && canSpeak()) speak(exercise.speech, accent)
  }, [exercise, accent])

  const ipa = phraseIpa(exercise.words, accent)
  const otherIpa = phraseIpa(exercise.words, other)
  const ways = exercise.words.split(', or ')
  const pt = exercise.pt ?? portugueseFor(exercise.reveal ?? exercise.shown) ?? portugueseFor(exercise.answer)
  const chosen: NumberRating = result ? rating : 'wrong'
  const after = cardId && answeredAt ? previewNumberCard(card?.fsrs, chosen, answeredAt) : undefined
  const note = answered && result && exercise.mode === 'type' ? exercise.note?.(typed) : undefined

  function submit(answer: string) {
    setTyped(answer)
    const ok = exercise.mode === 'choice'
      ? answer === exercise.answer
      : (exercise.check?.(answer) ?? checkAnswer(answer, exercise.answer) !== 'wrong')
    setResult(ok)
    setAnsweredAt(new Date())
    void recordPractice('numbers', trail)
    if (soundEffects) {
      if (ok) playCorrect()
      else playWrong()
    }
    if (canSpeak()) window.setTimeout(() => speakWays(exercise.words, accent), soundEffects ? 450 : 0)
  }

  return (
    <div className={`card study ${answered ? 'study-answered' : ''}`}>
      {answered && (
        <p className={`verdict ${result ? 'ok' : 'wrong'}`}>
          {result ? '✔ Correto!' : `✘ ${typed.trim() ? `Você respondeu "${typed}". ` : ''}A resposta era "${exercise.answer}"`}
        </p>
      )}
      {cardId && !answered && (
        <div className="study-meta">
          <LightBadge light={card && lightOf(card.fsrs)} compact />
          {!card && <span className="badge badge-new">nova</span>}
        </div>
      )}
      <p className="definition">{exercise.instruction}</p>
      {exercise.shown && <p className={`big-prompt ${promptFit(exercise.shown)}`}>{exercise.shown}</p>}
      {exercise.swatch && <div className="swatch" style={{ background: exercise.swatch }} role="img" aria-label="Cor da pergunta" />}
      {exercise.speech && canSpeak() && (
        <div className="audio-row">
          <button onClick={() => speak(exercise.speech!, accent)}>🔊 Ouvir</button>
          <button onClick={() => speak(exercise.speech!, accent, true)}>{secondIcon()} {secondLabel()}</button>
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
            // Times use a 00:00 mask, so the number pad is enough; prices and decimals need "." or ",".
            inputMode={input === 'time' ? 'numeric' : input}
            autoCapitalize="off"
            autoComplete="off"
            className={input === 'time' ? 'time-input' : undefined}
            value={typed}
            onChange={(e) => setTyped(input === 'time' ? maskTime(e.target.value) : e.target.value)}
            placeholder={input === 'time' ? '00:00' : 'Sua resposta'}
            aria-label="Sua resposta"
          />
          <button className="primary" type="submit">Responder</button>
        </form>
      ))}

      {answered && (
        <div className="reveal">
          {note && <p className="warning">💡 {note}</p>}
          {exercise.reveal && exercise.reveal !== exercise.shown && <p className={`big-prompt ${promptFit(exercise.reveal)}`}>{exercise.reveal}</p>}
          <div className="word-hero">
            {ways.map((way, i) => (
              <div key={i}>
                {i > 0 && <p className="muted way-or">ou (or)</p>}
                <p className="lemma number-words">{way}</p>
              </div>
            ))}
            {pt && <p className="word-hero-pt">{pt}</p>}
          </div>
          <div className="ipa-row muted">
            <Flag country={accent} />
            {ipa && <span className="ipa">/{ipa}/</span>}
            {canSpeak() && (
              <>
                <button className="icon" onClick={() => speakWays(exercise.words, accent)} aria-label="Ouvir a resposta">🔊</button>
                <button className="icon" onClick={() => speakWays(exercise.words, accent, true)} aria-label={`Ouvir a resposta ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
              </>
            )}
          </div>
          <div className="ipa-row muted">
            <Flag country={other} />
            {otherIpa && <span className="ipa">/{otherIpa}/</span>}
            {canSpeak() && (
              <>
                <button className="icon" onClick={() => speakWays(exercise.words, other)} aria-label="Ouvir a outra pronúncia">🔊</button>
                <button className="icon" onClick={() => speakWays(exercise.words, other, true)} aria-label={`Ouvir a outra pronúncia ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
              </>
            )}
          </div>
          {exercise.tip && <p className="muted">💡 {exercise.tip}</p>}
          {exercise.guide && <ConversionGuide id={exercise.guide} />}
          {rate && (
            <div className="rating" role="group" aria-label="Quão fácil foi?">
              <span className="block-label">Quão fácil foi?</span>
              <div className="rating-buttons">
                {RATINGS.map((r) => (
                  <button key={r.id} aria-pressed={chosen === r.id} disabled={r.id === 'wrong' ? !!result : !result}
                    onClick={() => { setRating(r.id); lastRating = r.id }}>{r.label}</button>
                ))}
              </div>
            </div>
          )}
          <div className="sticky-action study-foot">
            {after && (
              <p className="light-change">
                <span className="muted">Volta {timeUntil(after.due, answeredAt!)}</span>
                <LightBadge light={lightOf(after)} compact />
              </p>
            )}
            <button className="primary" onClick={() => onNext(result, chosen)}>Continuar</button>
          </div>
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
