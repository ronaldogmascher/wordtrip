// Shareable cards: what each picture says. Kept apart from the drawing so it is easy to test.

/**
 * The app's own address, taken from where it is running, so shared links follow the site if it
 * moves (another GitHub account or repository name). Falls back to the published address in tests.
 */
export const APP_URL = typeof window !== 'undefined' && window.location.protocol.startsWith('http')
  ? new URL(import.meta.env.BASE_URL, window.location.origin).href
  : 'https://wordtrip-app.github.io/wordtrip/'

export interface ShareCard {
  emoji: string
  eyebrow: string
  title: string
  lines: string[]
  stats?: { value: string; label: string }[]
  /** Message that goes with the picture (WhatsApp text). */
  text: string
  /** File name without extension. */
  file: string
}

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/** The postcard of a beaten boss: leaving its city for the next one (or arriving at the end of the trip). */
export function postcardCard(city: { name: string; icon: string; landmark: string; number: number }, bossName?: string, nextCity?: string): ShareCard {
  const headline = nextCity ? `Partindo de ${city.name} rumo a ${nextCity}!` : `Cheguei em ${city.name}!`
  return {
    emoji: city.icon,
    eyebrow: `Cartão-postal · cidade ${city.number} de 80`,
    title: headline,
    lines: [city.landmark, ...(bossName ? [`Venci o chefão: ${bossName} ⚔️`] : [])],
    text: `📮 ${headline} Sigo na minha viagem de motorhome aprendendo inglês com o WordTrip!${bossName ? ` Venci ${bossName}.` : ''} Bora junto? ${APP_URL}`,
    file: `wordtrip-${slug(city.name)}`,
  }
}

export interface WeekSummary {
  city: string
  minutes: number
  answers: number
  streak: number
  learned: number
  km: number
}

export function weeklyCard(w: WeekSummary): ShareCard {
  return {
    emoji: '🚐',
    eyebrow: 'Resumo da semana',
    title: `Rumo a Nova York, passando por ${w.city}`,
    lines: [],
    stats: [
      { value: `${w.km}`, label: 'km na semana' },
      { value: `${w.streak}`, label: w.streak === 1 ? 'dia seguido' : 'dias seguidos' },
      { value: `${w.minutes} min`, label: 'de estudo' },
      { value: `${w.learned}`, label: 'palavras 🟢' },
    ],
    text: `🚐 Minha semana no WordTrip: ${w.km} km rodados, ${w.minutes} min de estudo e ${w.streak} ${w.streak === 1 ? 'dia seguido' : 'dias seguidos'}. Estou em ${w.city}, rumo a Nova York! ${APP_URL}`,
    file: 'wordtrip-semana',
  }
}

export type Achievement = 'license' | 'sharp-ear' | 'leg'

export function achievementCard(kind: Achievement, legName?: string): ShareCard {
  if (kind === 'license') {
    return {
      emoji: '🪪', eyebrow: 'Conquista', title: 'Tirei a CNH!',
      lines: ['Passei na prova da Autoescola do WordTrip.', 'A estrada até Nova York está liberada.'],
      text: `🪪 Tirei a CNH no WordTrip: passei na prova da Autoescola e agora vou de motorhome até Nova York aprendendo inglês! ${APP_URL}`,
      file: 'wordtrip-cnh',
    }
  }
  if (kind === 'sharp-ear') {
    return {
      emoji: '👂', eyebrow: 'Conquista', title: 'Ouvido afiado!',
      lines: ['Venci o Guarda-florestal na Trilha de IPA.', 'Conheço todos os sons do inglês.'],
      text: `👂 Ganhei o selo Ouvido afiado no WordTrip: conheço todos os sons do inglês! ${APP_URL}`,
      file: 'wordtrip-ouvido-afiado',
    }
  }
  return {
    emoji: '🛣️', eyebrow: 'Conquista', title: `Trecho concluído: ${legName ?? ''}`,
    lines: ['Venci o chefão da fronteira.', 'Mais um pedaço da viagem até Nova York!'],
    text: `🛣️ Terminei o trecho ${legName ?? ''} no WordTrip e cruzei a fronteira! ${APP_URL}`,
    file: `wordtrip-trecho-${slug(legName ?? 'trecho')}`,
  }
}

/** The challenge itself: the challenger's score and the link the friend opens. */
export function duelInviteCard(name: string, score: number, total: number, link: string): ShareCard {
  return {
    emoji: '⚔️',
    eyebrow: 'Duelo de inglês',
    title: `${name} te desafiou!`,
    lines: [`Fiz ${score} de ${total}. Consegue me vencer?`, 'Abra o link e responda às mesmas perguntas.'],
    text: `⚔️ Te desafio no WordTrip! Fiz ${score} de ${total} nas palavras da minha viagem. Responda às mesmas perguntas e veja quem ganha: ${link}`,
    file: 'wordtrip-duelo',
  }
}

/** The result, to send back to the challenger. */
export function duelResultCard(me: string, mine: number, them: string, theirs: number): ShareCard {
  const verdict = mine > theirs ? 'Venci o duelo! 🏆' : mine < theirs ? `${them} venceu desta vez. Quero revanche!` : 'Deu empate! 🤝'
  return {
    emoji: mine > theirs ? '🏆' : mine < theirs ? '⚔️' : '🤝',
    eyebrow: 'Duelo de inglês',
    title: `${me} ${mine} × ${theirs} ${them}`,
    lines: [verdict],
    text: `⚔️ Duelo no WordTrip: ${me} ${mine} × ${theirs} ${them}. ${verdict} ${APP_URL}`,
    file: 'wordtrip-placar',
  }
}
