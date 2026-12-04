import type { Sense } from '../content/types.ts'
import { ipaOf } from '../content/pronounce.ts'
import type { PracticeAnswer, SchoolLesson } from '../db/db.ts'
import { CHALLENGES } from '../directions/trail.ts'
import { COLORS } from '../numbers/exercises.ts'
import { LESSONS } from '../school/lessons.ts'
import { schoolIpa } from '../school/ipa.ts'

// Words of the side trails (Autoescola lessons, colors, Direções), shaped like word senses so the
// Favoritos search, star and card work the same for them. They have no sentences, so they show up
// in the search and the list but not in the training round.

const LESSON_PREFIX = 'school:'
const COLOR_PREFIX = 'color:'
const DIRECTIONS_PREFIX = 'dir:'

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function ipaPair(en: string): [string, string] {
  const bare = en.replace(/^(the|a|an) /, '')
  const one = (accent: 'US' | 'UK') => schoolIpa(en, accent)?.slice(1, -1) ?? ipaOf(en, accent) ?? (bare !== en ? ipaOf(bare, accent) : undefined) ?? ''
  return [one('US'), one('UK')]
}

function word(id: string, en: string, pt: string, ipa?: [string, string]): Sense {
  const [ipaUS, ipaUK] = ipa ?? ipaPair(en)
  return {
    id, familyId: id, lemma: en, pos: en.includes(' ') ? 'expression' : 'noun', ipaUS, ipaUK, cefr: 'A1',
    definition: '', definitionPt: '', translationPt: pt, examples: [], synonyms: [], topics: [], area: 'general',
  } as Sense
}

/** Lessons whose words are worth starring (not the alphabet nor the bare numbers). */
const WORD_LESSONS = LESSONS.filter((l) => l.id !== 'alphabet' && l.id !== 'numbers')

let all: Sense[] | null = null
/** Every side-trail word, built once. */
export function allExtraWords(): Sense[] {
  all ??= [
    ...WORD_LESSONS.flatMap((l) => l.items.map((i) => word(`${LESSON_PREFIX}${l.id}:${slug(i.en)}`, i.en, i.pt))),
    ...COLORS.map(([us, , pt]) => word(`${COLOR_PREFIX}${slug(us)}`, us, pt)),
    ...CHALLENGES.flatMap((c) => c.words.map((w) => word(`${DIRECTIONS_PREFIX}${c.id}:${slug(w.en)}`, w.en, w.pt))),
  ]
  return all
}

/** Side-trail words already met: lessons taken, the colors free practice played, Direções challenges trained. */
export function seenExtraWords(lessons: SchoolLesson[], practice: PracticeAnswer[]): Sense[] {
  const taken = new Set(lessons.map((l) => l.id))
  const colors = practice.some((p) => p.source === 'numbers' && p.detail === 'free')
  const directions = new Set(practice.filter((p) => p.source === 'directions').map((p) => p.detail))
  const met = allExtraWords().filter((s) => {
    if (s.id.startsWith(LESSON_PREFIX)) return taken.has(s.id.split(':')[1])
    if (s.id.startsWith(COLOR_PREFIX)) return colors
    return directions.has(s.id.split(':')[1])
  })
  // The same word in two trails ("red" in the colors lesson and in the colors practice) shows once.
  const keys = new Set<string>()
  return met.filter((s) => {
    const key = `${s.lemma}|${s.translationPt}`
    if (keys.has(key)) return false
    keys.add(key)
    return true
  })
}

/** The side trail a word comes from, for the Favoritos list; undefined for words of the trip. */
export function extraGroup(id: string): string | undefined {
  if (id.startsWith(LESSON_PREFIX)) return '🪪 Aulas iniciais'
  if (id.startsWith(COLOR_PREFIX)) return '🎨 Cores'
  if (id.startsWith(DIRECTIONS_PREFIX)) return '🧭 Direções'
  return undefined
}
