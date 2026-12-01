import { isStudyDay, type BossAttempt, type ReviewEntry, type SchoolLesson, type StudyDay } from '../db/db.ts'
import { TRAIL_BOSSES } from './trailBosses.ts'
import { localDate } from '../study/session.ts'
import { realTries } from './testStats.ts'

// Monthly report ("Relatório do mês"): a summary of each month, worked out from the history kept on
// the device (days, answers, tests), so every past month stays available in the Dashboard.

export interface MonthReport {
  /** `YYYY-MM`. */
  month: string
  /** True for the month still running. */
  current: boolean
  studyDays: number
  /** Days kept by a spare tire or a camp stop. */
  coveredDays: number
  bestStreak: number
  minutes: number
  km: number
  newWords: number
  answers: number
  correct: number
  /** Cities whose boss was beaten in a real try (not skipped by a placement test). */
  cities: number
  tests: number
  testsPassed: number
  /** Side-trail mini bosses (IPA, dictation) beaten for the first time this month. */
  trailBosses: string[]
}

const monthOf = (date: string) => date.slice(0, 7)

/** Months with any study, the newest first (the current one included when studied). */
export function reportMonths(days: StudyDay[]): string[] {
  return [...new Set(days.filter(isStudyDay).map((d) => monthOf(d.date)))].sort().reverse()
}

/** Last month, `YYYY-MM`, if there was study in it. */
export function lastMonthWithStudy(days: StudyDay[], now: Date): string | undefined {
  const last = localDate(new Date(now.getFullYear(), now.getMonth() - 1, 1)).slice(0, 7)
  return days.some((d) => isStudyDay(d) && monthOf(d.date) === last) ? last : undefined
}

const isCity = (phaseId: string) => /^en:(a1|a2|b1|b2):\d+$/.test(phaseId)

export function monthReport(month: string, days: StudyDay[], reviews: ReviewEntry[], attempts: BossAttempt[], covered: Set<string>, now: Date, lessons: SchoolLesson[] = []): MonthReport {
  const inMonth = days.filter((d) => monthOf(d.date) === month)
  const studied = new Set(inMonth.filter(isStudyDay).map((d) => d.date))
  // Best run of days in the month (studied or covered); covered days keep a run going without adding to it.
  const [y, m] = month.split('-').map(Number)
  const length = new Date(y, m, 0).getDate()
  let run = 0
  let bestStreak = 0
  for (let day = 1; day <= length; day++) {
    const date = localDate(new Date(y, m - 1, day))
    if (studied.has(date)) bestStreak = Math.max(bestStreak, ++run)
    else if (!covered.has(date)) run = 0
  }
  const monthReviews = reviews.filter((r) => localDate(r.at).slice(0, 7) === month)
  const tries = realTries(attempts).filter((a) => localDate(a.at).slice(0, 7) === month)
  return {
    month,
    current: month === localDate(now).slice(0, 7),
    studyDays: studied.size,
    coveredDays: [...covered].filter((d) => monthOf(d) === month && !studied.has(d) && d <= localDate(now)).length,
    bestStreak,
    minutes: Math.round(inMonth.reduce((s, d) => s + d.activeSeconds, 0) / 60),
    km: inMonth.reduce((s, d) => s + d.xp, 0),
    newWords: inMonth.reduce((s, d) => s + d.newCards, 0),
    answers: monthReviews.length,
    correct: monthReviews.filter((r) => r.correct).length,
    cities: new Set(tries.filter((a) => a.passed && isCity(a.phaseId)).map((a) => a.phaseId)).size,
    tests: tries.length,
    testsPassed: tries.filter((a) => a.passed).length,
    trailBosses: TRAIL_BOSSES.filter((b) => {
      const at = lessons.find((l) => l.id === b.id)?.passedAt
      return at && localDate(at).slice(0, 7) === month
    }).map((b) => `${b.trail} ${b.name}`),
  }
}
