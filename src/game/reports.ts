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

/** Report for any span of days, from `first` to `last` (inclusive, `YYYY-MM-DD`). */
function spanReport(key: string, first: string, last: string, current: boolean, days: StudyDay[], reviews: ReviewEntry[], attempts: BossAttempt[], covered: Set<string>, now: Date, lessons: SchoolLesson[]): MonthReport {
  const inSpan = (date: string) => date >= first && date <= last
  const inPeriod = days.filter((d) => inSpan(d.date))
  const studied = new Set(inPeriod.filter(isStudyDay).map((d) => d.date))
  // Best run of days in the span (studied or covered); covered days keep a run going without adding to it.
  let run = 0
  let bestStreak = 0
  const [y, m, d] = first.split('-').map(Number)
  for (let day = new Date(y, m - 1, d), date = first; date <= last; day.setDate(day.getDate() + 1), date = localDate(day)) {
    if (studied.has(date)) bestStreak = Math.max(bestStreak, ++run)
    else if (!covered.has(date)) run = 0
  }
  const spanReviews = reviews.filter((r) => !r.exam && inSpan(localDate(r.at)))
  const tries = realTries(attempts).filter((a) => inSpan(localDate(a.at)))
  const today = localDate(now)
  return {
    month: key,
    current,
    studyDays: studied.size,
    coveredDays: [...covered].filter((c) => inSpan(c) && !studied.has(c) && c <= today).length,
    bestStreak,
    minutes: Math.round(inPeriod.reduce((sum, x) => sum + x.activeSeconds, 0) / 60),
    km: inPeriod.reduce((sum, x) => sum + x.xp, 0),
    newWords: inPeriod.reduce((sum, x) => sum + x.newCards, 0),
    answers: spanReviews.length,
    correct: spanReviews.filter((r) => r.correct).length,
    cities: new Set(tries.filter((a) => a.passed && isCity(a.phaseId)).map((a) => a.phaseId)).size,
    tests: tries.length,
    testsPassed: tries.filter((a) => a.passed).length,
    trailBosses: TRAIL_BOSSES.filter((b) => {
      const at = lessons.find((l) => l.id === b.id)?.passedAt
      return at && inSpan(localDate(at))
    }).map((b) => `${b.trail} ${b.name}`),
  }
}

export function monthReport(month: string, days: StudyDay[], reviews: ReviewEntry[], attempts: BossAttempt[], covered: Set<string>, now: Date, lessons: SchoolLesson[] = []): MonthReport {
  const [y, m] = month.split('-').map(Number)
  const last = localDate(new Date(y, m, 0))
  return spanReport(month, `${month}-01`, last, month === localDate(now).slice(0, 7), days, reviews, attempts, covered, now, lessons)
}

/** Years with any study, the newest first. */
export function reportYears(days: StudyDay[]): string[] {
  return [...new Set(reportMonths(days).map((m) => m.slice(0, 4)))]
}

/** The whole year (`YYYY`), for the yearly report. */
export function yearReport(year: string, days: StudyDay[], reviews: ReviewEntry[], attempts: BossAttempt[], covered: Set<string>, now: Date, lessons: SchoolLesson[] = []): MonthReport {
  return spanReport(year, `${year}-01-01`, `${year}-12-31`, year === localDate(now).slice(0, 4), days, reviews, attempts, covered, now, lessons)
}

/** Everything since the first day studied (the "Acumulado histórico"). */
export function totalReport(days: StudyDay[], reviews: ReviewEntry[], attempts: BossAttempt[], covered: Set<string>, now: Date, lessons: SchoolLesson[] = []): MonthReport | undefined {
  const studied = days.filter(isStudyDay).map((d) => d.date).sort()
  if (!studied.length) return undefined
  return spanReport('total', studied[0], localDate(now), true, days, reviews, attempts, covered, now, lessons)
}
