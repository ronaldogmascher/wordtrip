// 🧭 Direções: a trail for asking the way and understanding the answer, indoors and outdoors.
// Each challenge has its words (choose or listen) and "Siga o caminho": the app gives directions
// and the traveler taps the place they lead to on a little map. A mini boss mixes both (70%).
// Like the other Autoescola trails, a challenge opens with the mini boss before it, not with the map.

export interface DirectionWord {
  en: string
  pt: string
  emoji: string
}

/** A place on the street map, in map units: Main Street runs up the middle (x = 1). */
export interface Place {
  id: string
  en: string
  pt: string
  emoji: string
  x: number
  y: number
}

/** Directions from the start (bottom of Main Street, facing up) that end at one place. */
export interface Route {
  text: string
  pt: string
  to: string
}

export interface DirectionsChallenge {
  id: string
  icon: string
  name: string
  about: string
  /** Empty while the challenge is still being written ("em breve"). */
  words: DirectionWord[]
  routes: Route[]
}

export const BOSS_PASS = 0.7
export const TRAIN_ROUND = 10
export const ROUTE_ROUND = 6
/** The mini boss: words and routes mixed. */
export const BOSS_WORDS = 14
export const BOSS_ROUTES = 6

/**
 * The street map of challenge 1. Main Street goes up from "you are here" (x 1, y 0) to the park;
 * 1st Street crosses it at y 1 and 2nd Street at y 2. Each place sits on one side of one street,
 * so "on your left/right" is always clear for someone walking along that street.
 */
export const TOWN: Place[] = [
  { id: 'bakery', en: 'the bakery', pt: 'a padaria', emoji: '🥖', x: 0.78, y: 0.5 },
  { id: 'bank', en: 'the bank', pt: 'o banco', emoji: '🏦', x: 1.22, y: 0.5 },
  { id: 'supermarket', en: 'the supermarket', pt: 'o supermercado', emoji: '🛒', x: 0.3, y: 0.8 },
  { id: 'school', en: 'the school', pt: 'a escola', emoji: '🏫', x: 0.3, y: 1.2 },
  { id: 'pharmacy', en: 'the pharmacy', pt: 'a farmácia', emoji: '💊', x: 1.7, y: 0.8 },
  { id: 'post-office', en: 'the post office', pt: 'os correios', emoji: '📮', x: 1.7, y: 1.2 },
  { id: 'museum', en: 'the museum', pt: 'o museu', emoji: '🏛️', x: 0.78, y: 1.5 },
  { id: 'hotel', en: 'the hotel', pt: 'o hotel', emoji: '🏨', x: 1.22, y: 1.5 },
  { id: 'cinema', en: 'the movie theater', pt: 'o cinema', emoji: '🎬', x: 0.3, y: 1.8 },
  { id: 'bus-stop', en: 'the bus stop', pt: 'o ponto de ônibus', emoji: '🚏', x: 1.7, y: 1.8 },
  { id: 'restaurant', en: 'the restaurant', pt: 'o restaurante', emoji: '🍝', x: 1.7, y: 2.2 },
  { id: 'park', en: 'the park', pt: 'o parque', emoji: '🌳', x: 1, y: 2.85 },
]

const w = (en: string, pt: string, emoji: string): DirectionWord => ({ en, pt, emoji })
const r = (text: string, pt: string, to: string): Route => ({ text, pt, to })

export const CHALLENGES: DirectionsChallenge[] = [
  {
    id: 'words', icon: '🧭', name: 'As palavras do caminho',
    about: 'Esquerda, direita, em frente, esquina, quarteirão, ao lado, em frente a… e o primeiro "Siga o caminho" num bairro pequeno.',
    words: [
      w('left', 'esquerda', '⬅️'), w('right', 'direita', '➡️'), w('straight ahead', 'em frente, reto', '⬆️'),
      w('turn left', 'vire à esquerda', '↰'), w('turn right', 'vire à direita', '↱'), w('go straight', 'siga reto', '🚶'),
      w('go back', 'volte', '↩️'), w('stop', 'pare', '✋'), w('the corner', 'a esquina', '📐'),
      w('the block', 'o quarteirão', '🏘️'), w('the street', 'a rua', '🛣️'), w('the avenue', 'a avenida', '🛤️'),
      w('the crosswalk', 'a faixa de pedestres', '🦓'), w('the traffic lights', 'o semáforo', '🚦'), w('the sidewalk', 'a calçada', '🚶‍♀️'),
      w('next to', 'ao lado de', '👫'), w('opposite', 'em frente a (do outro lado)', '↔️'), w('between', 'entre', '↕️'),
      w('in front of', 'na frente de', '🔜'), w('behind', 'atrás de', '🔙'), w('on your left', 'à sua esquerda', '👈'),
      w('on your right', 'à sua direita', '👉'), w('at the end of the street', 'no fim da rua', '🔚'), w('near', 'perto', '📍'),
      w('far', 'longe', '🗺️'), w('the first corner', 'a primeira esquina', '1️⃣'), w('the second corner', 'a segunda esquina', '2️⃣'),
      w('Excuse me, where is the bank?', 'Com licença, onde fica o banco?', '🙋'), w('How do I get to the park?', 'Como eu chego ao parque?', '❓'),
      w('Is it far?', 'É longe?', '🤔'),
    ],
    routes: [
      r('Go straight ahead. The bakery is on your left.', 'Siga em frente. A padaria fica à sua esquerda.', 'bakery'),
      r('Go straight. The bank is on your right, before the first corner.', 'Siga reto. O banco fica à sua direita, antes da primeira esquina.', 'bank'),
      r('Turn right at the first corner. The pharmacy is on your right.', 'Vire à direita na primeira esquina. A farmácia fica à sua direita.', 'pharmacy'),
      r('Turn right at the first corner. The post office is on your left.', 'Vire à direita na primeira esquina. Os correios ficam à sua esquerda.', 'post-office'),
      r('Turn left at the first corner. The school is on your right.', 'Vire à esquerda na primeira esquina. A escola fica à sua direita.', 'school'),
      r('Turn left at the first corner. The supermarket is on your left.', 'Vire à esquerda na primeira esquina. O supermercado fica à sua esquerda.', 'supermarket'),
      r('Go straight past the first corner. The hotel is on your right.', 'Siga reto e passe a primeira esquina. O hotel fica à sua direita.', 'hotel'),
      r('Go straight past the first corner. The museum is on your left, opposite the hotel.', 'Siga reto e passe a primeira esquina. O museu fica à sua esquerda, em frente ao hotel.', 'museum'),
      r('Go straight to the end of the street. The park is in front of you.', 'Siga reto até o fim da rua. O parque fica na sua frente.', 'park'),
      r('Turn right at the second corner. The bus stop is on your right.', 'Vire à direita na segunda esquina. O ponto de ônibus fica à sua direita.', 'bus-stop'),
      r('Turn right at the second corner. The restaurant is on your left, opposite the bus stop.', 'Vire à direita na segunda esquina. O restaurante fica à sua esquerda, em frente ao ponto de ônibus.', 'restaurant'),
      r('Turn left at the second corner. The movie theater is on your left.', 'Vire à esquerda na segunda esquina. O cinema fica à sua esquerda.', 'cinema'),
      r('Go straight. It is opposite the bakery, near the corner.', 'Siga reto. Fica em frente à padaria, perto da esquina.', 'bank'),
      r('Go straight. It is opposite the bank.', 'Siga reto. Fica em frente ao banco.', 'bakery'),
    ],
  },
  { id: 'indoors', icon: '🏢', name: 'Em lugares fechados', about: 'Hostel, shopping e aeroporto: corredor, escada, andar, elevador, escada rolante, "a segunda porta à esquerda". Em breve.', words: [], routes: [] },
  { id: 'streets', icon: '🚶', name: 'Na rua', about: 'Atravessar, passar pelo semáforo, rotatória, quadras e pontos de referência. Em breve.', words: [], routes: [] },
  { id: 'transport', icon: '🚕', name: 'No transporte', about: 'Falar com o taxista e o motorista, pegar o ônibus certo, baldeação no metrô. Em breve.', words: [], routes: [] },
  { id: 'gps', icon: '🛰️', name: 'GPS e instruções longas', about: '"In 300 feet, take the second exit" e caminhos de 3 ou 4 passos. Em breve.', words: [], routes: [] },
]

export const directionsLessonId = (challengeId: string) => `dir:${challengeId}`

type Rng = () => number

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export type WordKind = 'see-pt' | 'see-en' | 'listen'

export type DirectionsQuestion =
  | { type: 'word'; kind: WordKind; word: DirectionWord; options: string[]; answer: string }
  | { type: 'route'; route: Route }

/** A word question: show the Portuguese, the English or only the sound; four options of the same side. */
export function wordQuestion(word: DirectionWord, deck: DirectionWord[], kind: WordKind, rng: Rng = Math.random): DirectionsQuestion {
  const side = kind === 'see-en' ? 'pt' : 'en'
  const others = shuffle(deck.filter((d) => d !== word && d[side] !== word[side]), rng).slice(0, 3).map((d) => d[side])
  return { type: 'word', kind, word, options: shuffle([word[side], ...others], rng), answer: word[side] }
}

const KINDS: WordKind[] = ['see-pt', 'see-en', 'listen']

export function wordRound(c: DirectionsChallenge, size: number, rng: Rng = Math.random): DirectionsQuestion[] {
  return shuffle(c.words, rng).slice(0, size).map((word, i) => wordQuestion(word, c.words, KINDS[i % KINDS.length], rng))
}

export function routeRound(c: DirectionsChallenge, size: number, rng: Rng = Math.random): DirectionsQuestion[] {
  return shuffle(c.routes, rng).slice(0, size).map((route) => ({ type: 'route', route }))
}

export function bossRound(c: DirectionsChallenge, rng: Rng = Math.random): DirectionsQuestion[] {
  return shuffle([...wordRound(c, BOSS_WORDS, rng), ...routeRound(c, BOSS_ROUTES, rng)], rng)
}

/** Whether a challenge is open: the first one always, the next ones after the mini boss before them. */
export const challengeOpen = (index: number, beaten: (id: string) => boolean) =>
  index === 0 || (CHALLENGES[index].words.length > 0 && beaten(CHALLENGES[index - 1].id))
