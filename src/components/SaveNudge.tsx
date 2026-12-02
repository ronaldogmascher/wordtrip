import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSettings } from '../db/db.ts'
import { autoSync, getSyncState } from '../sync/sync.ts'

/**
 * Shown when a lesson or a boss ends: with Google Drive connected the progress is synced quietly;
 * otherwise (or when that fails) a reminder links to the "seguro" (backup). Can be turned off in Ajustes.
 */
export default function SaveNudge() {
  const [view, setView] = useState<'none' | 'synced' | 'remind'>('none')
  useEffect(() => {
    let alive = true
    void (async () => {
      const settings = await getSettings()
      if (settings.saveNudge === false) return
      const result = getSyncState().connected ? await autoSync() : null
      if (alive) setView(result === 'sent' || result === 'up-to-date' || result === 'received' ? 'synced' : 'remind')
    })()
    return () => { alive = false }
  }, [])
  if (view === 'synced') return <p className="muted save-nudge">☁️ Progresso salvo no Google Drive.</p>
  if (view === 'remind') {
    return (
      <div className="warning save-nudge">
        <p>🛡️ Boa parada para salvar o progresso: renove o seguro do motorhome{getSyncState().connected ? ' ou sincronize com o Google Drive' : ''}.</p>
        <Link className="button" to="/ajustes">Ir para o seguro</Link>
        <p className="muted">Dá para desligar este lembrete em Ajustes.</p>
      </div>
    )
  }
  return null
}
