import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { db, getSettings } from '../db/db.ts'
import { pickCheer, weekMinutes, type Cheer } from '../game/cheers.ts'
import { placementBonus } from '../game/placement.ts'
import { totalKm } from '../game/progress.ts'
import { lastMonthWithStudy } from '../game/reports.ts'
import { coveredDates } from '../game/shop.ts'
import { lightCounts, streak } from '../game/stats.ts'

// At the end of a study session: at most one motivational pop-up, only for something new.

export default function CheerPopup() {
  const [cheer, setCheer] = useState<Cheer | null>(null)
  useEffect(() => {
    let alive = true
    void (async () => {
      const [days, cards, purchases, attempts, settings] = await Promise.all([db.days.toArray(), db.cards.toArray(), db.purchases.toArray(), db.bossAttempts.toArray(), getSettings()])
      const now = new Date()
      const { week, lastWeek } = weekMinutes(days, now)
      const shown = new Set(settings.cheersShown ?? [])
      const picked = pickCheer({
        streak: streak(days, now, coveredDates(purchases)), learned: lightCounts(cards).learned, words: cards.length,
        km: totalKm(days, placementBonus(attempts)), weekMinutes: week, lastWeekMinutes: lastWeek, now, lastMonthWithStudy: lastMonthWithStudy(days, now),
      }, shown)
      if (!picked || !alive) return
      await db.settings.put({ ...settings, cheersShown: [...shown, picked.id] })
      setCheer(picked)
    })()
    return () => { alive = false }
  }, [])
  if (!cheer) return null
  const close = () => setCheer(null)
  return (
    <div className="sheet-backdrop" onClick={close}>
      <div className="sheet cheer" role="dialog" aria-label={cheer.title} onClick={(e) => e.stopPropagation()}>
        <button className="sheet-close icon" onClick={close} aria-label="Fechar">✕</button>
        <p className="cheer-icon" aria-hidden="true">{cheer.icon}</p>
        <h2>{cheer.title}</h2>
        <p>{cheer.text}</p>
        <div className="row">
          {cheer.link && <Link className="button primary" to={cheer.link.to}>{cheer.link.label}</Link>}
          <button className={cheer.link ? '' : 'primary'} onClick={close}>Continuar</button>
        </div>
      </div>
    </div>
  )
}
