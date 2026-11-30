// Checks a typed answer. Small spelling mistakes are accepted but flagged as a typo.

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

export function checkAnswer(typed: string, expected: string): AnswerCheck {
  const a = canonical(typed)
  const b = canonical(expected)
  if (!a) return 'wrong'
  if (a === b) return 'correct'
  // 1 letter allowed for short words, 2 for words of 6+ letters.
  const allowed = b.length >= 6 ? 2 : b.length >= 3 ? 1 : 0
  return levenshtein(a, b) <= allowed ? 'typo' : 'wrong'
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
