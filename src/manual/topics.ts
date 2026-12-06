import { BOSS_FUEL, PERFECT_FIRST_TRY_FUEL } from '../game/bossBonus.ts'
import { BORDER_BOSS_QUESTIONS, BOSS_PASS_SHARE, BOSS_RETRY_HOURS, BOSS_TRIES_IN_A_ROW, CITY_BOSS_QUESTIONS } from '../game/boss.ts'
import { CITY_KM, KM_SCALE } from '../game/km.ts'
import { PERFECT_BONUS_SHARE, PLACEMENT_BONUS } from '../game/placement.ts'
import { BOSS_READY_SHARE } from '../game/progress.ts'
import { fmt, SHELVES, SPARE_TIRE } from '../game/shop.ts'
import { HOTEL } from '../game/vacation.ts'
import { DICTATION_PACK_PRICE } from '../dictation/packs.ts'
import { RIVAL_FUEL } from '../workshop/rival.ts'
import { LEGS } from '../content/legs.ts'
import { INTRO } from '../content/intro.ts'
import { PENALTY, WRONG_ANSWER_CAP } from '../study/scoring.ts'
import { dailySplit, REVIEW_SHARE } from '../study/session.ts'
import { plain, type ManualEntry } from './search.ts'

// The in-app manual (screen "📘 Manual"): groups of short topics, each a few bullets.
// It explains how the app works today: no history, no "this changed in version X".
// Bullets are plain strings, with **bold** marks, so the search can read them.

export type ManualTopic = {
  id: string
  title: string
  /** A paragraph before the bullets. */
  intro?: string
  bullets: string[]
  /** A paragraph after the bullets. */
  outro?: string
  /** A small table after the bullets. */
  table?: { head: string[]; rows: string[][] }
  /** A ready-made piece of the screen shown before the bullets. */
  widget?: 'legs' | 'trafficLight'
}

export type ManualGroup = { id: string; title: string; topics: ManualTopic[] }

const pct = (share: number) => `${Math.round(share * 100)}%`
const pass = pct(BOSS_PASS_SHARE)
const ready = pct(BOSS_READY_SHARE)

export const MANUAL: ManualGroup[] = [
  {
    id: 'viagem',
    title: '🗺️ A viagem',
    topics: [
      {
        id: 'rota',
        title: '🗺️ A rota: do A1 ao B2',
        intro: 'São 80 cidades, com 50 palavras cada uma, em quatro trechos, um para cada nível do Quadro Europeu (CEFR). Cada trecho termina numa fronteira com um chefão especial.',
        widget: 'legs',
        bullets: [],
        outro: 'Cada trecho abre e fecha ao tocar no título (a setinha ▾ mostra isso), e o trecho atual já começa aberto. Cada cidade tem a bandeira do país e um ícone próprio, que aparece no lugar do cadeado quando você chega nela.',
      },
      {
        id: 'nivel',
        title: '🌱 Seu nível e a prova de nivelamento',
        bullets: [
          'O selo 🎓 no topo do Início mostra o seu trecho: Autoescola, A1, A2, B1 ou B2.',
          '**Do zero ou pré-iniciante:** começa na Autoescola. O mapa abre com a CNH.',
          '**Iniciante:** vai direto para o mapa.',
          '**Intermediário ou avançado:** as cidades do Brasil (A1) já começam abertas, e você pode fazer a prova de nivelamento quando quiser.',
          'A prova vem em degraus: a do A1 (50 perguntas; passando, o Brasil fica concluído e o A2 abre) e depois a do A2 (passando, o B1 abre).',
          `Passar dá os km do trecho pulado, que também viram ⛽ (${fmt(PLACEMENT_BONUS.A1)} no A1 e ${fmt(PLACEMENT_BONUS.A2)} no A2). Acertando tudo, mais ${pct(PERFECT_BONUS_SHARE)} em ⛽.`,
          'Cada degrau tem 5 tentativas: a 2ª na hora, depois esperas de 24 horas, 1 semana e 1 mês.',
          'Vale só a palavra exata do card: faça antes alguns exercícios das cidades para pegar o jeito. As palavras puladas entram como revisões leves.',
        ],
      },
      {
        id: 'chefoes',
        title: '⚔️ Chefões das cidades',
        bullets: [
          'Cada cidade tem um chefão, um personagem local: o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires…',
          `Ele aparece quando ${ready} das palavras da cidade estão 🟡 ou 🟢.`,
          `São ${CITY_BOSS_QUESTIONS} perguntas escritas, sem tradução e sem dica. Acertando ${pass}, você vence.`,
          'Do B1 em diante, o chefão é uma **conversa** com o personagem: parte das falas é de escolher e parte é de digitar a palavra que falta. Cada tentativa sorteia uma conversa. No B2, as conversas pedem opinião e argumento: reclamar de uma conta, negociar um aluguel, debater.',
          `**Vencendo:** cartão-postal, a sua recompensa (se definiu), +${BOSS_FUEL.city} ⛽ e a próxima cidade abre. Gabarito na 1ª tentativa: mais ${PERFECT_FIRST_TRY_FUEL} ⛽.`,
          `**Perdendo:** tente de novo na hora, com perguntas novas. Depois de ${BOSS_TRIES_IN_A_ROW} derrotas seguidas, espere ${BOSS_RETRY_HOURS} horas.`,
          `Na última cidade de cada trecho fica o **chefão da fronteira**: ${BORDER_BOSS_QUESTIONS} perguntas do trecho todo, +${BOSS_FUEL.border} ⛽ e um upgrade no motorhome.`,
          'Toque no ⓘ ao lado de uma cidade aberta para ler uma curiosidade sobre o lugar.',
        ],
      },
      {
        id: 'revisitar',
        title: '🏙️ Revisitar a cidade',
        bullets: [
          'Depois de vencer o chefão, a cidade ganha o botão **🗺️ Revisitar a cidade**.',
          '**Treinar as palavras da cidade:** até 20 das que você já estudou, primeiro as mais perto de serem esquecidas. Vale como revisão normal.',
          '**Refazer a prova:** para melhorar a nota. A melhor nota aparece no mapa, ao lado do 🏆.',
          'As refeitas não dão prêmio nem têm espera, e aparecem separadas no Dashboard.',
        ],
      },
      {
        id: 'recompensas',
        title: '🎁 Recompensas',
        bullets: [
          'Ao chegar numa cidade, defina no mapa uma recompensa de verdade para quando vencer o chefão: um açaí, um filme, um passeio.',
          'Ter um prêmio concreto à frente ajuda muito nos dias de preguiça.',
          'Vencendo, a recompensa é liberada e vai para o Mural de conquistas, no fim do mapa.',
        ],
      },
      {
        id: 'provas',
        title: '📋 Regras das provas',
        bullets: [
          'Valem para chefões, mini chefões, prova da CNH e nivelamento.',
          'Resposta de uma palavra precisa ser exata. Valem também as contrações por extenso (I am), a grafia britânica (colour) e as alternativas do card.',
          'Os acertos ficam escondidos. No fim aparecem o total, o percentual e o resultado.',
          'Nenhuma prova repete pergunta na mesma rodada.',
          'Nos chefões, na CNH, no nivelamento e nos pacotes, **sair da tela da prova** (barra de baixo, recarregar ou fechar o app) conta como tentativa perdida. Olhar outro app rapidinho e voltar não conta.',
          'Nos mini chefões das trilhas não há limite de tentativas: sair no meio só faz recomeçar do zero.',
          'Toda palavra errada num chefão volta para o 🔴, mesmo se você vencer, e entra nas palavras mais difíceis e na Oficina.',
          'No fim aparece **🔍 Onde você mais errou**, com os erros separados por tipo e atalhos para treinar na 📝 Gramática ou na 🔧 Oficina.',
          'Medalhas: 🏆 nos chefões do mapa. Nas outras provas, 🥇 de 70% para cima, 🥈 de 40% a 69% e 🥉 abaixo de 40%.',
        ],
      },
    ],
  },
  {
    id: 'cards',
    title: '🃏 Os cards',
    topics: [
      {
        id: 'card',
        title: '🃏 O card',
        bullets: [
          'Cada card é um sentido da palavra: a definição em inglês e uma frase com lacuna.',
          'No começo você escolhe entre opções. Depois de 2 acertos seguidos com nota 7 ou mais, passa a digitar. Errando a escrita 2 vezes seguidas, volta às opções.',
          'A definição tem 🔊 para ouvir, antes e depois de responder.',
          'Depois de responder aparecem, na mesma tela: se acertou, a palavra com a pronúncia e a tradução, a frase, os botões de nota e quando a palavra volta.',
          '**➕ Mais sobre a palavra** guarda o resto: nota de uso, o outro sotaque, conjugação, sinônimos, antônimo e 🎙️ Treinar a pronúncia.',
          'Toque na ☆ ao lado da palavra para guardá-la nos ⭐ Favoritos.',
        ],
      },
      {
        id: 'semaforo',
        title: '🚦 O semáforo',
        widget: 'trafficLight',
        bullets: [
          'Palavra que você ainda não viu fica sem cor.',
          'Acertou na primeira vez: vai para o 🟡. Errou: vai para o 🔴 e fica lá até o próximo acerto.',
          'Para liberar chefões e mini chefões, conta toda palavra em 🟡 ou 🟢, exatamente o que a tela mostra.',
        ],
      },
      {
        id: 'frases',
        title: '🔄 Frases que mudam',
        bullets: [
          'Cada card tem pelo menos três frases, em situações diferentes.',
          'A cada vez, o app sorteia uma frase que você ainda não viu. Assim você aprende a palavra, e não a frase de cor.',
          'Com a viagem, a palavra aparece em formas diferentes: she runs, two churches, depois o passado e outros tempos verbais.',
          'As opções erradas vêm sempre na mesma forma da resposta.',
        ],
      },
      {
        id: 'nota',
        title: '🔢 A nota de cada card',
        bullets: [
          'Traduzir e pedir dica fazem parte do aprendizado: use sempre que precisar. A nota só decide quando a palavra volta.',
          'Depois de responder, escolha **Errei** (2), **Difícil** (5), **Bom** (8) ou **Fácil** (10). O botão do seu último acerto já vem marcado.',
          `Descontos: tradução −${PENALTY.translation}, dica −${PENALTY.hint} e, só em frases longas, erro pequeno de ortografia −${PENALTY.typo}. Resposta errada fica em no máximo ${WRONG_ANSWER_CAP}.`,
          'A nota final cai numa faixa: 0–3 Errei, 4–6 Difícil, 7–8 Bom, 9–10 Fácil. Quanto melhor a faixa, mais tempo até a próxima revisão.',
          'Resposta de **uma palavra** precisa ser exata: letra trocada é erro. Valem as alternativas do card (contrações, grafia britânica, sinônimos).',
          'Em **frases longas**, uma letra trocada numa palavra comprida é perdoada, menos no verbo ou quando vira outra palavra (then × than).',
          'Errou numa lição? Aparece uma 💡 dica sobre o tipo de erro (-s, -ed, -ing, plural, ortografia…). Nas provas não tem dica.',
          '**Já sei:** digitou certo sem tradução e sem dica, a palavra pula para uma revisão bem mais distante.',
        ],
      },
      {
        id: 'sessao',
        title: '📅 A sessão do dia',
        bullets: [
          `A meta de cards por dia (em Ajustes) se divide em até ${pct(REVIEW_SHARE)} de revisões e o resto de palavras novas. Com 15, são ${dailySplit(15).reviews} revisões e ${dailySplit(15).fresh} novas.`,
          'As revisões vêm na ordem de maior risco de esquecer. As que não cabem ficam para o dia seguinte.',
          'Sobrou vaga de revisão? Ela vira palavra nova, até metade da meta.',
          '**Modo recuperação:** se as revisões atrasadas passarem da meta inteira, as novas pausam até tudo caber de novo.',
          '**Sessão do dia** mistura novas e revisões. Também há **Só novas** (dentro da meta) e **Só revisão** (todas as vencidas, sem limite).',
        ],
      },
      {
        id: 'outros',
        title: '🧩 Outros tipos de card',
        bullets: [
          '**🎧 Ditado:** a partir de Medellín, a sessão traz um ditado a cada 6 cards (até 3). Ouça a frase e escreva inteira.',
          '**💬 Frases do dia a dia:** do fim do A2 em diante, expressões prontas como I’m running late ou No worries. No B1, cerca de 10 por cidade; no B2, cerca de 15 expressões idiomáticas, como Drive a hard bargain.',
          '**🎭 Mini-diálogos:** do B1 em diante, três cenas curtas por cidade (no B2, uma cena mais longa). Você é o viajante e completa as suas falas. Cada cena é um card só.',
          '**🏪 Pacotes:** as palavras dos pacotes da lojinha entram na mesma sessão, com a etiqueta 🏪.',
        ],
      },
      {
        id: 'pronuncia',
        title: '🎙️ Treinar a pronúncia',
        bullets: [
          'Em ➕ Mais sobre a palavra → 🎙️ Treinar a pronúncia: ouça o modelo, toque em Gravar e fale. A gravação para sozinha em 8 segundos.',
          'O app guarda a primeira gravação de cada palavra e a mais recente, para você comparar e ouvir quanto evoluiu.',
          'As gravações ficam só neste aparelho: não vão para o seguro nem para o Drive.',
        ],
      },
    ],
  },
  {
    id: 'constancia',
    title: '🔥 Constância',
    topics: [
      {
        id: 'calendario',
        title: '🔥 Calendário da sequência',
        bullets: [
          'O calendário no Início mostra a semana. Toque para ver o mês e use as setas para os meses anteriores.',
          '🏁 estudou · 🛞 o estepe salvou · 🏨 hotel · 🚩 sem estudo.',
          'O dia vale com **10 minutos de estudo** e pelo menos **1 exercício inteiro**: uma sessão de cards, uma aula, uma rodada de trilha ou um chefão.',
          'Embaixo do calendário aparece o que ainda falta para o dia valer.',
        ],
      },
      {
        id: 'estepe',
        title: '🛞 Estepe',
        bullets: [
          `Compre na lojinha: ${fmt(SPARE_TIRE.price)} ⛽ cada, até ${SPARE_TIRE.max} guardados.`,
          'Ficou um dia sem estudar? No dia seguinte o app troca o pneu sozinho e a sequência continua.',
          'Dois dias seguidos sem estudo pedem dois estepes. O dia salvo mantém a sequência, mas não soma um dia.',
        ],
      },
      {
        id: 'hotel',
        title: '🏨 Hotel (férias)',
        bullets: [
          `A cada ${HOTEL.earnEveryDays / 7} semanas seguidas de estudo você ganha 1 dia de hotel. Dá para guardar até ${HOTEL.maxDays}.`,
          'No dia de hotel você não precisa estudar, e a sequência continua.',
          'Reserve com pelo menos 1 dia de antecedência em Autoescola → Prática livre → 🏨 Hotel (abre no chefão dos Lençóis Maranhenses). Dá para cancelar.',
          'Sem estepe, o app usa um dia de hotel sozinho para salvar a sequência.',
          `Cada dia vale por 6 meses. Se não for usado, vira ${HOTEL.fuelPerExpiredDay} ⛽.`,
        ],
      },
    ],
  },
  {
    id: 'autoescola',
    title: '🚗 Autoescola',
    topics: [
      {
        id: 'aulas',
        title: '🪪 Aulas iniciais e CNH',
        bullets: [
          'Para quem começa do zero: tire a carteira de motorista antes de viajar.',
          'As aulas: alfabeto, cumprimentos, números, pronomes e verbo to be, cores, família, casa, comida, dias e meses, e perguntas básicas.',
          'Cada aula tem uma parte para ouvir e repetir e um exercício de múltipla escolha.',
          'A **prova da CNH** tem 30 perguntas de todas as aulas. Com 70%, o mapa abre.',
          'Não passou? A 2ª tentativa é na hora. Depois de 2, espere 24 horas.',
          'A Autoescola fica sempre aberta, para reciclagem e para a Prática livre.',
        ],
      },
      {
        id: 'trilhas',
        title: '🛤️ Como funcionam as trilhas',
        bullets: [
          'As trilhas ficam na **Prática livre**: números, direções, gramática, IPA e ditado.',
          'Cada trilha tem desafios em ordem. Vencer o mini chefão de um desafio abre o próximo, sem esperar o mapa.',
          'O que está adiante da sua viagem mostra 💡 Recomendado, mas dá para treinar mesmo assim.',
          'Mini chefão: vence com 70% e não tem limite de tentativas.',
          '**Treino livre:** você escolhe a quantidade, de 10 a 50 (ou o que houver disponível).',
          'Os treinos das trilhas não mexem nas revisões da viagem, mas dão km e contam para a sequência.',
        ],
      },
      {
        id: 'numeros',
        title: '🔢 Números',
        bullets: [
          '6 desafios: Números, Preços, Horas, Datas, Medidas e Contas. Cada um abre ao vencer o anterior.',
          'Cada nível é um baralho de 30 cards com semáforo. O treino mistura ouvir e digitar, escolher como se fala e escrever em algarismos.',
          'Com 24 dos 30 cards em 🟡 ou 🟢, aparece o mini chefão do nível (20 perguntas).',
          'Os preços seguem o sotaque (dólar ou libra). Em inglês, o ponto e a vírgula do decimal são invertidos.',
          'As medidas trazem a 📋 tabela de conversão, com truques como 30 is hot, 20 is nice, 10 is cold, 0 is ice.',
          'Vencendo os 6 desafios, abre o **Chefão dos números** (20 perguntas) e o 🔢 Selo dos números.',
          '**🏔️ Desafio avançado:** Contas 2 e 3 (porcentagem, potência, raiz, geometria), num bloco à parte.',
          'Embaixo fica o treino livre, com cores também.',
        ],
      },
      {
        id: 'direcoes',
        title: '🧭 Direções',
        bullets: [
          'Para pedir informação e entender a resposta: na rua, no hostel, no táxi e no GPS. Aberta desde o começo.',
          'Cada desafio tem: **✍️ as palavras**, **🗺️ Siga o caminho** (ouça e toque no mapinha onde as instruções levam) e o **⚔️ mini chefão** (14 palavras e 6 caminhos).',
          'Desafios: As palavras do caminho, Em lugares fechados, Na rua, No transporte e GPS. Por enquanto só o primeiro está pronto.',
        ],
      },
      {
        id: 'gramatica',
        title: '📝 Gramática',
        bullets: [
          'Quatro grupos, cada um no seu ritmo: ⏳ Tempos verbais, 📐 Regrinhas, 🔗 Conectivos e 🪤 Armadilhas.',
          '🪤 Armadilhas: pronúncias que constrangem (beach × bitch), falsos cognatos (actually × atualmente) e frases que soam grosseiras (I want… × Could I have…).',
          'Cada desafio tem treino de 10 frases e um mini chefão de 10 perguntas, que aparece depois de 10 frases treinadas.',
          'Ao entrar, só o próximo desafio a vencer fica aberto.',
          '**🎯 Treino livre:** mistura os assuntos já vencidos. Escolha a quantidade e se quer escolher ou digitar.',
        ],
      },
      {
        id: 'ipa',
        title: '🏕️ Trilha de IPA',
        bullets: [
          'Os 39 sons do inglês, com o símbolo grande, a comparação com o português e dicas de pronúncia.',
          '5 desafios no camping: 🎣 Pescaria (os 5 sons que mais confundem), 🧗 Escalada, 🌲 Trilha na mata, 🛶 Canoagem e 🔥 Fogueira.',
          'Cada som é um card com semáforo. Perguntas: ouvir e escolher o som, ver o símbolo e escolher a palavra, e par mínimo (ship × sheep).',
          'Com 80% dos sons em 🟡 ou 🟢, aparece o chefão do desafio.',
          'No fim vem o **Guarda-florestal**, com 20 perguntas de todos os sons, e o selo 👂 Ouvido afiado.',
          'Os símbolos seguem o sotaque escolhido nos Ajustes.',
        ],
      },
      {
        id: 'ditado',
        title: '🎧 Ditado',
        bullets: [
          'Ouça a frase (normal ou 🐢) e escreva inteira. Maiúsculas e pontuação não contam.',
          'Na correção, as cores mostram palavra por palavra: ✔ certa, ≈ quase, ✘ errada, … faltou, − a mais.',
          'As frases vêm das palavras que você já estuda.',
          'Trilha de 8 desafios, de 🚲 Frases curtas a 📜 Duas frases seguidas. O mini chefão tem 8 frases.',
          'Treino livre: 🔀 Misturado, 🗂️ Por assunto e 🎯 As que mais errei, liberados pelos mini chefões.',
          'Na lojinha há ditados temáticos: aeroporto, restaurante e hotel.',
        ],
      },
      {
        id: 'revisoes',
        title: '🔁 Revisões',
        bullets: [
          'Abre ao vencer o chefão de Foz do Iguaçu.',
          'Monte um treino com os cards da rota que você já respondeu.',
          'Filtros: nível (trecho), semáforo (🔴🟡🟢) e tema. Cada filtro tem uma chave: desligado, vale tudo.',
          'Escolha a quantidade, de 10 a 50. A ordem é sorteada a cada vez. Com **🎯 Priorizar os mais fracos**, vêm primeiro os de maior risco.',
          'As respostas valem como revisão: mexem no semáforo e na próxima data.',
        ],
      },
      {
        id: 'oficina',
        title: '🔧 Oficina e o rival Zé Ferrugem',
        bullets: [
          'Junta as 10 palavras que você mais esquece e passa cada uma por 4 estações: ⚓ âncora, ✍️ produção, 🎧 ditado e 💬 uma frase sua.',
          'A âncora (uma associação sua) aparece no card quando a palavra volta. No A1, cada palavra traz uma 💡 sugestão.',
          'Uma palavra sai da Oficina depois de 2 acertos seguidos nas revisões.',
          '**🎯 Treinar estas palavras:** uma sessão só com elas, que vale como revisão.',
          `Com 10 palavras no banco do rival, aparece o 🧰 **Zé Ferrugem** com um mini chefão delas. Vencendo, +${RIVAL_FUEL} ⛽.`,
        ],
      },
      {
        id: 'favoritos',
        title: '⭐ Favoritos',
        bullets: [
          'Toque na ☆ do card para guardar a palavra.',
          'A página fica em Prática livre → ⭐ Favoritos, com busca por qualquer palavra que você já viu.',
          '**🎯 Treinar favoritos:** frases para completar (dá para escolher só as 🔴). Não muda as revisões.',
          'Tocar numa favorita abre o card dela, para consultar.',
        ],
      },
      {
        id: 'diario',
        title: '📓 Diário de bordo',
        bullets: [
          'Achou uma palavra em inglês por aí? Anote no Diário.',
          'Se ela já está na rota, é estudada antes. Se não está, você cria o card.',
          'Dá para importar um texto (um "Desvio") e estudar as palavras dele.',
        ],
      },
    ],
  },
  {
    id: 'combustivel',
    title: '⛽ Km, combustível e lojinha',
    topics: [
      {
        id: 'km',
        title: '🛣️ Km e nível',
        intro: 'Cada resposta roda uma quantidade fixa de km, que não depende da nota e cresce a cada trecho:',
        table: {
          head: ['Trecho', 'Revisão', 'Nova', 'Demais'],
          rows: (['A1', 'A2', 'B1', 'B2'] as const).map((leg) => [leg, `${KM_SCALE[leg].review} km`, `${KM_SCALE[leg].fresh} km`, `${KM_SCALE[leg].other} km`]),
        },
        bullets: [
          '**Demais** são as práticas: Autoescola, trilhas, Oficina, ditados e pacotes.',
          'Os km nunca diminuem e sobem o seu nível (100 km para o 2, mais 200 para o 3…).',
          `No mapa, cada cidade mostra quantos km um aluno médio costuma ter ao chegar lá (uns ${fmt(CITY_KM.A1)} km por cidade do A1), só para comparar.`,
        ],
      },
      {
        id: 'combustivel',
        title: '⛽ Combustível',
        bullets: [
          'Cada km vira 1 ⛽ para gastar na lojinha. Gastar ⛽ nunca tira km nem nível.',
          `Extras: chefão de cidade +${BOSS_FUEL.city}, fronteira +${BOSS_FUEL.border}, gabarito na 1ª tentativa +${PERFECT_FIRST_TRY_FUEL}, Zé Ferrugem +${RIVAL_FUEL} e dia de hotel vencido +${HOTEL.fuelPerExpiredDay}.`,
          'A prova de nivelamento dá os km (e o ⛽) do trecho pulado.',
        ],
      },
      {
        id: 'lojinha',
        title: '🏪 Lojinha do posto',
        bullets: [
          'Fica na Prática livre e no fim do Mapa. A rota é sempre de graça, e dicas e tradução nunca custam ⛽.',
          `**Pacotes de palavras:** temas extras de 30 palavras, em 4 prateleiras: 🧃 Básicos (${fmt(SHELVES[0].price)} ⛽), 🥨 Do dia a dia, ☕ Especiais e 🎁 Premium. Por enquanto só os Básicos têm pacotes.`,
          'As palavras do pacote entram na sessão do dia, com 🏪. A primeira sessão traz 10 palavras de degustação.',
          'Com 80% do pacote em 🟡 ou 🟢, aparece o mini chefão (20 perguntas). Vencendo, você ganha um ímã de geladeira.',
          `**Ditados temáticos** (${fmt(DICTATION_PACK_PRICE)} ⛽): aeroporto, restaurante e hotel, com 20 frases cada.`,
          `**🛞 Estepe** (${fmt(SPARE_TIRE.price)} ⛽): salva a sequência num dia sem estudo.`,
        ],
      },
      {
        id: 'garagem',
        title: '🎛️ Garagem',
        bullets: [
          'O painel do motorhome começa simples e ganha uma peça nova a cada conquista.',
          'As trilhas da Autoescola e a lojinha ficam abertas desde o começo.',
          'Botão com 🔒 mostra o que o abre. Ao vencer um chefão, aparece o cartão 🆕 Peças novas.',
          'A lista completa fica na 🎛️ Garagem, na Prática livre.',
        ],
      },
    ],
  },
  {
    id: 'progresso',
    title: '📊 Progresso e amigos',
    topics: [
      {
        id: 'dashboard',
        title: '📊 Dashboard',
        bullets: [
          'Fica na barra de baixo: palavras por cor, dias seguidos, tempo de estudo, revisões dos próximos 7 dias, acertos, palavras mais difíceis e desempenho por tema.',
          '**🧭 Acumulado histórico:** tudo desde o primeiro dia.',
          '**📝 Provas:** cada prova, com tentativas, melhor nota e evolução.',
          '**🔍 Padrões de erro nas provas:** os tipos de erro de todas as provas juntos.',
          '**🗓️ Relatório por período:** mensal e anual, comparando com o período anterior.',
        ],
      },
      {
        id: 'recados',
        title: '🎉 Recados de incentivo',
        bullets: [
          'No fim de uma sessão pode aparecer um recado: sequência de dias, palavras aprendidas, km rodados, uma semana melhor que a anterior…',
          'No máximo um por sessão, e cada recado aparece uma vez só.',
        ],
      },
      {
        id: 'compartilhar',
        title: '📤 Compartilhar',
        bullets: [
          'O app cria imagens prontas para o WhatsApp ou o Instagram, com o link do WordTrip.',
          'Dá para compartilhar o cartão-postal de cada chefão, o resumo da semana (no Dashboard) e as conquistas.',
        ],
      },
      {
        id: 'caravana',
        title: '🚐 Caravana e duelo',
        bullets: [
          'A **Caravana** fica no Início, para estudar com os amigos.',
          '**Monte sua caravana:** uma mensagem pronta para criar um grupo no WhatsApp.',
          '**Desafio da semana:** uma meta igual para todos (km, dias, minutos ou cards), de segunda a domingo.',
          '**Duelo por link:** 10 perguntas com palavras que você já estudou. Mande o link, o amigo responde às mesmas e devolve o placar.',
          'O duelo é só diversão: não mexe nas revisões e não dá km.',
        ],
      },
    ],
  },
  {
    id: 'ajustes',
    title: '⚙️ Ajustes',
    topics: [
      {
        id: 'viajante',
        title: '🚐 Viajante e motorhome',
        bullets: [
          'Seu nome, a cidade de partida, o nome do motorhome, o personagem e o pet.',
          'A cidade de partida não pode ser um destino da rota: se for, o app pede um bairro dela ou outra cidade.',
        ],
      },
      {
        id: 'estudo',
        title: '📚 Estudo',
        bullets: [
          '**⏱️ Meta de estudo por dia:** em minutos. Aparece no Plano de hoje ("12 de 30 min").',
          '**Cards por dia:** de 10 a 100 (padrão 15). A divisão está em Os cards → A sessão do dia.',
          '**🌱 Modo iniciante:** a tradução da definição já vem aberta e não desconta. Vem ligado nos três primeiros níveis.',
          '**🅿️ Pomodoro:** 25 min de estudo e 5 de pausa (15 a cada 4 trechos). Vem ligado para metas acima de 30 min, e o cronômetro só conta o estudo de verdade.',
        ],
      },
      {
        id: 'aparencia',
        title: '🎨 Aparência, sotaque e sons',
        bullets: [
          '**Tema:** automático, claro ou escuro.',
          '**Sotaque principal:** americano ou britânico. Define o áudio e o primeiro IPA mostrado.',
          '**Vozes:** feminina ou masculina para cada sotaque (padrão: americana feminina e britânica masculina). As vozes vêm do aparelho.',
          '**Velocidade da fala:** ajusta o segundo botão de áudio. O padrão é 0,5 (🐢); acima de 1, ele vira 🐆.',
          '**Sons:** efeitos de acerto e erro.',
        ],
      },
      {
        id: 'seguro',
        title: '🛡️ Seguro do motorhome (backup)',
        bullets: [
          'Tudo fica só neste aparelho. Em 🛡️ Seguro e sincronização, salve um arquivo com a viagem e carregue depois, em qualquer aparelho.',
          'O app lembra de renovar o seguro (semanal; dá para mudar ou desligar).',
          'Atualizar o app não apaga nada. Limpar os dados do navegador, desinstalar ou, no iPhone, ficar 7 dias sem abrir fora da tela inicial pode apagar.',
          'Por isso, instale o WordTrip na tela inicial e mantenha o seguro em dia.',
        ],
      },
      {
        id: 'drive',
        title: '☁️ Google Drive',
        bullets: [
          'Abre depois do chefão da sua cidade. Toque em **Conectar ao Google Drive** e entre com a sua conta Google.',
          'A viagem fica numa pasta escondida do seu Drive. O app não vê os seus outros arquivos.',
          'Sincroniza sozinho ao abrir e ao sair. Quando o login expira (cerca de 1 hora), basta um toque no cartão do Início.',
          'Aparelho novo: toque em "Já viajo em outro aparelho" na primeira tela.',
          'Estudou nos dois sem sincronizar? O app pergunta qual viagem fica, e a outra é substituída.',
        ],
      },
      {
        id: 'gravacoes',
        title: '🎙️ Suas gravações',
        bullets: [
          'Mostra quanto espaço as gravações ocupam e deixa apagar todas.',
          'Baixe tudo em .zip ou, no celular, compartilhe os áudios direto para o WhatsApp.',
        ],
      },
      {
        id: 'exportar',
        title: '📤 Exportar dados',
        bullets: [
          'Abre depois do chefão do Rio de Janeiro.',
          '**Planilha (CSV):** uma linha por palavra, para o Excel ou o Google Planilhas.',
          '**SQL:** todas as tabelas do app, para praticar consultas no DB Browser for SQLite.',
          'A exportação não substitui o seguro.',
        ],
      },
      {
        id: 'sugestoes',
        title: '💡 Sugestões',
        bullets: [
          'Um formulário rápido para contar um erro, uma tradução estranha ou uma ideia.',
          'Todas as sugestões são lidas.',
        ],
      },
    ],
  },
]

/** The id a topic gets on the screen (also its anchor). */
export const topicId = (group: ManualGroup, topic: ManualTopic) => `${group.id}-${topic.id}`

export const SUMMARY_ID = 'resumo'

/** Everything the search can find: the summary and every topic, with its plain text. */
export function manualEntries(): ManualEntry[] {
  const summary: ManualEntry = { id: SUMMARY_ID, path: ['📌 Em resumo'], text: INTRO.map((i) => i.text).join('\n') }
  return [summary, ...MANUAL.flatMap((group) => group.topics.map((topic) => ({
    id: topicId(group, topic),
    path: [group.title, topic.title],
    text: plain([
      topic.title,
      topic.intro,
      topic.widget === 'legs' ? LEGS.map((l) => `${l.cefr} ${l.name}: ${l.places}`).join('\n') : '',
      ...topic.bullets,
      topic.outro,
      topic.table?.rows.map((r) => r.join(' ')).join('\n'),
    ].filter(Boolean).join('\n')),
  })))]
}
