import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Sense } from '../content/types.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { db, getSettings, type Accent, type StudyCard } from '../db/db.ts'
import { checkBest, hintFor, type AnswerCheck } from '../study/answer.ts'
import { grammarTip, letterDiff } from '../study/grammarTip.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { PomodoroChip, RestStop } from '../components/Pomodoro.tsx'
import { usePomodoro } from '../study/usePomodoro.ts'
import { markExerciseDone, markSessionDone } from '../study/practice.ts'
import FavoriteStar from '../components/FavoriteStar.tsx'
import CheerPopup from '../components/CheerPopup.tsx'
import { applyKnownShortcut, applyReview, lightOf } from '../study/scheduler.ts'
import { timeUntil } from '../study/when.ts'
import { BANDS, finalScore, toRating } from '../study/scoring.ts'
import { formSlot, nextSeen, pickExample } from '../study/examples.ts'
import { formIpa } from '../content/pronounce.ts'
import { parseRoundQuery } from '../study/customRound.ts'
import { buildQueue, distractors, saveAnswer, type QueueItem, type SessionKind } from '../study/session.ts'
import { canSpeak, speak, speakAll, secondIcon, secondLabel } from '../study/speech.ts'
import { filled, rightCount, yourTurns, type TurnResult } from '../study/dialogue.ts'
import DialoguePlayer from '../components/DialoguePlayer.tsx'
import DictationCard from '../components/DictationCard.tsx'
import VoiceRecorder from '../components/VoiceRecorder.tsx'
import { insertDictations } from '../dictation/store.ts'
import Flag from '../components/Flag.tsx'
import LightBadge from '../components/LightBadge.tsx'
import VerbFormsTable from '../components/VerbFormsTable.tsx'
import WordChips from '../components/WordChips.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import TappableText from '../components/TappableText.tsx'
import WordPopup from '../components/WordPopup.tsx'

/** A card scheduled again within this window is repeated at the end of the session. */
const AGAIN_IN_SESSION_MS = 15 * 60 * 1000

const POS_PT: Record<Sense['pos'], string> = {
  noun: 'substantivo',
  verb: 'verbo',
  adjective: 'adjetivo',
  adverb: 'advérbio',
  pronoun: 'pronome',
  preposition: 'preposição',
  conjunction: 'conjunção',
  interjection: 'interjeição',
  expression: 'expressão',
}

export default function Study() {
  const [params] = useSearchParams()
  const kind = (params.get('tipo') as SessionKind) ?? 'mixed'
  const detourId = params.get('desvio') ? Number(params.get('desvio')) : undefined
  const phaseId = params.get('cidade') ?? undefined
  const packSlug = params.get('pacote')
  const packId = packSlug ? `en:pack:${packSlug}` : undefined
  // "Revisões": the filters travel in the URL; the cards are drawn again on every start.
  const roundKey = kind === 'custom' ? params.toString() : ''
  // A shop pack's session goes back to the pack's page.
  const back = packSlug ? { to: `/loja/${packSlug}`, label: 'Voltar ao pacote' }
    : kind === 'revisit' && phaseId ? { to: `/revisitar/${phaseId}`, label: 'Voltar à cidade' }
    : kind === 'workshop' ? { to: '/oficina', label: 'Voltar à Oficina' }
    : kind === 'custom' ? { to: '/revisoes', label: 'Voltar às Revisões' }
    : { to: '/', label: 'Voltar ao início' }
  const [queue, setQueue] = useState<QueueItem[] | null>(null)
  const [index, setIndex] = useState(0)
  const [xp, setXp] = useState(0)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  const [beginnerMode, setBeginnerMode] = useState(false)

  useEffect(() => {
    // From the last cities of A2 on, the daily session also brings a few dictations.
    const round = roundKey ? parseRoundQuery(new URLSearchParams(roundKey)) : undefined
    void buildQueue(kind, new Date(), detourId, phaseId, packId, round)
      .then((q) => (kind === 'mixed' ? insertDictations(q) : q))
      .then(setQueue)
    void getSettings().then((s) => {
      setAccent(s.accent)
      setSoundEffects(s.soundEffects)
      setBeginnerMode(s.beginnerMode)
    })
  }, [kind, detourId, phaseId, packId, roundKey])

  const done = queue !== null && index >= queue.length
  // Finishing the daily session (or finding nothing left for today) makes the day count for the streak.
  const dailySession = kind === 'mixed' && !detourId && !phaseId && !packId
  useEffect(() => {
    if (done && dailySession) void markSessionDone()
    // Any session played to the end (reviews, new words, a theme…) is a finished exercise.
    if (done && queue.length > 0) void markExerciseDone()
  }, [done, dailySession, queue])
  // Pomodoro: a break that comes due waits for the current card to be finished.
  const pomodoro = usePomodoro(queue !== null && !done, index)
  const resting = pomodoro.resting
  useActiveTime(queue !== null && !done && !resting)

  if (queue === null) return <section className="screen"><p className="muted">Preparando a sessão…</p></section>

  if (queue.length === 0)
    return (
      <section className="screen">
        <h1>Tudo em dia! 🎉</h1>
        <div className="card">
          <p>{packId
            ? 'Este pacote não tem revisões para agora, e as palavras novas de hoje já acabaram (o limite diário vale também para os pacotes). Amanhã chegam mais.'
            : 'Não há revisões nem palavras novas para agora. Volte mais tarde.'}</p>
          {packId && (
            <div className="grammar-tip" role="note">
              <p><strong>💡 Não quer esperar até amanhã?</strong> Você pode aumentar as palavras novas do dia em <Link to="/ajustes">Ajustes → Estudo → Cards por dia</Link>.</p>
              <p>⚠️ Só não exagere: cada palavra nova volta nas revisões dos próximos dias, e muitas de uma vez enchem a sua agenda. O segredo é a constância. Depois de estudar o pacote, volte para o número que fica confortável para você.</p>
            </div>
          )}
          <Link className="button primary" to={back.to}>{back.label}</Link>
        </div>
      </section>
    )

  if (done)
    return (
      <section className="screen">
        <h1>Sessão concluída! 🚐</h1>
        <CheerPopup />
        <div className="card">
          <p><strong>{queue.length}</strong> cards estudados</p>
          <p><strong>+{xp} km</strong> rodados nesta sessão 🚐</p>
          <SaveNudge />
          <Link className="button primary" to={back.to}>{back.label}</Link>
        </div>
      </section>
    )

  if (resting && pomodoro.state) {
    return (
      <section className="screen">
        <RestStop state={pomodoro.state} onSkip={pomodoro.skipBreak} />
      </section>
    )
  }

  const item = queue[index]
  return (
    <section className="screen">
      <div className="progress" aria-label={`Card ${index + 1} de ${queue.length}`}>
        <div style={{ width: `${(index / queue.length) * 100}%` }} />
      </div>
      {pomodoro.state?.phase === 'study' && <PomodoroChip state={pomodoro.state} />}
      {item.dictation ? (
        <DictationCard
          key={item.card.id + index}
          item={item.dictation}
          accent={accent}
          soundEffects={soundEffects}
          onDone={(gained) => {
            setXp((x) => x + gained)
            setIndex((i) => i + 1)
          }}
        />
      ) : item.sense.kind === 'dialogue' ? (
        <DialogueCard
          key={item.card.id + index}
          item={item}
          accent={accent}
          soundEffects={soundEffects}
          onDone={(gained, updated) => {
            setXp((x) => x + gained)
            if (updated.fsrs.due.getTime() - Date.now() < AGAIN_IN_SESSION_MS) {
              setQueue((q) => [...(q ?? []), { card: updated, sense: item.sense, isNew: false }])
            }
            setIndex((i) => i + 1)
          }}
        />
      ) : <CardView
        key={item.card.id + index}
        item={item}
        accent={accent}
        beginnerMode={beginnerMode}
        soundEffects={soundEffects}
        onDone={(gained, updated) => {
          setXp((x) => x + gained)
          // Cards due again within a few minutes (learning steps) come back later in this session.
          if (updated.fsrs.due.getTime() - Date.now() < AGAIN_IN_SESSION_MS) {
            setQueue((q) => [...(q ?? []), { card: updated, sense: item.sense, isNew: false }])
          }
          setIndex((i) => i + 1)
        }}
      />}
    </section>
  )
}

function CardView({ item, accent, beginnerMode, soundEffects, onDone }: {
  item: QueueItem
  accent: Accent
  /** Modo iniciante: the definition's translation is open from the start and costs nothing. */
  beginnerMode: boolean
  soundEffects: boolean
  onDone: (xp: number, updated: StudyCard) => void
}) {
  const { sense, card, isNew } = item
  // One of the card's sentences, not yet seen in this round (picked once per card on screen).
  const [exampleIndex] = useState(() => pickExample(sense.examples.length, card.seenExamples))
  const example = sense.examples[exampleIndex] ?? sense.examples[0]
  const lemmaIpa = (a: Accent) => (a === 'US' ? sense.ipaUS : sense.ipaUK)
  // The memory hook written in the Oficina, shown after answering.
  const mnemonic = useLiveQuery(() => db.mnemonics.get(sense.id), [sense.id])
  const [mode, setMode] = useState(card.mode)
  const [knownAttempt, setKnownAttempt] = useState(false)
  const [usedTranslation, setUsedTranslation] = useState(false)
  const [usedHint, setUsedHint] = useState(false)
  const [typed, setTyped] = useState('')
  const [check, setCheck] = useState<AnswerCheck | null>(null)
  const [selfScore, setSelfScore] = useState(() => lastSelfScore)
  const [startedAt] = useState(() => Date.now())
  const [answeredAt, setAnsweredAt] = useState<Date | null>(null)
  const [lookup, setLookup] = useState<string | null>(null)
  const [moreOpen] = useState(moreStartsOpen)

  // Shuffled once per card (the component is re-mounted for every card).
  const [options] = useState(() => {
    const capital = example.answer[0] !== example.answer[0].toLowerCase()
    const wrong = distractors(sense, undefined, undefined, example).map((w) => (capital ? w[0].toUpperCase() + w.slice(1) : w))
    return [...wrong, example.answer].sort(() => Math.random() - 0.5)
  })

  const answered = check !== null
  // Everyday phrases show the situation in Portuguese from the start, with no penalty.
  const isPhrase = sense.kind === 'phrase'
  const correct = check === 'correct' || check === 'typo'
  const shortcutConfirmed = knownAttempt && check === 'correct' && !usedTranslation && !usedHint
  const score = finalScore({ selfScore, correct, typo: check === 'typo', usedTranslation, usedHint })
  // The card as it will be saved, recomputed while the slider moves, so the learner sees
  // the new traffic-light color and when the word comes back before pressing "Continuar".
  const updated = useMemo(() => {
    if (!answeredAt) return null
    const reviewed = shortcutConfirmed
      ? applyKnownShortcut(card, answeredAt)
      : applyReview({ ...card, mode }, toRating(score), score, correct, answeredAt)
    return { ...reviewed, seenExamples: nextSeen(sense.examples.length, card.seenExamples, exampleIndex) }
  }, [answeredAt, shortcutConfirmed, card, mode, score, correct, sense.examples.length, exampleIndex])

  function submit(answer: string) {
    setTyped(answer)
    // The best match among the answer and the other words that fit the blank.
    // Choosing has no typos: a near-miss option ("vacations") is simply wrong.
    const result: AnswerCheck = mode === 'choice' ? (answer === example.answer ? 'correct' : 'wrong') : checkBest(answer, [example.answer, ...(example.accepted ?? [])])
    setCheck(result)
    setAnsweredAt(new Date())
    // A wrong answer is capped at 3 anyway, so start the slider in the "Errei" band.
    if (result === 'wrong') setSelfScore(2)
    if (soundEffects) {
      if (result === 'wrong') playWrong()
      else playCorrect()
    }
    // Let the effect finish before the word is read aloud.
    if (canSpeak()) window.setTimeout(() => speak(example.answer, accent, false, answerIpa(sense, example.answer, accent)), soundEffects ? 450 : 0)
  }

  async function next() {
    if (!updated || !answeredAt) return
    const now = answeredAt
    const finalValue = shortcutConfirmed ? 10 : score
    if (correct && !shortcutConfirmed) lastSelfScore = selfScore
    const gained = await saveAnswer(
      updated,
      {
        cardId: card.id,
        senseId: sense.id,
        at: now,
        mode,
        selfScore: shortcutConfirmed ? 10 : selfScore,
        finalScore: finalValue,
        correct,
        typo: check === 'typo',
        usedTranslation,
        usedHint,
        knownShortcut: shortcutConfirmed,
        durationMs: Date.now() - startedAt,
      },
      isNew,
    )
    onDone(gained, updated)
  }

  const [before, after] = example.text.split('____')
  const fullSentence = example.text.replace('____', example.answer)

  const speakSentence = (slow = false) => speak(fullSentence, accent, slow)
  const definitionAudio = canSpeak() && <span className="inline-audio"><button className="icon" onClick={() => speak(sense.definition, accent)} aria-label="Ouvir o significado">🔊</button></span>
  const definitionPt = sense.definitionPt && <p className="pt-line">{sense.definitionPt}</p>
  const tip = check === 'wrong' && typed.trim() ? grammarTip(sense.lemma, typed, example.answer) : null

  const sentence = (
    <p className="sentence">
      <TappableText text={before} onWord={setLookup} />
      <span className={`gap ${answered ? (correct ? 'gap-ok' : 'gap-wrong') : ''}`}>
        {answered ? example.answer : usedHint ? hintFor(example.answer) : '____'}
      </span>
      <TappableText text={after ?? ''} onWord={setLookup} />
      {answered && canSpeak() && (
        <span className="inline-audio">
          <button className="icon" onClick={() => speakSentence()} aria-label="Ouvir a frase">🔊</button>
          <button className="icon" onClick={() => speakSentence(true)} aria-label={`Ouvir a frase ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
        </span>
      )}
    </p>
  )

  return (
    <div className={`card study ${answered ? 'study-answered' : ''}`}>
      {lookup && <WordPopup word={lookup} onClose={() => setLookup(null)} />}
      <div className="study-meta">
        <LightBadge light={lightOf(card.fsrs)} compact />
        <span className="badge">{sense.kind === 'phrase' ? '💬 frase do dia a dia' : POS_PT[sense.pos]}</span>
        {example.tense && <span className="badge">{example.tense}</span>}
        {isNew && <span className="badge badge-new">nova</span>}
        {card.source === 'explorer' && <span className="badge">📓 Diário</span>}
        {card.source === 'pack' && <span className="badge">🏪 Lojinha</span>}
      </div>

      {!answered && (
        <>
          <div className="study-block">
            <p className="definition"><TappableText text={sense.definition} onWord={setLookup} />{definitionAudio}</p>
            {(usedTranslation || beginnerMode || isPhrase) && definitionPt}
          </div>
          {sentence}
          <div className="tools">
            {sense.definitionPt && !beginnerMode && !isPhrase && <button onClick={() => setUsedTranslation(true)} disabled={usedTranslation}>Traduzir</button>}
            <button onClick={() => setUsedHint(true)} disabled={usedHint}>Dica</button>
            {isNew && mode === 'choice' && !knownAttempt && (
              <button onClick={() => { setKnownAttempt(true); setMode('typing') }}>Já sei</button>
            )}
          </div>
          {knownAttempt && <p className="muted">Digite a palavra sem ajuda. Se acertar, ela vai direto para uma revisão bem mais distante.</p>}

          {mode === 'choice' ? (
            <div className="choices">
              {options.map((o) => (
                <button key={o} className="choice" onClick={() => submit(o)}>{o}</button>
              ))}
            </div>
          ) : (
            <form className="typing" onSubmit={(e) => { e.preventDefault(); submit(typed) }}>
              <input
                autoFocus
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Digite a palavra"
                aria-label="Sua resposta"
              />
              <button className="primary" type="submit">Responder</button>
            </form>
          )}
        </>
      )}

      {answered && (
        <>
          <p className={`verdict ${correct ? 'ok' : 'wrong'}`}>
            {check === 'correct' && '✔ Correto!'}
            {check === 'typo' && `✔ Quase! Você escreveu "${typed}"`}
            {check === 'wrong' && (typed.trim() ? `✘ Você respondeu "${typed}". A resposta era "${example.answer}"` : `✘ A resposta era "${example.answer}"`)}
          </p>
          {tip && (
            <div className="grammar-tip" role="note">
              <p><strong>💡 {tip.title}</strong></p>
              <p>Você escreveu <em>{typed.trim()}</em> → <LetterDiff typed={typed} expected={example.answer} /></p>
              {tip.note && <p className="muted">{tip.note}</p>}
            </div>
          )}
          {mnemonic && <p className="mnemonic">⚓ Sua âncora: {mnemonic.text}</p>}

          <div className="word-hero">
            <div className="word-hero-line">
              {sense.kind === 'phrase' ? <strong className="lemma">{sense.lemma}</strong> : (
                <strong className="lemma tappable" role="button" tabIndex={0} onClick={() => setLookup(sense.lemma)} onKeyDown={(e) => e.key === 'Enter' && setLookup(sense.lemma)} title="Ver no dicionário">{sense.lemma}</strong>
              )}
              {sense.ipaUS && <span className="ipa">/{accent === 'US' ? sense.ipaUS : sense.ipaUK}/</span>}
              {canSpeak() && (
                <span className="inline-audio">
                  <button className="icon" onClick={() => speak(sense.lemma, accent, false, lemmaIpa(accent))} aria-label="Ouvir a palavra">🔊</button>
                  <button className="icon" onClick={() => speak(sense.lemma, accent, true, lemmaIpa(accent))} aria-label={`Ouvir a palavra ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
                </span>
              )}
              <FavoriteStar senseId={sense.id} />
            </div>
            <p className="word-hero-pt">{sense.translationPt ?? <span className="muted">sem tradução ainda (dá para adicionar no Diário)</span>}</p>
          </div>

          <div className="study-block">
            <span className="block-label">Na frase</span>
            {sentence}
            {example.pt && <p className="pt-line">{example.pt}</p>}
          </div>
          <div className="study-block">
            <span className="block-label">Significado</span>
            <p className="definition-after"><TappableText text={sense.definition} onWord={setLookup} />{definitionAudio}</p>
            {definitionPt}
          </div>

          <details className="more-word" open={moreOpen} onToggle={(e) => rememberMore((e.target as HTMLDetailsElement).open)}>
            <summary>➕ Mais sobre a palavra</summary>
            {sense.ipaUS && (
              <div className="ipa-row muted">
                <Flag country={accent === 'US' ? 'UK' : 'US'} />
                <span className="ipa">/{accent === 'US' ? sense.ipaUK : sense.ipaUS}/</span>
                {canSpeak() && (
                  <>
                    <button className="icon" onClick={() => speak(sense.lemma, accent === 'US' ? 'UK' : 'US', false, lemmaIpa(accent === 'US' ? 'UK' : 'US'))} aria-label="Ouvir a outra pronúncia">🔊</button>
                    <button className="icon" onClick={() => speak(sense.lemma, accent === 'US' ? 'UK' : 'US', true, lemmaIpa(accent === 'US' ? 'UK' : 'US'))} aria-label={`Ouvir a outra pronúncia ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
                  </>
                )}
              </div>
            )}
            {sense.note && <p className="muted">💬 {sense.note}</p>}
            {check === 'correct' && example.accepted?.length ? <p className="muted">Também valem: {[example.answer, ...example.accepted].filter((a) => a !== typed.trim()).join(', ')}.</p> : null}
            {sense.forms && <VerbFormsTable lemma={sense.lemma} forms={sense.forms} accent={accent} />}
            {(sense.synonyms.length > 0 || sense.antonym) && (
              <div className="word-related">
                {sense.synonyms.length > 0 && <p><span className="muted">Sinônimos:</span> <WordChips words={sense.synonyms} accent={accent} pos={sense.pos} /></p>}
                {sense.antonym && <p><span className="muted">Antônimo:</span> <WordChips words={[sense.antonym]} accent={accent} pos={sense.pos} /></p>}
              </div>
            )}
            <details className="more-word">
              <summary>🎙️ Treinar a pronúncia</summary>
              <VoiceRecorder senseId={sense.id} text={sense.lemma} accent={accent} />
            </details>
          </details>

          {shortcutConfirmed ? (
            <p className="muted">Confirmado! Essa palavra já está na sua bagagem e só volta daqui a alguns dias.</p>
          ) : (
            <ScoreSlider selfScore={selfScore} onChange={setSelfScore} score={score} />
          )}
          <div className="sticky-action study-foot">
            {updated && answeredAt && <LightChange after={updated} at={answeredAt} />}
            <button className="primary" onClick={next}>Continuar</button>
          </div>
        </>
      )}
    </div>
  )
}

/** The answer with the letters the learner missed highlighted. */
function LetterDiff({ typed, expected }: { typed: string; expected: string }) {
  return (
    <strong className="letter-diff">
      {letterDiff(typed, expected).map((l, i) => (l.missing ? <ins key={i}>{l.ch}</ins> : <span key={i}>{l.ch}</span>))}
    </strong>
  )
}

const MORE_KEY = 'wordtrip:more-word-open'

/** Whether the "➕ Mais" section starts open: the learner's last choice, closed by default. */
function moreStartsOpen(): boolean {
  try {
    return localStorage.getItem(MORE_KEY) === '1'
  } catch {
    return false
  }
}

function rememberMore(open: boolean) {
  try {
    localStorage.setItem(MORE_KEY, open ? '1' : '0')
  } catch {
    // Storage blocked: the section just starts closed next time.
  }
}

/**
 * The slider starts where the learner left it on the last right answer, so a run of easy words
 * needs only "Continuar". Wrong answers still start at 2 and don't change it.
 */
let lastSelfScore = 8

/** Self-rating in four taps; each button sets a score inside its band (penalties still apply). */
const RATING_BUTTONS = [
  { label: 'Errei', value: 2 },
  { label: 'Difícil', value: 5 },
  { label: 'Bom', value: 8 },
  { label: 'Fácil', value: 10 },
] as const

function ScoreSlider({ selfScore, onChange, score }: { selfScore: number; onChange: (n: number) => void; score: number }) {
  const chosen = BANDS.find((b) => selfScore >= b.min && selfScore <= b.max)!
  const final = BANDS.find((b) => score >= b.min && score <= b.max)!
  return (
    <div className="rating" role="group" aria-label="Quão fácil foi?">
      <span className="block-label">Quão fácil foi?</span>
      <div className="rating-buttons">
        {RATING_BUTTONS.map((r) => {
          const band = BANDS.find((b) => r.value >= b.min && r.value <= b.max)!
          return (
            <button key={r.label} aria-pressed={band === chosen} onClick={() => onChange(r.value)}>
              {r.label}
            </button>
          )
        })}
      </div>
      {final !== chosen && <p className="muted rating-note">Com os descontos (erro, dica ou tradução), a nota final fica {score} ({final.label}).</p>}
    </div>
  )
}

/** When the card comes back, with the dot of the color it will have. */
function LightChange({ after, at }: { after: StudyCard; at: Date }) {
  const back = timeUntil(after.fsrs.due, at)
  return (
    <p className="light-change">
      <span className="muted">Volta {back}</span>
      <LightBadge light={lightOf(after.fsrs)} compact />
    </p>
  )
}

/**
 * A mini-dialogue: the whole scene is one card. It starts with choices and moves to typing like
 * the words; it counts as right only when every line is right (typos allowed).
 */
function DialogueCard({ item, accent, soundEffects, onDone }: {
  item: QueueItem
  accent: Accent
  soundEffects: boolean
  onDone: (xp: number, updated: StudyCard) => void
}) {
  const { sense, card, isNew } = item
  const dialogue = sense.dialogue!
  const [results, setResults] = useState<TurnResult[] | null>(null)
  const [usedTranslation, setUsedTranslation] = useState(false)
  const [usedHint, setUsedHint] = useState(false)
  const [selfScore, setSelfScore] = useState(() => lastSelfScore)
  const [startedAt] = useState(() => Date.now())
  const [answeredAt, setAnsweredAt] = useState<Date | null>(null)

  const total = yourTurns(dialogue).length
  const right = results ? rightCount(results) : 0
  const correct = results !== null && right === total
  const typo = results?.some((r) => r.check === 'typo') ?? false
  const score = finalScore({ selfScore, correct, typo, usedTranslation, usedHint })
  const updated = useMemo(
    () => (answeredAt ? applyReview(card, toRating(score), score, correct, answeredAt) : null),
    [answeredAt, card, score, correct],
  )

  async function next() {
    if (!updated || !answeredAt) return
    if (correct) lastSelfScore = selfScore
    const gained = await saveAnswer(updated, {
      cardId: card.id, senseId: sense.id, at: answeredAt, mode: card.mode, selfScore, finalScore: score, correct, typo,
      usedTranslation, usedHint, knownShortcut: false, durationMs: Date.now() - startedAt,
    }, isNew)
    onDone(gained, updated)
  }

  return (
    <div className="card study">
      <div className="study-meta">
        <span className="badge">🎭 mini-diálogo</span>
        {isNew && <span className="badge badge-new">nova</span>}
        {card.mode === 'typing' && <span className="badge">⌨️ digitando</span>}
        <span className="study-meta-light"><LightBadge light={lightOf(card.fsrs)} compact /></span>
      </div>
      <p className="definition"><strong>{sense.lemma}</strong> · {dialogue.partner.icon} {dialogue.partner.name}</p>
      <DialoguePlayer dialogue={dialogue} typing={card.mode === 'typing'} helpers accent={accent} soundEffects={soundEffects}
        onHelp={(h) => (h === 'hint' ? setUsedHint(true) : setUsedTranslation(true))}
        onFinish={(all) => {
          setResults(all)
          setAnsweredAt(new Date())
          if (rightCount(all) < total) setSelfScore(2)
        }} />
      {results && (
        <div className="reveal">
          <p className={`verdict ${correct ? 'ok' : 'wrong'}`}>
            {correct ? `✔ Cena completa! ${right} de ${total} falas certas` : `✘ ${right} de ${total} falas certas`}
          </p>
          {canSpeak() && (
            <div className="audio-row">
              <button onClick={() => speakAll(dialogue.turns.map(filled), accent)}>🔊 Ouvir a conversa inteira</button>
            </div>
          )}
          <p className="muted">{correct ? 'A cena volta de tempos em tempos para você refazer.' : 'Revise as falas marcadas: a cena volta logo para você tentar de novo.'}{card.mode === 'choice' ? ' Depois de alguns acertos, as lacunas passam a ser digitadas.' : ''}</p>
          <ScoreSlider selfScore={selfScore} onChange={setSelfScore} score={score} />
          <div className="sticky-action">
            {updated && answeredAt && <LightChange after={updated} at={answeredAt} />}
            <button className="primary" onClick={next}>Continuar</button>
          </div>
        </div>
      )}
    </div>
  )
}

/** The IPA of the answer as written in the sentence (read → /red/ in the past), for the voice. */
function answerIpa(sense: Sense, answer: string, accent: Accent): string | undefined {
  if (answer.toLowerCase() === sense.lemma.toLowerCase()) return accent === 'US' ? sense.ipaUS : sense.ipaUK
  const slot = formSlot(sense.lemma, answer)
  return slot && slot !== 'plural' ? formIpa(sense.lemma, slot, accent) : undefined
}
