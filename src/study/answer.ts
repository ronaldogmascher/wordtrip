import { VERB_FORMS } from '../content/en/verbForms.ts'

// Checks a typed answer. A one-word answer must be exact (a missing "s" is a grammar mistake to
// fix, not a typo to forgive). In longer answers a one-letter slip in a long word is accepted and
// flagged as a typo, unless it changes the word's ending (-s, -d) or makes another real word.

export type AnswerCheck = 'correct' | 'typo' | 'wrong'

export function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?,;:]+$/g, '')
}

// Contractions and British spellings count as the same answer: "I am" for "I'm", "colour" for "color".
const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "he's": 'he is', "she's": 'she is',
  "what's": 'what is', "that's": 'that is', "there's": 'there is', "where's": 'where is', "who's": 'who is', "how's": 'how is', "let's": 'let us',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "can't": 'cannot', "won't": 'will not', "couldn't": 'could not', "shouldn't": 'should not', "wouldn't": 'would not', "haven't": 'have not', "hasn't": 'has not',
  "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "it'll": 'it will', "i've": 'i have', "you've": 'you have', "we've": 'we have',
  "i'd": 'i would', "you'd": 'you would', "we'd": 'we would',
}
const BRITISH: Record<string, string> = {
  colour: 'color', colourful: 'colorful', favourite: 'favorite', centre: 'center', theatre: 'theater', grey: 'gray', neighbour: 'neighbor',
  neighbourhood: 'neighborhood', travelling: 'traveling', travelled: 'traveled', traveller: 'traveler', metre: 'meter', metres: 'meters',
  kilometre: 'kilometer', kilometres: 'kilometers', litre: 'liter', litres: 'liters', organise: 'organize', realise: 'realize', apologise: 'apologize',
  recognise: 'recognize', mum: 'mom', jewellery: 'jewelry', programme: 'program', cheque: 'check', tyre: 'tire', tyres: 'tires', aeroplane: 'airplane',
  honour: 'honor', flavour: 'flavor', behaviour: 'behavior', humour: 'humor', harbour: 'harbor', labour: 'labor', licence: 'license', defence: 'defense',
  catalogue: 'catalog', cosy: 'cozy', pyjamas: 'pajamas', moustache: 'mustache',
}

/** The answer in one standard form, so contractions and British spellings match the card. */
export function canonical(text: string): string {
  return normalize(text)
    .replace(/\bcan not\b/g, 'cannot')
    .split(' ')
    .map((w) => CONTRACTIONS[w] ?? BRITISH[w] ?? w)
    .join(' ')
}

/** Common words a slip turns into: never forgiven as a typo, because they are other words. */
const REAL_WORDS = new Set([
  'than', 'then', 'were', 'where', 'wear', 'their', 'there', 'your', 'its', 'quiet', 'quite', 'lose', 'loose', 'though', 'through',
  'thought', 'tough', 'accept', 'except', 'advice', 'advise', 'affect', 'effect', 'bought', 'brought', 'form', 'from', 'live', 'life',
  'leave', 'live', 'want', 'went', 'what', 'when', 'whit', 'with', 'witch', 'which', 'weather', 'whether', 'desert', 'dessert',
  'later', 'latter', 'cloth', 'clothe', 'clothes', 'diary', 'dairy', 'angel', 'angle', 'world', 'word', 'work', 'walk', 'woke',
  'week', 'weak', 'here', 'hear', 'know', 'now', 'no', 'new', 'knew', 'right', 'write', 'night', 'knight', 'sea', 'see', 'meet', 'meat',
  'buy', 'by', 'bye', 'four', 'for', 'two', 'too', 'to', 'hour', 'our', 'one', 'won', 'son', 'sun', 'pear', 'pair', 'peace', 'piece',
  'plain', 'plane', 'steal', 'steel', 'tail', 'tale', 'wait', 'weight', 'way', 'weigh', 'whole', 'hole', 'wood', 'would', 'red', 'read',
])

/** A slip that only adds or drops an ending letter (serve/serves, love/loved): a grammar mistake. */
const endingSlip = (typed: string, expected: string) => {
  const [short, long] = typed.length < expected.length ? [typed, expected] : [expected, typed]
  return long.startsWith(short) && /^(s|d)$/.test(long.slice(short.length))
}

/** Every verb the app knows, in all its forms: a slip in a verb is never forgiven. */
let verbWords: Set<string> | undefined
const isVerb = (word: string) => {
  verbWords ??= new Set(Object.entries(VERB_FORMS).flatMap(([lemma, f]) =>
    [lemma, f.thirdPerson, f.past, f.pastParticiple, f.ing].flatMap((form) => form.split(' / ').map((x) => x.split(' (')[0].toLowerCase()))))
  return verbWords.has(word)
}

/** Whether one wrong word of a longer answer can pass as a typo. */
function forgivable(typed: string, expected: string): boolean {
  if (expected.length < 5 || REAL_WORDS.has(typed) || endingSlip(typed, expected) || isVerb(expected)) return false
  return levenshtein(typed, expected) <= 1
}

export function checkAnswer(typed: string, expected: string): AnswerCheck {
  const a = canonical(typed)
  const b = canonical(expected)
  if (!a) return 'wrong'
  if (a === b) return 'correct'
  const aw = a.split(' ')
  const bw = b.split(' ')
  // One word: only the exact word counts.
  if (bw.length === 1 || aw.length !== bw.length) return 'wrong'
  return aw.every((w, i) => w === bw[i] || forgivable(w, bw[i])) ? 'typo' : 'wrong'
}

/** Positions of the words typed differently from the answer (to highlight them on the card). */
export function wrongWords(typed: string, expected: string): number[] {
  const aw = canonical(typed).split(' ')
  const bw = canonical(expected).split(' ')
  return bw.flatMap((w, i) => (aw[i] === w ? [] : [i]))
}

/** The best check among several answers that fit (the card's answer and the other accepted ones). */
export function checkBest(typed: string, answers: string[]): AnswerCheck {
  const order: AnswerCheck[] = ['correct', 'typo', 'wrong']
  return answers.map((a) => checkAnswer(typed, a)).sort((a, b) => order.indexOf(a) - order.indexOf(b))[0] ?? 'wrong'
}

export function levenshtein(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j]
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = temp
    }
  }
  return prev[b.length]
}

/** First-letter hint: "w____" for "water". */
export function hintFor(expected: string): string {
  return expected
    .split(' ')
    .map((w) => w[0] + '_'.repeat(Math.max(w.length - 1, 0)))
    .join(' ')
}
