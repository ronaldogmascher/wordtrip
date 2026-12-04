import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import Info, { InfoIcon } from '../components/Info.tsx'
import TrafficLight from '../components/TrafficLight.tsx'
import StreakCalendar from '../components/StreakCalendar.tsx'
import InstallTip from '../components/InstallTip.tsx'
import SyncCard from '../components/SyncCard.tsx'
import FeatureLink from '../components/FeatureLink.tsx'
import { useDevMode } from '../dev.ts'
import { FEATURES, featureStatus, featuresOpenedBy, milestoneText, nextFeature, tripState } from '../game/features.ts'
import { clearPendingDuel, pendingDuel } from '../duel/pending.ts'
import { phases } from '../content/index.ts'
import { db, getSettings, type BossAttempt, type EnglishLevel } from '../db/db.ts'
import { nextTryAt } from '../game/boss.ts'
import { routeCities } from '../game/route.ts'
import { currentPlacementLeg, PLACEMENT_BONUS, PLACEMENT_TRIES, placementId, placementState } from '../game/placement.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { citiesA1, citiesA2 } from '../content/en/journey.ts'
import { hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE, OFFERS_PLACEMENT } from '../school/levels.ts'
import { backupDue } from '../db/backup.ts'
import { levelOf, routeProgress, totalKm } from '../game/progress.ts'
import { fmt, fuelBonus, fuelLeft, SPARE_TIRE, sparesLeft } from '../game/shop.ts'
import { pickWeakWords, workshopReason, type WorkshopReason } from '../workshop/workshop.ts'
import { RivalBanner } from './Rival.tsx'
import { dayPlan, localDate } from '../study/session.ts'

export default function Home() {
  const dev = useDevMode()
  // Re-computed whenever cards, days or settings change.
  const plan = useLiveQuery(async () => {
    await Promise.all([db.cards.count(), db.days.count(), db.settings.count()])
    return dayPlan(new Date())
  })
  const today = useLiveQuery(() => db.days.get(localDate(new Date())))
  const workshop = useLiveQuery(async () => {
    const [cards, reviews, workshops, bosses] = await Promise.all([
      db.cards.toArray(), db.reviews.toArray(), db.workshops.orderBy('at').toArray(), db.bossAttempts.toArray(),
    ])
    const now = new Date()
    return workshopReason(pickWeakWords(cards, reviews, now, undefined, workshops).length, workshops.at(-1), bosses, now)
  })

  const trip = useLiveQuery(async () => {
    const [days, cards, bosses, profile, settings, purchases, lessons] = await Promise.all([db.days.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), getSettings(), db.purchases.toArray(), db.schoolLessons.toArray()])
    const bonus = bonusKm(bosses)
    const km = totalKm(days, bonus)
    const current = routeProgress(routeCities(profile?.homeCity), phases, cards, bosses).find((p) => p.status === 'current')
    const now = new Date()
    const tryAt = current?.bossReady ? nextTryAt(current.city.phaseId, bosses, now) : null
    return { km, goalMinutes: settings.dailyGoalMinutes, fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, bosses, lessons, now)), spares: sparesLeft(purchases), level: levelOf(km).level, current, profile, bossNow: tryAt !== null && tryAt <= now,
      needsLicense: !!profile?.level && NEEDS_LICENSE.includes(profile.level) && !hasLicense(bosses),
      offerPlacement: placementOffer(profile?.level, bosses),
      insuranceDue: cards.length > 0 && backupDue(settings.backupReminderDays, settings.lastBackupAt, profile?.createdAt, now),
      panel: tripState(bosses, profile?.level) }
  })

  return (
    <section className="screen">
      <header className="hero">
        <p className="eyebrow">
          {trip?.current ? `Fase ${trip.current.city.number} · ${trip.current.city.name}` : 'Fronteira à vista'}
        </p>
        <h1>{trip?.profile ? `Olá, ${trip.profile.name}! 🚐` : 'Bem-vindo ao WordTrip 🚐'}</h1>
        <p>
          {trip?.profile ? `O ${trip.profile.motorhomeName} está pronto para mais um trecho.` : 'Sua viagem de motorhome até a fluência em inglês começa aqui.'}
          {trip?.current && <> <Link to="/mapa">Ver no mapa</Link></>}
        </p>
        {trip && (
          <div className="trip-stats">
            <Info label={<>🎓 {trip.needsLicense ? 'Autoescola' : trip.current?.city.cefr ?? 'B2'}</>}>
              <strong>Em que nível você está.</strong> {trip.needsLicense
                ? 'Você ainda está na Autoescola: passe na prova da CNH para pegar a estrada no trecho A1.'
                : `Você está no trecho ${trip.current?.city.cefr ?? 'B2'} da viagem. A1 e A2 são o básico (Brasil e América do Sul), B1 é o intermediário e B2 a meta final, já perto de Nova York.`}
            </Info>
            <Info label={<>🛣️ {trip.km} km</>}>
              <strong>Quilômetros rodados.</strong> Cada resposta faz o motorhome andar: revisões, palavras novas e prática valem km fixos, que aumentam a cada trecho. Os km nunca diminuem e definem o seu nível.
            </Info>
            <Info label={<>⛽ {fmt(trip.fuel)}</>}>
              <strong>Combustível.</strong> Cada km rodado vira 1 ⛽, que você gasta na <Link to="/loja">lojinha do posto</Link>: pacotes de palavras de outros temas e estepes que protegem a sequência de dias. Dicas e tradução nunca custam combustível.
            </Info>
            <Info label={<>⭐ Nível {trip.level}</>}>
              <strong>Nível do viajante.</strong> Sobe com os km rodados: o nível 2 pede 100 km, o 3 mais 200, o 4 mais 300, e assim por diante.
            </Info>
            {trip.spares > 0 && (
              <Info label={<>🛞 {trip.spares}</>}>
                <strong>Estepes.</strong> Você tem {trip.spares} de {SPARE_TIRE.max}. Se ficar um dia sem estudar, no dia seguinte o app troca o pneu sozinho e a sua sequência continua. Compre mais na <Link to="/loja">lojinha do posto</Link>.
              </Info>
            )}
          </div>
        )}
      </header>

      {pendingDuel() && (
        <div className="card boss-invite">
          <h2>⚔️ Tem um duelo esperando por você! <InfoIcon>Um amigo mandou um desafio por link. Você responde às mesmas palavras e o app compara os resultados.</InfoIcon></h2>
          <p>Você abriu o link de um desafio antes de montar o seu motorhome. Agora é a sua vez de responder.</p>
          <Link className="button primary" to={pendingDuel() ?? '/caravana'} onClick={clearPendingDuel}>Ver o desafio</Link>
        </div>
      )}

      <StreakCalendar />

      {trip?.bossNow && trip.current && (
        <div className="card boss-invite">
          <h2>⚔️ O chefão de {trip.current.city.name} apareceu! <InfoIcon>Cada cidade termina num chefão: uma prova com as palavras dela. Passa com 70% e o placar só aparece no fim. Começou, valeu: sair conta como tentativa.</InfoIcon></h2>
          <p>Você já domina {Math.round(trip.current.share * 100)}% das palavras da cidade. Vença o chefão para seguir viagem.</p>
          {featuresOpenedBy(trip.current.city.phaseId).length > 0 && (
            <p>🎁 Vencendo, o motorhome ganha: {featuresOpenedBy(trip.current.city.phaseId).map((f) => `${f.icon} ${f.name}`).join(', ')}.</p>
          )}
          <Link className="button primary" to={`/chefao/${trip.current.city.phaseId}`}>Enfrentar o chefão</Link>
        </div>
      )}

      {trip?.needsLicense && (
        <div className="card school-gate">
          <h2>🚗 Primeiro, a Autoescola <InfoIcon>Todo viajante começa aqui. A prova da CNH confirma que você tem o básico para entender os cards; passando, o mapa e as cidades abrem.</InfoIcon></h2>
          <p>Antes de pegar a estrada, tire a sua carteira de motorista: faça as aulas iniciais (alfabeto, cumprimentos, números…) e passe na prova da CNH. Aí o mapa e a primeira cidade abrem.</p>
          <Link className="button primary" to="/autoescola">Ir para a Autoescola</Link>
        </div>
      )}


      {!trip?.needsLicense && <div className="card">
        <h2>Plano de hoje <InfoIcon>As <strong>revisões</strong> são palavras que já viu e que o app calculou que está na hora de relembrar, antes de esquecer. As <strong>novas</strong> são as próximas palavras da cidade atual. A meta de cards por dia (Ajustes) se divide em 70% de revisões e 30% de novas; as revisões que não couberem ficam para amanhã, as de maior risco primeiro.</InfoIcon></h2>
        {plan ? (
          <>
            <p>
              <strong>{plan.reviewsPlanned}</strong> revisões + <strong>{plan.newRemaining}</strong> novas
              {plan.estimatedMinutes > 0 && <> · cerca de {plan.estimatedMinutes} min</>}
            </p>
            {plan.reviewsDue > plan.reviewsPlanned && !plan.recovery && (
              <p className="muted">Mais {plan.reviewsDue - plan.reviewsPlanned} revisões ficam para amanhã. Quer adiantar? Use "Só revisão".</p>
            )}
            {plan.recovery && (
              <p className="warning">
                Modo recuperação: muitas revisões acumuladas. As palavras novas pausam e voltam quando as atrasadas couberem nas revisões do dia.
              </p>
            )}
            {today && (
              <p className="muted">
                Hoje: {today.cardsReviewed} cards · {Math.round(today.activeSeconds / 60)} de {trip?.goalMinutes ?? 30} min · {today.xp} km
              </p>
            )}
            <Link className="button primary" to="/estudar?tipo=mixed">Sessão do dia</Link>
            <div className="row">
              <Link className="button" to="/estudar?tipo=reviews">Só revisão</Link>
              {plan.recovery ? (
                <span className="button disabled" aria-disabled="true">Só novas</span>
              ) : (
                <Link className="button" to="/estudar?tipo=new">Só novas</Link>
              )}
            </div>
          </>
        ) : (
          <p className="muted">Carregando…</p>
        )}
      </div>}

      <div className="card">
        <h2>🚗 Autoescola <InfoIcon>As aulas iniciais ensinam o básico (alfabeto, cumprimentos, números…) e terminam na prova da CNH. A prática livre não mexe no calendário de revisões. Ela cresce com a viagem: números, horas e cores e o primeiro desafio da trilha de IPA ficam abertos desde o começo, e as outras peças (gramática, ditado, Oficina…) abrem com a CNH e os chefões. Os botões com 🔒 mostram o que abre cada um.</InfoIcon></h2>
        <p className="muted">Onde o viajante tira a carteira e volta para a reciclagem. Sem limite diário: treine o que quiser, quando quiser.</p>
        <Link className="button" to="/autoescola">🪪 Aulas iniciais e prova da CNH</Link>
        <h3>Prática livre</h3>
        <div className="gym-grid">
          <FeatureLink id="numbers" />
          <FeatureLink id="directions" />
          <FeatureLink id="grammar" />
          <FeatureLink id="ipa" />
          <FeatureLink id="hotel" />
          <FeatureLink id="dictation" />
          <FeatureLink id="radio" />
          <Link className="button" to="/garagem">🎛️ Garagem</Link>
          <FeatureLink id="workshop" />
        </div>
        {trip && <GarageLine panel={trip.panel} homeCity={trip.profile?.homeCity} />}
      </div>


      {trip?.offerPlacement && (
        <div className="card school-gate">
          <h2>📝 Prova de nivelamento <InfoIcon>Uma prova para quem já sabe inglês pular trechos. Começou, valeu: sair conta como tentativa. São {PLACEMENT_TRIES} tentativas, com espera crescente entre elas. Passando, as cidades do trecho ficam concluídas e você ganha km e ⛽ de bônus.</InfoIcon></h2>
          <p>{trip.offerPlacement === 'A1'
            ? `Já sabe o básico? Passe na prova do trecho A1, as cidades do Brasil ficam concluídas e você ganha ${fmt(PLACEMENT_BONUS.A1)} km e ⛽ de bônus. Antes, vale fazer alguns exercícios das cidades do Brasil para pegar o jeito do app.`
            : `Vai bem no A2? Passe na prova do trecho A2, as cidades da América do Sul ficam concluídas, o B1 abre e você ganha ${fmt(PLACEMENT_BONUS.A2)} km e ⛽ de bônus.`}</p>
          <Link className="button primary" to="/nivelamento">Fazer a prova</Link>
        </div>
      )}

      <SyncCard compact />
      <InstallTip />

      {trip?.insuranceDue && (
        <div className="card insurance-invite">
          <h2>🛡️ Hora de renovar o seguro do motorhome <InfoIcon>O seguro é um arquivo de backup com todo o seu progresso. Guarde-o fora do celular (Drive, e-mail) para recuperar a viagem se trocar ou perder o aparelho.</InfoIcon></h2>
          <p>Salve um arquivo com o seu progresso para não perder nada se algo acontecer com o celular.</p>
          <Link className="button primary" to="/ajustes">Ir para o seguro</Link>
        </div>
      )}

      {workshop && trip && featureStatus('workshop', trip.panel, dev) === 'open' && <WorkshopInvite reason={workshop} />}
      {trip && featureStatus('workshop', trip.panel, dev) === 'open' && <RivalBanner />}

      {trip && featureStatus('shop', trip.panel, dev) !== 'hidden' && (
        <div className={`card ${featureStatus('shop', trip.panel, dev) === 'locked' ? 'card-locked' : ''}`}>
          <h2>🏪 Parada no posto <InfoIcon>A lojinha onde o combustível ganho estudando vira pacotes de palavras de outros temas e estepes. Dicas e tradução nunca custam combustível.</InfoIcon></h2>
          <p className="muted">Gaste o seu combustível em pacotes de palavras de outros temas (esportes, música, roupas…) e em estepes para a sequência. Você tem ⛽ {fmt(trip.fuel)}.</p>
          <FeatureLink id="shop" label="🏪 Entrar na lojinha" />
        </div>
      )}

      {trip && featureStatus('caravan', trip.panel, dev) !== 'hidden' && (
        <div className={`card ${featureStatus('caravan', trip.panel, dev) === 'locked' ? 'card-locked' : ''}`}>
          <h2>🚐 Caravana <InfoIcon>A parte social: desafio da semana, duelo por link e convite para os amigos. Nada sai do seu celular sem você tocar em compartilhar.</InfoIcon></h2>
          <p className="muted">Estude com os amigos: desafio da semana, duelo por link e um convite pronto para o grupo do WhatsApp.</p>
          <FeatureLink id="caravan" label="🚐 Ir para a caravana" />
        </div>
      )}

      <div className="card">
        <h2>🚦 Como ler o semáforo <InfoIcon>Cada palavra tem uma cor: vermelho é descobrindo (errou ou esqueceu), amarelo é aprendendo (acertou, revisões de até 20 dias) e verde é aprendida (21 dias ou mais). Palavra que você ainda não viu fica sem cor.</InfoIcon></h2>
        <TrafficLight />
        <p><Link to="/manual">📘 Como funciona o WordTrip</Link></p>
      </div>
    </section>
  )
}

const INVITE: Record<WorkshopReason, string> = {
  first: 'Algumas palavras estão escapando da memória. Que tal levar o motorhome para a Oficina e reforçar essas peças?',
  monthly: 'Já faz um mês desde a última revisão na Oficina. Hora de reforçar as palavras que você mais esquece!',
  city: 'Cidade concluída! Antes de seguir viagem, passe na Oficina para reforçar as palavras que mais deram trabalho.',
}

function WorkshopInvite({ reason }: { reason: WorkshopReason }) {
  return (
    <div className="card workshop-invite">
      <h2>🔧 Parada na Oficina <InfoIcon>A Oficina junta as palavras que você mais erra e faz um treino rápido só com elas, sem mexer no calendário de revisões.</InfoIcon></h2>
      <p>{INVITE[reason]}</p>
      <Link className="button primary" to="/oficina">Ir para a Oficina</Link>
    </div>
  )
}

/** "4 de 11 peças · Próxima: Oficina, ao vencer o chefão de São Paulo". */
function GarageLine({ panel, homeCity }: { panel: ReturnType<typeof tripState>; homeCity?: string }) {
  const open = FEATURES.filter((f) => featureStatus(f, panel) === 'open').length
  const next = nextFeature(panel)
  return (
    <p className="muted garage-line">
      {open} de {FEATURES.length} peças instaladas no painel
      {next && <> · Próxima: {next.icon} {next.name}, ao {milestoneText(next.opens, homeCity)}</>}
    </p>
  )
}

/** The placement step to offer on the home screen (intermediate and advanced travelers), if any try is left. */
function placementOffer(level: EnglishLevel | undefined, bosses: BossAttempt[]) {
  if (!level || !OFFERS_PLACEMENT.includes(level)) return null
  const leg = currentPlacementLeg({ A1: citiesA1, A2: citiesA2 }, bosses)
  return leg && placementState(bosses, placementId(leg)) === 'open' ? leg : null
}
