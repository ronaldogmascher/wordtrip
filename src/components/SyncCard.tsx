import { useState } from 'react'
import { InfoIcon } from './Info.tsx'
import { savedToken, syncAvailable } from '../sync/drive.ts'
import { disconnect, syncNow, syncResultText } from '../sync/sync.ts'
import { useSyncState } from '../sync/useSync.ts'

// "Sincronizar com o Google Drive": the full card in Ajustes, a compact one on Home when a tap is
// needed (Google's login expired or both sides changed).

const STALE_MS = 30 * 60_000

const when = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

export default function SyncCard({ compact = false }: { compact?: boolean }) {
  const sync = useSyncState()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  // Taken once per render: Home asks for a tap when the last sync is old and Google's login expired.
  const [now] = useState(() => Date.now())

  if (!syncAvailable()) return null
  const stale = !sync.lastSyncAt || now - new Date(sync.lastSyncAt).getTime() > STALE_MS
  if (compact && !(sync.connected && (sync.conflict || (stale && !savedToken())))) return null

  const run = async (keep?: 'device' | 'drive') => {
    setBusy(true)
    setMessage(null)
    try {
      setMessage(syncResultText(await syncNow({ interactive: true, keep })))
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Não deu para sincronizar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card settings-group sync-card">
      <h2>☁️ Sincronizar com o Google Drive{compact && <> <InfoIcon>Este aviso aparece quando o Google pede um toque para continuar sincronizando, ou quando este aparelho e o Drive mudaram ao mesmo tempo e você precisa escolher qual viagem fica.</InfoIcon></>}</h2>
      {!compact && (
        <p className="muted">Guarda a sua viagem no seu próprio Google Drive, numa pasta escondida que só o WordTrip enxerga, e deixa o celular e o computador iguais. O app sincroniza sozinho ao abrir e ao sair; de vez em quando o Google pede para você tocar em sincronizar de novo.</p>
      )}
      {sync.conflict ? (
        <div className="warning">
          <p>Este aparelho e o Drive mudaram desde a última sincronização. Qual viagem fica? A outra é substituída.</p>
          <div className="row">
            <button className="button" disabled={busy} onClick={() => void run('device')}>📱 A deste aparelho</button>
            <button className="button" disabled={busy} onClick={() => void run('drive')}>☁️ A do Drive</button>
          </div>
        </div>
      ) : (
        <button className="button primary" disabled={busy} onClick={() => void run()}>
          {busy ? 'Sincronizando…' : sync.connected ? '🔄 Sincronizar agora' : 'Conectar ao Google Drive'}
        </button>
      )}
      {sync.lastSyncAt && <p className="muted">Última sincronização: {when(sync.lastSyncAt)}</p>}
      {message && <p role="status">{message}</p>}
      {!compact && sync.connected && (
        <button className="button" onClick={() => { disconnect(); setMessage('Desconectado. Os dados continuam neste aparelho e no Drive.') }}>Desconectar deste aparelho</button>
      )}
    </div>
  )
}
