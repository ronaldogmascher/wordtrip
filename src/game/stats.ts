import type { Sense, Topic } from '../content/types.ts'
import { type ReviewEntry, type StudyCard, type StudyDay, isStudyDay } from '../db/db.ts'
import { lightOf, type Light } from '../study/scheduler.ts'
import { localDate } from '../study/session.ts'

// Numbers for the Painel (stats screen). Pure functions over the local data, so they are easy to test.

const DAY = 86_400_000

export function lightCounts(cards: StudyCard[]): Record<Light, number> {
  const counts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  for (const c of cards) counts[lightOf(c.fsrs)]++
  return counts
}

/**
 * Days in a row with study, counting back from today (or from yesterday, if today has none yet).
 * Days covered by a spare tire ("estepe") keep the streak going but do not add to it.
 */
export function streak(days: StudyDay[], now: Date, covered: Set<string> = new Set()): number {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  let day = new Date(now)
  if (!studied.has(localDate(day))) day = new Date(+day - DAY)
  let count = 0
  for (;;) {
    const date = localDate(day)
    if (studied.has(date)) count++
    else if (!covered.has(date)) break
    day = new Date(+day - DAY)
  }
  return count
}

export interface DayBar {
  date: string
  /** Short label, e.g. "sáb". */
  label: string
  value: number
}

const WEEKDAY = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']

/** Minutes studied on each of the last `count` days, oldest first. */
export function minutesPerDay(days: StudyDay[], now: Date, count = 7): DayBar[] {
  const byDate = new Map(days.map((d) => [d.date, d]))
  return Array.from({ length: count }, (_, i) => {
    const day = new Date(+now - (count - 1 - i) * DAY)
    const date = localDate(day)
    return { date, label: WEEKDAY[day.getDay()], value: Math.round((byDate.get(date)?.activeSeconds ?? 0) / 60) }
  })
}

/** Reviews due on each of the next `count` days (today includes the overdue ones). */
export function forecast(cards: StudyCard[], now: Date, count = 7): DayBar[] {
  const bars = Array.from({ length: count }, (_, i) => {
    const day = new Date(+now + i * DAY)
    return { date: localDate(day), label: i === 0 ? 'hoje' : WEEKDAY[day.getDay()], value: 0 }
  })
  const index = new Map(bars.map((b, i) => [b.date, i]))
  for (const c of cards) {
    const due = c.fsrs.due <= now ? 0 : index.get(localDate(c.fsrs.due))
    if (due !== undefined) bars[due].value++
  }
  return bars
}

export interface Accuracy {
  answers: number
  correct: number
  withTranslation: number
}

/** Answers in the last `days` days. */
export function accuracy(reviews: ReviewEntry[], now: Date, days = 30): Accuracy {
  const since = +now - days * DAY
  const recent = reviews.filter((r) => +r.at >= since)
  return {
    answers: recent.length,
    correct: recent.filter((r) => r.correct).length,
    withTranslation: recent.filter((r) => r.usedTranslation).length,
  }
}

export interface HardWord {
  sense: Sense
  card: StudyCard
  mistakes: number
}

/** The words the learner gets wrong most often: forgotten (lapses) plus wrong answers. */
export function hardestWords(cards: StudyCard[], reviews: ReviewEntry[], senses: Map<string, Sense>, limit = 10): HardWord[] {
  const wrong = new Map<string, number>()
  for (const r of reviews) if (!r.correct) wrong.set(r.cardId, (wrong.get(r.cardId) ?? 0) + 1)
  return cards
    .map((card) => ({ card, sense: senses.get(card.senseId), mistakes: (wrong.get(card.id) ?? 0) + card.fsrs.lapses }))
    .filter((w): w is HardWord => !!w.sense && w.mistakes > 0)
    .sort((a, b) => b.mistakes - a.mistakes || a.card.fsrs.stability - b.card.fsrs.stability)
    .slice(0, limit)
}

export interface TopicStats {
  topic: Topic
  total: number
  counts: Record<Light, number>
  answers: number
  correct: number
}

/** Cards and answers per topic, the topics with the most cards first. */
export function topicStats(cards: StudyCard[], reviews: ReviewEntry[], senses: Map<string, Sense>): TopicStats[] {
  const stats = new Map<Topic, TopicStats>()
  const get = (topic: Topic) => {
    let s = stats.get(topic)
    if (!s) stats.set(topic, (s = { topic, total: 0, counts: { discovering: 0, learning: 0, learned: 0 }, answers: 0, correct: 0 }))
    return s
  }
  for (const card of cards) {
    for (const topic of senses.get(card.senseId)?.topics ?? []) {
      const s = get(topic)
      s.total++
      s.counts[lightOf(card.fsrs)]++
    }
  }
  for (const r of reviews) {
    for (const topic of senses.get(r.senseId)?.topics ?? []) {
      const s = get(topic)
      s.answers++
      if (r.correct) s.correct++
    }
  }
  return [...stats.values()].filter((s) => s.total > 0).sort((a, b) => b.total - a.total)
}

/** Km and minutes over the last 7 days (today included). */
export function lastWeek(days: StudyDay[], now: Date): { km: number; minutes: number; answers: number } {
  const dates = new Set(Array.from({ length: 7 }, (_, i) => localDate(new Date(+now - i * DAY))))
  const week = days.filter((d) => dates.has(d.date))
  return {
    km: week.reduce((sum, d) => sum + d.xp, 0),
    minutes: Math.round(week.reduce((sum, d) => sum + d.activeSeconds, 0) / 60),
    answers: week.reduce((sum, d) => sum + d.cardsReviewed, 0),
  }
}

export type CalendarStatus = 'done' | 'spare' | 'camp' | 'missed' | 'today' | 'future' | 'before'

export interface CalendarDay {
  date: string
  day: number
  status: CalendarStatus
}

function dayStatuses(days: StudyDay[], covered: Set<string>, now: Date, camp: Set<string> = new Set()) {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  const first = [...studied].sort()[0]
  const today = localDate(now)
  return (date: string): CalendarStatus => {
    if (studied.has(date)) return 'done'
    if (camp.has(date)) return 'camp'
    if (covered.has(date)) return 'spare'
    if (date === today) return 'today'
    if (date > today) return 'future'
    if (!first || date < first) return 'before'
    return 'missed'
  }
}

/**
 * A month for the streak calendar (0 = this month, -1 = last month…), in weeks starting on
 * Sunday (null = padding). Days before the first study day are 'before', so a new traveler sees
 * no red flags.
 */
export function monthCalendar(days: StudyDay[], covered: Set<string>, now: Date, offset = 0, camp?: Set<string>): (CalendarDay | null)[][] {
  const statusOf = dayStatuses(days, covered, now, camp)
  const year = now.getFullYear()
  const month = now.getMonth() + offset
  const length = new Date(year, month + 1, 0).getDate()
  const cells: (CalendarDay | null)[] = Array.from({ length: new Date(year, month, 1).getDay() }, () => null)
  for (let day = 1; day <= length; day++) {
    const date = localDate(new Date(year, month, day))
    cells.push({ date, day, status: statusOf(date) })
  }
  while (cells.length % 7) cells.push(null)
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
}

/** This week, Sunday to Saturday (it may cross into another month). */
export function weekCalendar(days: StudyDay[], covered: Set<string>, now: Date, camp?: Set<string>): CalendarDay[] {
  const statusOf = dayStatuses(days, covered, now, camp)
  const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + i)
    const date = localDate(d)
    return { date, day: d.getDate(), status: statusOf(date) }
  })
}
