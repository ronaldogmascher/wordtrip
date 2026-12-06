import type { BossAttempt, EnglishLevel } from '../db/db.ts'
import { hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE } from '../school/levels.ts'
import { DEFAULT_HOME, routeCities } from './route.ts'

// The motorhome's panel grows with the trip, like a shop window: a feature first shows up locked
// (so the traveler sees what is coming) and opens at a milestone (the driving licence or a boss).
// Everything about what opens when lives in FEATURES, so the order is easy to change.

/** 'start' = from day one; 'license' = after the CNH exam; otherwise the phase whose boss opens it. */
export type Milestone = 'start' | 'license' | string

export type FeatureId = 'numbers' | 'directions' | 'ipa' | 'grammar' | 'dictation' | 'workshop' | 'shop' | 'caravan' | 'sync' | 'export' | 'hotel' | 'radio' | 'reviews'

export interface Feature {
  id: FeatureId
  icon: string
  name: string
  /** One line for the Garagem page and the "new part" card. */
  about: string
  /** Where the feature lives in the app. */
  to: string
  /** When it shows up, still locked. */
  visible: Milestone
  /** When it opens. */
  opens: Milestone
}

export const FEATURES: Feature[] = [
  { id: 'numbers', icon: '🔢', name: 'Números, horas e cores', about: 'Uma trilha de 6 desafios com baralhos de 30 cards e mini chefões, para treinar antes mesmo da CNH, e treino livre com cores.', to: '/numeros', visible: 'start', opens: 'start' },
  { id: 'directions', icon: '🧭', name: 'Direções', about: 'Pedir informação e entender o caminho, na rua e em lugares fechados: palavras, Siga o caminho no mapinha e mini chefões.', to: '/direcoes', visible: 'start', opens: 'start' },
  { id: 'ipa', icon: '🏕️', name: 'Trilha de IPA', about: 'Os sons do inglês comparados com o português. O desafio 1 é livre; as seguintes acompanham a viagem.', to: '/ipa', visible: 'start', opens: 'start' },
  { id: 'caravan', icon: '🚐', name: 'Caravana', about: 'Desafio da semana, duelo por link e convite para os amigos no WhatsApp.', to: '/caravana', visible: 'license', opens: 'en:a1:01' },
  { id: 'dictation', icon: '🎧', name: 'Ditado', about: 'O app lê uma frase e você escreve. Uma trilha de 8 desafios com mini chefões, com as palavras que você já estudou, e treino livre por assunto.', to: '/ditado', visible: 'start', opens: 'start' },
  { id: 'grammar', icon: '📝', name: 'Gramática', about: 'Uma trilha em quatro grupos (tempos verbais, regrinhas, conectivos e armadilhas), com mini chefões e treino livre dos assuntos vencidos.', to: '/gramatica', visible: 'start', opens: 'start' },
  { id: 'sync', icon: '☁️', name: 'Sincronizar pelo Google Drive', about: 'Estude no celular e no computador com o mesmo progresso.', to: '/ajustes', visible: 'license', opens: 'en:a1:03' },
  { id: 'workshop', icon: '🔧', name: 'Oficina', about: 'Reforça as palavras que você mais erra, com âncoras, ditado e frases suas.', to: '/oficina', visible: 'en:a1:01', opens: 'en:a1:02' },
  { id: 'shop', icon: '🏪', name: 'Parada no posto', about: 'A lojinha: gaste o combustível em pacotes de palavras, ditados temáticos e estepes.', to: '/loja', visible: 'start', opens: 'start' },
  { id: 'hotel', icon: '🏨', name: 'Hotel', about: 'Dias de descanso ganhos com a constância: reserve e a sequência continua sem estudar.', to: '/hotel', visible: 'license', opens: 'en:a1:06' },
  { id: 'radio', icon: '📻', name: 'Rádio', about: 'Aprenda com as músicas que você gosta: cole a letra e treine as palavras dela. Em construção.', to: '/radio', visible: 'en:a1:06', opens: 'en:a1:12' },
  { id: 'reviews', icon: '🔁', name: 'Revisões', about: 'Treino sob medida com os cards da rota que você já viu: filtre por nível, cor do semáforo e tema, e escolha quantos.', to: '/revisoes', visible: 'license', opens: 'en:a1:12' },
  { id: 'export', icon: '📤', name: 'Exportar para Excel e SQL', about: 'Os seus dados de estudo em planilha ou banco de dados, para analisar do seu jeito.', to: '/ajustes', visible: 'en:a1:01', opens: 'en:a1:07' },
]

/** What the trip has reached: the driving licence and the beaten bosses. */
export interface TripState {
  license: boolean
  beaten: Set<string>
}

export function tripState(bosses: BossAttempt[], level?: EnglishLevel): TripState {
  const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
  // Only travelers who start from zero take the CNH exam; the others start with it.
  const license = !level || !NEEDS_LICENSE.includes(level) || hasLicense(bosses) || [...beaten].some((id) => id.startsWith('en:'))
  return { license, beaten }
}

export function reached(m: Milestone, trip: TripState): boolean {
  if (m === 'start') return true
  if (m === 'license') return trip.license
  return trip.beaten.has(m)
}

export type FeatureStatus = 'hidden' | 'locked' | 'open'

export function featureStatus(f: Feature | FeatureId, trip: TripState, dev = false): FeatureStatus {
  const feature = typeof f === 'string' ? FEATURES.find((x) => x.id === f)! : f
  if (dev || reached(feature.opens, trip)) return 'open'
  return reached(feature.visible, trip) ? 'locked' : 'hidden'
}

/** "tirar a CNH" or "vencer o chefão de São Paulo", for "Abre ao …". */
export function milestoneText(m: Milestone, homeCity?: string): string {
  if (m === 'start') return 'começar a viagem'
  if (m === 'license') return 'tirar a CNH'
  const city = routeCities(homeCity).find((c) => c.phaseId === m)
  if (city?.name === DEFAULT_HOME) return 'vencer o chefão da sua cidade'
  return `vencer o chefão de ${city?.name ?? m}`
}

/** Features that a boss opens: shown as "new part" cards when it is beaten. */
export const featuresOpenedBy = (phaseId: string) => FEATURES.filter((f) => f.opens === phaseId)

/** The next feature still closed, in route order, for "Próxima peça: …". */
const milestoneOrder = (m: Milestone) => (m === 'start' ? -2 : m === 'license' ? -1 : routeCities().findIndex((c) => c.phaseId === m))

/** The panel parts in the order the trip installs them (the Garagem list). */
export const featuresInOrder = () => [...FEATURES].sort((a, b) => milestoneOrder(a.opens) - milestoneOrder(b.opens))

export function nextFeature(trip: TripState): Feature | undefined {
  return featuresInOrder().find((f) => !reached(f.opens, trip))
}

/**
 * IPA trail stages follow the main trip: stage 1 is free, stage 2 needs the CNH and each stage
 * after that needs one more boss (stage 3 after the first city, stage 4 after the second…).
 */
export function ipaStageMilestone(stageIndex: number): Milestone {
  if (stageIndex === 0) return 'start'
  if (stageIndex === 1) return 'license'
  return routeCities()[stageIndex - 2]?.phaseId ?? 'start'
}

/**
 * When each grammar topic is recommended inside 📝 Gramática (every topic is open; before this
 * point the topic shows "Recomendado ao…"). Topics not listed have no recommendation.
 */
export const GRAMMAR_TOPIC_OPENS: Record<string, Milestone> = {
  // Tempos verbais
  'present-simple': 'start', 'present-negative': 'start', 'present-continuous': 'en:a1:05', 'past-simple': 'en:a1:08',
  'future-will': 'en:a1:12', 'going-to': 'en:a2:06', 'present-perfect': 'en:a2:12',
  // Regrinhas
  'a-an': 'start', 'plural': 'start', 'prep-time': 'en:a1:03', 'prep-place': 'en:a1:03', 'much-many': 'en:a1:12',
  'the-places': 'en:a2:01', 'for-since': 'en:a2:07', 'make-do': 'en:a2:12', 'say-tell': 'en:a2:12',
  // Conectivos
  'link-basic': 'start', 'link-sequence': 'en:a1:12', 'link-contrast': 'en:a2:07', 'link-talk': 'en:a2:12', 'link-formal': 'en:b1:12',
  // Armadilhas: useful from day one
  'pronunciation': 'start', 'false-friends': 'start', 'polite': 'start',
}

export const grammarTopicOpens = (topic: string): Milestone => GRAMMAR_TOPIC_OPENS[topic] ?? 'en:a1:02'
