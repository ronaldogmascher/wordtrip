import { useEffect, useState } from 'react'
import { playCorrect, playWrong } from '../audio/effects.ts'
import type { Accent } from '../db/db.ts'
import { checkDictation, type DictationCheck, type DictationItem } from '../dictation/dictation.ts'
import { saveDictation } from '../dictation/store.ts'
import { canSpeak, speak, secondIcon, secondLabel } from '../study/speech.ts'
import Flag from './Flag.tsx'

// A dictation: hear a sentence (normal or slow, as many times as needed), type all of it and see,
// word by word, what was right, what was misspelled and what was missing.

export default function DictationCard({ item, accent, soundEffects, onDone, slow = true, maxPlays, stage, label = '🎧 ditado' }: {
  item: DictationItem
  accent: Accent
  soundEffects: boolean
  onDone: (xp: number, check: DictationCheck) => void
  /** The 🐢 slow button (the trail takes it away from the "Velocidade normal" stage on). */
  slow?: boolean
  /** How many times the sentence can be heard before answering; undefined = no limit. */
  maxPlays?: number
  /** The trail stage of a training round, saved with the dictation. */
  stage?: string
  label?: string
}) {
  const [typed, setTyped] = useState('')
  const [check, setCheck] = useState<DictationCheck | null>(null)
  // The first reading, when the card opens, already counts.
  const [plays, setPlays] = useState(() => (canSpeak() ? 1 : 0))
  const playsLeft = maxPlays === undefined ? Infinity : maxPlays - plays

  function play(slowly = false) {
    if (!check && playsLeft <= 0) return
    if (!check) setPlays((n) => n + 1)
    speak(item.text, accent, slowly)
  }

  // Read it once when the card opens (some phones only speak after a tap: then the button does it).
  useEffect(() => {
    if (!canSpeak()) return
    speak(item.text, accent)
  }, [item.text, accent])

  function submit() {
    const result = checkDictation(typed, item.text)
    setCheck(result)
    if (soundEffects) (result.accuracy >= 0.7 ? playCorrect : playWrong)()
  }

  async function next() {
    if (!check) return
    onDone(await saveDictation(item, check, new Date(), stage), check)
  }

  return (
    <div className="card study">
      <div className="study-meta"><span className="badge">{label}</span></div>
      <p className="definition">Ouça a frase e escreva tudo o que entender.</p>
      {canSpeak() ? (
        <div className="audio-row">
          <button onClick={() => play()} disabled={!check && playsLeft <= 0}>
            🔊 Ouvir{maxPlays !== undefined && !check ? (playsLeft > 0 ? ` (mais ${playsLeft} ${playsLeft === 1 ? 'vez' : 'vezes'})` : ' (acabou)') : ''}
          </button>
          {(slow || check) && <button onClick={() => play(true)} disabled={!check && playsLeft <= 0}>{secondIcon()} {secondLabel()}</button>}
        </div>
      ) : <p className="muted">Este navegador não tem voz. Leia a frase no fim e siga em frente.</p>}
      {maxPlays !== undefined && !check && <p className="muted">Neste desafio cada frase toca no máximo {maxPlays} vezes, como numa conversa de verdade.</p>}

      {!check ? (
        <form className="typing dictation-form" onSubmit={(e) => { e.preventDefault(); submit() }}>
          <textarea autoCapitalize="sentences" autoCorrect="off" spellCheck={false} rows={3} value={typed}
            onChange={(e) => setTyped(e.target.value)} placeholder="Escreva a frase que você ouviu" aria-label="Sua resposta" />
          <button className="primary" type="submit">Responder</button>
        </form>
      ) : (
        <div className="reveal">
          <p className={`verdict ${check.accuracy >= 0.7 ? 'ok' : 'wrong'}`}>
            {check.accuracy < 1 ? `${check.right} de ${check.total} palavras certas` : check.words.some((w) => w.status === 'typo') ? '😉 Considerei correta' : '✔ Perfeito!'}
          </p>
          <p className="dictation-label muted">✍️ Você escreveu</p>
          <p className="dictation-words" aria-label="O que você escreveu, palavra por palavra">
            {check.words.map((w, i) => (
              w.status === 'missing'
                ? <span key={i} className="dict-word dict-missing" aria-label="faltou uma palavra">…</span>
                : <span key={i} className={`dict-word dict-${w.status}`}>{w.status === 'extra' ? <s>{w.typed}</s> : w.typed}</span>
            ))}
          </p>
          <p className="dictation-label muted">✅ Frase correta</p>
          <p className="dictation-words" aria-label="Frase correta, palavra por palavra">
            {check.words.filter((w) => w.status !== 'extra').map((w, i) => (
              <span key={i} className={`dict-word dict-${w.status}`}>{w.expected}</span>
            ))}
          </p>
          {item.pt && <p><Flag country="BR" /> <span className="muted">{item.pt}</span></p>}
          <p className="muted dictation-legend">
            <span className="dict-word dict-ok">✔ certa</span> <span className="dict-word dict-typo">≈ quase</span>{' '}
            <span className="dict-word dict-wrong">✘ errada</span> <span className="dict-word dict-missing">… faltou</span>{' '}
            <span className="dict-word dict-extra">− <s>a mais</s></span>
          </p>
          <div className="sticky-action">
            <button className="primary" onClick={next}>Continuar</button>
          </div>
        </div>
      )}
    </div>
  )
}
