import { DEFAULT_VOICES, RATE, SECOND_RATE, secondIcon, secondLabel, setSecondRate, setVoiceGenders, speak, voiceInUse, type VoiceGender } from '../study/speech.ts'
import { resetOldNumbersTrail } from '../numbers/store.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { migrateKm } from '../game/kmMigration.ts'
import { useEffect, useState, type ReactNode } from 'react'
import { APP_VERSION } from '../version.ts'
import { Link } from 'react-router-dom'
import { db, getSettings, POMODORO_GOAL_MINUTES, type Accent, type Profile, type Recording, type Settings as AppSettings } from '../db/db.ts'
import { GoalSlider, POMODORO_PITCH, PomodoroFields } from '../components/Pomodoro.tsx'
import { CHARACTERS, PETS } from '../game/traveler.ts'
import { backedUpTables, backupFileName, createBackup, decodeBackup, encodeBackup, restoreBackup } from '../db/backup.ts'
import { buildSqlExport, csvFileName, sqlFileName, toCsv, wordRows } from '../db/dataExport.ts'
import { getSense } from '../content/index.ts'
import SyncCard from '../components/SyncCard.tsx'
import { setDevMode, useDevMode } from '../dev.ts'
import { getTheme, setTheme, type ThemeChoice } from '../theme.ts'
import { FEATURES, featureStatus, milestoneText } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { getSyncState } from '../sync/sync.ts'
import { dailySplit } from '../study/session.ts'
import { recordingFiles, recordingsZip, zipFileName } from '../recordings/export.ts'
import HomeCityWarning from '../components/HomeCityWarning.tsx'
import { routeDestination } from '../game/homeCity.ts'

const MIN_CARDS_PER_DAY = 10
const MAX_CARDS_PER_DAY = 100

function Segmented<T extends string>({ value, options, onChange, label }: {
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  )
}

/** Google Form where testers send bugs and ideas. */
const SUGGESTIONS_FORM = 'https://forms.gle/ozPqL1DLLANdmAUy8'

export default function Settings() {
  const settings = useLiveQuery(getSettings)
  const [theme, setThemeState] = useState<ThemeChoice>(getTheme)

  const update = (patch: Partial<AppSettings>) => {
    if (settings) void db.settings.put({ ...settings, ...patch })
  }
  const goal = Math.max(MIN_CARDS_PER_DAY, settings?.cardsPerDay ?? 15)
  const split = dailySplit(goal)

  return (
    <section className="screen">
      <h1>Ajustes</h1>
      <p className="muted">Toque num assunto para abrir.</p>

      <Block title="🚐 Viajante e motorhome">
        <TravelerCard />
      </Block>

      {settings && (
        <Block title="📚 Estudo">
          <div className="settings-group">
            <h3>⏱️ Meta de estudo por dia</h3>
            <GoalSlider minutes={settings.dailyGoalMinutes} onChange={(dailyGoalMinutes) => update({ dailyGoalMinutes })} />
            {settings.dailyGoalMinutes > POMODORO_GOAL_MINUTES && settings.pomodoro.enabled === false && (
              <div className="tip">
                <p>🅿️ Com mais de meia hora por dia, vale experimentar o pomodoro: trechos de 25 minutos com pausas de 5.</p>
                <button className="button" onClick={() => update({ pomodoro: { ...settings.pomodoro, enabled: true } })}>Ligar o pomodoro</button>
              </div>
            )}
          </div>

          <div className="settings-group">
            <h3>Cards por dia</h3>
            <label htmlFor="cards-per-day">
              <strong>{goal}</strong> cards: {split.reviews} revisões + {split.fresh} novas
            </label>
            <input
              id="cards-per-day"
              className="slider-plain"
              type="range"
              min={MIN_CARDS_PER_DAY}
              max={MAX_CARDS_PER_DAY}
              step={5}
              value={goal}
              onChange={(e) => update({ cardsPerDay: Number(e.target.value) })}
            />
            <p className="muted">De 10 a 100; o padrão é 15. Até 70% são revisões (arredondado para baixo) e o resto são palavras novas. "Só revisão" continua livre.</p>
          </div>

          <div className="settings-group">
            <h3>🌱 Modo iniciante</h3>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.beginnerMode}
                onChange={(e) => update({ beginnerMode: e.target.checked })}
              />
              Tradução da definição já aberta em todo card
            </label>
            <p className="muted">Ligado, a tradução aparece desde o início e não desconta na nota. Desligado, o botão Traduzir volta a descontar (−3), o que deixa o agendamento das revisões mais preciso. Desligue quando já entender a maioria das definições em inglês.</p>
          </div>

          <div className="settings-group">
            <h3>🅿️ Parada para descanso (pomodoro)</h3>
            <PomodoroFields config={settings.pomodoro} onChange={(pomodoro) => update({ pomodoro })} />
            <p className="muted">{POMODORO_PITCH}</p>
          </div>
        </Block>
      )}

      <Block title="🎨 Aparência, sotaque e sons">
        <div className="settings-group">
          <h3>Tema</h3>
          <Segmented
            label="Tema"
            value={theme}
            options={[
              { value: 'auto', label: 'Automático' },
              { value: 'light', label: 'Claro' },
              { value: 'dark', label: 'Escuro' },
            ]}
            onChange={(t) => { setTheme(t); setThemeState(t) }}
          />
          <p className="muted">"Automático" segue o tema do seu celular ou computador.</p>
        </div>
        {settings && (
          <>
            <div className="settings-group">
              <h3>Sotaque principal</h3>
              <Segmented
                label="Sotaque principal"
                value={settings.accent}
                options={[
                  { value: 'US', label: 'Americano (US)' },
                  { value: 'UK', label: 'Britânico (UK)' },
                ]}
                onChange={(accent) => update({ accent })}
              />
              <p className="muted">É o sotaque do áudio automático e o primeiro IPA mostrado. O outro continua disponível em cada card.</p>
            </div>
            <div className="settings-group">
              <h3>Vozes</h3>
              {(['US', 'UK'] as const).map((a) => (
                <div key={a}>
                <Segmented
                  label={a === 'US' ? 'Voz americana' : 'Voz britânica'}
                  value={(settings.voices ?? DEFAULT_VOICES)[a]}
                  options={[
                    { value: 'female', label: `${a === 'US' ? '🇺🇸' : '🇬🇧'} Feminina` },
                    { value: 'male', label: `${a === 'US' ? '🇺🇸' : '🇬🇧'} Masculina` },
                  ]}
                  onChange={(g) => { const voices = { ...(settings.voices ?? DEFAULT_VOICES), [a]: g }; setVoiceGenders(voices); void update({ voices }) }}
                />
                <VoiceStatus accent={a} gender={(settings.voices ?? DEFAULT_VOICES)[a]} />
                </div>
              ))}
              <p className="muted">Troque quando quiser, para variar. As vozes vêm do seu celular ou computador: se o aparelho só tiver uma voz para o sotaque, ela é usada nas duas opções.</p>
            </div>
            <div className="settings-group">
              <h3>Velocidade da fala</h3>
              <SecondSpeed rate={settings.secondRate ?? RATE.slow} accent={settings.accent} onChange={(secondRate) => { setSecondRate(secondRate); void update({ secondRate }) }} />
            </div>
            <div className="settings-group">
              <h3>Sons</h3>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.soundEffects}
                  onChange={(e) => update({ soundEffects: e.target.checked })}
                />
                🔔 Efeitos sonoros de acerto e erro
              </label>
              <p className="muted">Se o celular estiver no silencioso, os sons podem não tocar.</p>
            </div>
          </>
        )}
      </Block>

      <Block title="🛡️ Seguro e sincronização">
        <InsuranceCard />
        <SyncBlock />
      </Block>

      <ExportBlock />

      <RecordingsCard />

      <Block title="📘 Ajuda">
        <p className="muted">Como funcionam a nota de cada card, os chefões, os km e o resto do app, e dicas para estudar melhor.</p>
        <div className="row">
          <Link className="button" to="/manual">📘 Manual</Link>
          <Link className="button" to="/dicas">🧭 Como estudar melhor</Link>
        </div>
      </Block>

      <Block title="💡 Sugestões">
        <p>Achou um erro, uma tradução estranha ou teve uma ideia? Conte pelo formulário: leva um minuto e não precisa de login.</p>
        <a className="button" href={SUGGESTIONS_FORM} target="_blank" rel="noreferrer">💡 Enviar uma sugestão</a>
        <p className="muted small-print">O WordTrip é um projeto de código aberto e está em versão Beta. Todas as sugestões são lidas e analisadas quando possível, e os ajustes podem levar algum tempo.</p>
      </Block>

      <Block title="🧨 Zerar tudo" danger>
        <ResetCard />
      </Block>

      <VersionLine />
    </section>
  )
}

/** A collapsible block of settings: only the subject's title shows until it is tapped. */
function Block({ title, children, danger = false }: { title: string; children: ReactNode; danger?: boolean }) {
  return (
    <details className={`card settings-block ${danger ? 'danger' : ''}`}>
      <summary><h2>{title}</h2></summary>
      {children}
    </details>
  )
}

/** Google Drive sync: hidden before the CNH, locked until the first boss (unless already in use). */
function SyncBlock() {
  const state = useTripState()
  const dev = useDevMode()
  const inUse = getSyncState().connected
  if (!state) return null
  const feature = FEATURES.find((f) => f.id === 'sync')!
  const status = inUse ? 'open' : featureStatus(feature, state.trip, dev)
  if (status === 'hidden') return null
  if (status === 'locked') return (
    <div className="settings-group feature-locked-block">
      <h3>🔒 ☁️ Sincronizar pelo Google Drive</h3>
      <p className="muted">{feature.about} Abre ao {milestoneText(feature.opens, state.homeCity)}.</p>
    </div>
  )
  return <SyncCard />
}

/** Excel and SQL export: shows up locked after the first boss and opens after Rio de Janeiro. */
function ExportBlock() {
  const state = useTripState()
  const dev = useDevMode()
  if (!state) return null
  const feature = FEATURES.find((f) => f.id === 'export')!
  const status = featureStatus(feature, state.trip, dev)
  if (status === 'hidden') return null
  return (
    <Block title={status === 'open' ? '📤 Exportar dados' : '🔒 📤 Exportar dados'}>
      {status === 'open' ? <ExportCard /> : (
        <p className="muted">{feature.about} Faz mais sentido com alguns dados guardados: abre ao {milestoneText(feature.opens, state.homeCity)}.</p>
      )}
    </Block>
  )
}

/** The starting city: a city that is already a stop of the trip is not saved (the old one stays). */
function HomeCityField({ saved, onSave }: { saved: string; onSave: (name: string) => void }) {
  const [value, setValue] = useState(saved)
  return (
    <>
      <label className="field">
        Cidade de partida
        <input value={value} placeholder="Sua cidade" onChange={(e) => {
          setValue(e.target.value)
          if (!routeDestination(e.target.value)) onSave(e.target.value)
        }} />
      </label>
      <HomeCityWarning name={value} />
    </>
  )
}

/** The traveler set up on first launch: name, character, pet and the motorhome's name. */
function TravelerCard() {
  const profile = useLiveQuery(() => db.profile.get('me'))
  if (!profile) return null
  const update = (patch: Partial<Profile>) => void db.profile.put({ ...profile, ...patch })
  return (
    <div className="settings-group">
      <label className="field">
        Seu nome
        <input value={profile.name} onChange={(e) => update({ name: e.target.value })} />
      </label>
      <HomeCityField saved={profile.homeCity ?? ''} onSave={(homeCity) => update({ homeCity })} />
      <label className="field">
        Nome do motorhome
        <input value={profile.motorhomeName} onChange={(e) => update({ motorhomeName: e.target.value })} />
      </label>
      <Segmented
        label="Personagem"
        value={profile.character}
        options={CHARACTERS.map((c) => ({ value: c.value, label: `${c.icon} ${c.label}` }))}
        onChange={(character) => update({ character })}
      />
      <Segmented
        label="Pet"
        value={profile.pet}
        options={PETS.map((p) => ({ value: p.value, label: `${p.icon} ${p.label}` }))}
        onChange={(pet) => update({ pet })}
      />
      {profile.pet !== 'none' && (
        <label className="field">
          Nome do pet
          <input value={profile.petName ?? ''} onChange={(e) => update({ petName: e.target.value })} />
        </label>
      )}
    </div>
  )
}

/** Erases everything on this device and starts the trip again from the first-launch setup. */
function ResetCard() {
  const [confirming, setConfirming] = useState(false)
  const [typed, setTyped] = useState('')
  const reset = async () => {
    await db.transaction('rw', db.tables, async () => {
      await Promise.all(db.tables.map((t) => t.clear()))
    })
    window.location.hash = '#/'
  }
  return (
    <div className="settings-group">
      <p className="muted">Apaga o perfil, todas as palavras estudadas, o histórico, o Diário, os chefões e as recompensas deste aparelho, e a viagem recomeça do zero. O dicionário baixado continua.</p>
      <p className="muted">💡 Antes, salve um seguro do motorhome (em 🛡️ Seguro e sincronização): se se arrepender, é só carregar o arquivo.</p>
      {!confirming ? (
        <button className="button" onClick={() => setConfirming(true)}>Zerar e começar de novo</button>
      ) : (
        <form className="typing" onSubmit={(e) => { e.preventDefault(); if (typed.trim().toUpperCase() === 'ZERAR') void reset() }}>
          <label className="field">
            Não dá para desfazer. Para confirmar, digite ZERAR:
            <input value={typed} onChange={(e) => setTyped(e.target.value)} autoCapitalize="characters" aria-label="Digite ZERAR para confirmar" />
          </label>
          <div className="row">
            <button type="button" className="button" onClick={() => { setConfirming(false); setTyped('') }}>Cancelar</button>
            <button type="submit" className="button danger" disabled={typed.trim().toUpperCase() !== 'ZERAR'}>Apagar tudo</button>
          </div>
        </form>
      )}
    </div>
  )
}

const REMINDER_OPTIONS = [
  { value: '0', label: 'Nunca' },
  { value: '7', label: 'Semanal' },
  { value: '14', label: '15 dias' },
  { value: '30', label: 'Mensal' },
]

/** Hands a text file to the browser's download. */
function download(text: string, name: string, type: string) {
  const file = new File([text], name, { type })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return file
}

/** Whether the share sheet takes the recordings as audio files (phones do; most computers don't). */
const canShareAudio = (recordings: Recording[]) => {
  try {
    return !!navigator.canShare?.({ files: recordingFiles(recordings.slice(0, 1)) })
  } catch {
    return false
  }
}

/** The learner's voice recordings: how many there are and how to clear them. They stay on this device. */
function RecordingsCard() {
  const recordings = useLiveQuery(() => db.recordings.toArray())
  const [confirm, setConfirm] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  if (!recordings?.length) return null
  const mb = recordings.reduce((sum, r) => sum + r.audio.size, 0) / 1_000_000
  return (
    <details className="card settings-block">
      <summary><h2>🎙️ Suas gravações</h2></summary>
      <p>{recordings.length} gravações da sua pronúncia, ocupando {mb.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB. Elas ficam só neste aparelho: não vão para o seguro nem para o Google Drive. Para guardar ou mandar para alguém, exporte:</p>
      <div className="row">
        <button onClick={async () => {
          const blob = await recordingsZip(recordings)
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url
          link.download = zipFileName(new Date())
          link.click()
          setTimeout(() => URL.revokeObjectURL(url), 10_000)
          setMessage('📦 Arquivo .zip salvo nos downloads. Dá para subir no Google Drive ou mandar pelo WhatsApp como documento.')
        }}>📦 Baixar tudo em .zip</button>
        {canShareAudio(recordings) && (
          <button onClick={async () => {
            try {
              await navigator.share({ files: recordingFiles(recordings), title: 'Minhas gravações do WordTrip' })
            } catch {
              // Cancelled: nothing to do.
            }
          }}>📤 Compartilhar os áudios</button>
        )}
      </div>
      {message && <p className="muted" role="status">{message}</p>}
      {confirm ? (
        <div className="row">
          <button className="button danger" onClick={() => { void db.recordings.clear(); setConfirm(false) }}>Sim, apagar todas</button>
          <button onClick={() => setConfirm(false)}>Cancelar</button>
        </div>
      ) : <button onClick={() => setConfirm(true)}>Apagar todas as gravações</button>}
    </details>
  )
}

function ExportCard() {
  const [message, setMessage] = useState<string | null>(null)

  const csv = async () => {
    const now = new Date()
    const words = wordRows(await db.cards.toArray(), getSense)
    const file = download(toCsv(words), csvFileName(now), 'text/csv')
    setMessage(`Planilha salva: ${file.name} (${words.length} palavras).`)
  }

  const sql = async () => {
    const now = new Date()
    const tables: Record<string, unknown[]> = {}
    for (const table of backedUpTables(db)) tables[table.name] = await table.toArray()
    const words = wordRows(await db.cards.toArray(), getSense)
    const file = download(buildSqlExport(tables, words, now), sqlFileName(now), 'application/sql')
    setMessage(`Banco salvo: ${file.name}. Abra no DB Browser for SQLite para fazer consultas.`)
  }

  return (
    <div className="settings-group">
      <p className="muted">Leve seus dados para fora do app. A planilha tem uma linha por palavra (semáforo, revisões, esquecimentos e próxima revisão) e abre no Excel ou no Google Planilhas. O arquivo SQL traz todas as tabelas do app, para praticar consultas no DB Browser for SQLite.</p>
      <button className="button" onClick={() => void csv()}>📄 Palavras em planilha (CSV)</button>
      <button className="button" onClick={() => void sql()}>🗄️ Todos os dados em SQL</button>
      <p className="muted">Isto não é o seguro: para guardar o progresso use o 🛡️ Seguro do motorhome, em Seguro e sincronização.</p>
      {message && <p role="status">{message}</p>}
    </div>
  )
}

/**
 * "Seguro do motorhome": save all progress to a file and load it back. Browsers cannot save files
 * on their own, so instead of an automatic backup the app reminds the learner periodically.
 */
function InsuranceCard() {
  const settings = useLiveQuery(getSettings)
  const [message, setMessage] = useState<string | null>(null)
  const [pending, setPending] = useState<File | null>(null)

  const save = async () => {
    const now = new Date()
    const text = encodeBackup(await createBackup(db, now))
    const file = download(text, backupFileName(now), 'application/json')
    await db.settings.put({ ...(await getSettings()), lastBackupAt: now })
    setMessage(`Seguro salvo: ${file.name}. Guarde o arquivo num lugar seguro (Google Drive, e-mail, computador).`)
  }

  const restore = async () => {
    if (!pending) return
    try {
      await restoreBackup(db, decodeBackup(await pending.text()))
      await migrateKm()
      await resetOldNumbersTrail()
      setPending(null)
      setMessage('Seguro carregado! Sua viagem voltou ao ponto em que o arquivo foi salvo.')
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Não deu para carregar o arquivo.')
    }
  }

  return (
    <div className="settings-group">
      <h3>🛡️ Seguro do motorhome</h3>
      <p className="muted">Salva toda a sua viagem (palavras, histórico, Diário, chefões e recompensas) num arquivo. Se trocar de celular, zerar o app ou algo der errado, é só carregar o arquivo.</p>
      {settings && (
        <p className="muted">Último seguro: {settings.lastBackupAt ? settings.lastBackupAt.toLocaleDateString('pt-BR') : 'nenhum ainda'}</p>
      )}
      <button className="button primary" onClick={() => void save()}>Salvar seguro agora</button>
      <label className="field">
        Carregar um seguro salvo
        <input type="file" accept="application/json,.json" onChange={(e) => { setPending(e.target.files?.[0] ?? null); setMessage(null) }} />
      </label>
      {pending && (
        <div className="warning">
          <p>Carregar <strong>{pending.name}</strong> substitui tudo o que está no app agora pelo conteúdo do arquivo.</p>
          <button className="button danger" onClick={() => void restore()}>Substituir e carregar</button>
        </div>
      )}
      {message && <p role="status">{message}</p>}
      {settings && (
        <>
          <h4>Lembrete para renovar o seguro</h4>
          <Segmented
            label="Lembrete do seguro"
            value={String(settings.backupReminderDays)}
            options={REMINDER_OPTIONS}
            onChange={(v) => void db.settings.put({ ...settings, backupReminderDays: Number(v) })}
          />
          <p className="muted">O navegador não deixa o app salvar arquivos sozinho, então ele avisa na tela inicial quando estiver na hora.</p>
          <label className="toggle">
            <input type="checkbox" checked={settings.saveNudge !== false} onChange={(e) => void db.settings.put({ ...settings, saveNudge: e.target.checked })} />
            Ao terminar uma lição ou um chefão, sincronizar com o Google Drive (se estiver conectado) ou lembrar de salvar o seguro
          </label>
        </>
      )}
    </div>
  )
}

/** The version line. Tapping it 5 times turns the developer mode on or off. */
function VersionLine() {
  const dev = useDevMode()
  const [taps, setTaps] = useState(0)
  const tap = () => {
    if (taps + 1 >= 5) {
      setDevMode(!dev)
      setTaps(0)
    } else setTaps(taps + 1)
  }
  return (
    <>
      {dev && (
        <div className="card dev-card">
          <h2>🛠️ Modo desenvolvedor ligado</h2>
          <p className="muted">Todas as cidades ganham botões para estudar 10 palavras novas e enfrentar o chefão a qualquer hora, sem as travas. No chefão, a resposta aparece em amarelo.</p>
          <button className="button" onClick={() => setDevMode(false)}>Desligar</button>
        </div>
      )}
      <p className="version muted" onClick={tap}>WordTrip · versão piloto {APP_VERSION}</p>
    </>
  )
}

/** Which voice the device gives for an accent, with a button to hear it; warns when the chosen gender isn't available. */
function VoiceStatus({ accent, gender }: { accent: 'US' | 'UK'; gender: VoiceGender }) {
  const [, refresh] = useState(0)
  // The browser loads its voices a moment after the page opens.
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const onChange = () => refresh((n) => n + 1)
    window.speechSynthesis.addEventListener('voiceschanged', onChange)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', onChange)
  }, [])
  const voice = voiceInUse(accent)
  if (!voice) return null
  return (
    <p className="muted">
      Voz usada: {voice.name}
      <span className="inline-audio"><button type="button" className="icon" aria-label="Ouvir a voz" onClick={() => speak(accent === 'US' ? 'Hello! Nice to meet you.' : 'Hello! Lovely to meet you.', accent)}>🔊</button></span>
      {!voice.matched && ` · este aparelho não tem uma voz ${gender === 'male' ? 'masculina' : 'feminina'} reconhecida para este sotaque, então o app usa a que existe.`}
    </p>
  )
}

/** The second speech speed: the 🐢 button below 1, the 🐆 button above it. The 🔊 speed stays the same. */
function SecondSpeed({ rate, accent, onChange }: { rate: number; accent: Accent; onChange: (rate: number) => void }) {
  const shown = rate.toFixed(2).replace(/0$/, '').replace('.', ',')
  return (
    <div className="second-speed">
      <div className="round-size-row">
        <span aria-hidden="true">🐢</span>
        <input
          type="range"
          min={SECOND_RATE.min}
          max={SECOND_RATE.max}
          step={SECOND_RATE.step}
          value={rate}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Velocidade do segundo botão de áudio"
        />
        <span aria-hidden="true">🐆</span>
      </div>
      <p>
        <strong>{secondIcon(rate)} {secondLabel(rate)} · {shown}x</strong>{' '}
        <button type="button" className="icon" onClick={() => speak('Where is the train station?', accent, true)} aria-label="Ouvir nesta velocidade">🔊</button>
      </p>
      <p className="muted">O 🔊 fala sempre no ritmo normal. Este controle ajusta o segundo botão: abaixo de 1 ele é o 🐢 (mais devagar, padrão 0,5); passando de 1 vira 🐆 (mais rápido), em todo o app.</p>
    </div>
  )
}
