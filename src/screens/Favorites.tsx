import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Fold from '../components/Fold.tsx'
import FavoriteRow from '../components/FavoriteRow.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize, FREE_MIN } from '../components/roundSize.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import type { Sense } from '../content/types.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { byTopic, pickRound, searchSenses } from '../favorites/favorites.ts'
import { extraGroup } from '../favorites/extraWords.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { useSeenSenses, type SeenSense } from '../favorites/useSeenSenses.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { checkBest } from '../study/answer.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import { lightOf } from '../study/scheduler.ts'
import { distractors } from '../study/session.ts'
import { canSpeak, speak } from '../study/speech.ts'

// ⭐ Favoritos (Autoescola → Prática livre): the senses the traveler starred on the card or in the
// Dictionary. A search over every word already seen, a free training round (it gives the "other"
// km and keeps the streak, but never changes the review schedule) and the list by theme.

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export default function Favorites() {
  const seen = useSeenSenses()
  const favorites = useLiveQuery(() => db.favorites.toArray())
  const accent = useAccent()
  const [round, setRound] = useState<Sense[] | null>(null)
  useActiveTime(round !== null)

  if (!seen || !favorites) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (round) return <Training senses={round} accent={accent} onExit={() => setRound(null)} />

  const starred = new Set(favorites.map((f) => f.senseId))
  const mine = seen.filter((s) => starred.has(s.sense.id))

  return (
    <section className="screen">
      <p className="eyebrow">🚗 Autoescola · Prática livre</p>
      <h1>⭐ Favoritos</h1>
      <p className="muted">As palavras que você marcou com a ☆ no card (depois de responder) ou no Dicionário. Busque qualquer palavra que você já viu, da viagem ou das trilhas da Autoescola, para marcar ou desmarcar. Toque na palavra para abrir o card dela.</p>
      <Search seen={seen} accent={accent} />
      {mine.length === 0 ? (
        <div className="card">
          <p>Você ainda não tem favoritos. Marque a ☆ ao lado da palavra no card ou busque acima.</p>
        </div>
      ) : (
        <>
          <TrainCard mine={mine} onStart={setRound} />
          <h2 className="section-title">Por tema</h2>
          {byTopic(mine.map((m) => m.sense), TOPIC_PT, extraGroup).map((group) => (
            <Fold key={group.key} title={`${capitalize(group.name)} · ${group.senses.length}`}>
              <ul className="favorite-list">
                {group.senses.map((sense) => {
                  const card = mine.find((m) => m.sense.id === sense.id)?.card
                  return <FavoriteRow key={sense.id} sense={sense} accent={accent} light={card && lightOf(card.fsrs)} />
                })}
              </ul>
            </Fold>
          ))}
        </>
      )}
    </section>
  )
}

function Search({ seen, accent }: { seen: SeenSense[]; accent: Accent }) {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<SeenSense | null>(null)
  const senses = useMemo(() => seen.map((s) => s.sense), [seen])
  const found = searchSenses(query, senses)
  return (
    <div className="card">
      <form className="search" onSubmit={(e) => { e.preventDefault(); if (found[0]) pick(found[0]) }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar palavra já vista (inglês ou português)"
          aria-label="Buscar palavra já vista"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
      {query && (
        <div className="suggestions">
          {found.map((s) => (
            <button key={s.id} className="suggestion" onClick={() => pick(s)}>
              <strong>{s.lemma}</strong> <span className="muted">{s.translationPt}</span>
            </button>
          ))}
          {found.length === 0 && <p className="muted">Nenhuma palavra já vista começa assim.</p>}
        </div>
      )}
      {!query && picked && (
        <ul className="favorite-list">
          <FavoriteRow sense={picked.sense} accent={accent} light={picked.card && lightOf(picked.card.fsrs)} />
        </ul>
      )}
    </div>
  )

  function pick(sense: Sense) {
    setPicked(seen.find((s) => s.sense.id === sense.id) ?? null)
    setQuery('')
  }
}

function TrainCard({ mine, onStart }: { mine: SeenSense[]; onStart: (round: Sense[]) => void }) {
  const [onlyRed, setOnlyRed] = useState(false)
  const [size, setSize] = useState(FREE_MIN)
  const pool = mine.filter((m) => !onlyRed || (m.card && lightOf(m.card.fsrs) === 'discovering')).map((m) => m.sense)
  const usable = pickRound(pool, pool.length)
  const count = clampSize(size, usable.length)
  return (
    <div className="card">
      <h2>🎯 Treinar favoritos</h2>
      <p className="muted">Complete as frases com as suas palavras favoritas. O treino dá km e conta para a sequência, mas não muda as revisões dos cards.</p>
      <label className="check-line">
        <input type="checkbox" checked={onlyRed} onChange={(e) => setOnlyRed(e.target.checked)} /> Só as 🔴 Descobrindo
      </label>
      {usable.length === 0 ? (
        <p className="muted">{onlyRed ? 'Nenhuma favorita está 🔴 agora.' : 'Nenhuma favorita tem frase para treinar.'}</p>
      ) : (
        <>
          <RoundSize value={size} max={usable.length} unit="palavras" onChange={setSize} />
          <button className="button primary" onClick={() => onStart(pickRound(pool, count))}>Começar ({count} {count === 1 ? 'palavra' : 'palavras'})</button>
        </>
      )}
    </div>
  )
}

function Training({ senses, accent, onExit }: { senses: Sense[]; accent: Accent; onExit: () => void }) {
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const sense = senses[index]

  if (!sense) {
    return (
      <section className="screen">
        <h1>⭐ Treino concluído!</h1>
        <div className="card">
          <p>Você acertou <strong>{right}</strong> de <strong>{senses.length}</strong>.</p>
          <button className="button primary" onClick={onExit}>Voltar aos favoritos</button>
          <Link className="button" to="/autoescola">Voltar à Autoescola</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="screen">
      <p className="muted">⭐ Favoritos · {index + 1} de {senses.length}</p>
      <Question
        key={`${sense.id}-${index}`}
        sense={sense}
        accent={accent}
        onAnswer={(ok) => { if (ok) setRight((r) => r + 1) }}
        onNext={() => {
          if (index === senses.length - 1) void markExerciseDone()
          setIndex((i) => i + 1)
        }}
      />
      <button className="button" onClick={onExit}>Parar o treino</button>
    </section>
  )
}

function Question({ sense, accent, onAnswer, onNext }: { sense: Sense; accent: Accent; onAnswer: (ok: boolean) => void; onNext: () => void }) {
  // A different sentence each time, when the card has more than one.
  const [example] = useState(() => sense.examples[Math.floor(Math.random() * sense.examples.length)])
  const [options, setOptions] = useState<string[] | null>(null)
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const full = example.text.replace('____', example.answer)

  async function answer(text: string) {
    const ok = checkBest(text, [example.answer, ...(example.accepted ?? [])]) !== 'wrong'
    setTyped(text)
    setResult(ok)
    onAnswer(ok)
    void recordPractice('favorites')
    if ((await getSettings()).soundEffects) (ok ? playCorrect : playWrong)()
    if (canSpeak()) window.setTimeout(() => speak(full, accent), 450)
  }

  function showOptions() {
    const wrong = distractors(sense, undefined, Math.random, example)
    setOptions([example.answer, ...wrong].sort(() => Math.random() - 0.5))
  }

  const [before, after] = example.text.split('____')
  return (
    <div className="card study">
      <p className="big-prompt big-prompt-xlong">{before}<span className={`gap${result === null ? '' : result ? ' gap-ok' : ' gap-wrong'}`}>{result === null ? '____' : example.answer}</span>{after}</p>
      {example.pt && <p className="pt-line">{example.pt}</p>}
      {result === null ? (
        options ? (
          <div className="choices">
            {options.map((o) => <button key={o} className="button" onClick={() => void answer(o)}>{o}</button>)}
          </div>
        ) : (
          <>
            <form className="typing" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) void answer(typed) }}>
              <input autoFocus autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="A palavra que falta" />
              <button className="primary" type="submit">Responder</button>
            </form>
            <button className="button" onClick={showOptions}>💡 Ver opções</button>
          </>
        )
      ) : (
        <div className="reveal">
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>{result ? '✔ Isso!' : `✘ Você respondeu "${typed}". Era "${example.answer}"`}</p>
          <ul className="favorite-list">
            <FavoriteRow sense={sense} accent={accent} link={false} />
          </ul>
          <button className="button primary" autoFocus onClick={onNext}>Continuar</button>
        </div>
      )}
    </div>
  )
}
