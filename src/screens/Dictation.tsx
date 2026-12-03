import { useExamGuard } from '../game/examGuard.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useActiveTime } from '../study/activeTime.ts'
import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import DictationCard from '../components/DictationCard.tsx'
import type { Topic } from '../content/types.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize, FREE_CAP, FREE_MIN } from '../components/roundSize.ts'
import { DICTATION_ROUND, type DictationCheck, type DictationItem } from '../dictation/dictation.ts'
import { dictationOpen, dictationsFor, hardestRound, packBest, saveStageBoss, stageTrained, studiedPool, studiedTopics } from '../dictation/store.ts'
import { dictationPacks, dictationPackSlug, masteredCount, packRound } from '../dictation/packs.ts'
import { BOSS_AFTER, BOSS_PASS, BOSS_ROUND, bossAccuracy, FREE_MODES, freeModeOpen, STAGES, stageBeaten, stageOpen, stageRound, TRAIN_ROUND, type DictationStage, type FreeMode } from '../dictation/trail.ts'
import { milestoneText } from '../game/features.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { ownsPack } from '../game/shop.ts'
import { useTripState } from '../game/useTrip.ts'
import { markExerciseDone } from '../study/practice.ts'

// 🎧 Ditado: a trail of eight stages with mini bosses that follows the trip (like the IPA trail),
// free practice that grows with it (mixed, by topic, the hardest ones) and the themed dictation
// packs bought at the shop (?pacote=airport).
// URLs: /ditado (the trail) · ?etapa=short (training) · ?etapa=short&modo=chefao (mini boss) ·
// ?livre=misturado | ?livre=assunto&tema=food | ?livre=erradas · ?pacote=airport.

const FREE_PARAM: Record<FreeMode, string> = { mixed: 'misturado', topic: 'assunto', hardest: 'erradas' }
/** Fewer sentences than this and a round is not worth it yet. */
const MIN_ROUND = 4

function useAudioSettings() {
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => {
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
  }, [])
  return { accent, soundEffects }
}

export default function Dictation() {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const [params] = useSearchParams()
  const location = useLocation()
  const pack = dictationPacks.find((p) => dictationPackSlug(p) === params.get('pacote'))
  const stage = STAGES.find((s) => s.id === params.get('etapa'))
  const free = (Object.keys(FREE_PARAM) as FreeMode[]).find((m) => FREE_PARAM[m] === params.get('livre'))
  // A new URL starts a new round.
  if (pack) return <PackDictation key={location.search} slug={dictationPackSlug(pack)} />
  if (stage) return <StageRun key={location.search} stage={stage} boss={params.get('modo') === 'chefao'} />
  if (free) return <FreeRun key={location.search} mode={free} topic={(params.get('tema') as Topic) ?? undefined} />
  return <Trail />
}

/** The trail page: the eight stages, then the free practice that has opened. */
function Trail() {
  const dev = useDevMode()
  const tripInfo = useTripState()
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  const [trained, setTrained] = useState<Map<string, number>>(new Map())
  useEffect(() => { void stageTrained().then(setTrained) }, [])
  if (!tripInfo || !lessons) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const isOpen = (i: number) => dev || stageOpen(i, lessons, tripInfo.trip)
  const beaten = (id: string) => stageBeaten(id, lessons)
  const opensAt = (s: DictationStage) => milestoneText(s.opens, tripInfo.homeCity)

  if (!isOpen(0))
    return (
      <section className="screen">
        <h1>🎧 Ditado</h1>
        <div className="card">
          <p>O ditado abre ao <strong>{opensAt(STAGES[0])}</strong>. Ele tem uma trilha própria de {STAGES.length} desafios com mini chefões, que acompanha a viagem: as frases saem das palavras que você já estudou.</p>
          <Link className="button primary" to="/">Voltar ao início</Link>
        </div>
      </section>
    )

  return (
    <section className="screen">
      <p className="eyebrow">🎧 Ditado</p>
      <h1>Trilha do ditado</h1>
      <p className="muted">O app lê a frase e você escreve tudo. São {STAGES.length} desafios, das frases curtas a duas frases seguidas, e cada uma termina num mini chefão. A trilha acompanha a viagem: as frases saem só das palavras que você já estudou.</p>
      {STAGES.map((s, i) => {
        const open = isOpen(i)
        const won = beaten(s.id)
        const done = trained.get(s.id) ?? 0
        return (
          <details key={s.id} className={`card ipa-stage ${open ? '' : 'locked'}`} open={open && !won}>
            <summary>
              <span className="ipa-stage-icon" aria-hidden="true">{open ? s.icon : '🔒'}</span>
              <span>
                <strong>Desafio {i + 1} · {s.name}</strong>
                <span className="muted"> · {won ? '🏆 mini chefão vencido' : open ? `${Math.min(done, BOSS_AFTER)} de ${BOSS_AFTER} frases treinadas` : 'fechado'}</span>
              </span>
            </summary>
            <p>{s.about}</p>
            {!open && <p className="muted">🔒 {i > 0 && !beaten(STAGES[i - 1].id) ? `Abre quando você vencer o mini chefão do desafio ${i}` : 'A trilha espera a viagem: abre'} ao <strong>{opensAt(s)}</strong>{i > 0 && !beaten(STAGES[i - 1].id) ? ' (e depois desse chefão da viagem)' : ''}.</p>}
            {open && (
              <div className="stage-actions">
                <Link className="button" to={`/ditado?etapa=${s.id}`}>✍️ Treinar ({TRAIN_ROUND} frases)</Link>
                {done >= BOSS_AFTER || won || dev
                  ? <Link className="button primary" to={`/ditado?etapa=${s.id}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : 'Mini chefão'} ({BOSS_ROUND} frases)</Link>
                  : <p className="muted">O mini chefão aparece depois de {BOSS_AFTER} frases treinadas neste desafio.</p>}
              </div>
            )}
          </details>
        )
      })}
      <div className="card">
        <h2>🎧 Treino livre</h2>
        <p className="muted">Abre aos poucos, conforme você vence os mini chefões.</p>
        <div className="free-modes">
          {FREE_MODES.map((m) => {
            const open = dev || freeModeOpen(m.id, lessons)
            const after = STAGES.findIndex((s) => s.id === m.afterStage)
            return open ? (
              <Link key={m.id} className="button free-mode" to={`/ditado?livre=${FREE_PARAM[m.id]}`}>
                <strong>{m.icon} {m.name}</strong><small>{m.about}</small>
              </Link>
            ) : (
              <span key={m.id} className="button disabled feature-locked free-mode">
                <strong>🔒 {m.name}</strong><small>Abre ao vencer o mini chefão do desafio {after + 1} ({STAGES[after].name}).</small>
              </span>
            )
          })}
        </div>
      </div>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

/** A round of dictations; calls onEnd with every check when the last sentence is done. */
function Round({ items, stage, boss, eyebrow, onEnd }: {
  items: DictationItem[]
  stage?: DictationStage
  boss?: boolean
  eyebrow: string
  onEnd: (checks: DictationCheck[], xp: number) => void
}) {
  const { accent, soundEffects } = useAudioSettings()
  const [index, setIndex] = useState(0)
  const [checks, setChecks] = useState<DictationCheck[]>([])
  const [xp, setXp] = useState(0)
  return (
    <section className="screen">
      <p className="eyebrow">{eyebrow} · frase {index + 1} de {items.length}</p>
      <div className="progress" aria-hidden="true"><div style={{ width: `${(index / items.length) * 100}%` }} /></div>
      <DictationCard key={index} item={items[index]} accent={accent} soundEffects={soundEffects}
        slow={stage?.slow ?? true} maxPlays={stage?.maxPlays} stage={boss ? undefined : stage?.id}
        label={boss ? '⚔️ mini chefão' : '🎧 ditado'}
        onDone={(gained, check) => {
          const all = [...checks, check]
          setChecks(all)
          setXp((x) => x + gained)
          if (index + 1 >= items.length) {
            void markExerciseDone()
            onEnd(all, xp + gained)
          }
          else setIndex((i) => i + 1)
        }} />
    </section>
  )
}

function NotEnough({ text }: { text: string }) {
  return (
    <section className="screen">
      <h1>🎧 Ditado</h1>
      <div className="card">
        <p>{text}</p>
        <Link className="button primary" to="/ditado">Voltar à trilha</Link>
      </div>
    </section>
  )
}

/** A training round or the mini boss of a trail stage. */
function StageRun({ stage, boss }: { stage: DictationStage; boss: boolean }) {
  const index = STAGES.indexOf(stage)
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [end, setEnd] = useState<{ checks: DictationCheck[]; xp: number; won?: boolean; bossReady?: boolean } | null>(null)
  useExamGuard(boss && end === null, true)
  const [round, setRound] = useState(0)
  useEffect(() => { void studiedPool().then((pool) => setItems(stageRound(stage, pool, boss ? BOSS_ROUND : TRAIN_ROUND))) }, [stage, boss, round])
  const name = `Desafio ${index + 1} · ${stage.name}`
  if (!items) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  if (items.length < MIN_ROUND)
    return <NotEnough text={`Ainda há poucas frases das palavras que você estudou para o desafio "${stage.name}". Estude mais um pouco na viagem e volte aqui.`} />
  if (end) {
    const accuracy = bossAccuracy(end.checks)
    const next = STAGES[index + 1]
    return (
      <section className="screen">
        <p className="eyebrow">{stage.icon} {name}</p>
        <h1>{boss ? (end.won ? '🏆 Mini chefão vencido!' : 'Quase lá!') : 'Treino concluído! 🎧'}</h1>
        <div className="card">
          <p><strong>{Math.round(accuracy * 100)}%</strong> das palavras certas em {end.checks.length} frases{boss ? ` (para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          <p><strong>+{end.xp} km</strong> rodados 🚐</p>
          {boss && end.won && next && <p>O próximo desafio, <strong>{next.icon} {next.name}</strong>, abre assim que a viagem chegar lá.</p>}
          {boss && end.won && FREE_MODES.filter((m) => m.afterStage === stage.id).map((m) => <p key={m.id}>🆕 Abriu no treino livre: <strong>{m.icon} {m.name}</strong>.</p>)}
          {boss && !end.won && <p>Treine mais um pouco neste desafio e tente de novo quando quiser.</p>}
          {!boss && (end.bossReady
            ? <Link className="button primary" to={`/ditado?etapa=${stage.id}&modo=chefao`}>⚔️ Mini chefão</Link>
            : <p className="muted">O mini chefão aparece depois de {BOSS_AFTER} frases treinadas neste desafio.</p>)}
          {!boss && <button className={`button ${end.bossReady ? '' : 'primary'}`} onClick={() => { setEnd(null); setItems(null); setRound((r) => r + 1) }}>✍️ Treinar de novo</button>}
          <Link className={`button ${boss ? 'primary' : ''}`} to="/ditado">Voltar à trilha</Link>
        </div>
      </section>
    )
  }
  return (
    <Round key={round} items={items} stage={stage} boss={boss} eyebrow={`${boss ? '⚔️' : stage.icon} ${name}`}
      onEnd={(checks, xp) => {
        if (!boss) return void stageTrained().then((t) => setEnd({ checks, xp, bossReady: (t.get(stage.id) ?? 0) >= BOSS_AFTER }))
        void saveStageBoss(stage.id, bossAccuracy(checks), checks.reduce((s, c) => s + c.total, 0)).then((won) => setEnd({ checks, xp, won }))
      }} />
  )
}

/** Free practice: mixed, by topic or the hardest sentences. */
function FreeRun({ mode, topic }: { mode: FreeMode; topic?: Topic }) {
  const info = FREE_MODES.find((m) => m.id === mode)!
  // Every sentence available now (up to FREE_CAP), best first; the round takes the first `size`.
  const [pool, setPool] = useState<DictationItem[] | null>(null)
  const [size, setSize] = useState(FREE_MIN)
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [topics, setTopics] = useState<{ topic: Topic; sentences: number }[] | null>(null)
  const [end, setEnd] = useState<{ checks: DictationCheck[]; xp: number } | null>(null)
  const [round, setRound] = useState(0)
  useEffect(() => {
    if (mode === 'mixed') void dictationsFor(FREE_CAP, new Set(), true).then(setPool)
    else if (mode === 'hardest') void hardestRound(FREE_CAP).then(setPool)
    else if (topic) void studiedPool(topic).then((all) => setPool([...all].sort(() => Math.random() - 0.5).slice(0, FREE_CAP)))
    else void studiedTopics().then(setTopics)
  }, [mode, topic, round])

  if (mode === 'topic' && !topic) {
    if (!topics) return <section className="screen"><p className="muted">Carregando os assuntos…</p></section>
    const usable = topics.filter((t) => t.sentences >= MIN_ROUND)
    return (
      <section className="screen">
        <p className="eyebrow">🎧 Ditado · Treino livre</p>
        <h1>🗂️ Por assunto</h1>
        <div className="card">
          <p className="muted">Os assuntos das palavras que você já estudou. Escolha um:</p>
          <div className="chips">
            {usable.map((t) => <Link key={t.topic} className="chip" to={`/ditado?livre=assunto&tema=${t.topic}`}>{TOPIC_PT[t.topic]} <span className="muted">({t.sentences})</span></Link>)}
          </div>
          {!usable.length && <p>Estude mais algumas palavras para os assuntos aparecerem aqui.</p>}
        </div>
        <Link className="button" to="/ditado">Voltar à trilha</Link>
      </section>
    )
  }
  if (!pool) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  if (!pool.length)
    return <NotEnough text={mode === 'hardest'
      ? 'Ainda não há frases para reforçar: as que você errou nos ditados aparecem aqui até você acertar todas as palavras delas.'
      : 'O ditado usa frases das palavras que você já está revisando. Estude mais um pouco e volte aqui.'} />
  const title = `${info.icon} ${info.name}${topic ? `: ${TOPIC_PT[topic]}` : ''}`
  if (!items)
    return (
      <section className="screen">
        <p className="eyebrow">🎧 Ditado · Treino livre</p>
        <h1>{title}</h1>
        <div className="card settings-group">
          <RoundSize value={size} max={pool.length} unit="frases" onChange={setSize} />
          <button className="button primary" onClick={() => setItems(pool.slice(0, clampSize(size, pool.length)))}>Começar ({clampSize(size, pool.length)} frases)</button>
        </div>
        <Link className="button" to="/ditado">Voltar à trilha</Link>
      </section>
    )
  if (end)
    return (
      <section className="screen">
        <h1>Ditado concluído! 🎧</h1>
        <div className="card">
          <p>{title}: <strong>{Math.round(bossAccuracy(end.checks) * 100)}%</strong> das palavras certas em {end.checks.length} frases.</p>
          <p><strong>+{end.xp} km</strong> rodados 🚐</p>
          <button className="button primary" onClick={() => { setEnd(null); setItems(null); setPool(null); setRound((r) => r + 1) }}>Mais um ditado</button>
          <Link className="button" to="/ditado">Voltar à trilha</Link>
        </div>
      </section>
    )
  return <Round key={round} items={items} eyebrow={`🎧 ${title}`} onEnd={(checks, xp) => setEnd({ checks, xp })} />
}

/** A themed dictation pack bought at the shop. */
function PackDictation({ slug }: { slug: string }) {
  const dev = useDevMode()
  const pack = dictationPacks.find((p) => dictationPackSlug(p) === slug)!
  const [mastered, setMastered] = useState<number | null>(null)
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [open, setOpen] = useState(true)
  const [end, setEnd] = useState<{ xp: number } | null>(null)
  const [round, setRound] = useState(0)

  useEffect(() => {
    void (async () => {
      const owned = ownsPack(pack.id, await db.purchases.toArray())
      setOpen((await dictationOpen() && owned) || dev)
      const best = await packBest(pack.id)
      setMastered(masteredCount(pack, best))
      setItems(packRound(pack, best, DICTATION_ROUND))
    })()
  }, [dev, pack, round])

  if (!open)
    return (
      <section className="screen">
        <h1>🎧 Ditado</h1>
        <div className="card">
          <p>Este pacote de ditado está na lojinha do posto. Ele abre quando você chegar ao fim do trecho da América do Sul.</p>
          <Link className="button" to="/loja">Ir para a lojinha</Link>
          <Link className="button primary" to="/">Voltar ao início</Link>
        </div>
      </section>
    )
  if (!items) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  if (end)
    return (
      <section className="screen">
        <h1>Ditado concluído! 🎧</h1>
        <div className="card">
          <p><strong>{items.length}</strong> frases escritas</p>
          {mastered !== null && <p>{pack.icon} {pack.name}: frases dominadas antes desta rodada: <strong>{mastered} de {pack.sentences.length}</strong> (90% das palavras certas ou mais).</p>}
          <p><strong>+{end.xp} km</strong> rodados 🚐</p>
          <button className="button primary" onClick={() => { setEnd(null); setItems(null); setRound((r) => r + 1) }}>Mais um ditado</button>
          <Link className="button" to="/loja">Voltar à lojinha</Link>
        </div>
      </section>
    )
  return <Round key={round} items={items} eyebrow={`${pack.icon} Ditado · ${pack.name}`} onEnd={(_, xp) => setEnd({ xp })} />
}
