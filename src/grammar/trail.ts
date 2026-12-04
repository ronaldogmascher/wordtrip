import type { PracticeAnswer, SchoolLesson } from '../db/db.ts'
import type { GrammarTopic } from './exercises.ts'
import type { RuleTopic } from './rules.ts'

// 📝 Gramática as a trail: four groups, each with its own chain of challenges in order of
// difficulty and of when the topic shows up in the trip. A challenge has a training round and a
// mini boss (after BOSS_AFTER answers trained in it, 70% to win); beating it opens the next
// challenge of the group and the topic in the free practice page. When each topic is recommended
// lives in GRAMMAR_TOPIC_OPENS (game/features.ts).

export type Topic = GrammarTopic | RuleTopic

export interface GrammarChallenge {
  topic: Topic
  /** One or two lines for the box at the top of the free practice page. */
  short: string
}

export interface GrammarGroup {
  id: 'tenses' | 'rules' | 'links' | 'traps'
  icon: string
  name: string
  about: string
  challenges: GrammarChallenge[]
}

const c = (topic: Topic, short: string): GrammarChallenge => ({ topic, short })

export const GROUPS: GrammarGroup[] = [
  {
    id: 'tenses', icon: '⏳', name: 'Tempos verbais',
    about: 'Com os verbos da sua rota, do presente que você já usa desde o começo até o present perfect.',
    challenges: [
      c('present-simple', 'Hábitos e fatos; com he/she/it o verbo ganha -s (she works).'),
      c('present-negative', "don't + verbo; com he/she/it, doesn't + verbo sem -s (she doesn't work)."),
      c('present-continuous', 'O que está acontecendo agora: am/is/are + -ing (they are eating).'),
      c('past-simple', 'Ações terminadas: -ed nos regulares, forma própria nos irregulares (go → went).'),
      c('future-will', 'Previsões e decisões na hora: will + verbo (I will call you).'),
      c('going-to', 'Planos já decididos: am/is/are going to + verbo (we are going to travel).'),
      c('present-perfect', 'Experiências e ações recentes, sem data: have/has + particípio (she has seen).'),
    ],
  },
  {
    id: 'rules', icon: '📐', name: 'Regrinhas',
    about: 'As escolhas pequenas que mais confundem brasileiros: artigos, plural e preposições.',
    challenges: [
      c('a-an', 'Vale o SOM: an antes de som de vogal (an hour), a antes de consoante (a university).'),
      c('plural', 'Plural com -s, -es ou -ies; irregulares como children, people e men.'),
      c('prep-time', 'at para horas, on para dias e datas, in para meses, anos e partes do dia.'),
      c('prep-place', 'in dentro de algo e cidades, on superfícies e ruas, at pontos e endereços.'),
      c('much-many', 'many com contáveis no plural (many friends), much com incontáveis (much water).'),
      c('the-places', 'Países sem the (Brazil), exceto republic, kingdom, states e plurais (the US).'),
      c('for-since', 'for + período (for two years); since + ponto de início (since 2020).'),
      c('make-do', 'make para criar ou produzir (make a cake); do para tarefas (do homework).'),
      c('say-tell', 'tell pede a pessoa logo depois (tell me); say não (say hello).'),
    ],
  },
  {
    id: 'links', icon: '🔗', name: 'Conectivos',
    about: 'As palavras que ligam frases e ideias (linking words): são elas que fazem a fala de iniciante virar conversa.',
    challenges: [
      c('link-basic', 'and soma, but contrasta, or dá opções, because explica, so mostra a consequência.'),
      c('link-sequence', 'Para contar em ordem: first, then, after that, finally; also acrescenta.'),
      c('link-contrast', 'however começa frase nova; although e even though ligam duas partes; instead troca.'),
      c('link-talk', 'Para a conversa fluir: besides, by the way, anyway, actually, therefore.'),
      c('link-formal', 'Para textos e e-mails: nevertheless, furthermore, moreover, whereas.'),
    ],
  },
  {
    id: 'traps', icon: '🪤', name: 'Armadilhas',
    about: 'Não é gramática, mas derruba muito brasileiro: sons que viram palavrão, falsos cognatos e frases que soam grosseiras.',
    challenges: [
      c('pronunciation', 'i longo /iː/ esticado (beach, sheet) e i curto /ɪ/ rápido (bitch, shit): cuidado.'),
      c('false-friends', 'Parecem português, mas querem dizer outra coisa (pretend = fingir).'),
      c('polite', 'Certo na gramática, mas mal-educado: troque I want por Can I have… ou I’d like…'),
    ],
  },
]

export const TRAIN_ROUND = 10
export const BOSS_ROUND = 10
/** Answers trained in a challenge before its mini boss shows up. */
export const BOSS_AFTER = 10
/** Share right to beat a mini boss (the same 70% as every test). */
export const BOSS_PASS = 0.7

export const grammarLessonId = (topic: Topic) => `gram:${topic}`

export const challengeOf = (topic: string): GrammarChallenge | undefined =>
  GROUPS.flatMap((g) => g.challenges).find((ch) => ch.topic === topic)

export const groupOf = (topic: string): GrammarGroup | undefined => GROUPS.find((g) => g.challenges.some((ch) => ch.topic === topic))

export function grammarBeaten(topic: Topic, lessons: SchoolLesson[]): boolean {
  return !!lessons.find((l) => l.id === grammarLessonId(topic))?.passedAt
}

/** The first challenge of each group is open; the next ones open with the mini boss before them. */
export function grammarChallengeOpen(group: GrammarGroup, index: number, lessons: SchoolLesson[]): boolean {
  return index === 0 || grammarBeaten(group.challenges[index - 1].topic, lessons)
}

/** Answers trained per topic (each practice answer is logged with its topic). */
export function trainedByTopic(practice: PracticeAnswer[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const p of practice) if (p.source === 'grammar' && p.detail) counts.set(p.detail, (counts.get(p.detail) ?? 0) + 1)
  return counts
}

/** Topics of the free practice page: the ones whose mini boss was beaten. */
export function freeTopics(lessons: SchoolLesson[]): Set<Topic> {
  return new Set(GROUPS.flatMap((g) => g.challenges.map((ch) => ch.topic)).filter((t) => grammarBeaten(t, lessons)))
}
