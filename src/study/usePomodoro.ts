import { useEffect, useRef, useState } from 'react'
import { getSettings } from '../db/db.ts'
import { IDLE_AFTER_SECONDS } from './activeTime.ts'
import { endBreak, loadPomodoro, pomodoroOn, savePomodoro, tick, type PomodoroConfig, type PomodoroState } from './pomodoro.ts'

/**
 * Runs the visit's pomodoro while `running`. `position` is the current card: a break that comes
 * due waits until that card is finished, and only then the rest screen shows and its clock runs.
 */
export function usePomodoro(running: boolean, position: number) {
  const [config, setConfig] = useState<PomodoroConfig | null>(null)
  const [state, setState] = useState<PomodoroState | null>(null)
  const lastInteraction = useRef(0)
  const positionRef = useRef(position)
  useEffect(() => {
    positionRef.current = position
  }, [position])

  useEffect(() => {
    void getSettings().then((s) => {
      if (!pomodoroOn(s.pomodoro)) return
      setConfig(s.pomodoro)
      // A break left pending by an earlier session shows right away in this one.
      const loaded = loadPomodoro(s.pomodoro)
      setState(loaded.phase === 'break' ? { ...loaded, breakAt: -1 } : loaded)
    })
  }, [])

  useEffect(() => {
    if (!running || !config) return
    lastInteraction.current = Date.now()
    const touch = () => (lastInteraction.current = Date.now())
    const events = ['pointerdown', 'keydown', 'touchstart'] as const
    events.forEach((e) => window.addEventListener(e, touch))
    const timer = setInterval(() => {
      setState((s) => {
        if (!s) return s
        const visible = document.visibilityState === 'visible'
        const active = visible && (Date.now() - lastInteraction.current) / 1000 <= IDLE_AFTER_SECONDS
        const resting = s.phase === 'break' && positionRef.current > (s.breakAt ?? -1)
        let next = tick(s, config, s.phase === 'study' ? active : resting)
        if (s.phase === 'study' && next.phase === 'break') next = { ...next, breakAt: positionRef.current }
        savePomodoro(next)
        return next
      })
    }, 1000)
    return () => {
      events.forEach((e) => window.removeEventListener(e, touch))
      clearInterval(timer)
    }
  }, [running, config])

  const skipBreak = () => {
    if (!state || !config) return
    const next = endBreak(state, config)
    savePomodoro(next)
    setState(next)
  }
  const resting = state?.phase === 'break' && position > (state.breakAt ?? -1)
  return { state, resting, skipBreak }
}

