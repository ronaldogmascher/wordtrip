import Recommend from '../components/Recommend.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StackedBar from '../components/StackedBar.tsx'
import { packs, phases } from '../content/index.ts'
import { LEGS } from '../content/legs.ts'
import { db } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { routeProgress, totalKm } from '../game/progress.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { routeCities } from '../game/route.ts'
import { COMING_SOON, fmt, fuelBonus, fuelLeft, ownsPack, packProgress, packSlug, SHELVES, shelfKm, shelfOnTime, SPARE_TIRE, sparesLeft } from '../game/shop.ts'
import { buyDictationPack, buyPack, buySpareTire, type BuyResult } from '../shop/store.ts'
import { DICTATION_PACK_PRICE, dictationPacks, dictationPackSlug } from '../dictation/packs.ts'
import { dictationOpen } from '../dictation/store.ts'

// "Parada no posto": the convenience store of the gas station, where ⛽ buys themed word packs
// (outside the route, which is always free) and spare tires that protect the streak.

export default function Shop() {
  const navigate = useNavigate()
  const dev = useDevMode()
  const [message, setMessage] = useState<string | null>(null)
  const data = useLiveQuery(async () => {
    const [days, purchases, cards, bosses, profile, lessons] = await Promise.all([
      db.days.toArray(), db.purchases.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.schoolLessons.toArray(),
    ])
    const current = routeProgress(routeCities(profile?.homeCity), phases, cards, bosses).find((p) => p.status === 'current')
    return { fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, bosses, lessons)), km: totalKm(days, bonusKm(bosses)), purchases, cards, leg: current?.city.cefr ?? 'B2', dictation: await dictationOpen() }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { fuel, km, purchases, cards, leg } = data
  const spares = sparesLeft(purchases)

  const explain = (result: BuyResult) =>
    result === 'no-fuel' ? 'Combustível insuficiente.' : result === 'full' ? `Você já tem ${SPARE_TIRE.max} estepes.` : result === 'owned' ? 'Você já tem este pacote.' : null

  return (
    <section className="screen">
      <p className="eyebrow">⛽ Parada no posto</p>
      <h1>🏪 Lojinha do posto</h1>
      <p>Toda parada para abastecer tem uma lojinha de conveniência. Aqui o combustível que você ganha rodando vira pacotes de palavras de temas que ficam fora da rota, e estepes para não perder a sequência. A rota em si é sempre de graça, e dicas e tradução nunca custam ⛽.</p>

      <div className="card shop-balance">
        <span className="shop-balance-number">⛽ {fmt(fuel)}</span>
        <span className="muted">de combustível para gastar. Cada km rodado vira 1 ⛽.</span>
      </div>

      {message && <p className="shop-message" role="status">{message}</p>}

      <div className="card shop-item">
        <h2>{SPARE_TIRE.icon} {SPARE_TIRE.name}</h2>
        <p>Imprevisto na estrada? O estepe cobre um dia sem estudo e a sua sequência de dias continua. Ele entra sozinho: no dia seguinte à falha, o app troca o pneu para você.</p>
        <p className="muted">Você tem {spares} de {SPARE_TIRE.max} estepes. {fmt(SPARE_TIRE.price)} ⛽ cada.</p>
        {spares < SPARE_TIRE.max && (
          <BuyButton label={`Comprar estepe · ${fmt(SPARE_TIRE.price)} ⛽`} price={SPARE_TIRE.price} fuel={fuel} free={dev}
            onBuy={async () => {
              const result = await buySpareTire(dev)
              setMessage(result === 'ok' ? '🛞 Estepe guardado no motorhome!' : explain(result))
            }} />
        )}
      </div>

      {SHELVES.map((shelf, index) => {
        const early = !dev && !shelfOnTime(shelf.shelf, leg, km)
        const onShelf = packs.filter((p) => p.shelf === shelf.shelf).sort((a, b) => a.name.localeCompare(b.name, 'pt'))
        const legInfo = LEGS.find((l) => l.cefr === shelf.opensAt)
        return (
          <details key={shelf.shelf} className="card shelf" open={index === 0}>
            <summary><h2>Prateleira {index + 1} · {shelf.icon} {shelf.name} <span className="muted">· {fmt(shelf.price)} ⛽ cada</span></h2></summary>
            {early && <Recommend when={`chegar ao trecho ${shelf.opensAt}${legInfo ? ` (${legInfo.name})` : ''} ou ter ${fmt(shelfKm(shelf.shelf))} km`} why="As palavras destes pacotes são de um nível mais avançado." />}
            {onShelf.length > 0 && (
              <ul className="packs">
                {onShelf.map((pack) => {
                  const owned = ownsPack(pack.id, purchases)
                  const progress = packProgress(pack, cards)
                  return (
                    <li key={pack.id} className="pack">
                      <p className="pack-title"><span className="pack-icon" aria-hidden="true">{pack.icon}</span> <strong>{pack.name}</strong> <span className="muted">· {pack.senses.length} palavras</span></p>
                      <p>{pack.about}</p>
                      {owned ? (
                        <>
                          <StackedBar counts={progress.counts} total={progress.total} />
                          <Link className="button primary" to={`/loja/${packSlug(pack)}`}>🏪 Abrir o pacote <span className="on-primary-muted">· {progress.studied} de {progress.total}</span></Link>
                        </>
                      ) : (
                        <div className="pack-actions">
                          <BuyButton label={`Comprar · ${fmt(shelf.price)} ⛽`} price={shelf.price} fuel={fuel} free={dev}
                            onBuy={async () => {
                              const result = await buyPack(pack, dev)
                              if (result === 'ok') navigate(`/loja/${packSlug(pack)}`)
                              else setMessage(explain(result))
                            }} />
                          <Link className="button" to={`/loja/${packSlug(pack)}`}>Ver as palavras</Link>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            {COMING_SOON[shelf.shelf].length > 0 && <p className="muted">Em breve: {[...COMING_SOON[shelf.shelf]].sort((a, b) => a.localeCompare(b, 'pt')).join(', ')}.</p>}
          </details>
        )
      })}

      <details className="card shelf">
        <summary><h2>🎧 Ditados temáticos <span className="muted">· {fmt(DICTATION_PACK_PRICE)} ⛽ cada</span></h2></summary>
        <p>Vinte frases de uma situação da viagem, lidas em voz alta para você escrever. Cada rodada traz 10 frases, começando pelas que você ainda não domina.</p>
        {(
          <ul className="packs">
            {[...dictationPacks].sort((a, b) => a.name.localeCompare(b.name, 'pt')).map((pack) => {
              const owned = ownsPack(pack.id, purchases)
              const link = `/ditado?pacote=${dictationPackSlug(pack)}`
              return (
                <li key={pack.id} className="pack">
                  <p className="pack-title"><span className="pack-icon" aria-hidden="true">{pack.icon}</span> <strong>{pack.name}</strong> <span className="muted">· {pack.sentences.length} frases</span></p>
                  <p>{pack.about}</p>
                  {owned ? (
                    <Link className="button primary" to={link}>🎧 Fazer o ditado</Link>
                  ) : (
                    <BuyButton label={`Comprar · ${fmt(DICTATION_PACK_PRICE)} ⛽`} price={DICTATION_PACK_PRICE} fuel={fuel} free={dev}
                      onBuy={async () => {
                        const result = await buyDictationPack(pack, dev)
                        if (result === 'ok') navigate(link)
                        else setMessage(explain(result))
                      }} />
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </details>
    </section>
  )
}

/** Buy button with a confirmation step; when there is not enough ⛽ it says how much is missing. */
export function BuyButton({ label, price, fuel, onBuy, free = false }: { label: string; price: number; fuel: number; onBuy: () => Promise<void>; free?: boolean }) {
  const [confirming, setConfirming] = useState(false)
  if (free) return <button className="primary" onClick={() => void onBuy()}>🛠️ Pegar grátis (modo desenvolvedor)</button>
  if (fuel < price) return <span className="button disabled" aria-disabled="true">{label} · faltam {fmt(price - fuel)} ⛽</span>
  if (!confirming) return <button className="primary" onClick={() => setConfirming(true)}>{label}</button>
  return (
    <div className="buy-confirm">
      <p>Gastar <strong>{fmt(price)} ⛽</strong>? Vão sobrar {fmt(fuel - price)} ⛽.</p>
      <div className="row">
        <button className="primary" onClick={() => { setConfirming(false); void onBuy() }}>Sim, comprar</button>
        <button onClick={() => setConfirming(false)}>Cancelar</button>
      </div>
    </div>
  )
}
