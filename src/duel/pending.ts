// A duel link opened by someone who has not set up the app yet. The onboarding replaces the
// screen, so the link is kept in the browser and offered on the home screen afterwards.

const KEY = 'wordtrip:pending-duel'

export function rememberPendingDuel(hash: string) {
  if (!hash.startsWith('#/duelo?d=')) return
  try {
    localStorage.setItem(KEY, hash.slice(1))
  } catch {
    // Storage blocked (private mode): the friend can open the link again.
  }
}

/** The route of the pending duel (e.g. `/duelo?d=…`), or null. */
export function pendingDuel(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function clearPendingDuel() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // Nothing to clear.
  }
}
