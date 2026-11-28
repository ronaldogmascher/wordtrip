import { clock, type PomodoroState } from '../study/pomodoro.ts'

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
