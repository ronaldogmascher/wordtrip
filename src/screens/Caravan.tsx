import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../db/db.ts'
import { caravanInvite, challengeOf, challengeProgress } from '../duel/caravan.ts'
import { outcomeOf } from '../duel/duel.ts'
import { fmt } from '../game/shop.ts'
import { APP_URL } from '../share/cards.ts'

// Caravana: studying with friends. The invite for a WhatsApp group, the weekly challenge (the same
// for everyone) and duels by link. Everything works offline: what travels is the link and the pictures.

export default function Caravan() {
  const [note, setNote] = useState('')
  const data = useLiveQuery(async () => {
    const [days, duels, profile] = await Promise.all([db.days.toArray(), db.duels.orderBy('at').reverse().toArray(), db.profile.get('me')])
    const now = new Date()
    const challenge = challengeOf(now)
    return { challenge, progress: challengeProgress(challenge, days, now), duels, name: profile?.name }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { challenge, progress, duels, name } = data
  const invite = caravanInvite(APP_URL, name)
  const done = progress >= challenge.goal

  const shareInvite = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ text: invite })
        return
      }
    } catch {
      return // the learner closed the share sheet
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(invite)}`, '_blank', 'noopener')
    setNote('Abrimos o WhatsApp com a mensagem pronta.')
  }

  return (
    <section className="screen">
      <p className="eyebrow">🚐 Caravana</p>
      <h1>Viajar junto é melhor</h1>
      <p>Chame os amigos que também estão aprendendo inglês para uma caravana: um grupo no WhatsApp onde cada um posta o seu progresso, cumpre o desafio da semana e manda duelos por link.</p>

      <div className="card">
        <h2>🏁 Desafio da semana</h2>
        <p><strong>{challenge.text}</strong></p>
        <div className="progress" aria-hidden="true"><div style={{ width: `${Math.min(100, Math.round((progress / challenge.goal) * 100))}%` }} /></div>
        <p className="muted">{done ? '✔ Desafio cumprido! Poste o resumo da semana no grupo.' : `Agora: ${fmt(progress)} de ${fmt(challenge.goal)}. O desafio vale de segunda a domingo e é o mesmo para todo mundo.`}</p>
        <Link className="button" to="/painel">📤 Resumo da semana (no Dashboard)</Link>
      </div>

      <div className="card">
        <h2>⚔️ Duelo por link</h2>
        <p>Responda a 10 perguntas e mande o link com o seu placar. Quem abrir responde às mesmas perguntas e devolve o resultado.</p>
        <Link className="button primary" to="/duelo/novo">Desafiar um amigo</Link>
        {duels.length > 0 && (
          <>
            <h3>Seus duelos</h3>
            <ul className="duel-history">
              {duels.slice(0, 10).map((d) => (
                <li key={d.id}>
                  {d.role === 'sent' ? (
                    <span>📤 Desafio enviado · você fez <strong>{d.mine} de {d.total}</strong></span>
                  ) : (
                    <span>{{ win: '🏆', loss: '⚔️', tie: '🤝' }[outcomeOf(d.mine, d.theirs ?? 0)]} Você <strong>{d.mine} × {d.theirs}</strong> {d.opponent}</span>
                  )}
                  <span className="muted">{d.at.toLocaleDateString('pt-BR')}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="card">
        <h2>📣 Monte sua caravana</h2>
        <p>Uma mensagem pronta para criar o grupo, com o link do app e as regras da caravana:</p>
        <pre className="invite-preview">{invite}</pre>
        <button className="primary" onClick={() => void shareInvite()}>📤 Enviar o convite</button>
        {note && <p className="muted">{note}</p>}
      </div>
    </section>
  )
}
