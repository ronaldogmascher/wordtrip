import type { ReviewEntry, SchoolLesson, StudyCard } from '../db/db.ts'
import { pickWeakWords } from './workshop.ts'

// The Oficina rival 🧰: when ten hard words pile up, Zé Ferrugem, a rival traveler, mocks them and
// challenges the learner to a ten-word mini boss. Winning gives ⛽ and a badge on the Mural; he
// comes back with the next ten. The words stay in the normal reviews either way.
// Each challenge is a schoolLessons row (rival:1, rival:2…) holding its words and record.

export const RIVAL = { name: 'Zé Ferrugem', icon: '🧰' }
export const RIVAL_WORDS = 10
/** Words right to win (the same 70% as every test). */
export const RIVAL_PASS = 0.7
export const RIVAL_FUEL = 150

export const rivalLessonId = (round: number) => `rival:${round}`
const roundOf = (l: SchoolLesson) => Number(l.id.slice('rival:'.length))

/** The challenges started so far, in order. */
export const rivalRounds = (lessons: SchoolLesson[]) =>
  lessons.filter((l) => l.id.startsWith('rival:')).sort((a, b) => roundOf(a) - roundOf(b))

export interface RivalChallenge { round: number; senseIds: string[]; started: boolean }

/**
 * The challenge waiting for the learner: one started and not won yet (same words until won), or a
 * new one when ten weak words not beaten before have piled up. `usable` leaves out what can't be
 * asked (dialogue lines).
 */
export function rivalChallenge(
  cards: StudyCard[], reviews: ReviewEntry[], lessons: SchoolLesson[], now: Date, usable: (senseId: string) => boolean = () => true,
): RivalChallenge | null {
  const rounds = rivalRounds(lessons)
  const open = rounds.find((r) => !r.passedAt && r.senseIds?.length)
  if (open) return { round: roundOf(open), senseIds: open.senseIds!, started: true }
  const beaten = new Set(rounds.flatMap((r) => r.senseIds ?? []))
  const fresh = pickWeakWords(cards, reviews, now, Infinity).filter((id) => !beaten.has(id) && usable(id))
  if (fresh.length < RIVAL_WORDS) return null
  return { round: rounds.length + 1, senseIds: fresh.slice(0, RIVAL_WORDS), started: false }
}

export const rivalWins = (lessons: SchoolLesson[]) => rivalRounds(lessons).filter((r) => r.passedAt)
/** ⛽ won from the rival, added to the fuel bonus. */
export const rivalFuel = (lessons: SchoolLesson[]) => rivalWins(lessons).length * RIVAL_FUEL

/** Badges for the Mural de conquistas. */
export const rivalBadges = (lessons: SchoolLesson[]) =>
  rivalWins(lessons).map((r) => ({ id: r.id, text: `${RIVAL.icon} Venceu o ${RIVAL.name}${roundOf(r) > 1 ? ` (${roundOf(r)}ª vez)` : ''}`, at: r.passedAt! }))

const TAUNTS = [
  (w: string) => `Ô motorista! Ainda tropeçando em ${w}? No meu motorhome até o papagaio sabe essas. Duvido você acertar 7 de 10!`,
  (w: string) => `Olha quem voltou… Agora é ${w} que te deixa na mão? Meu motorhome enferrujado anda mais que o seu inglês. Aposta?`,
  (w: string) => `Fiquei sabendo que ${w} andam te dando trabalho. Vem cá que eu te mostro como se faz. Valendo combustível!`,
  (w: string) => `De novo eu! Juntei mais dez palavras que você vive errando, começando por ${w}. Quero ver passar dessa vez!`,
]

/** What Zé Ferrugem says, naming three of the words ("get, take e make"). */
export function taunt(round: number, lemmas: string[]): string {
  const three = lemmas.slice(0, 3).map((l) => `"${l}"`)
  const list = three.length > 1 ? `${three.slice(0, -1).join(', ')} e ${three[three.length - 1]}` : three[0] ?? 'essas palavras'
  return TAUNTS[(round - 1) % TAUNTS.length](list)
}
