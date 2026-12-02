import { resetOldNumbersTrail } from '../numbers/store.ts'
import { createBackup, decodeBackup, encodeBackup, restoreBackup } from '../db/backup.ts'
import { migrateKm } from '../game/kmMigration.ts'
import { db, getSettings } from '../db/db.ts'
import { downloadRemote, findRemote, forgetToken, savedToken, signIn, syncAvailable, uploadRemote } from './drive.ts'
import { decideSync, fingerprint } from './plan.ts'

// The sync flow: compare this device with the file in Drive and send or bring the whole trip.
// What this device last synced is kept in localStorage (it belongs to the device, not the trip).

const STATE_KEY = 'wordtrip:sync'

export interface SyncState {
  connected: boolean
  lastHash: string | null
  lastRemoteTime: string | null
  lastSyncAt: string | null
  /** Both sides changed: the learner picks which one to keep. */
  conflict: boolean
}

const EMPTY: SyncState = { connected: false, lastHash: null, lastRemoteTime: null, lastSyncAt: null, conflict: false }

let state: SyncState = readState()
const listeners = new Set<() => void>()

function readState(): SyncState {
  try {
    return { ...EMPTY, ...(JSON.parse(localStorage.getItem(STATE_KEY) ?? 'null') as Partial<SyncState> | null) }
  } catch {
    return EMPTY
  }
}

function setState(patch: Partial<SyncState>) {
  state = { ...state, ...patch }
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)) } catch { /* private mode */ }
  listeners.forEach((l) => l())
}

export const getSyncState = () => state
export function subscribeSync(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** The whole trip as the file's text, and a fingerprint that ignores the backup date. */
async function snapshot() {
  const backup = await createBackup(db)
  const text = encodeBackup(backup)
  const tables = { ...backup.tables, settings: backup.tables.settings?.map((s) => ({ ...(s as object), lastBackupAt: undefined })) }
  const empty = !backup.tables.cards?.length && !backup.tables.days?.length
  return { text, hash: fingerprint(encodeBackup({ ...backup, exportedAt: new Date(0), tables })), empty }
}

export type SyncResult = 'sent' | 'received' | 'up-to-date' | 'conflict' | 'needs-login'

const RESULT_TEXT: Record<SyncResult, string> = {
  sent: 'Viagem enviada para o Drive.',
  received: 'Viagem trazida do Drive. O app está igual ao outro aparelho.',
  'up-to-date': 'Tudo em dia: o Drive e este aparelho estão iguais.',
  conflict: 'Este aparelho e o Drive mudaram desde a última sincronização. Escolha qual viagem fica.',
  'needs-login': 'Toque em sincronizar para entrar de novo com o Google.',
}
export const syncResultText = (r: SyncResult) => RESULT_TEXT[r]

/**
 * One sync. `interactive` may open Google's window (only from a tap); `keep` settles a conflict.
 * Uploads also count as a backup, so the backup reminder does not nag.
 */
export async function syncNow({ interactive = false, keep }: { interactive?: boolean; keep?: 'device' | 'drive' } = {}): Promise<SyncResult> {
  if (!syncAvailable()) throw new Error('A sincronização ainda não está configurada.')
  const token = savedToken() ?? (interactive ? await signIn(!state.connected) : null)
  if (!token) return 'needs-login'
  if (!state.connected) setState({ connected: true })
  const [remote, local] = await Promise.all([findRemote(token), snapshot()])
  const action = keep === 'device' ? 'upload' : keep === 'drive' && remote ? 'download'
    : decideSync({ remoteTime: remote?.modifiedTime ?? null, lastRemoteTime: state.lastRemoteTime, localHash: local.hash, lastHash: state.lastHash, localEmpty: local.empty })
  const now = new Date()
  if (action === 'conflict') {
    setState({ conflict: true })
    return 'conflict'
  }
  if (action === 'upload') {
    const file = await uploadRemote(token, local.text, remote)
    await db.settings.put({ ...(await getSettings()), lastBackupAt: now })
    setState({ lastHash: local.hash, lastRemoteTime: file.modifiedTime, lastSyncAt: now.toISOString(), conflict: false })
    return 'sent'
  }
  if (action === 'download' && remote) {
    await restoreBackup(db, decodeBackup(await downloadRemote(token, remote)))
    await migrateKm()
    await resetOldNumbersTrail()
    setState({ lastHash: (await snapshot()).hash, lastRemoteTime: remote.modifiedTime, lastSyncAt: now.toISOString(), conflict: false })
    return 'received'
  }
  setState({ lastSyncAt: now.toISOString(), conflict: false })
  return 'up-to-date'
}

/** Quiet sync when the app opens or goes to the background, only while Google's token is valid. */
export async function autoSync(): Promise<SyncResult | null> {
  if (!syncAvailable() || !state.connected || state.conflict || !savedToken()) return null
  try { return await syncNow() } catch { return null /* tried again next time */ }
}

export function disconnect() {
  forgetToken()
  setState(EMPTY)
}
