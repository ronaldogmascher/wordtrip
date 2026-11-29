import { useLiveQuery } from 'dexie-react-hooks'
import { useActiveTime } from '../study/activeTime.ts'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { playCorrect, playWrong } from '../audio/effects.ts'
import Flag from '../components/Flag.tsx'
import ShareButton from '../components/ShareButton.tsx'
import { getSense, phases } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db, getSettings } from '../db/db.ts'
import { decodeDuel, duelLink, makeDuelQuestions, newDuelId, outcomeOf, type Duel, type DuelQuestion } from '../duel/duel.ts'
import { APP_URL, duelInviteCard, duelResultCard } from '../share/cards.ts'
import { clearPendingDuel } from '../duel/pending.ts'

// Duelo por link. Without `d`: the learner answers 10 questions and sends the link with the score.
// With `d` (a link from a friend): the same questions, then the score card to send back.
// Duels never touch the review schedule and give no km: they are just for fun.

interface Playable { question: DuelQuestion; sense: Sense }

const playable = (questions: DuelQuestion[]): Playable[] =>
  questions.flatMap((question) => {
    const sense = getSense(question.senseId)
    return sense?.examples[question.example] ? [{ question, sense }] : []
  })

export default function DuelScreen() {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const [params] = useSearchParams()
  const code = params.get('d')
  if (code) clearPendingDuel()
  return code ? <ReceivedDuel key={code} code={code} /> : <NewDuel />
}

function NewDuel() {
  const [questions, setQuestions] = useState<DuelQuestion[] | null>(null)
  const [sent, setSent] = useState<Duel | null>(null)
  const data = useLiveQuery(async () => {
    const [cards, profile] = await Promise.all([db.cards.toArray(), db.profile.get('me')])
    return { studied: new Set(cards.map((c) => c.senseId)), name: profile?.name ?? 'Viajante' }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>

  if (sent) return <SendDuel duel={sent} />

  if (questions) {
    return (
      <DuelRun title="Seu desafio" items={playable(questions)} onDone={async (score) => {
        const duel: Duel = { id: newDuelId(), from: data.name, score, questions }
        await db.duels.add({ duelId: duel.id, role: 'sent', mine: score, total: questions.length, at: new Date() })
        setSent(duel)
      }} />
    )
  }

  const ready = makeDuelQuestions(data.studied, phases)
  return (
    <section className="screen">
      <p className="eyebrow">🚐 Caravana</p>
      <h1>⚔️ Desafiar um amigo</h1>
      <div className="card">
        {ready ? (
          <>
            <p>Você responde a 10 perguntas com palavras que já estudou na viagem. Depois o app cria um link com essas mesmas perguntas e o seu placar, para mandar no WhatsApp. Quem abrir o link no WordTrip responde às mesmas perguntas e vê quem ganhou.</p>
            <p className="muted">Duelo é só diversão: não mexe nas suas revisões e não dá km.</p>
            <button className="primary" onClick={() => setQuestions(makeDuelQuestions(data.studied, phases))}>Começar o desafio</button>
          </>
        ) : (
          <p>Para desafiar alguém, estude pelo menos 10 palavras da rota. Depois volte aqui!</p>
        )}
        <Link className="button" to="/caravana">Voltar à caravana</Link>
      </div>
    </section>
  )
}

function SendDuel({ duel }: { duel: Duel }) {
  const link = duelLink(APP_URL, duel)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <section className="screen">
      <h1>⚔️ Desafio pronto!</h1>
      <div className="card">
        <p>Você acertou <strong>{duel.score} de {duel.questions.length}</strong>. Agora mande o desafio para um amigo ou para o grupo da caravana: quem abrir o link responde às mesmas perguntas.</p>
        <div className="row share-row">
          <ShareButton card={duelInviteCard(duel.from, duel.score, duel.questions.length, link)} label="📤 Enviar o desafio" />
          <button onClick={() => void copy()}>{copied ? '✔ Link copiado' : '🔗 Copiar o link'}</button>
        </div>
        <Link className="button" to="/caravana">Voltar à caravana</Link>
      </div>
    </section>
  )
}

function ReceivedDuel({ code }: { code: string }) {
  const duel = decodeDuel(code)
  const [playing, setPlaying] = useState(false)
  const data = useLiveQuery(async () => {
    const [profile, records] = await Promise.all([db.profile.get('me'), duel ? db.duels.where('duelId').equals(duel.id).toArray() : []])
    return { name: profile?.name ?? 'Você', records }
  }, [code])

  if (!duel) {
    return (
      <section className="screen">
        <h1>⚔️ Duelo</h1>
        <div className="card">
          <p>Este link de duelo não funcionou. Peça para o seu amigo mandar de novo.</p>
          <Link className="button" to="/caravana">Ir para a caravana</Link>
        </div>
      </section>
    )
  }
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const items = playable(duel.questions)
  const own = data.records.find((r) => r.role === 'sent')
  const answered = data.records.find((r) => r.role === 'received')

  if (answered) {
    const outcome = outcomeOf(answered.mine, duel.score)
    return (
      <section className="screen">
        <p className="eyebrow">⚔️ Duelo</p>
        <h1>{outcome === 'win' ? '🏆 Você venceu!' : outcome === 'loss' ? `💥 ${duel.from} venceu` : '🤝 Empate!'}</h1>
        <div className="card duel-score">
          <p className="duel-scoreline"><span>{data.name} <strong>{answered.mine}</strong></span> × <span><strong>{duel.score}</strong> {duel.from}</span></p>
          <p className="muted">Mande o placar de volta e chame para a revanche.</p>
          <div className="row share-row">
            <ShareButton card={duelResultCard(data.name, answered.mine, duel.from, duel.score)} label="📤 Enviar o placar" />
            <Link className="button primary" to="/duelo/novo">⚔️ Revanche</Link>
          </div>
          <Link className="button" to="/caravana">Ir para a caravana</Link>
        </div>
      </section>
    )
  }

  if (playing) {
    return (
      <DuelRun title={`Duelo com ${duel.from}`} items={items} onDone={async (score) => {
        await db.duels.add({ duelId: duel.id, role: 'received', opponent: duel.from, mine: score, theirs: duel.score, total: items.length, at: new Date() })
        setPlaying(false)
      }} />
    )
  }

  return (
    <section className="screen">
      <p className="eyebrow">⚔️ Duelo</p>
      <h1>{duel.from} te desafiou!</h1>
      <div className="card">
        {own ? (
          <p>Este é o seu próprio desafio. Mande o link para um amigo responder!</p>
        ) : items.length === 0 ? (
          <p>As perguntas deste duelo não estão na sua versão do app. Atualize o WordTrip e abra o link de novo.</p>
        ) : (
          <>
            <p>{duel.from} acertou <strong>{duel.score} de {duel.questions.length}</strong>. Agora é a sua vez: as mesmas {items.length} perguntas, com 4 opções cada.</p>
            <p className="muted">Duelo é só diversão: não mexe nas suas revisões e não dá km.</p>
            <button className="primary" onClick={() => setPlaying(true)}>Aceitar o desafio</button>
          </>
        )}
        <Link className="button" to="/caravana">Ir para a caravana</Link>
      </div>
    </section>
  )
}

function DuelRun({ title, items, onDone }: { title: string; items: Playable[]; onDone: (score: number) => Promise<void> }) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const item = items[index]
  if (!item) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
  const example = item.sense.examples[item.question.example]
  const [before, after] = example.text.split('____')
  const right = picked === example.answer

  const pick = async (option: string) => {
    setPicked(option)
    if (option === example.answer) setScore((s) => s + 1)
    if ((await getSettings()).soundEffects) (option === example.answer ? playCorrect : playWrong)()
  }
  const next = () => {
    if (index + 1 >= items.length) void onDone(score)
    else {
      setIndex(index + 1)
      setPicked(null)
    }
  }

  return (
    <section className="screen">
      <p className="eyebrow">⚔️ {title}</p>
      <p className="muted">Pergunta {index + 1} de {items.length} · {score} acertos</p>
      <div className="card study">
        <p className="definition">{item.sense.definition}</p>
        <p className="sentence">
          {before}
          <span className={`gap ${picked ? (right ? 'gap-ok' : 'gap-wrong') : ''}`}>{picked ? example.answer : '____'}</span>
          {after}
        </p>
        <div className="choices">
          {item.question.options.map((o) => (
            <button key={o} disabled={picked !== null}
              className={`choice ${picked && o === example.answer ? 'choice-right' : ''} ${picked === o && !right ? 'choice-wrong' : ''}`}
              onClick={() => void pick(o)}>{o}</button>
          ))}
        </div>
        {picked && (
          <div className="reveal">
            <p className={`verdict ${right ? 'ok' : 'wrong'}`}>{right ? '✔ Correto!' : `✘ A resposta era "${example.answer}"`}</p>
            <p><Flag country="BR" /> <strong>{item.sense.translationPt}</strong> · <span className="muted">{example.pt}</span></p>
            <div className="sticky-action">
              <button className="primary" onClick={next}>{index + 1 >= items.length ? 'Ver resultado' : 'Continuar'}</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
