import ShareButton from '../components/ShareButton.tsx'
import { kmToReach } from '../game/km.ts'
import { achievementCard } from '../share/cards.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { trailBadges } from '../game/trailBosses.ts'
import { rivalBadges } from '../workshop/rival.ts'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import MonthGroups from '../components/MonthGroups.tsx'
import Postcard from '../components/Postcard.tsx'
import { cities, packs, phases } from '../content/index.ts'
import { packBossId, packSlug } from '../game/shop.ts'
import { db, type BossAttempt, type Reward } from '../db/db.ts'
import { bestPct } from '../game/testStats.ts'
import { nextTryAt, upgradesEarned } from '../game/boss.ts'
import { cityPreview } from '../game/preview.ts'
import { BOSS_READY_SHARE, routeProgress, type CityProgress } from '../game/progress.ts'
import { LIGHTS } from '../study/lights.ts'
import { timeUntil } from '../study/when.ts'
import { characterIcon, petIcon } from '../game/traveler.ts'
import { routeCities } from '../game/route.ts'
import { EXAM_ID, hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE } from '../school/levels.ts'
import { useDevMode } from '../dev.ts'
import { LEGS } from '../content/legs.ts'
import { countryOf } from '../content/countries.ts'
import Flag from '../components/Flag.tsx'
import { STORIES } from '../content/en/stories.ts'

// The journey map: a trail (not geographic) from the traveler's home city to New York, in four legs.
// Every leg folds; the current one starts open.
// Each city has its own icon: shown once reached (the current one pulses), locked cities show a padlock.

const useMapData = () => useLiveQuery(async () => {
    const [cards, bosses, profile, rewards, lessons] = await Promise.all([db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.rewards.toArray(), db.schoolLessons.toArray()])
    const route = routeCities(profile?.homeCity)
    return { route, progress: routeProgress(route, phases, cards, bosses, profile?.level), bosses, profile, rewards, badges: [...trailBadges(lessons), ...rivalBadges(lessons)], now: new Date() }
  })

export default function JourneyMap() {
  const data = useMapData()

  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  return <MapBody data={data} />
}

/** Opening the map scrolls to the current city, once, wherever the trip is. */
function useScrollToCurrent() {
  const done = useRef(false)
  useEffect(() => {
    if (done.current) return
    done.current = true
    document.getElementById('current-city')?.scrollIntoView({ block: 'center' })
  }, [])
}

function MapBody({ data }: { data: NonNullable<ReturnType<typeof useMapData>> }) {
  useScrollToCurrent()
  const { route, progress, bosses, profile, rewards, badges, now } = data
  const locked = Boolean(profile?.level && NEEDS_LICENSE.includes(profile.level) && !hasLicense(bosses))
  const license = bosses.find((b) => b.phaseId === EXAM_ID && b.passed)
  const beatenAt = new Map(bosses.filter((b) => b.passed).map((b) => [b.phaseId, b.at]))
  const postcards = route.filter((c) => beatenAt.has(c.phaseId))
  const magnets = packs.filter((p) => beatenAt.has(packBossId(p.id)))
  const legs = LEGS.map((leg) => ({ leg, stops: progress.filter((p) => p.city.cefr === leg.cefr) }))
  const upgrades = upgradesEarned(legs.map((l) => l.stops.map((p) => p.city)), bosses)
  const currentCity = progress.find((p) => p.status === 'current')?.city
  const currentLeg = LEGS.find((l) => l.cefr === (currentCity?.cefr ?? 'B2')) ?? LEGS[0]
  const showAsLocked = (p: CityProgress) => (locked ? { ...p, status: 'ahead' as const, bossReady: false } : p)
  const claimed = rewards.filter((r) => r.claimedAt)

  return (
    <section className="screen">
      <p className="eyebrow">Trecho {LEGS.indexOf(currentLeg) + 1} · {currentLeg.cefr} · {currentLeg.name}</p>
      <h1>🗺️ Mapa da jornada</h1>
      {claimed.length + badges.length > 0 && (
        <button className="button" onClick={() => { const m = document.getElementById('mural') as HTMLDetailsElement | null; if (m) { m.open = true; m.scrollIntoView({ behavior: 'smooth' }) } }}>🏆 Ver o mural de conquistas</button>
      )}
      <p className="muted">De {route[0].name === 'Sua cidade' ? 'sua cidade' : route[0].name} até Nova York: {route.length} cidades em 4 trechos, um por nível. Quando {Math.round(BOSS_READY_SHARE * 100)}% das palavras de uma cidade estiverem amarelas ou verdes, o chefão da cidade aparece. Vencendo, a próxima cidade abre.</p>
      {locked && (
        <div className="card school-gate">
          <h2>🚧 Estrada fechada para quem ainda não tem CNH</h2>
          <p>O mapa abre quando você passar na prova da CNH, na Autoescola. Lá você aprende o básico do inglês antes de pegar a estrada. Enquanto isso, dá para espiar o caminho aqui embaixo.</p>
          <Link className="button primary" to="/autoescola">Ir para a Autoescola</Link>
        </div>
      )}
      {license && (
        <div className="card license-badge">
          <span className="license-icon" aria-hidden="true">🪪</span>
          <div>
            <strong>CNH conquistada!</strong>
            <p className="muted">Aprovado na prova da Autoescola em {license.at.toLocaleDateString('pt-BR')}. A estrada está liberada.</p>
            <ShareButton card={achievementCard('license')} />
          </div>
        </div>
      )}
      {legs.map(({ leg, stops }, i) => {
        const done = stops.filter((p) => p.status === 'done').length
        const trail = (
          <ol className="trail">
            {stops.map((p) => (
              <CityStop key={p.city.phaseId} p={showAsLocked(p)} bosses={bosses} now={now} reward={rewards.find((r) => r.phaseId === p.city.phaseId)}
                traveler={profile ? `${characterIcon(profile.character)}${petIcon(profile.pet)}` : ''} motorhome={profile?.motorhomeName} />
            ))}
          </ol>
        )
        const heading = <>Trecho {i + 1} · {leg.name} <span className="muted">· {leg.cefr} · {done} de {stops.length} cidades</span></>
        return (
          <details key={leg.cefr} className="leg" open={leg === currentLeg}>
            <summary className="leg-title"><span className="leg-arrow" aria-hidden="true">▾</span><span>{heading}</span></summary>
            {trail}
          </details>
        )
      })}

      <div className="card">
        <h2>🚐 {profile?.motorhomeName ?? 'Seu motorhome'}</h2>
        {upgrades.length > 0 && <p>{upgrades.map((u) => `${u.icon} ${u.name}`).join(' · ')}</p>}
        {postcards.length === 0 ? (
          <p className="muted">Cada chefão vencido dá um cartão-postal, que fica colado aqui no motorhome.</p>
        ) : (
          <details className="collection">
            <summary><h3>📮 Cartões-postais ({postcards.length})</h3></summary>
            <MonthGroups items={postcards} dateOf={(c) => beatenAt.get(c.phaseId)}
              render={(c) => <Postcard key={c.phaseId} icon={c.icon} name={c.name} landmark={c.landmark} date={beatenAt.get(c.phaseId)} />} />
          </details>
        )}
        {magnets.length > 0 && (
          <>
            <h3>🧲 Ímãs de geladeira</h3>
            <div className="magnets">
              {magnets.map((p) => (
                <Link key={p.id} to={`/loja/${packSlug(p)}`} className="magnet" title={`${p.souvenir.name} · ${p.name}`}>
                  <span className="magnet-icon" aria-hidden="true">{p.souvenir.icon}</span>
                  <span>{p.name}</span>
                </Link>
              ))}
            </div>
          </>
        )}
        <Link className="button" to="/loja">⛽ Parada no posto</Link>
      </div>

      {claimed.length + badges.length > 0 && (
        <details className="card settings-block" id="mural">
          <summary><h2>🏆 Mural de conquistas ({claimed.length + badges.length})</h2></summary>
          <MonthGroups
            items={[
              ...badges.map((b) => ({ id: b.id, at: b.at, node: <>🥇 <strong>{b.text}</strong> <span className="muted">· {b.at.toLocaleDateString('pt-BR')}</span></> })),
              ...claimed.map((r) => ({ id: r.phaseId, at: r.claimedAt, node: <>🎁 <strong>{r.text}</strong> <span className="muted">· {route.find((c) => c.phaseId === r.phaseId)?.name} · {r.claimedAt?.toLocaleDateString('pt-BR')}</span></> })),
            ]}
            dateOf={(m) => m.at}
            render={(m) => <p key={m.id} className="achievement">{m.node}</p>} />
        </details>
      )}
    </section>
  )
}

function CityStop({ p, bosses, now, reward, traveler, motorhome }: { p: CityProgress; bosses: BossAttempt[]; now: Date; reward?: Reward; traveler: string; motorhome?: string }) {
  const { city, status } = p
  const pct = Math.round(p.share * 100)
  const reached = status === 'current' || status === 'open'
  const tryAt = reached ? nextTryAt(city.phaseId, bosses, now) : null
  const phase = phases.find((ph) => ph.id === city.phaseId)
  const arrival = phase?.arrival
  const best = status === 'done' ? bestPct(city.phaseId, bosses) : undefined
  const preview = phase && cityPreview(phase)
  const dev = useDevMode()
  const story = STORIES[city.phaseId]
  const [showStory, setShowStory] = useState(false)
  // Each city folds to its name and landmark; only the current one starts open.
  const [open, setOpen] = useState(status === 'current')
  return (
    <li className={`trail-stop ${status}`} id={status === 'current' ? 'current-city' : undefined}>
      <span className="trail-icon" aria-hidden="true">{status === 'ahead' && !dev ? '🔒' : city.icon}</span>
      <div className="trail-body">
        <div className="trail-head">
          <button className="trail-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <strong>{city.number}. {city.name}</strong> <span className="muted trail-region"><Flag country={countryOf(city)} />{city.region && ` ${city.region}`}</span>
          </button>
          {story && (status !== 'ahead' || dev) && (
            <button className="info-button" aria-expanded={showStory} aria-label={`Curiosidade sobre ${city.name}`} onClick={() => setShowStory((v) => !v)}>ⓘ</button>
          )}
          <button className="trail-toggle trail-chevron" aria-hidden="true" tabIndex={-1} onClick={() => setOpen((v) => !v)}>{open ? '▾' : '▸'}</button>
        </div>
        <button className="trail-toggle" tabIndex={-1} onClick={() => setOpen((v) => !v)}><p className="muted trail-landmark">{city.landmark}</p></button>
        {showStory && story && <Curiosity text={story.curiosity} />}
        {open && <>
        {city.number > 1 && <p className="muted trail-km">🛣️ ≈ {kmToReach(city, cities).toLocaleString('pt-BR')} km para chegar aqui</p>}
        {preview && (
          <p className="preview">
            📚 {status === 'done' ? 'Você aprendeu' : 'Você vai aprender'}: <em>{preview.topics.join(', ')}</em>
            <span className="muted"> · {preview.sample.join(', ')}…</span>
          </p>
        )}
        {!city.available && <p className="muted">🚧 As palavras desta cidade chegam numa próxima versão do app.</p>}
        {status === 'current' && (
          <>
            <p className="trail-here">🚐 {motorhome ?? 'Seu motorhome'} está aqui {traveler}</p>
            {story && <p className="trail-boss-name">⚔️ Chefão: {story.boss.icon} {story.boss.name}</p>}
            {arrival && <p className="arrival">{arrival}</p>}
          </>
        )}
        {status === 'open' && city.available && (
          <>
            <p className="muted">🔓 Aberta desde o começo: estude esta cidade quando quiser (as palavras novas contam no limite do dia).</p>
            <Link className="button" to={`/estudar?tipo=city&cidade=${city.phaseId}`}>📚 Estudar palavras daqui</Link>
          </>
        )}
        {city.available && (reached || p.learning + p.learned > 0) && (
          <>
            <div className="trail-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% amarelas ou verdes`}>
              <span className="learned" style={{ width: `${(p.learned / p.total) * 100}%` }} />
              <span className="learning" style={{ width: `${(p.learning / p.total) * 100}%` }} />
            </div>
            <p className="trail-counts">
              <span className="state-discovering">{LIGHTS.discovering.icon} {p.discovering}</span>
              <span className="state-learning">{LIGHTS.learning.icon} {p.learning}</span>
              <span className="state-learned">{LIGHTS.learned.icon} {p.learned}</span>
              <span className="muted">de {p.total} · {pct}%</span>
            </p>
          </>
        )}
        {status === 'current' && city.available && <RewardField phaseId={city.phaseId} reward={reward} />}
        {reached && p.bossReady && tryAt && (
          tryAt > now
            ? <p className="trail-boss">⏳ Revanche contra o chefão {timeUntil(tryAt, now)}.</p>
            : <Link className="button primary trail-boss-button" to={`/chefao/${city.phaseId}`}>⚔️ Enfrentar o chefão</Link>
        )}
        {status === 'done' && (
          <>
            <p className="muted">🏆 Cidade concluída · cartão-postal conquistado{best !== undefined && <> · melhor nota no chefão: <strong>{best}%</strong></>}</p>
            {reward && <p className="reward">🎁 Recompensa conquistada: <strong>{reward.text}</strong></p>}
            {city.available && <Link className="button" to={`/revisitar/${city.phaseId}`}>🗺️ Revisitar a cidade</Link>}
          </>
        )}
        {dev && city.available && (
          <div className="row dev-row">
            <Link className="button" to={`/estudar?tipo=city&cidade=${city.phaseId}`}>🛠️ 10 novas</Link>
            <Link className="button" to={`/chefao/${city.phaseId}`}>🛠️ Chefão</Link>
          </div>
        )}
        </>}
      </div>
    </li>
  )
}

/** A curiosity about the place, in Portuguese or English. */
function Curiosity({ text }: { text: { pt: string; en: string } }) {
  const [lang, setLang] = useState<'pt' | 'en'>('pt')
  return (
    <div className="curiosity">
      <div className="curiosity-head">
        <strong>💡 Curiosidade</strong>
        <div className="segmented small" role="group" aria-label="Idioma">
          <button aria-pressed={lang === 'pt'} onClick={() => setLang('pt')}><Flag country="BR" /> PT</button>
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}><Flag country="US" /> EN</button>
        </div>
      </div>
      <p lang={lang === 'pt' ? 'pt-BR' : 'en'}>{text[lang]}</p>
    </div>
  )
}

/** Optional personal reward for beating this city's boss, chosen by the learner. */
function RewardField({ phaseId, reward }: { phaseId: string; reward?: Reward }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(reward?.text ?? '')
  if (reward && !editing) {
    return <p className="reward">🎁 Recompensa: <strong>{reward.text}</strong> <button className="link" onClick={() => setEditing(true)}>mudar</button></p>
  }
  if (!editing) return <button className="link reward" onClick={() => setEditing(true)}>🎁 Definir uma recompensa para quando vencer o chefão (opcional)</button>
  const save = async () => {
    const value = text.trim()
    if (value) await db.rewards.put({ phaseId, text: value })
    else await db.rewards.delete(phaseId)
    setEditing(false)
  }
  return (
    <form className="typing reward" onSubmit={(e) => { e.preventDefault(); void save() }}>
      <input autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Ex.: um açaí, um filme no cinema" aria-label="Sua recompensa" maxLength={80} />
      <button className="primary" type="submit">Salvar</button>
    </form>
  )
}
