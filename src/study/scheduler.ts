import { createEmptyCard, fsrs, Rating, State, type Card as FsrsCard, type Grade } from 'ts-fsrs'
import type { AnswerMode, CardSource, FsrsCard as StoredCard, StudyCard } from '../db/db.ts'

const scheduler = fsrs({ enable_fuzz: true })

/** Interval (days) from which a sense counts as learned (green). */
export const LEARNED_DAYS = 21

/** Traffic light: red = discovering (answered wrong or forgotten), yellow = learning, green = learned.
 * A card never answered has no light at all. */
export type Light = 'discovering' | 'learning' | 'learned'

/** The stored FSRS card, plus whether its last answer was wrong. */
export type TrackedCard = StoredCard

/** One FSRS step that also remembers whether the answer was wrong. */
function step(card: FsrsCard, now: Date, rating: Grade): TrackedCard {
  return { ...scheduler.next(card, now, rating).card, missed: rating === Rating.Again }
}

export function newStudyCard(senseId: string, source: CardSource, now: Date, mode: AnswerMode = 'choice'): StudyCard {
  return {
    id: `${senseId}#meaning`,
    senseId,
    kind: 'meaning',
    mode,
    choiceStreak: 0,
    typingFailStreak: 0,
    source,
    fsrs: createEmptyCard(now),
    createdAt: now,
  }
}

/** Traffic-light state of a card: none while it was never answered, red after a wrong answer
 * (until the next right one), then yellow, and green from an interval of 21 days. */
export function lightOf(card: TrackedCard): Light | undefined {
  if (card.state === State.New) return undefined
  // Older cards don't know their last answer: keep the old rule for them until they are answered again.
  if (card.missed ?? card.state !== State.Review) return 'discovering'
  return card.state === State.Review && card.scheduled_days >= LEARNED_DAYS ? 'learned' : 'learning'
}

/** Adds a card to traffic-light counts; a card never answered is left out. */
export function addLight(counts: Record<Light, number>, card: TrackedCard) {
  const light = lightOf(card)
  if (light) counts[light]++
}

/**
 * Whether a card counts toward a boss: yellow or green, exactly what the screens say ("80% em 🟡/🟢").
 * Until 1.37 it also needed the card past its first steps, so a yellow card could be left out.
 */
export const countsForBoss = (card: FsrsCard) => {
  const light = lightOf(card)
  return light === 'learning' || light === 'learned'
}

/** Probability (0–1) that the learner still remembers the card now. */
export function retrievability(card: FsrsCard, now: Date): number {
  if (card.state === State.New) return 0
  return scheduler.get_retrievability(card, now, false)
}

export interface ReviewResult {
  card: StudyCard
}

/**
 * Applies an answer to a card: FSRS scheduling plus the multiple-choice → typing rule
 * (2 correct choices in a row with score ≥ 7 → typing; 2 typing failures in a row → back to choice).
 */
export function applyReview(
  card: StudyCard,
  rating: Grade,
  score: number,
  correct: boolean,
  now: Date,
): StudyCard {
  const next = step(card.fsrs, now, rating)
  let { mode, choiceStreak, typingFailStreak } = card

  if (mode === 'choice') {
    choiceStreak = correct && score >= 7 ? choiceStreak + 1 : 0
    if (choiceStreak >= 2) {
      mode = 'typing'
      choiceStreak = 0
      typingFailStreak = 0
    }
  } else {
    typingFailStreak = correct ? 0 : typingFailStreak + 1
    if (typingFailStreak >= 2) {
      mode = 'choice'
      typingFailStreak = 0
      choiceStreak = 0
    }
  }

  return { ...card, fsrs: next, mode, choiceStreak, typingFailStreak }
}

/** Plain FSRS step, for cards outside the word route (e.g. IPA sounds). */
export function scheduleFsrs(card: FsrsCard, now: Date, rating: Grade): TrackedCard {
  return step(card, now, rating)
}

/** "Já sei": the learner answered a new card right on the first try, without help. */
export function applyKnownShortcut(card: StudyCard, now: Date): StudyCard {
  const once = step(card.fsrs, now, Rating.Easy)
  return { ...card, fsrs: once, mode: 'typing', choiceStreak: 0, typingFailStreak: 0 }
}
