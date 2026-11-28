import type { Settings } from '../db/db.ts'

// Pomodoro, the WordTrip way: drive for a while, then pull over for a short rest ("parada para
// descanso"). Study time counts only while the learner is active; the rest counts the clock.
// The state lives in memory for the whole visit, so leaving a session and starting another keeps
// the same cycle. Pure functions here, the timer is in the Study screen.

export type PomodoroConfig = Settings['pomodoro']

export interface PomodoroState {
  phase: 'study' | 'break'
  secondsLeft: number
  /** Study blocks finished so far in this visit. */
  done: number
  /** Whether the current break is the long one. */
  long: boolean
  /** The card the learner was on when the break came due (the rest waits for it to be finished). */
  breakAt?: number
}

export const pomodoroOn = (config: PomodoroConfig) => config.enabled !== false

export const startState = (config: PomodoroConfig): PomodoroState => ({ phase: 'study', secondsLeft: config.studyMinutes * 60, done: 0, long: false })

/**
 * One second later, when that second counts: in study, only while the learner is active; in a
 * break, only while the rest screen is showing (it waits for the current card to be finished).
 * The end of a study block starts a break (a long one every few blocks), and the end of a break
 * starts the next study block.
 */
export function tick(state: PomodoroState, config: PomodoroConfig, counts: boolean): PomodoroState {
  if (!counts) return state
  const secondsLeft = state.secondsLeft - 1
  if (secondsLeft > 0) return { ...state, secondsLeft }
  if (state.phase === 'study') {
    const done = state.done + 1
    const long = config.cyclesBeforeLongBreak > 0 && done % config.cyclesBeforeLongBreak === 0
    return { phase: 'break', secondsLeft: (long ? config.longBreakMinutes : config.breakMinutes) * 60, done, long }
  }
  return endBreak(state, config)
}

/** Back on the road: a new study block (also used to skip a break). */
export const endBreak = (state: PomodoroState, config: PomodoroConfig): PomodoroState =>
  ({ phase: 'study', secondsLeft: config.studyMinutes * 60, done: state.done, long: false })

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

let current: PomodoroState | null = null

/** The visit's pomodoro, started on first use. */
export function loadPomodoro(config: PomodoroConfig): PomodoroState {
  if (!current) current = startState(config)
  return current
}

export function savePomodoro(state: PomodoroState) {
  current = state
}
