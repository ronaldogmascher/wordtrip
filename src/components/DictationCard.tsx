import { useEffect, useState } from 'react'
import { playCorrect, playWrong } from '../audio/effects.ts'
import type { Accent } from '../db/db.ts'
import { checkDictation, type DictationCheck, type DictationItem } from '../dictation/dictation.ts'
import { saveDictation } from '../dictation/store.ts'
import { canSpeak, speak } from '../study/speech.ts'
import Flag from './Flag.tsx'

// A dictation: hear a sentence (normal or slow, as many times as needed), type all of it and see,
// word by word, what was right, what was misspelled and what was missing.

export default function DictationCard({ item, accent, soundEffects, onDone }: {
  item: DictationItem
  accent: Accent
  soundEffects: boolean
  onDone: (xp: number) => void
}) {
  const [typed, setTyped] = useState('')
  const [check, setCheck] = useState<DictationCheck | null>(null)

  // Read it once when the card opens (some phones only speak after a tap: then the button does it).
  useEffect(() => {
    if (canSpeak()) speak(item.text, accent)
  }, [item.text, accent])

  function submit() {
    const result = checkDictation(typed, item.text)
    setCheck(result)
    if (soundEffects) (result.accuracy >= 0.7 ? playCorrect : playWrong)()
  }

  async function next() {
    if (!check) return
    onDone(await saveDictation(item, check))
  }

  return (
    <div className="card study">
      <div className="study-meta"><span className="badge">🎧 ditado</span></div>
      <p className="definition">Ouça a frase e escreva tudo o que entender.</p>
      {canSpeak() ? (
        <div className="audio-row">
          <button onClick={() => speak(item.text, accent)}>🔊 Ouvir</button>
          <button onClick={() => speak(item.text, accent, true)}>🐢 Devagar</button>
        </div>
      ) : <p className="muted">Este navegador não tem voz. Leia a frase no fim e siga em frente.</p>}

      {!check ? (
        <form className="typing dictation-form" onSubmit={(e) => { e.preventDefault(); submit() }}>
          <textarea autoCapitalize="sentences" autoCorrect="off" spellCheck={false} rows={3} value={typed}
            onChange={(e) => setTyped(e.target.value)} placeholder="Escreva a frase que você ouviu" aria-label="Sua resposta" />
          <button className="primary" type="submit">Responder</button>
        </form>
      ) : (
        <div className="reveal">
          <p className={`verdict ${check.accuracy >= 0.7 ? 'ok' : 'wrong'}`}>
            {check.accuracy === 1 ? '✔ Perfeito!' : `${check.right} de ${check.total} palavras certas`}
          </p>
          <p className="dictation-words" aria-label="Correção palavra por palavra">
            {check.words.map((w, i) => (
              <span key={i} className={`dict-word dict-${w.status}`}>
                {w.status === 'wrong' && <s>{w.typed}</s>}
                {w.status === 'extra' ? <s>{w.typed}</s> : w.expected}
              </span>
            ))}
          </p>
          <p className="muted dictation-legend">
            <span className="dict-word dict-ok">✔ certa</span> <span className="dict-word dict-typo">≈ quase</span>{' '}
            <span className="dict-word dict-wrong">✘ errada</span> <span className="dict-word dict-missing">… faltou</span>{' '}
            <span className="dict-word dict-extra">− <s>a mais</s></span>
          </p>
          <p className="sentence">{item.text}</p>
          {item.pt && <p><Flag country="BR" /> <span className="muted">{item.pt}</span></p>}
          <div className="sticky-action">
            <button className="primary" onClick={next}>Continuar</button>
          </div>
        </div>
      )}
    </div>
  )
}
