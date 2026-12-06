import { Fragment, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import HowItWorks from '../components/HowItWorks.tsx'
import TrafficLight from '../components/TrafficLight.tsx'
import { LEGS } from '../content/legs.ts'
import { MANUAL, manualEntries, SUMMARY_ID, topicId, type ManualTopic } from '../manual/topics.ts'
import { MIN_QUERY_LENGTH, searchManual } from '../manual/search.ts'

// The instruction manual: groups of short topics, all closed on arrival, with a search on top
// that lists every topic holding the typed words and opens the one you tap.

export default function Manual() {
  const entries = useMemo(() => manualEntries(), [])
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<Set<string>>(new Set())
  const hits = searchManual(entries, query)

  const toggle = (id: string, isOpen: boolean) => setOpen((prev) => {
    if (prev.has(id) === isOpen) return prev
    const next = new Set(prev)
    if (isOpen) next.add(id)
    else next.delete(id)
    return next
  })

  const go = (id: string) => {
    const group = MANUAL.find((g) => id.startsWith(`${g.id}-`))
    setOpen((prev) => new Set([...prev, id, ...(group ? [group.id] : [])]))
    // Scroll once the opened topic is on the screen.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const section = (id: string, title: string, body: ReactNode, className?: string) => (
    <details key={id} id={id} className={className} open={open.has(id)} onToggle={(e) => toggle(id, e.currentTarget.open)}>
      <summary>{title}</summary>
      {body}
    </details>
  )

  return (
    <section className="screen">
      <h1>📘 Como funciona o WordTrip</h1>
      <div className="card manual-search search">
        <p className="muted">Toque num assunto para abrir, ou busque uma palavra.</p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar no manual (ex.: chefão)"
          aria-label="Buscar no manual"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {query.trim().length >= MIN_QUERY_LENGTH && (
          hits.length === 0
            ? <p className="muted">Nada encontrado. Tente outra palavra.</p>
            : (
              <ul className="manual-hits">
                {hits.map((hit) => (
                  <li key={hit.id}>
                    <button type="button" className="link" onClick={() => go(hit.id)}>{hit.path.join(' › ')}</button>
                    <p className="muted">{hit.snippet}</p>
                  </li>
                ))}
              </ul>
            )
        )}
      </div>
      <div className="card manual">
        {section(SUMMARY_ID, '📌 Em resumo', <HowItWorks />)}
        {MANUAL.map((group) => section(group.id, group.title, (
          <div className="manual-group">
            {group.topics.map((topic) => section(topicId(group, topic), topic.title, <TopicBody topic={topic} />))}
          </div>
        )))}
      </div>
      <div className="row">
        <Link className="button" to="/dicas">🧭 Como estudar melhor</Link>
        <Link className="button" to="/">Voltar ao início</Link>
      </div>
    </section>
  )
}

/** Turns the **bold** marks of a bullet into <strong>. */
function Rich({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))
}

function TopicBody({ topic }: { topic: ManualTopic }) {
  return (
    <>
      {topic.intro && <p><Rich text={topic.intro} /></p>}
      {topic.widget === 'trafficLight' && <TrafficLight />}
      {topic.widget === 'legs' && (
        <ol className="legs">
          {LEGS.map((leg, i) => (
            <li key={leg.cefr}>
              <strong>{leg.cefr} · {leg.name}</strong> <span className="muted">· {i === 0 ? `cerca de ${leg.words.toLocaleString('pt-BR')} palavras` : `cerca de ${(leg.words - LEGS[i - 1].words).toLocaleString('pt-BR')} palavras a mais | ${leg.words.toLocaleString('pt-BR')} no total`}</span>
              <p className="muted">{leg.places}</p>
            </li>
          ))}
        </ol>
      )}
      {topic.table && (
        <table className="manual-table">
          <thead><tr>{topic.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{topic.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      )}
      {topic.bullets.length > 0 && (
        <ul>{topic.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}</ul>
      )}
      {topic.outro && <p><Rich text={topic.outro} /></p>}
    </>
  )
}
