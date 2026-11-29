import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import DictationCard from '../components/DictationCard.tsx'
import { cities } from '../content/index.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { DICTATION_FROM_PHASE, DICTATION_ROUND, FREE_DICTATION_FROM_PHASE, type DictationItem } from '../dictation/dictation.ts'
import { dictationOpen, dictationsFor, freeDictationOpen, packBest } from '../dictation/store.ts'
import { dictationPacks, dictationPackSlug, masteredCount, packRound } from '../dictation/packs.ts'
import { ownsPack } from '../game/shop.ts'

// Free dictation practice (Prática livre): a round of sentences from the words already studied, or
// from a themed dictation pack bought at the shop (?pacote=airport). Free rounds open after the
// first boss (São Paulo) and follow the trip; packs and the daily session open at the end of A2.

export default function Dictation() {
  const dev = useDevMode()
  const [params] = useSearchParams()
  const pack = dictationPacks.find((p) => dictationPackSlug(p) === params.get('pacote'))
  const [mastered, setMastered] = useState<number | null>(null)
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
      const owned = pack ? ownsPack(pack.id, await db.purchases.toArray()) : true
      setOpen((await (pack ? dictationOpen() : freeDictationOpen()) && owned) || dev)
      if (pack) {
        const best = await packBest(pack.id)
        setMastered(masteredCount(pack, best))
        setItems(packRound(pack, best, DICTATION_ROUND))
      } else setItems(await dictationsFor(DICTATION_ROUND, new Set(), true))
      setIndex(0)
    })()
  }, [dev, round, pack])

  const city = cities.find((c) => c.phaseId === FREE_DICTATION_FROM_PHASE)
  const packCity = cities.find((c) => c.phaseId === DICTATION_FROM_PHASE)
  if (!open)
    return (
      <section className="screen">
        <h1>🎧 Ditado</h1>
        <div className="card">
          <p>{pack
            ? `Este pacote de ditado está na lojinha do posto. Ele abre quando você chegar a ${packCity?.name ?? ''}, no fim do trecho da América do Sul.`
            : <>O ditado abre quando você vencer o primeiro chefão e chegar a <strong>{city?.icon} {city?.name}</strong>. Ele começa com frases curtas do dia a dia e acompanha a viagem: as frases saem das palavras que você já estuda, a maioria das últimas cidades.</>}</p>
          {pack && <Link className="button" to="/loja">Ir para a lojinha</Link>}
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
          {pack && mastered !== null && <p>{pack.icon} {pack.name}: frases dominadas antes desta rodada: <strong>{mastered} de {pack.sentences.length}</strong> (90% das palavras certas ou mais).</p>}
          <p><strong>+{xp} km</strong> rodados 🚐</p>
          <button className="primary" onClick={() => setRound((r) => r + 1)}>Mais um ditado</button>
          <Link className="button" to={pack ? '/loja' : '/'}>{pack ? 'Voltar à lojinha' : 'Voltar ao início'}</Link>
        </div>
      </section>
    )
  return (
    <section className="screen">
      {pack && <p className="eyebrow">{pack.icon} Ditado · {pack.name}</p>}
      <div className="progress" aria-label={`Frase ${index + 1} de ${items.length}`}>
        <div style={{ width: `${(index / items.length) * 100}%` }} />
      </div>
      <DictationCard key={`${round}-${index}`} item={items[index]} accent={accent} soundEffects={soundEffects}
        onDone={(gained) => { setXp((x) => x + gained); setIndex((i) => i + 1) }} />
    </section>
  )
}

