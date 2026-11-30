// Content model. Content is static and ships with the app (works offline);
// only the learner's progress lives in IndexedDB (see src/db/db.ts).
//
// Hierarchy: Family → Word (lemma) → Sense → Card.
// A card is one way of practicing a sense; cards are created in the database
// the first time a sense is studied.

export type LanguageCode = 'en'

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2'

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'conjunction'
  | 'interjection'
  | 'expression'

export const TOPICS = [
  'actions',
  'communication',
  'descriptions',
  'family',
  'feelings',
  'food',
  'greetings',
  'health',
  'home',
  'money',
  'nature',
  'people',
  'places',
  'time',
  'transport',
  'work',
  // Themed packs from the shop (Parada no posto)
  'sports',
  'hobbies',
  'music',
  'animals',
  'clothes',
] as const

export type Topic = (typeof TOPICS)[number]

export type Area = 'general' | 'business' | 'technology' | 'academic'

/** Verb tense (or structure) of an example sentence, shown as a tag on the card. */
export type Tense =
  | 'present simple'
  | 'present continuous'
  | 'past simple'
  | 'past continuous'
  | 'future (will)'
  | 'imperative'
  | 'modal verb'

/** A sentence with exactly one blank, written as `____`. */
export interface GapSentence {
  text: string
  /** Tense of the sentence; omitted when it has no verb (e.g. "Happy New Year!"). */
  tense?: Tense
  /** The exact word(s) that fill the blank. */
  answer: string
  /** Portuguese translation of the full sentence (optional). */
  pt?: string
  /** Other words that also fit the blank (typed answers). */
  accepted?: string[]
  /** Hand-written wrong options for multiple choice (everyday phrases). */
  wrong?: string[]
}

/** Main forms of a verb, shown after answering. */
export interface VerbForms {
  /** Third person singular: she ____. */
  thirdPerson: string
  past: string
  pastParticiple: string
  ing: string
  irregular: boolean
}

export interface Sense {
  /** Stable id, e.g. `en:charge:v:1`. Never reuse or change an id once shipped. */
  id: string
  /** Word family id, e.g. `en:fam:charge`. */
  familyId: string
  lemma: string
  pos: PartOfSpeech
  /** IPA without slashes, General American. */
  ipaUS: string
  /** IPA without slashes, British (RP). */
  ipaUK: string
  cefr: Cefr
  /** Learner-dictionary definition in the target language. */
  definition: string
  /** The same definition translated into Portuguese. */
  definitionPt: string
  /** Short Portuguese gloss shown after answering. */
  translationPt: string
  examples: GapSentence[]
  /** Only for verbs. */
  forms?: VerbForms
  synonyms: string[]
  antonym?: string
  topics: Topic[]
  area: Area
  /**
   * 'phrase' = an everyday phrase ("I'm running late"): the whole phrase is what is learned.
   * 'dialogue' = a mini-dialogue: a short scene practiced as one card (see `dialogue`).
   */
  kind?: 'phrase' | 'dialogue'
  /** A short tip (how a phrase is used, a common trap), shown after answering. */
  note?: string
  /** Only for mini-dialogues. */
  dialogue?: Dialogue
}

/**
 * One line of a conversation. The other person's lines are just shown. The traveler's lines are
 * answered in one of two ways:
 * - with a blank (`____` in `text`): choose or type the missing word, like a word card;
 * - without a blank: choose the natural line among `wrong` ones (literal translations, mistakes).
 */
export interface DialogueTurn {
  speaker: 'them' | 'you'
  text: string
  /** Portuguese translation of the line (with the blank filled in). */
  pt: string
  /** Traveler's lines with a blank: the word that fills it. */
  answer?: string
  /** Other words that also fit the blank, so typing accepts every answer that makes sense. */
  accepted?: string[]
  /** Wrong options: words for a blank, whole lines for a line without a blank. Three of them. */
  wrong?: string[]
  /** The blank has several natural answers that typing could not cover: always multiple choice. */
  choiceOnly?: boolean
}

/** A short scene of the city: the mini-dialogue card, or the conversation with the boss (B1 on). */
export interface Dialogue {
  /** The scene, in English ("At the hostel desk, you book your tours."). */
  scene: string
  /** The scene, in Portuguese ("Na recepção do hostel, você reserva os passeios."). */
  scenePt: string
  /** Who the traveler talks to. */
  partner: { name: string; icon: string }
  turns: DialogueTurn[]
}

export interface Phase {
  /** e.g. `en:a1:01`. */
  id: string
  number: number
  cefr: Cefr
  city: string
  region: string
  /** Short arrival text shown when the learner reaches the city. */
  arrival: string
  senses: Sense[]
  /**
   * Everyday phrases, studied with the city's words. In A2 they preview the format of B1 and
   * stay out of the boss and of the city's progress.
   */
  phrases?: Sense[]
  /** The city's mini-dialogues (B1 on), cards studied after the city's phrases. */
  dialogues?: Sense[]
  /** B1 on: the boss is a conversation instead of written questions; each try picks one of these. */
  bossTalks?: Dialogue[]
}

/** Shelves of the shop, each one opening with a leg of the trip. */
export type Shelf = 'basic' | 'daily' | 'special' | 'premium'

/** A themed vocabulary pack sold for ⛽ at the shop, outside the main route. */
export interface Pack {
  /** e.g. `en:pack:sports`. */
  id: string
  shelf: Shelf
  icon: string
  name: string
  /** One line, in Portuguese, about what the pack covers. */
  about: string
  souvenir: { icon: string; name: string }
  boss: { icon: string; name: string; about: string }
  senses: Sense[]
}

export interface City {
  phaseId: string
  number: number
  name: string
  region: string
  landmark: string
  /** Emoji that stands for the city on the map until there are illustrations. */
  icon: string
  /** True when this city's content ships in the current version. */
  available: boolean
  /** The leg of the trip (one leg per level). */
  cefr: Cefr
}
