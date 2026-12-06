import { useState } from 'react'
import { db, DEFAULT_SETTINGS, type Accent, getSettings, POMODORO_GOAL_MINUTES, type EnglishLevel, type Settings, type CharacterChoice, type PetChoice, type Profile } from '../db/db.ts'
import HowItWorks from '../components/HowItWorks.tsx'
import { syncAvailable } from '../sync/drive.ts'
import { syncNow, syncResultText } from '../sync/sync.ts'
import { GoalSlider, POMODORO_PITCH, PomodoroFields } from '../components/Pomodoro.tsx'
import { CHARACTERS, PETS } from '../game/traveler.ts'
import { LEVELS, STARTS_AS_BEGINNER } from '../school/levels.ts'
import { dailySplit } from '../study/session.ts'
import HomeCityWarning from '../components/HomeCityWarning.tsx'
import { routeDestination } from '../game/homeCity.ts'

// First launch: who is traveling. Everything can be changed later in Ajustes.

const ACCENTS: { value: Accent; icon: string; label: string; text: string }[] = [
  { value: 'US', icon: '🇺🇸', label: 'Americano (US)', text: 'O dos filmes, das séries e da maior parte da internet.' },
  { value: 'UK', icon: '🇬🇧', label: 'Britânico (UK)', text: 'O da Inglaterra, comum em escolas e provas internacionais.' },
]

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [homeCity, setHomeCity] = useState('')
  const [level, setLevel] = useState<EnglishLevel>('zero')
  const [character, setCharacter] = useState<CharacterChoice>('male')
  const [pet, setPet] = useState<PetChoice>('dog')
  const [petName, setPetName] = useState('')
  const [motorhomeName, setMotorhomeName] = useState('')
  const [cardsPerDay, setCardsPerDay] = useState(15)
  // No default: the learner picks the accent they want to hear first.
  const [accent, setAccent] = useState<Accent | null>(null)
  const [syncMessage, setSyncMessage] = useState<string | null>(null)

  // Already traveling on another device: bring the trip from Google Drive (the app then opens it).
  async function bringFromDrive() {
    setSyncMessage('Buscando a sua viagem no Drive…')
    try {
      const result = await syncNow({ interactive: true })
      setSyncMessage(result === 'up-to-date' ? 'Não achei uma viagem salva no seu Drive. Configure uma nova abaixo.' : syncResultText(result))
    } catch (e) {
      setSyncMessage(e instanceof Error ? e.message : 'Não deu para buscar a viagem.')
    }
  }
  const [goalMinutes, setGoalMinutes] = useState(DEFAULT_SETTINGS.dailyGoalMinutes)
  // Offered (and on by default) only for goals above half an hour.
  const [pomodoro, setPomodoro] = useState<Settings['pomodoro']>({ ...DEFAULT_SETTINGS.pomodoro, enabled: true })
  const longGoal = goalMinutes > POMODORO_GOAL_MINUTES

  async function finish() {
    const profile: Profile = {
      id: 'me', name: name.trim(), homeCity: homeCity.trim() || undefined, level, character, pet, petName: pet === 'none' ? undefined : petName.trim() || undefined,
      motorhomeName: motorhomeName.trim() || 'Motorhome', language: 'en', createdAt: new Date(),
    }
    const settings = await getSettings()
    // Right after the setup, the app opens on the study tips.
    window.location.hash = '#/dicas'
    await db.transaction('rw', db.profile, db.settings, async () => {
      await db.settings.put({ ...settings, accent: accent ?? settings.accent, cardsPerDay, dailyGoalMinutes: goalMinutes, pomodoro: { ...pomodoro, enabled: longGoal && pomodoro.enabled !== false }, beginnerMode: STARTS_AS_BEGINNER.includes(level) })
      await db.profile.put(profile)
    })
  }

  return (
    <section className="screen onboarding">
      <p className="eyebrow">WordTrip · Configuração da viagem</p>
      {step === 0 && (
        <div className="card">
          <h1>Bem-vindo a bordo! 🚐</h1>
          <p>O WordTrip ensina vocabulário de inglês com cards e uma viagem de motorhome. Funciona assim:</p>
          <HowItWorks />
          <p className="muted">Dá para rever tudo isso depois em Ajustes → Abrir o manual.</p>
          <button className="button primary" onClick={() => setStep(1)}>Vamos lá!</button>
          {syncAvailable() && (
            <>
              <button className="button" onClick={() => void bringFromDrive()}>☁️ Já viajo em outro aparelho: trazer do Google Drive</button>
              {syncMessage && <p role="status">{syncMessage}</p>}
            </>
          )}
        </div>
      )}
      {step === 1 && (
        <div className="card">
          <h2>Quem é você?</h2>
          <label className="field">
            Como você se chama?
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" />
          </label>
          <label className="field">
            De qual cidade você parte?
            <input value={homeCity} onChange={(e) => setHomeCity(e.target.value)} placeholder="Ex.: Santo André" />
          </label>
          <HomeCityWarning name={homeCity} />
          <p className="muted">É a primeira parada da viagem. Depois a rota segue por São Paulo, Rio de Janeiro e outras cidades até Nova York.</p>
          <button className="button primary" disabled={!name.trim() || !!routeDestination(homeCity)} onClick={() => setStep(2)}>Continuar</button>
        </div>
      )}
      {step === 2 && (
        <div className="card">
          <h2>Qual é o seu nível de inglês hoje?</h2>
          <p className="muted">Assim a viagem começa no ponto certo para você. Dá para mudar o modo iniciante depois nos Ajustes.</p>
          <div className="level-list">
            {LEVELS.map((l) => (
              <button key={l.value} className="choice level-choice" aria-pressed={level === l.value} onClick={() => setLevel(l.value)}>
                <strong>{l.icon} {l.label}</strong>
                <span className="muted">{l.text}</span>
              </button>
            ))}
          </div>
          <p className="level-plan">{LEVELS.find((l) => l.value === level)?.plan}</p>
          <h2>Qual sotaque você quer ouvir primeiro?</h2>
          <p className="muted">É o sotaque do áudio e o primeiro IPA (Alfabeto Fonético Internacional) mostrado. O outro continua disponível em cada card, e dá para trocar depois nos Ajustes.</p>
          <div className="level-list">
            {ACCENTS.map((a) => (
              <button key={a.value} className="choice level-choice" aria-pressed={accent === a.value} onClick={() => setAccent(a.value)}>
                <strong>{a.icon} {a.label}</strong>
                <span className="muted">{a.text}</span>
              </button>
            ))}
          </div>
          <div className="row">
            <button className="button" onClick={() => setStep(1)}>Voltar</button>
            <button className="button primary" disabled={!accent} onClick={() => setStep(3)}>Continuar</button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="card">
          <h2>Quem vai dirigir?</h2>
          <div className="choice-grid">
            {CHARACTERS.map((c) => (
              <button key={c.value} className="choice big-choice" aria-pressed={character === c.value} onClick={() => setCharacter(c.value)}>
                <span className="big-emoji">{c.icon}</span>{c.label}
              </button>
            ))}
          </div>
          <h2>Vai levar um pet?</h2>
          <div className="choice-grid three">
            {PETS.map((p) => (
              <button key={p.value} className="choice big-choice" aria-pressed={pet === p.value} onClick={() => setPet(p.value)}>
                <span className="big-emoji">{p.icon}</span>{p.label}
              </button>
            ))}
          </div>
          {pet !== 'none' && (
            <label className="field">
              Nome do {pet === 'dog' ? 'cachorro' : 'gato'}
              <input value={petName} onChange={(e) => setPetName(e.target.value)} placeholder="Opcional" />
            </label>
          )}
          <div className="row">
            <button className="button" onClick={() => setStep(2)}>Voltar</button>
            <button className="button primary" onClick={() => setStep(4)}>Continuar</button>
          </div>
        </div>
      )}
      {step === 4 && (
        <div className="card">
          <h2>Dê um nome ao seu motorhome</h2>
          <p className="muted">Ele é a sua casa na estrada e aparece no mapa.</p>
          <label className="field">
            Nome do motorhome
            <input autoFocus value={motorhomeName} onChange={(e) => setMotorhomeName(e.target.value)} placeholder="Ex.: Pé na Estrada" />
          </label>
          <h2>Quantos cards por dia?</h2>
          <input type="range" min={10} max={100} step={5} value={cardsPerDay} onChange={(e) => setCardsPerDay(Number(e.target.value))} className="slider" aria-label="Cards por dia" />
          <p className="muted"><strong>{cardsPerDay}</strong> por dia: {dailySplit(cardsPerDay).reviews} revisões + {dailySplit(cardsPerDay).fresh} palavras novas. O padrão é 15; dá para mudar depois nos Ajustes.</p>
          <h2>Quanto tempo por dia você pretende estudar?</h2>
          <GoalSlider minutes={goalMinutes} onChange={setGoalMinutes} />
          {longGoal && (
            <div className="tip">
              <p><strong>🅿️ Paradas para descanso (pomodoro)</strong></p>
              <p>{POMODORO_PITCH}</p>
              <PomodoroFields config={pomodoro} onChange={setPomodoro} />
            </div>
          )}
          <div className="row">
            <button className="button" onClick={() => setStep(3)}>Voltar</button>
            <button className="button primary" onClick={() => void finish()}>Pegar a estrada! 🚐</button>
          </div>
        </div>
      )}
    </section>
  )
}
