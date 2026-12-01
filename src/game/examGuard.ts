import { useEffect } from 'react'

// While a test is running, leaving its screen loses the try. The tab bar asks first, and closing
// or reloading the page gets the browser's own "leave this page?" prompt. Switching to another
// app and coming back is fine: the test stays where it was.

let running = false

export const LEAVE_EXAM_WARNING = 'ATENÇÃO: se você sair desta tela, a prova é cancelada e conta como uma tentativa perdida. Deseja sair mesmo assim?'

/** Marks a test as running while `active` is true. */
export function useExamGuard(active: boolean) {
  useEffect(() => {
    if (!active) return
    running = true
    const onUnload = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', onUnload)
    return () => {
      running = false
      window.removeEventListener('beforeunload', onUnload)
    }
  }, [active])
}

/** For links that leave the screen: true when no test is running or the traveler confirms. */
export const mayLeave = () => !running || window.confirm(LEAVE_EXAM_WARNING)
