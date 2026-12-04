import type { SchoolLesson } from '../db/db.ts'
import { lessonId, RANGER, STAGES as IPA_STAGES } from '../ipa/camping.ts'
import { stageLessonId, STAGES as DICTATION_STAGES } from '../dictation/trail.ts'
import { CHALLENGES as DIRECTIONS, directionsLessonId } from '../directions/trail.ts'
import { GROUPS as GRAMMAR_GROUPS, grammarLessonId } from '../grammar/trail.ts'
import { TOPICS as TENSES } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import { FINAL_BOSS, NUMBER_STAGES, NUMBERS_BADGE, numberLessonId, stageTitle } from '../numbers/trail.ts'

// The mini bosses of the side trails (IPA, dictation and numbers), for the Dashboard and the monthly report.
// They keep only the best score and when they were first beaten.

export interface TrailBoss { id: string; trail: 'IPA' | 'Ditado' | 'Números' | 'Direções' | 'Gramática'; name: string }

export const TRAIL_BOSSES: TrailBoss[] = [
  ...IPA_STAGES.map((s, i) => ({ id: lessonId(s.id), trail: 'IPA' as const, name: `Desafio ${i + 1} · ${s.name}` })),
  { id: lessonId(RANGER.id), trail: 'IPA', name: `Chefão final · ${RANGER.name}` },
  ...DICTATION_STAGES.map((s, i) => ({ id: stageLessonId(s.id), trail: 'Ditado' as const, name: `Desafio ${i + 1} · ${s.name}` })),
  ...NUMBER_STAGES.map((s) => ({ id: numberLessonId(s.id), trail: 'Números' as const, name: stageTitle(s) })),
  { id: numberLessonId(FINAL_BOSS.id), trail: 'Números', name: `Chefão final · ${FINAL_BOSS.name}` },
  ...DIRECTIONS.map((c, i) => ({ id: directionsLessonId(c.id), trail: 'Direções' as const, name: `Desafio ${i + 1} · ${c.name}` })),
  ...GRAMMAR_GROUPS.flatMap((g) => g.challenges.map((ch, i) => ({
    id: grammarLessonId(ch.topic), trail: 'Gramática' as const,
    name: `${g.name} · Desafio ${i + 1} · ${[...TENSES, ...RULE_TOPICS].find((t) => t.id === ch.topic)?.label ?? ch.topic}`,
  }))),
]

export const TRAIL_ICON: Record<TrailBoss['trail'], string> = { IPA: '🏕️', Ditado: '🎧', Números: '🔢', Direções: '🧭', Gramática: '📝' }

/** The trail bosses already faced, with their record. */
export function trailBossRecords(lessons: SchoolLesson[]) {
  const byId = new Map(lessons.map((l) => [l.id, l]))
  return TRAIL_BOSSES.flatMap((b) => {
    const l = byId.get(b.id)
    // A numbers stage row exists as soon as it is practiced; it counts once the boss was faced.
    return l && l.total > 0 ? [{ ...b, best: l.best, total: l.total, passedAt: l.passedAt }] : []
  })
}

/** Badges for the Mural de conquistas, won by beating a trail's final boss. */
export function trailBadges(lessons: SchoolLesson[]): { id: string; text: string; at: Date }[] {
  const final = lessons.find((l) => l.id === numberLessonId(FINAL_BOSS.id))
  return final?.passedAt ? [{ id: final.id, text: NUMBERS_BADGE, at: final.passedAt }] : []
}
