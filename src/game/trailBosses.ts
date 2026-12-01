import type { SchoolLesson } from '../db/db.ts'
import { lessonId, RANGER, STAGES as IPA_STAGES } from '../ipa/camping.ts'
import { stageLessonId, STAGES as DICTATION_STAGES } from '../dictation/trail.ts'

// The mini bosses of the side trails (IPA and dictation), for the Dashboard and the monthly report.
// They keep only the best score and when they were first beaten.

export interface TrailBoss { id: string; trail: 'IPA' | 'Ditado'; name: string }

export const TRAIL_BOSSES: TrailBoss[] = [
  ...IPA_STAGES.map((s, i) => ({ id: lessonId(s.id), trail: 'IPA' as const, name: `Etapa ${i + 1} · ${s.name}` })),
  { id: lessonId(RANGER.id), trail: 'IPA', name: `Chefão final · ${RANGER.name}` },
  ...DICTATION_STAGES.map((s, i) => ({ id: stageLessonId(s.id), trail: 'Ditado' as const, name: `Etapa ${i + 1} · ${s.name}` })),
]

/** The trail bosses already faced, with their record. */
export function trailBossRecords(lessons: SchoolLesson[]) {
  const byId = new Map(lessons.map((l) => [l.id, l]))
  return TRAIL_BOSSES.flatMap((b) => {
    const l = byId.get(b.id)
    return l ? [{ ...b, best: l.best, total: l.total, passedAt: l.passedAt }] : []
  })
}
