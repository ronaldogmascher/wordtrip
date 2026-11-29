import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DictationCard from '../components/DictationCard.tsx'
import { cities } from '../content/index.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { DICTATION_ROUND, FREE_DICTATION_FROM_PHASE, type DictationItem } from '../dictation/dictation.ts'
import { dictationsFor } from '../dictation/store.ts'
import { unlockedPhaseIds } from '../game/progress.ts'

// Free dictation practice (Prática livre): a round of sentences from the words already studied.
// It opens after the first boss (São Paulo) and follows the trip; the daily session adds dictations from the end of A2.

export default function Dictation() {
  const dev = useDevMode()
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [open, setOpen] = useState(true)
  const [index, setIndex] = useState(0)
  const [xp, setXp] = useState(0)
  const [round, setRound] = useState(0)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)

  useEffect(() => {
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
    void (async () => {
      const unlocked = unlockedPhaseIds(cities, await db.bossAttempts.toArray()).has(FREE_DICTATION_FROM_PHASE)
      setOpen(unlocked || dev)
      setItems(await dictationsFor(DICTATION_ROUND, new Set(), true))
      setIndex(0)
    })()
  }, [dev, round])

  const city = cities.find((c) => c.phaseId === FREE_DICTATION_FROM_PHASE)
  if (!open)
    return (
      <section className="screen">
        <h1>🎧 Ditado</h1>
        <div className="card">
          <p>O ditado abre quando você vencer o primeiro chefão e chegar a <strong>{city?.icon} {city?.name}</strong>. Ele começa com frases curtas do dia a dia e acompanha a viagem: as frases saem das palavras que você já estuda, a maioria das últimas cidades.</p>
          <Link className="button primary" to="/">Voltar ao início</Link>
        </div>
      </section>
    )
  if (items === null) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  if (items.length === 0)
    return (
      <section className="screen">
        <h1>🎧 Ditado</h1>
        <div className="card">
          <p>O ditado usa frases das palavras que você já está revisando (as amarelas e verdes). Estude mais um pouco e volte aqui.</p>
          <Link className="button primary" to="/">Voltar ao início</Link>
        </div>
      </section>
    )
  if (index >= items.length)
    return (
      <section className="screen">
        <h1>Ditado concluído! 🎧</h1>
        <div className="card">
          <p><strong>{items.length}</strong> frases escritas</p>
          <p><strong>+{xp} km</strong> rodados 🚐</p>
          <button className="primary" onClick={() => setRound((r) => r + 1)}>Mais um ditado</button>
          <Link className="button" to="/">Voltar ao início</Link>
        </div>
      </section>
    )
  return (
    <section className="screen">
      <div className="progress" aria-label={`Frase ${index + 1} de ${items.length}`}>
        <div style={{ width: `${(index / items.length) * 100}%` }} />
      </div>
      <DictationCard key={`${round}-${index}`} item={items[index]} accent={accent} soundEffects={soundEffects}
        onDone={(gained) => { setXp((x) => x + gained); setIndex((i) => i + 1) }} />
    </section>
  )
}

