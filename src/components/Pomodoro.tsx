import { clock, type PomodoroConfig, type PomodoroState } from '../study/pomodoro.ts'

// The pomodoro timer of a study session: a small chip while driving, and the rest stop screen.

export function PomodoroChip({ state }: { state: PomodoroState }) {
  return (
    <p className="pomodoro-chip" aria-label={`Próxima parada para descanso em ${clock(state.secondsLeft)}`}>
      🛣️ {clock(state.secondsLeft)} até a parada
    </p>
  )
}

export function RestStop({ state, onSkip }: { state: PomodoroState; onSkip: () => void }) {
  return (
    <div className="card rest-stop">
      <span className="rest-stop-icon" aria-hidden="true">🅿️</span>
      <h2>{state.long ? 'Parada longa para descanso' : 'Parada para descanso'}</h2>
      <p className="rest-stop-clock">{clock(state.secondsLeft)}</p>
      <p>Você rodou {state.done} {state.done === 1 ? 'trecho' : 'trechos'} de estudo seguidos. Estique as pernas, beba água e olhe para longe da tela. O cérebro fixa melhor as palavras com essas pausas.</p>
      <button className="primary" onClick={onSkip}>🚐 Voltar para a estrada agora</button>
      <p className="muted">Quando a pausa acabar, o estudo continua de onde parou.</p>
    </div>
  )
}

const FIELDS = [
  ['studyMinutes', 'Minutos de estudo', 5, 60],
  ['breakMinutes', 'Minutos de pausa', 1, 15],
  ['longBreakMinutes', 'Pausa longa (minutos)', 5, 30],
  ['cyclesBeforeLongBreak', 'Pausa longa a cada (trechos)', 2, 8],
] as const

/** The on/off switch and the minutes, used in the first setup and in Ajustes. */
export function PomodoroFields({ config, onChange }: { config: PomodoroConfig; onChange: (config: PomodoroConfig) => void }) {
  return (
    <>
      <label className="toggle">
        <input type="checkbox" checked={config.enabled !== false} onChange={(e) => onChange({ ...config, enabled: e.target.checked })} />
        Fazer pausas durante as sessões de estudo
      </label>
      {config.enabled !== false && (
        <div className="pomodoro-settings">
          {FIELDS.map(([key, label, min, max]) => (
            <label key={key} className="number-field">
              <span>{label}</span>
              <input type="number" inputMode="numeric" min={min} max={max} value={config[key]}
                onChange={(e) => onChange({ ...config, [key]: Math.min(max, Math.max(min, Number(e.target.value) || min)) })} />
            </label>
          ))}
        </div>
      )}
    </>
  )
}

export const POMODORO_PITCH = 'O pomodoro divide o estudo em trechos de 25 minutos com 5 de pausa, e uma pausa longa de 15 a cada 4 trechos. Para quem estuda mais de meia hora seguida, as pausas ajudam a manter a atenção e a fixar melhor as palavras. O cronômetro conta só o tempo em que você está estudando de verdade, e a pausa espera você terminar o card.'

/** Daily study goal in minutes, shown as h:mm. */
export function GoalSlider({ minutes, onChange }: { minutes: number; onChange: (minutes: number) => void }) {
  return (
    <>
      <input type="range" min={10} max={120} step={5} value={minutes} onChange={(e) => onChange(Number(e.target.value))} className="slider-plain" aria-label="Meta de estudo por dia em minutos" />
      <p className="muted"><strong>{Math.floor(minutes / 60)}:{String(minutes % 60).padStart(2, '0')}</strong> por dia ({minutes} min). Dá para mudar depois nos Ajustes.</p>
    </>
  )
}
