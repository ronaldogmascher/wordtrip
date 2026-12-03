import { useEffect } from 'react'

// While a test is running, leaving its screen loses the try. The tab bar asks first, and closing
// or reloading the page gets the browser's own "leave this page?" prompt. Switching to another
// app and coming back is fine: the test stays where it was.

let running: string | null = null

export const LEAVE_EXAM_WARNING = 'ATENÇÃO: se você sair desta tela, a prova é cancelada e conta como uma tentativa perdida. Deseja sair mesmo assim?'

/** Trail mini bosses have no limit of tries: leaving only starts the test over. */
export const LEAVE_TRAIL_BOSS_WARNING = 'Se você sair desta tela, o mini chefão é interrompido e recomeça do zero na próxima vez. Deseja sair mesmo assim?'

/** Marks a test as running while `active` is true (`trail`: a free trail mini boss, softer warning). */
export function useExamGuard(active: boolean, trail = false) {
  useEffect(() => {
    if (!active) return
    running = trail ? LEAVE_TRAIL_BOSS_WARNING : LEAVE_EXAM_WARNING
    const onUnload = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', onUnload)
    return () => {
      running = null
      window.removeEventListener('beforeunload', onUnload)
    }
  }, [active, trail])
}

/** For links that leave the screen: true when no test is running or the traveler confirms. */
export const mayLeave = () => !running || window.confirm(running)
