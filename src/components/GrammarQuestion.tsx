import { useState } from 'react'
import Flag from './Flag.tsx'
import { playCorrect, playWrong } from '../audio/effects.ts'
import type { Accent } from '../db/db.ts'
import { isRight, TOPICS, type GrammarMode, type GrammarQuestion as Question } from '../grammar/exercises.ts'
import { NOTHING, RULE_TOPICS } from '../grammar/rules.ts'
import { recordPractice } from '../study/practice.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'

// One grammar question (trail training, mini boss or free practice): choose or type, then the
// answer with the sentence, its translation, the audio and the rule. Each answer is logged with
// its topic, which is how a trail challenge counts the answers trained before its mini boss.

const ALL_TOPICS = [...TOPICS, ...RULE_TOPICS]

export default function GrammarQuestion({ question, mode, accent, soundEffects, onNext }: {
  question: Question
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
    void recordPractice('grammar', question.topic)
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
            {result ? '✔ Correto!' : `✘ ${typed.trim() ? `Você respondeu "${answerLabel(typed)}". ` : ''}A resposta era "${answerLabel(question.answer)}"`}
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

const answerLabel = (answer: string) => (answer === NOTHING ? 'sem artigo' : answer)

