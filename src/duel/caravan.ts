import type { StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'

// Caravana: the learner's WhatsApp study group. The app writes the invite and suggests a weekly
// challenge, the same for everyone, so the group can compare on Sunday.

const DAY = 86_400_000

export type ChallengeKind = 'km' | 'days' | 'minutes' | 'answers'

export interface WeeklyChallenge {
  kind: ChallengeKind
  goal: number
  text: string
}

export const CHALLENGES: WeeklyChallenge[] = [
  { kind: 'km', goal: 2500, text: 'Rodar 2.500 km nesta semana' },
  { kind: 'days', goal: 5, text: 'Estudar em 5 dias desta semana' },
  { kind: 'minutes', goal: 90, text: 'Somar 90 minutos de estudo nesta semana' },
  { kind: 'answers', goal: 300, text: 'Responder 300 cards nesta semana' },
  { kind: 'days', goal: 7, text: 'Estudar todos os dias desta semana' },
  { kind: 'km', goal: 4000, text: 'Rodar 4.000 km nesta semana' },
]

/** Monday of the week of `now`, at midnight (weeks run Monday to Sunday, so Sunday is the day to compare). */
export function weekStart(now: Date): Date {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return new Date(+d - ((d.getDay() + 6) % 7) * DAY)
}

/** The week's challenge: the same for everybody, since it depends only on the date. */
export function challengeOf(now: Date): WeeklyChallenge {
  const weeks = Math.floor((+weekStart(now) - Date.UTC(2026, 0, 5)) / (7 * DAY))
  return CHALLENGES[((weeks % CHALLENGES.length) + CHALLENGES.length) % CHALLENGES.length]
}

/** How far the learner is in this week's challenge. */
export function challengeProgress(challenge: WeeklyChallenge, days: StudyDay[], now: Date): number {
  const start = weekStart(now)
  const dates = new Set(Array.from({ length: 7 }, (_, i) => localDate(new Date(+start + i * DAY + 12 * 3600_000))))
  const week = days.filter((d) => dates.has(d.date))
  if (challenge.kind === 'km') return week.reduce((s, d) => s + d.xp, 0)
  if (challenge.kind === 'minutes') return Math.round(week.reduce((s, d) => s + d.activeSeconds, 0) / 60)
  if (challenge.kind === 'answers') return week.reduce((s, d) => s + d.cardsReviewed, 0)
  return week.filter((d) => d.cardsReviewed > 0 || d.activeSeconds > 0).length
}

/** The ready-made message to start the WhatsApp group. */
export function caravanInvite(appUrl: string, name?: string): string {
  return [
    `🚐 Bora montar uma caravana no WordTrip?${name ? ` (convite de ${name})` : ''}`,
    'É um app grátis para aprender inglês numa viagem de motorhome até Nova York, e funciona até sem internet.',
    '',
    'Regras da caravana:',
    '• Todo domingo cada um posta o resumo da semana (fica no Painel), e quem rodou mais km puxa a fila.',
    '• Toda semana tem um desafio igual para todos, na tela Caravana do app.',
    '• Sexta é dia de duelo: mande um desafio por link para alguém do grupo.',
    '',
    `Baixe aqui: ${appUrl}`,
  ].join('\n')
}
