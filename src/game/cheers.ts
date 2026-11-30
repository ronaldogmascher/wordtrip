import type { StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { CAMP_STOP } from './vacation.ts'

// Motivational pop-ups: at most one, at the end of a study session, and only for something new —
// a milestone reached, a better week than the last one, or last month's report being ready. Each
// one is shown once (its id is kept in the settings). Kept free of React and the database.

export interface Cheer {
  id: string
  icon: string
  title: string
  text: string
  /** Where the pop-up's button goes (defaults to just closing it). */
  link?: { to: string; label: string }
}

export interface CheerStats {
  streak: number
  learned: number
  words: number
  km: number
  weekMinutes: number
  lastWeekMinutes: number
  now: Date
  /** `YYYY-MM` of last month, when the learner studied in it. */
  lastMonthWithStudy?: string
}

const STREAKS = [3, 7, 14, 30, 60, 100, 200, 365]
const LEARNED = [10, 50, 100, 250, 500, 1000, 2000, 3000, 4000]
const WORDS = [25, 100, 300, 600, 1200, 2500, 4000]
const KMS = [1000, 5000, 10_000, 25_000, 50_000, 100_000]

const fmt = (n: number) => n.toLocaleString('pt-BR')
/** The biggest milestone reached, if any. */
const reached = (value: number, steps: number[]) => [...steps].reverse().find((s) => value >= s)

const DAY = 86_400_000

/** Active minutes in the last 7 days and in the 7 days before them. */
export function weekMinutes(days: StudyDay[], now: Date): { week: number; lastWeek: number } {
  const range = (from: number, to: number) => new Set(Array.from({ length: to - from }, (_, i) => localDate(new Date(+now - (from + i) * DAY))))
  const sum = (dates: Set<string>) => Math.round(days.filter((d) => dates.has(d.date)).reduce((s, d) => s + d.activeSeconds, 0) / 60)
  return { week: sum(range(0, 7)), lastWeek: sum(range(7, 14)) }
}

/** Monday of the current week, as an id for the weekly cheer. */
const weekKey = (now: Date) => localDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)))

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
export const monthName = (month: string) => `${MONTHS[Number(month.slice(5, 7)) - 1]} de ${month.slice(0, 4)}`

export function pickCheer(s: CheerStats, shown: Set<string>): Cheer | null {
  const candidates: Cheer[] = []
  if (s.lastMonthWithStudy) {
    candidates.push({
      id: `report:${s.lastMonthWithStudy}`, icon: '🗓️', title: 'Seu relatório do mês está pronto',
      text: `O resumo de ${monthName(s.lastMonthWithStudy)} já está no Dashboard: dias de estudo, tempo, km, palavras novas e provas, comparados com o mês anterior.`,
      link: { to: '/painel', label: 'Ver o relatório' },
    })
  }
  const streak = reached(s.streak, STREAKS)
  if (streak) {
    candidates.push({
      id: `streak:${streak}`, icon: '🔥', title: `${streak} dias seguidos!`,
      text: streak === CAMP_STOP.unlockStreak
        ? `Um mês inteiro na estrada sem parar. Você ganhou a ${CAMP_STOP.icon} ${CAMP_STOP.name}: ${CAMP_STOP.daysPerSemester} dias de férias por semestre que não quebram a sequência. Agende no Dashboard.`
        : `A constância é o que faz as palavras ficarem. Continue assim: um pouco todo dia vale mais que muito de vez em quando.`,
    })
  }
  const learned = reached(s.learned, LEARNED)
  if (learned) candidates.push({ id: `learned:${learned}`, icon: '🟢', title: `${fmt(learned)} palavras aprendidas!`, text: `Já são ${fmt(s.learned)} palavras no verde, guardadas na memória de longo prazo. Elas voltam cada vez mais espaçadas para não serem esquecidas.` })
  const words = reached(s.words, WORDS)
  if (words) candidates.push({ id: `words:${words}`, icon: '📚', title: `${fmt(words)} palavras na bagagem!`, text: `Você já começou a estudar ${fmt(s.words)} palavras. Cada uma volta na hora certa até ficar verde.` })
  const km = reached(s.km, KMS)
  if (km) candidates.push({ id: `km:${km}`, icon: '🚐', title: `${fmt(km)} km rodados!`, text: `O motorhome já rodou ${fmt(s.km)} km. Cada km também é combustível para gastar na lojinha do posto.` })
  if (s.lastWeekMinutes > 0 && s.weekMinutes > s.lastWeekMinutes) {
    candidates.push({ id: `week:${weekKey(s.now)}`, icon: '📈', title: 'Semana melhor que a anterior!', text: `Nos últimos 7 dias foram ${s.weekMinutes} minutos de estudo, ${s.weekMinutes - s.lastWeekMinutes} a mais que nos 7 dias antes. Que ritmo!` })
  }
  return candidates.find((c) => !shown.has(c.id)) ?? null
}
