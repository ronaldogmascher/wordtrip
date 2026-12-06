import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { InfoIcon } from '../components/Info.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize } from '../components/roundSize.ts'
import { LEGS } from '../content/legs.ts'
import { TOPICS, type Cefr, type Topic } from '../content/types.ts'
import { db } from '../db/db.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { matchesFilters, ROUND_DEFAULT, ROUND_MAX, roundQuery, routeCandidates, type RoundCandidate, type RoundFilters } from '../study/customRound.ts'
import { LIGHTS } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// 🔁 Revisões (Autoescola): the traveler builds a round from the route cards already answered,
// with three filters (level, traffic light, theme), the size and "weakest first". The cards are
// drawn when the round starts, so the same filters never bring the same order twice.

const LIGHT_ORDER: Light[] = ['discovering', 'learning', 'learned']

/** A filter card: folds open on its title, with an on/off switch beside it. */
function FilterFold({ title, on, summary, onToggle, children }: { title: string; on: boolean; summary: string; onToggle: (on: boolean) => void; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card filter-fold">
      <div className="filter-head">
        <button className="filter-title" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <h2>{title} <span className="muted">· {summary}</span></h2>
          <span className="muted" aria-hidden="true">{open ? '▴' : '▾'}</span>
        </button>
        <label className="filter-switch">
          <input type="checkbox" role="switch" checked={on} aria-label={`Filtro de ${title.toLowerCase()}`}
            onChange={(e) => { onToggle(e.target.checked); if (e.target.checked) setOpen(true) }} />
        </label>
      </div>
      {open && (
        <div className={on ? '' : 'filter-off'}>
          {!on && <p className="muted">Desligado: vale tudo. Ligue a chave para escolher.</p>}
          {children}
        </div>
      )}
    </div>
  )
}

function toggled<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}

export default function Reviews() {
  const navigate = useNavigate()
  const cards = useLiveQuery(() => db.cards.toArray())
  const candidates = useMemo<RoundCandidate[]>(() => (cards ? routeCandidates(cards) : []), [cards])
  const [on, setOn] = useState({ levels: false, lights: false, topics: false })
  const [picked, setPicked] = useState<RoundFilters>({ levels: [], lights: [], topics: [] })
  const [size, setSize] = useState(ROUND_DEFAULT)
  const [weakestFirst, setWeakestFirst] = useState(false)

  // A filter that is off (or on with nothing chosen) lets everything pass.
  const filters: RoundFilters = {
    levels: on.levels ? picked.levels : [],
    lights: on.lights ? picked.lights : [],
    topics: on.topics ? picked.topics : [],
  }
  const count = (f: RoundFilters) => candidates.filter((c) => matchesFilters(c, f)).length
  const available = count(filters)
  const max = Math.min(available, ROUND_MAX)

  if (!cards) return <section className="screen"><p className="muted">Carregando…</p></section>

  const levels = LEGS.filter((l) => candidates.some((c) => c.cefr === l.cefr))
  const topics = TOPICS.filter((t) => candidates.some((c) => c.sense.topics.includes(t))).sort((a, b) => TOPIC_PT[a].localeCompare(TOPIC_PT[b]))
  const summary = (key: keyof RoundFilters, labels: string[]) => (!on[key] ? 'todos' : labels.length ? labels.join(', ') : 'escolha abaixo')

  const chip = (key: keyof RoundFilters, value: Cefr | Light | Topic, label: string) => (
    <button key={value} className="chip" disabled={!on[key]} aria-pressed={on[key] && (picked[key] as string[]).includes(value)}
      onClick={() => setPicked((p) => ({ ...p, [key]: toggled(p[key] as string[], value) }))}>
      {label} <small className="muted">{count({ ...filters, [key]: [value] })}</small>
    </button>
  )

  return (
    <section className="screen">
      <p className="eyebrow">🚗 Autoescola</p>
      <h1>🔁 Revisões <InfoIcon>Monte um treino com os cards da rota que você já respondeu. Cada filtro tem uma chave: desligado, vale tudo. Os cards são sorteados na hora de começar, então a ordem nunca se repete. As respostas valem como revisão: mexem no semáforo e na próxima data de cada card.</InfoIcon></h1>
      <p className="muted">Treino sob medida com as palavras da rota que você já viu.</p>

      <FilterFold title="Nível" on={on.levels} onToggle={(v) => setOn({ ...on, levels: v })}
        summary={summary('levels', picked.levels)}>
        <div className="chips">{levels.map((l) => chip('levels', l.cefr, `${l.cefr} · ${l.name}`))}</div>
      </FilterFold>

      <FilterFold title="Semáforo" on={on.lights} onToggle={(v) => setOn({ ...on, lights: v })}
        summary={summary('lights', LIGHT_ORDER.filter((l) => picked.lights.includes(l)).map((l) => LIGHTS[l].icon))}>
        <div className="chips">{LIGHT_ORDER.map((l) => chip('lights', l, `${LIGHTS[l].icon} ${LIGHTS[l].label}`))}</div>
      </FilterFold>

      <FilterFold title="Tema" on={on.topics} onToggle={(v) => setOn({ ...on, topics: v })}
        summary={summary('topics', picked.topics.map((t) => TOPIC_PT[t]))}>
        <div className="chips">{topics.map((t) => chip('topics', t, TOPIC_PT[t]))}</div>
      </FilterFold>

      <div className="card settings-group">
        <p><strong>{available}</strong> {available === 1 ? 'card' : 'cards'} com esses filtros.</p>
        {available > 0 && <RoundSize value={size} max={max} unit="cards" onChange={setSize} />}
        <label className="toggle">
          <input type="checkbox" checked={weakestFirst} onChange={(e) => setWeakestFirst(e.target.checked)} />
          🎯 Priorizar os mais fracos
        </label>
        <p className="muted">{weakestFirst
          ? 'Entre os filtrados, entram os cards com mais risco de esquecer agora (vistos poucas vezes, errados ou parados há tempo), em ordem embaralhada.'
          : 'Sorteio puro entre os filtrados, numa ordem nova a cada vez.'}</p>
        <button className="button primary" disabled={available === 0}
          onClick={() => navigate(`/estudar?${roundQuery(filters, clampSize(size, max), weakestFirst)}`)}>
          {available ? `Começar (${clampSize(size, max)} cards)` : 'Nenhum card com esses filtros'}
        </button>
      </div>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}
