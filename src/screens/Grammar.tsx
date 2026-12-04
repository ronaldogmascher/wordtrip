import Recommend from '../components/Recommend.tsx'
import { useEffect, useState } from 'react'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import Flag from '../components/Flag.tsx'
import Fold from '../components/Fold.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize, FREE_CAP, FREE_MIN } from '../components/roundSize.ts'
import { Link, useSearchParams } from 'react-router-dom'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { getSettings, type Accent } from '../db/db.ts'
import { isRight, makeSession, TOPICS, type GrammarMode, type GrammarQuestion, type GrammarTopic } from '../grammar/exercises.ts'
import { NOTHING, RULE_TOPICS, type RuleTopic } from '../grammar/rules.ts'
import { canSpeak, speak, secondIcon, secondLabel } from '../study/speech.ts'
import { useDevMode } from '../dev.ts'
import { grammarTopicOpens, milestoneText, reached } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'

// "Treino de gramática": free practice of verb tenses (with the verbs of the route) and of
// "regrinhas" like in/on/at and a/an.

type Topic = GrammarTopic | RuleTopic
const ALL_TOPICS = [...TOPICS, ...RULE_TOPICS]


export default function Grammar() {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  // A link from the test error patterns ("?tema=past-simple") opens with that topic chosen.
  const [params] = useSearchParams()
  const linked = ALL_TOPICS.find((t) => t.id === params.get('tema'))?.id
  const [chosen, setChosen] = useState<Topic[]>(linked ? [linked] : [])
  const tripInfo = useTripState()
  const dev = useDevMode()
  // Every topic is open; a topic ahead of the trip shows when it is recommended.
  const early = (t: Topic) => !dev && !!tripInfo && !reached(grammarTopicOpens(t), tripInfo.trip)
  const opensAt = (t: Topic) => milestoneText(grammarTopicOpens(t), tripInfo?.homeCity)
  // Nothing is chosen at first: a topic hidden inside a closed fold would sneak into the round.
  const selected: Topic[] = chosen
  const setSelected = setChosen
  const [mode, setMode] = useState<GrammarMode>('choice')
  const [session, setSession] = useState<GrammarQuestion[] | null>(null)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [size, setSize] = useState(FREE_MIN)
  // How many different sentences the chosen topics can make right now (up to FREE_CAP).
  const max = selected.length ? makeSession(selected, FREE_CAP).length : 0

  useEffect(() => {
    void getSettings().then((s) => {
      setAccent(s.accent)
      setSoundEffects(s.soundEffects)
    })
  }, [])

  const toggle = (t: Topic) =>
    setSelected(() => (selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t]))

  function start() {
    setSession(makeSession(selected, clampSize(size, max)))
    setIndex(0)
    setScore(0)
  }

  if (!session) {
    return (
      <section className="screen">
        <p className="eyebrow">🚗 Autoescola · Prática livre</p>
        <h1>📝 Treino de gramática</h1>
        <p className="muted">Pratique os tempos verbais com os verbos da sua rota e as regrinhas que mais confundem (in/on/at, a/an…). Escolha um ou mais temas e misture à vontade.</p>
        <div className="grammar-legend" role="status">
          <p>Todos os assuntos estão abertos. Os marcados com 💡 ficam mais fáceis mais adiante na viagem: escolha um para ver quando.</p>
        </div>
        <Fold title="Tempos verbais">
          <div className="chips">
            {TOPICS.map((t) => (
              <TopicChip key={t.id} label={`${t.icon} ${t.label}`} early={early(t.id)} pressed={selected.includes(t.id)} onClick={() => toggle(t.id)} />
            ))}
          </div>
        </Fold>
        <Fold title="Regrinhas">
          <div className="chips">
            {RULE_TOPICS.filter((t) => !t.id.startsWith('link-')).map((t) => (
              <TopicChip key={t.id} label={`${t.icon} ${t.label}`} early={early(t.id)} pressed={selected.includes(t.id)} onClick={() => toggle(t.id)} />
            ))}
          </div>
        </Fold>
        <Fold title={<>Conectivos <span className="muted">(linking words)</span></>}>
          <p className="muted">As palavras que ligam frases e ideias, do nível 1 (and, but) ao 5 (nevertheless, whereas). São elas que fazem a fala de iniciante virar conversa de avançado.</p>
          <div className="chips">
            {RULE_TOPICS.filter((t) => t.id.startsWith('link-')).map((t) => (
              <TopicChip key={t.id} label={`${t.icon} ${t.label}`} early={early(t.id)} pressed={selected.includes(t.id)} onClick={() => toggle(t.id)} />
            ))}
          </div>
        </Fold>
        <div className="card settings-group">
          <h2>Temas escolhidos</h2>
          {!selected.length && <p className="muted">Nenhum ainda: toque nos temas acima para escolher um ou mais.</p>}
          <ul className="grammar-rules">
            {ALL_TOPICS.filter((t) => selected.includes(t.id)).map((t) => (
              <li key={t.id}><strong>{t.label}:</strong> {t.rule}{early(t.id) && <Recommend when={opensAt(t.id)} />}</li>
            ))}
          </ul>
          <h2>Como responder</h2>
          <p className="muted">As regrinhas são sempre de escolher.</p>
          <div className="segmented" role="group" aria-label="Como responder">
            <button aria-pressed={mode === 'choice'} onClick={() => setMode('choice')}>Escolher</button>
            <button aria-pressed={mode === 'type'} onClick={() => setMode('type')}>Digitar</button>
          </div>
          {selected.length > 0 && <RoundSize value={size} max={max} unit="frases" onChange={setSize} />}
          {selected.length
            ? <button className="button primary" onClick={start}>Começar ({clampSize(size, max)} frases)</button>
            : <button className="button primary" disabled>Começar (selecione 1 ou + temas)</button>}
        </div>
        <Link className="button" to="/">Voltar</Link>
      </section>
    )
  }

  const question = session[index]
  if (!question) {
    return (
      <section className="screen">
        <h1>📝 Treino de gramática</h1>
        <div className="card">
          <h2>Fim do treino!</h2>
          <p><strong>{score}</strong> de {session.length} certas.</p>
          <button className="button primary" onClick={start}>Treinar de novo</button>
          <button className="button" onClick={() => setSession(null)}>Escolher outros tempos</button>
        </div>
      </section>
    )
  }

  return (
    <section className="screen">
      <p className="muted">Frase {index + 1} de {session.length} · {score} certas</p>
      <Question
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

function Question({ question, mode, accent, soundEffects, onNext }: {
  question: GrammarQuestion
  mode: GrammarMode
  accent: Accent
  soundEffects: boolean
  onNext: (correct: boolean) => void
}) {
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const topic = ALL_TOPICS.find((t) => t.id === question.topic)!
  const choosing = mode === 'choice' || question.choiceOnly

  function submit(answer: string) {
    setTyped(answer)
    const ok = isRight(question, answer, choosing ? 'choice' : 'type')
    setResult(ok)
    void recordPractice('grammar')
    if (soundEffects) {
      if (ok) playCorrect()
      else playWrong()
    }
    if (canSpeak()) window.setTimeout(() => speak(question.full, accent), soundEffects ? 450 : 0)
  }

  return (
    <div className="card study">
      <p className="muted">{topic.icon} {topic.label}</p>
      <p className="sentence">{question.text}</p>
      {question.hint && <p className="muted">{question.hint}</p>}
      {result === null ? (choosing ? (
        <div className="ipa-options">
          {question.options.map((o) => (
            <button key={o} className="choice" onClick={() => submit(o)}>{o === NOTHING ? 'sem artigo' : o}</button>
          ))}
        </div>
      ) : (
        <form className="typing" onSubmit={(e) => { e.preventDefault(); submit(typed) }}>
          <input
            autoFocus
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="Verbo na forma certa"
            aria-label="Sua resposta"
          />
          <button className="primary" type="submit">Responder</button>
        </form>
      )) : (
        <div className="reveal">
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>
            {result ? '✔ Correto!' : `✘ ${typed.trim() ? `Você respondeu "${label(typed)}". ` : ''}A resposta era "${label(question.answer)}"`}
          </p>
          {question.topic === 'pronunciation' && question.answer.includes(' /') && (
            // The target word with its IPA, so the long/short sound is seen as well as heard.
            <p className="big-prompt"><strong>{question.answer.split(' /')[0]}</strong> <span className="ipa">/{question.answer.split(' /')[1]}</span></p>
          )}
          <p className="sentence">{question.full}</p>
          <p className="translation"><Flag country="BR" /> {question.translation}</p>
          {canSpeak() && (
            <div className="audio-row">
              <button onClick={() => speak(question.full, accent)}>🔊 Ouvir</button>
              <button onClick={() => speak(question.full, accent, true)}>{secondIcon()} {secondLabel()}</button>
            </div>
          )}
          {question.compare && canSpeak() && (
            <div className="audio-row">
              {question.compare.map((w) => <button key={w} onClick={() => speak(w, accent, true)}>🔊 {w}</button>)}
            </div>
          )}
          {question.note ? <p className="muted">💡 {question.note}</p> : <p className="muted">💡 {topic.rule}</p>}
          <button className="button primary" onClick={() => onNext(result)}>Continuar</button>
        </div>
      )}
    </div>
  )
}

const label = (answer: string) => (answer === NOTHING ? 'sem artigo' : answer)

/** A topic chip; 💡 marks a topic that is recommended later in the trip. */
function TopicChip({ label, early, pressed, onClick }: { label: string; early: boolean; pressed: boolean; onClick: () => void }) {
  return <button className="chip" aria-pressed={pressed} onClick={onClick}>{label}{early ? ' 💡' : ''}</button>
}
