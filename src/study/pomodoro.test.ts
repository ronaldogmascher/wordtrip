import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS } from '../db/db.ts'
import { clock, endBreak, pomodoroOn, startState, tick } from './pomodoro.ts'

const config = { ...DEFAULT_SETTINGS.pomodoro, studyMinutes: 1, breakMinutes: 1, longBreakMinutes: 2, cyclesBeforeLongBreak: 2 }
const run = (state: ReturnType<typeof startState>, seconds: number, counts = true) => {
  let s = state
  for (let i = 0; i < seconds; i++) s = tick(s, config, counts)
  return s
}

describe('pomodoro', () => {
  it('is the classic 25/5, off by default for the default 30-minute goal', () => {
    expect(pomodoroOn(DEFAULT_SETTINGS.pomodoro)).toBe(false)
    expect(DEFAULT_SETTINGS.dailyGoalMinutes).toBe(30)
    expect(DEFAULT_SETTINGS.pomodoro).toMatchObject({ studyMinutes: 25, breakMinutes: 5, longBreakMinutes: 15, cyclesBeforeLongBreak: 4 })
    expect(pomodoroOn({ ...config, enabled: true })).toBe(true)
  })

  it('counts only the seconds that count', () => {
    expect(run(startState(config), 30, false).secondsLeft).toBe(60)
    expect(run(startState(config), 30).secondsLeft).toBe(30)
  })

  it('goes study → break → study, with a long break every few blocks', () => {
    const firstBreak = run(startState(config), 60)
    expect(firstBreak).toMatchObject({ phase: 'break', secondsLeft: 60, done: 1, long: false })
    const back = run(firstBreak, 60)
    expect(back).toMatchObject({ phase: 'study', secondsLeft: 60, done: 1 })
    const longBreak = run(back, 60)
    expect(longBreak).toMatchObject({ phase: 'break', secondsLeft: 120, done: 2, long: true })
  })

  it('skips a break', () => {
    expect(endBreak(run(startState(config), 60), config)).toMatchObject({ phase: 'study', secondsLeft: 60 })
  })

  it('shows the clock as m:ss', () => {
    expect(clock(905)).toBe('15:05')
  })
})
