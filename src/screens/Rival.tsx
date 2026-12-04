import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { playCorrect, playWrong } from '../audio/effects.ts'
import Flag from '../components/Flag.tsx'
import { getSense } from '../content/index.ts'
import type { GapSentence, Sense } from '../content/types.ts'
import { getSettings, type Accent } from '../db/db.ts'
import { checkAnswer } from '../study/answer.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import { canSpeak, speak } from '../study/speech.ts'
import { RIVAL, RIVAL_FUEL, RIVAL_PASS, RIVAL_WORDS, taunt, type RivalChallenge } from '../workshop/rival.ts'
import { loadRivalChallenge, saveRival, startRival } from '../workshop/rivalStore.ts'

// 🧰 The Oficina rival: Zé Ferrugem mocks the ten words the learner keeps getting wrong and
// challenges them to a mini boss: read the sentence in Portuguese and type the missing word.
// 70% wins ⛽ and a badge on the Mural; the words stay in the normal reviews either way.

/** The rival's call, on the Home and the Oficina, while a challenge is waiting. */
export function RivalBanner() {
  const [challenge, setChallenge] = useState<RivalChallenge | null>(null)
  useEffect(() => { void loadRivalChallenge().then(setChallenge) }, [])
  if (!challenge) return null
  return (
    <div className="card workshop-invite">
      <h2>{RIVAL.icon} {RIVAL.name} quer te desafiar</h2>
      <p>Um viajante rival está tirando sarro das {challenge.senseIds.length} palavras que você mais erra. Vença o desafio e ganhe {RIVAL_FUEL} ⛽.</p>
      <Link className="button primary" to="/oficina/rival">{challenge.started ? 'Tentar de novo' : 'Ver o desafio'}</Link>
    </div>
  )
}

interface Question { sense: Sense; example: GapSentence }

const shuffled = <T,>(list: T[]) => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export default function Rival() {
  useActiveTime(true)
  const [challenge, setChallenge] = useState<RivalChallenge | null | undefined>(undefined)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const [won, setWon] = useState<boolean | null>(null)

  useEffect(() => {
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
    void loadRivalChallenge().then(setChallenge)
  }, [])

  if (challenge === undefined) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (challenge === null)
    return (
      <section className="screen">
        <h1>{RIVAL.icon} {RIVAL.name}</h1>
        <div className="card">
          <p>O {RIVAL.name} está sumido. Ele volta quando juntar {RIVAL_WORDS} palavras que você vive errando, e aí te desafia na Oficina.</p>
          <Link className="button primary" to="/oficina">Ir para a Oficina</Link>
        </div>
      </section>
    )

  const senses = challenge.senseIds.map((id) => getSense(id)).filter((s): s is Sense => !!s)

  function accept() {
    void startRival(challenge!.round, challenge!.senseIds)
    setQuestions(shuffled(senses).map((sense) => ({ sense, example: sense.examples[Math.floor(Math.random() * sense.examples.length)] })))
    setIndex(0)
    setRight(0)
    setWon(null)
  }

  if (!questions)
    return (
      <section className="screen">
        <p className="eyebrow">🔧 Oficina · Desafio {challenge.round}</p>
        <h1>{RIVAL.icon} {RIVAL.name} te desafiou!</h1>
        <div className="card">
          <p className="rival-taunt">“{taunt(challenge.round, senses.map((s) => s.lemma))}”</p>
          <p>São as <strong>{senses.length} palavras</strong> que você mais tem errado. Leia a frase em português e digite a palavra que falta em inglês. Acertando {Math.round(RIVAL_PASS * 100)}%, você ganha <strong>{RIVAL_FUEL} ⛽</strong> e uma conquista no Mural. Pode tentar quantas vezes quiser; as palavras continuam nas revisões normais.</p>
          <button className="button primary" onClick={accept}>⚔️ Aceitar o desafio</button>
          <Link className="button" to="/oficina">Agora não</Link>
        </div>
      </section>
    )

  if (won !== null)
    return (
      <section className="screen">
        <h1>{won ? `🏅 Você venceu o ${RIVAL.name}!` : `${RIVAL.icon} O ${RIVAL.name} riu por último…`}</h1>
        <div className="card">
          <p><strong>{right}</strong> de {questions.length} certas (para vencer: {Math.round(RIVAL_PASS * 100)}%).</p>
          {won
            ? <p>“Tá bom, tá bom… dessa vez você ganhou.” <strong>+{RIVAL_FUEL} ⛽</strong> e uma conquista nova no Mural de conquistas, no fim do mapa. Ele volta quando juntar mais 10 palavras difíceis.</p>
            : <p>“Eu sabia!” Passe na Oficina para reforçar essas palavras e tente de novo quando quiser.</p>}
          {!won && <button className="button primary" onClick={accept}>⚔️ Tentar de novo</button>}
          <Link className={`button ${won ? 'primary' : ''}`} to="/oficina">Voltar à Oficina</Link>
        </div>
      </section>
    )

  const q = questions[index]
  return (
    <section className="screen">
      <p className="eyebrow">{RIVAL.icon} Desafio do {RIVAL.name} · palavra {index + 1} de {questions.length}</p>
      <div className="progress" aria-hidden="true"><div style={{ width: `${(index / questions.length) * 100}%` }} /></div>
      <RivalQuestion key={index} question={q} accent={accent}
        onAnswer={(ok) => {
          void recordPractice('rival')
          if (soundEffects) { if (ok) playCorrect(); else playWrong() }
        }}
        onNext={(ok) => {
          const total = right + (ok ? 1 : 0)
          setRight(total)
          if (index + 1 < questions.length) return setIndex((i) => i + 1)
          void markExerciseDone()
          void saveRival(challenge.round, total, questions.length).then(setWon)
        }} />
    </section>
  )
}

function RivalQuestion({ question, accent, onAnswer, onNext }: { question: Question; accent: Accent; onAnswer: (ok: boolean) => void; onNext: (ok: boolean) => void }) {
  const { sense, example } = question
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const full = example.text.replace('____', example.answer)

  function submit() {
    const ok = [example.answer, ...(example.accepted ?? [])].some((a) => checkAnswer(typed, a) !== 'wrong')
    setResult(ok)
    onAnswer(ok)
    if (canSpeak()) window.setTimeout(() => speak(full, accent), 450)
  }

  return (
    <div className="card study">
      <p className="translation"><Flag country="BR" /> {example.pt}</p>
      <p className="sentence">{example.text}</p>
      {result === null ? (
        <form className="typing" onSubmit={(e) => { e.preventDefault(); submit() }}>
          <input autoFocus autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="A palavra que falta" />
          <button className="primary" type="submit">Responder</button>
        </form>
      ) : (
        <div className="reveal">
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>{result ? '✔ Isso!' : `✘ Era "${example.answer}"`}</p>
          <p className="sentence">{full}</p>
          <p className="muted">{sense.lemma} · {sense.translationPt}</p>
          <button className="button primary" onClick={() => onNext(result)}>Continuar</button>
        </div>
      )}
    </div>
  )
}
