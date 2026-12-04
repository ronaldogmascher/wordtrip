import type { ExamMistake } from '../study/errorKind.ts'
import Dexie, { type EntityTable } from 'dexie'
import type { Card } from 'ts-fsrs'

/** The stored FSRS card, plus whether its last answer was wrong (cards saved before 1.24 lack it). */
export type FsrsCard = Card & { missed?: boolean }
import type { GapSentence, PartOfSpeech } from '../content/types.ts'

// Everything the learner produces lives here, in the browser's IndexedDB.
// Content (words, senses, phases) is static and lives in src/content.

export type CharacterChoice = 'male' | 'female'
export type PetChoice = 'dog' | 'cat' | 'none'
export type Accent = 'US' | 'UK'

/** Self-reported level: 'zero' and 'pre' start at the Autoescola; 'intermediate' and 'advanced' get a placement test. */
export type EnglishLevel = 'zero' | 'pre' | 'beginner' | 'intermediate' | 'advanced'

export interface Profile {
  id: 'me'
  name: string
  character: CharacterChoice
  pet: PetChoice
  petName?: string
  motorhomeName: string
  /** Where the trip starts (phase 1), chosen on first launch. */
  homeCity?: string
  /** English level the traveler reported on first launch; decides where the trip starts. */
  level?: EnglishLevel
  language: 'en'
  createdAt: Date
}

export interface Settings {
  id: 'app'
  /** Daily goal in cards: 70% of it (rounded down) goes to reviews, the rest to new words (see dailySplit). */
  cardsPerDay: number
  /** How long the learner plans to study per day; above POMODORO_GOAL_MINUTES the pomodoro is offered. */
  dailyGoalMinutes: number
  accent: Accent
  /** Voice gender per accent; undefined = American woman and British man (DEFAULT_VOICES). */
  voices?: Record<Accent, 'female' | 'male'>
  /** The second speech speed (the 🐢/🐆 button); undefined = RATE.slow (0.5). */
  secondRate?: number
  /** Pomodoro: study blocks of active time with short rests ("parada para descanso"). */
  pomodoro: { enabled?: boolean; studyMinutes: number; breakMinutes: number; longBreakMinutes: number; cyclesBeforeLongBreak: number }
  /** Interface language; the app suggests English when the learner reaches B1. */
  uiLanguage: 'pt' | 'en'
  /** Recovery mode: new cards pause while the review backlog is too large. */
  recoveryActive: boolean
  /** Short sounds for right and wrong answers. */
  soundEffects: boolean
  /** "Seguro do motorhome": remind to save a backup every N days (0 = never). */
  backupReminderDays: number
  /** After a lesson or a boss: sync with Google Drive when connected, or remind to save the backup. Undefined = on. */
  saveNudge?: boolean
  /** Version of the numbers trail the saved progress belongs to (the 30-card decks are 2). */
  numbersTrail?: number
  /** When the last backup file was saved (or restored). */
  lastBackupAt?: Date
  /** Motivational pop-ups already shown (ids like `streak:7`), so each one appears once. */
  cheersShown?: string[]
  /** Modo iniciante: the definition's translation comes open on every card, with no penalty. */
  beginnerMode: boolean
  /** Version of the km scale the saved km were computed with (see src/game/kmMigration.ts). */
  kmScale?: number
}

export const DEFAULT_SETTINGS: Settings = {
  id: 'app',
  cardsPerDay: 15,
  dailyGoalMinutes: 30,
  accent: 'US',
  pomodoro: { enabled: false, studyMinutes: 25, breakMinutes: 5, longBreakMinutes: 15, cyclesBeforeLongBreak: 4 },
  uiLanguage: 'pt',
  recoveryActive: false,
  soundEffects: true,
  backupReminderDays: 7,
  beginnerMode: false,
}

/** How a sense is answered: multiple choice first, typing once it is mastered. */
export type AnswerMode = 'choice' | 'typing'

/** Where a card came from. Explorer and side-trip words count as "already known" on the route; 'pack' = a shop pack. */
export type CardSource = 'route' | 'side-trip' | 'explorer' | 'pack'

export interface StudyCard {
  /** `${senseId}#meaning` (later: `#dictation`, `#speaking`). */
  id: string
  senseId: string
  kind: 'meaning'
  mode: AnswerMode
  /** Consecutive correct multiple-choice answers with final score ≥ 7. */
  choiceStreak: number
  /** Consecutive typing failures (2 sends the card back to multiple choice). */
  typingFailStreak: number
  source: CardSource
  fsrs: FsrsCard
  createdAt: Date
  /** Example sentences already shown in the current round (indexes into the sense's examples). */
  seenExamples?: number[]
}

export interface ReviewEntry {
  id?: number
  cardId: string
  senseId: string
  at: Date
  mode: AnswerMode
  /** Score the learner gave on the 0–10 slider. */
  selfScore: number
  /** Weighted score after penalties. */
  finalScore: number
  correct: boolean
  typo: boolean
  usedTranslation: boolean
  usedHint: boolean
  /** "Já sei" shortcut used on a new card. */
  knownShortcut: boolean
  durationMs: number
  /** A word a boss or mini-boss caught: counts as a mistake, but gives no km and stays out of the accuracy reports. */
  exam?: boolean
}

/** A word the learner wrote themselves (Explorer mode, kept in the "Diário de bordo"). */
export interface ExplorerWord {
  lemma: string
  pos: PartOfSpeech
  /** English definition (chosen from the dictionary or written by the learner). */
  definition: string
  /** The learner's sentence with the word replaced by `____`, and the word as written there. */
  gap: GapSentence
  /** Portuguese translation, optional (can be added later). */
  translationPt?: string
  synonyms: string[]
}

export interface ExplorerEntry {
  id?: number
  /** The word as captured. */
  word: string
  /** Where the learner found it, with the original sentence (optional). */
  sentence?: string
  source?: string
  /** `inbox` = captured quickly, still needs a sense chosen. */
  status: 'inbox' | 'ready'
  /** Set when the word already exists on the route ("encontrada na estrada"): that sense is studied early. */
  senseId?: string
  /** Set for words that are not in the app's content. */
  custom?: ExplorerWord
  /** Set for words imported from a text ("Desvio"); they are trained in that detour's sessions. */
  detourId?: number
  createdAt: Date
}

/** "Desvio": a text the learner imported, named like a place they visited off the route. */
export interface Detour {
  id?: number
  name: string
  /** Number of words in the imported text. */
  textWords: number
  createdAt: Date
}

export interface StudyDay {
  /** Local date, `YYYY-MM-DD`. */
  date: string
  activeSeconds: number
  cardsReviewed: number
  newCards: number
  xp: number
  /** Answers in practice outside the review schedule (Autoescola, IPA, grammar, numbers, Oficina). */
  practiceAnswers?: number
  /** The daily session ("Sessão do dia") was finished on this day. */
  sessionDone?: boolean
  /** A whole exercise was finished on this day (a session, a lesson, a test, a practice round). */
  exerciseDone?: boolean
}

/** From this day on, a day needs real study to count for the streak (one card is not enough). */
export const STREAK_RULE_FROM = '2026-11-30'
/** Active study time (cards and practice) that makes a day count, without finishing the session. */
export const STREAK_MIN_SECONDS = 10 * 60
/** From this day on, a day needs both the minutes and a finished exercise (leaving a deck open doesn't count). */
export const STREAK_BOTH_FROM = '2026-12-01'

/**
 * A day counts for the streak with STREAK_MIN_SECONDS of active study (practice included) AND at
 * least one finished exercise. Older days keep the rule of their time, so nobody loses a streak
 * because of a change: before STREAK_RULE_FROM any study; until STREAK_BOTH_FROM either one.
 */
export const isStudyDay = (d: StudyDay) => {
  if (d.date < STREAK_RULE_FROM) return d.cardsReviewed > 0 || d.activeSeconds > 0 || (d.practiceAnswers ?? 0) > 0
  const finished = !!d.sessionDone || !!d.exerciseDone
  const minutes = d.activeSeconds >= STREAK_MIN_SECONDS
  return d.date < STREAK_BOTH_FROM ? finished || minutes : finished && minutes
}

export interface Reward {
  phaseId: string
  text: string
  claimedAt?: Date
}

export interface BossAttempt {
  id?: number
  phaseId: string
  at: Date
  correct: number
  total: number
  passed: boolean
  /** True while the test runs; a test left in the middle keeps it, and counts as a lost try. */
  unfinished?: boolean
  /** A city finished by a placement test, not a real try (left out of the test stats). */
  skipped?: boolean
  /** The wrong answers, with their kind (city bosses and pack mini-bosses, from v1.27 on). */
  mistakes?: ExamMistake[]
}

/** Spaced-repetition card for one IPA sound (Trilha de IPA). */
export interface IpaCard {
  /** Sound id from `src/ipa/sounds.ts`. */
  id: string
  fsrs: FsrsCard
  createdAt: Date
}

/** Spaced-repetition card for one item of the numbers trail (`num:numbers1:n13`). */
/** Where a practice answer came from, so one trail's km can be found (and taken back) exactly. */
export type PracticeSource = 'school' | 'ipa' | 'grammar' | 'numbers' | 'dictation' | 'workshop' | 'rival' | 'directions' | 'favorites'

/** A word sense the traveler starred (⭐ Favoritos). */
export interface Favorite {
  senseId: string
  at: Date
}

/** One practice answer (anything outside the review cards): when, which trail, and the km it gave. */
export interface PracticeAnswer {
  id?: number
  at: Date
  source: PracticeSource
  /** The part of the trail, when there is one: a numbers stage (`numbers1`, `final`, `free`) or a dictation stage. */
  detail?: string
  km: number
}

export interface NumberCard {
  id: string
  fsrs: FsrsCard
  createdAt: Date
}

/** One answer in the IPA ear training, kept for statistics. */
export interface IpaReview {
  id?: number
  soundId: string
  at: Date
  /** 'hear' = heard a word, picked its sound; 'symbol' = saw the symbol, picked a word; 'pair' = minimal pair. */
  kind: 'hear' | 'symbol' | 'pair'
  correct: boolean
}

/** A memory hook the learner wrote for a word in the Oficina ("parece com…"). */
export interface Mnemonic {
  senseId: string
  text: string
  updatedAt: Date
}

/** An Autoescola lesson the learner has done: best score, and when it was first passed. */
export interface SchoolLesson {
  id: string
  best: number
  total: number
  passedAt?: Date
  /** Numbers trail: practice answers given in the stage (they unlock its mini boss). */
  trained?: number
  /** Oficina rival: the ten words of this challenge. */
  senseIds?: string[]
}

/** One Oficina (reinforcement workshop) session, kept to know when to suggest the next one. */
export interface WorkshopSession {
  id?: number
  at: Date
  senseIds: string[]
  /** Sense ids the learner got right in the "produce the word" step. */
  produced: string[]
}

/** Something bought at the shop ("Parada no posto") with ⛽. Spent fuel is the sum of the costs. */
export interface Purchase {
  id?: number
  /** A pack id (`en:pack:sports`) or a shop item like `spare-tire`. */
  itemId: string
  cost: number
  at: Date
  /** Spare tire ("estepe") only: the missed day (`YYYY-MM-DD`) it covered, once used. */
  usedFor?: string
}

/** A duel the learner sent or answered (Duelo por link), kept for the history on the Caravana screen. */
export interface DuelRecord {
  id?: number
  duelId: string
  role: 'sent' | 'received'
  /** The challenger's name, for a duel the learner answered. */
  opponent?: string
  mine: number
  /** The challenger's score, for a duel the learner answered. */
  theirs?: number
  total: number
  at: Date
}

/** A dictation the learner did (in the daily session or in free practice). */
export interface DictationRecord {
  id?: number
  senseId: string
  text: string
  /** Share of the sentence's words right, from 0 to 1. */
  accuracy: number
  at: Date
  /** The dictation-trail stage it was practiced in (training rounds only). */
  stage?: string
}

/**
 * The learner's own pronunciation of a word or phrase, recorded with the microphone. Each sense
 * keeps its first recording (to see the progress) and the latest one (recording again replaces it).
 * Kept only on this device: audio is left out of the backup and the Drive sync.
 */
export interface Recording {
  /** `${senseId}#first` or `${senseId}#latest`. */
  id: string
  senseId: string
  slot: 'first' | 'latest'
  audio: Blob
  at: Date
}

export class WordTripDB extends Dexie {
  profile!: EntityTable<Profile, 'id'>
  settings!: EntityTable<Settings, 'id'>
  cards!: EntityTable<StudyCard, 'id'>
  reviews!: EntityTable<ReviewEntry, 'id'>
  explorer!: EntityTable<ExplorerEntry, 'id'>
  days!: EntityTable<StudyDay, 'date'>
  rewards!: EntityTable<Reward, 'phaseId'>
  bossAttempts!: EntityTable<BossAttempt, 'id'>
  detours!: EntityTable<Detour, 'id'>
  ipaCards!: EntityTable<IpaCard, 'id'>
  ipaReviews!: EntityTable<IpaReview, 'id'>
  mnemonics!: EntityTable<Mnemonic, 'senseId'>
  workshops!: EntityTable<WorkshopSession, 'id'>
  schoolLessons!: EntityTable<SchoolLesson, 'id'>
  purchases!: EntityTable<Purchase, 'id'>
  duels!: EntityTable<DuelRecord, 'id'>
  dictations!: EntityTable<DictationRecord, 'id'>
  recordings!: EntityTable<Recording, 'id'>
  numberCards!: EntityTable<NumberCard, 'id'>
  practiceLog!: EntityTable<PracticeAnswer, 'id'>
  favorites!: EntityTable<Favorite, 'senseId'>

  constructor(name = 'wordtrip') {
    super(name)
    this.version(1).stores({
      profile: 'id',
      settings: 'id',
      cards: 'id, senseId, source, fsrs.due, fsrs.state',
      reviews: '++id, cardId, senseId, at',
      explorer: '++id, status, word, createdAt',
      days: 'date',
      rewards: 'phaseId',
      bossAttempts: '++id, phaseId, at',
    })
    this.version(2).stores({
      explorer: '++id, status, word, createdAt, detourId',
      detours: '++id, createdAt',
    })
    this.version(3).stores({
      ipaCards: 'id, fsrs.due',
      ipaReviews: '++id, soundId, at',
    })
    this.version(4).stores({
      mnemonics: 'senseId',
      workshops: '++id, at',
    })
    this.version(5).stores({
      schoolLessons: 'id',
    })
    this.version(6).stores({
      purchases: '++id, itemId, at',
    })
    this.version(7).stores({
      duels: '++id, duelId, at',
    })
    this.version(8).stores({
      dictations: '++id, senseId, at',
    })
    this.version(9).stores({
      recordings: 'id, senseId, at',
    })
    this.version(10).stores({
      numberCards: 'id, fsrs.due',
    })
    this.version(11).stores({
      practiceLog: '++id, source, at',
    })
    this.version(12).stores({
      favorites: 'senseId, at',
    })
  }
}

export const db = new WordTripDB()

/** Daily goals above this many minutes get the pomodoro offered (and on by default). */
export const POMODORO_GOAL_MINUTES = 30

/** The first pomodoro shipped on by default with 15/4 minutes; it is now the classic 25/5, off for short goals. */
const isFirstPomodoroDefault = (p: Settings['pomodoro']) =>
  p.enabled !== false && p.studyMinutes === 15 && p.breakMinutes === 4 && p.longBreakMinutes === 10 && p.cyclesBeforeLongBreak === 4

export async function getSettings(): Promise<Settings> {
  // Spread over the defaults so settings saved by older versions get the newer fields.
  const settings = { ...DEFAULT_SETTINGS, ...(await db.settings.get('app')) }
  if (isFirstPomodoroDefault(settings.pomodoro)) {
    // The old 15-minute goal was never shown, so it moves to the new default too.
    if (settings.dailyGoalMinutes === 15) settings.dailyGoalMinutes = DEFAULT_SETTINGS.dailyGoalMinutes
    settings.pomodoro = { ...DEFAULT_SETTINGS.pomodoro, enabled: settings.dailyGoalMinutes > POMODORO_GOAL_MINUTES }
  }
  return settings
}
