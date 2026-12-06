import { BOSS_FUEL, PERFECT_FIRST_TRY_FUEL } from '../game/bossBonus.ts'
import { CITY_KM, KM_SCALE } from '../game/km.ts'
import { PERFECT_BONUS_SHARE, PLACEMENT_BONUS } from '../game/placement.ts'
import { fmt, SHELVES, SPARE_TIRE } from '../game/shop.ts'
import { DICTATION_PACK_PRICE } from '../dictation/packs.ts'
import { RIVAL_FUEL } from '../workshop/rival.ts'
import { Link } from 'react-router-dom'
import HowItWorks from '../components/HowItWorks.tsx'
import TrafficLight from '../components/TrafficLight.tsx'
import { LEGS } from '../content/legs.ts'
import { BOSS_PASS_SHARE, BORDER_BOSS_QUESTIONS, BOSS_RETRY_HOURS, BOSS_TRIES_IN_A_ROW, CITY_BOSS_QUESTIONS } from '../game/boss.ts'
import { HOTEL } from '../game/vacation.ts'
import { PENALTY, WRONG_ANSWER_CAP } from '../study/scoring.ts'
import { dailySplit, REVIEW_SHARE } from '../study/session.ts'

// A short instruction manual: how the app works, one topic per section.

export default function Manual() {
  const pass = Math.round(BOSS_PASS_SHARE * 100)
  return (
    <section className="screen">
      <h1>📘 Como funciona o WordTrip</h1>
      <div className="card manual">
        <details open>
          <summary>📌 Em resumo</summary>
          <HowItWorks />
        </details>
        <details>
          <summary>🗺️ A rota: do A1 ao B2</summary>
          <p>São 80 cidades, com 50 palavras cada uma, em quatro trechos, um para cada nível do Quadro Europeu (CEFR). Cada trecho termina numa fronteira com um chefão especial.</p>
          <ol className="legs">
            {LEGS.map((leg, i) => (
              <li key={leg.cefr}>
                <strong>{leg.cefr} · {leg.name}</strong> <span className="muted">· {i === 0 ? `cerca de ${leg.words.toLocaleString('pt-BR')} palavras` : `cerca de ${(leg.words - LEGS[i - 1].words).toLocaleString('pt-BR')} palavras a mais | ${leg.words.toLocaleString('pt-BR')} no total`}</span>
                <p className="muted">{leg.places}</p>
              </li>
            ))}
          </ol>
          <p className="muted">O mapa já mostra a viagem inteira. Os trechos A1, A2 e B1 já estão completos. O B1 tem a Costa Rica (a cidade-piloto do formato novo), Tikal, na Guatemala, Cancún, Tulum, a Cidade do México e Acapulco, no México, Houston e San Antonio, já no Texas, Nova Orleans, na Luisiana, Miami, Key West e Orlando, na Flórida, Nashville e Memphis, no Tennessee, Santa Fe, no Novo México, o Grand Canyon, no Arizona, Monument Valley, em Utah, Las Vegas, em Nevada, San Diego, Los Angeles, Big Sur, San Francisco e Yosemite, na Califórnia, Portland, no Oregon, Seattle, em Washington, e Vancouver, no Canadá, a fronteira que fecha o B1. O trecho B2 chega nas próximas versões. Cada trecho abre e fecha ao tocar no título (a setinha ▾ mostra isso), e o trecho atual já começa aberto. Cada cidade tem a bandeira do país e um ícone próprio, que aparece no lugar do cadeado quando você chega nela.</p>
          <p>No mapa, cada cidade aparece fechada, só com o nome, o estado e o ponto turístico: toque para abrir. A cidade atual já vem aberta, e o mapa abre direto na altura dela, acompanhando a viagem. O áudio 🐢 Devagar fala em 50% da velocidade normal, e as horas com a.m. e p.m. são lidas sem a pausa dos pontos.</p>
        </details>
        <details>
          <summary>🚗 Autoescola</summary>
          <p>Quem começa do zero ou com o básico da escola tira a carteira de motorista antes de viajar. As <strong>aulas iniciais</strong> ensinam o alfabeto, cumprimentos, números, pronomes e verbo to be, cores, família, casa, comida, dias e meses, e perguntas básicas. Cada aula tem uma parte para conhecer as palavras (ouça e repita em voz alta) e um exercício de múltipla escolha. Depois de cada resposta aparecem a pronúncia (IPA) e os botões para ouvir de novo. A <strong>prova da CNH</strong> tem 30 perguntas de todas as aulas; acertando 70%, o mapa abre. Até lá, dá para ver o caminho no mapa, com cadeados em todas as cidades; com a CNH, ela aparece no topo do mapa como conquista. Se não passar, a segunda tentativa é na hora; depois de 2, espere 24 horas.</p>
          <p>A Autoescola fica sempre aberta para reciclagem, junto com a <strong>prática livre</strong>: a trilha dos números (com treino livre de cores), a trilha de pronúncia (IPA), tempos verbais e regrinhas de gramática (incluindo 👥 <strong>Singular e plural</strong>, 😳 <strong>Pronúncias que constrangem</strong>, como beach × bitch, 🙊 <strong>Frases proibidas</strong>, como I want… no lugar de Could I have…, e 🎭 <strong>Falsos cognatos</strong>, como actually × atualmente), os <strong>🔗 Conectivos</strong> (linking words, como but, however, besides e nevertheless, em 5 níveis), e a Oficina, que reforça as palavras que você mais erra com âncoras, ditado e frases suas. Nada disso mexe nas revisões.</p>
          <p>A <strong>📝 Gramática</strong> é uma trilha, como a dos números, com quatro grupos que andam cada um no seu ritmo: ⏳ <strong>Tempos verbais</strong> (do presente simples ao present perfect), 📐 <strong>Regrinhas</strong> (a/an, plural, in/on/at, much/many, the com países, for/since, make/do, say/tell), 🔗 <strong>Conectivos</strong> (5 níveis) e 🪤 <strong>Armadilhas</strong> (pronúncias que constrangem, falsos cognatos e frases que soam grosseiras). Os desafios de cada grupo seguem a ordem em que o assunto aparece na viagem: o primeiro está aberto, e cada um tem um treino de 10 frases e um <strong>mini chefão</strong> de 10 perguntas, que aparece depois de 10 frases treinadas no desafio (70% para vencer). Vencer abre o próximo desafio do grupo, sem esperar o mapa; o que estiver adiante da viagem mostra o 💡 Recomendado. Ao entrar, só fica aberto o próximo desafio a vencer (no primeiro grupo que ainda tem um); os outros abrem com um toque. Embaixo, o <strong>🎯 Treino livre</strong> mistura os assuntos já vencidos num baralho só, com a quantidade e o jeito de responder (escolher ou digitar); o quadro no topo explica o último assunto que você tocou, e cada grupo começa fechado, mostrando quantos assuntos já estão disponíveis para treino.</p>
          <p>Nos <strong>treinos livres</strong> (números, gramática e ditado) você escolhe a quantidade: no mínimo 10 e no máximo o que houver disponível na hora (até 50 por rodada). Se houver menos de 10, a rodada usa todas.</p>
        </details>
        <details>
          <summary>🚦 O semáforo</summary>
          <TrafficLight />
          <p>Uma palavra que você ainda não viu fica fora do semáforo, sem cor. Na primeira vez, se você acertar, ela já vai para o 🟡; se errar, vai para o 🔴 e fica lá até o próximo acerto. Para o chefão (e para os mini chefões das trilhas e dos pacotes), conta toda palavra, som ou card que está em 🟡 ou 🟢, exatamente o que a tela mostra.</p>
        </details>
        <details>
          <summary>🔄 Frases que mudam</summary>
          <p>Cada card tem pelo menos três frases, em situações diferentes. Cada vez que o card aparece (novo ou revisão), o app sorteia uma frase que você ainda não viu. Quando todas já foram vistas, começa uma nova rodada, sem repetir a última. Assim você aprende a palavra, e não a frase de cor. O chefão também sorteia a frase.</p>
          <p>As frases mostram a palavra em formas diferentes conforme a viagem avança: ele/ela com -s (she <em>runs</em>), plurais (two <em>churches</em>), depois o passado no fim do A1 e outros tempos verbais no A2. As opções erradas sempre vêm na mesma forma da resposta, para a escolha ser pela palavra certa.</p>
          <p>Todas as cidades do A1, do A2 e do B1 têm três frases por card. As cidades novas já chegam com as três frases.</p>
        </details>
        <details>
          <summary>🔢 A nota de cada card</summary>
          <p>Traduzir e pedir dica fazem parte do aprendizado: use sempre que precisar. A nota só serve para o app decidir quando mostrar cada palavra de novo.</p>
          <ul>
            <li>Depois de responder, você escolhe um de quatro botões: <strong>Errei</strong>, <strong>Difícil</strong>, <strong>Bom</strong> ou <strong>Fácil</strong>. O app já deixa marcado o botão do seu último acerto: numa sequência de palavras fáceis, é só tocar em Continuar.</li>
            <li>Cada botão vale uma nota (Errei 2, Difícil 5, Bom 8, Fácil 10), e o app ajusta essa nota pelo que aconteceu no card: tradução −{PENALTY.translation}, dica −{PENALTY.hint} e, só em frases longas, erro pequeno de ortografia −{PENALTY.typo}. Se o ajuste mudar a faixa, o app avisa embaixo dos botões.</li>
            <li>Resposta de <strong>uma palavra</strong> precisa estar exata: letra trocada conta como erro e a palavra volta ao 🔴. Valem só as alternativas cadastradas (contrações, grafia britânica, sinônimos do card).</li>
            <li>Em <strong>frases longas</strong>, o app perdoa uma letra trocada numa palavra comprida, mas nunca no verbo, nem quando o erro vira outra palavra que existe (then no lugar de than).</li>
            <li>Nas lições, quando você erra, aparece uma <strong>💡 dica</strong> sobre o tipo de erro (3ª pessoa com -s, passado com -ed ou irregular, -ing, particípio, plural, ortografia), com as letras que faltaram destacadas. Nas provas não tem dica.</li>
            <li>Se a resposta estiver errada, a nota final fica em no máximo {WRONG_ANSWER_CAP}.</li>
            <li>A nota final cai numa faixa: 0–3 Errei, 4–6 Difícil, 7–8 Bom, 9–10 Fácil. Quanto melhor a faixa, mais tempo até a próxima revisão (algoritmo FSRS).</li>
            <li>Depois de 2 acertos seguidos com nota 7 ou mais, a palavra passa da múltipla escolha para a escrita. Se errar a escrita 2 vezes seguidas, ela volta para a múltipla escolha.</li>
            <li>"Já sei": se você digitar a palavra certa sem tradução e sem dica, ela pula direto para uma revisão bem mais distante.</li>
          </ul>
        </details>
        <details>
          <summary>📅 A sessão do dia</summary>
          <p>Em Ajustes → Velocidade da fala, um controle deslizante ajusta o segundo botão de áudio (o 🔊 continua no ritmo normal). O padrão é 0,5, o 🐢 devagar; passando de 1, o botão vira 🐆 e fala mais rápido, em todo o app. O 🔊 ao lado do controle deixa ouvir a velocidade escolhida.</p>
          <p>Em Ajustes → Vozes você escolhe voz feminina ou masculina para cada sotaque, para variar. O padrão é americano feminino e britânico masculino. As vozes são as do seu celular ou computador: se o aparelho tiver só uma voz para um sotaque, ela é usada nas duas opções. Embaixo de cada opção aparece o nome da voz que o app está usando, com um 🔊 para ouvir, e um aviso quando o aparelho não tem uma voz do tipo escolhido.</p>
          <p>Nos Ajustes você escolhe a meta de <strong>cards por dia</strong> (o padrão é 15). Até {Math.round(REVIEW_SHARE * 100)}% dela são <strong>revisões</strong> (palavras que estão na hora de relembrar), arredondado para baixo, e o resto são <strong>novas</strong> (as próximas palavras da cidade atual). Com 15, são {dailySplit(15).reviews} revisões e {dailySplit(15).fresh} novas; com 50, {dailySplit(50).reviews} e {dailySplit(50).fresh}. Mudou a meta, a divisão se ajusta sozinha.</p>
          <ul>
            <li>As revisões entram pela ordem de maior risco de esquecer. As que não couberem no dia ficam para o dia seguinte, de novo as mais arriscadas primeiro.</li>
            <li>Sobrando vaga de revisão (num dia com poucas revisões), ela vira palavra nova, até no máximo metade da meta.</li>
            <li>Se as revisões atrasadas passarem da meta inteira do dia, entra o <strong>modo recuperação</strong>: as novas pausam e a meta toda vai para revisões, até as atrasadas caberem de novo nas vagas de revisão do dia.</li>
            <li>A "Sessão do dia" espalha as novas no meio das revisões. Também dá para fazer "Só novas" (dentro da meta) e "Só revisão", que traz todas as revisões vencidas, sem limite, para quem quiser adiantar.</li>
          </ul>
        </details>
        <details>
          <summary>🔥 Calendário da sequência</summary>
          <p>No Início, o calendário mostra a semana atual com os seus dias seguidos de estudo. Toque nele para abrir o mês inteiro e use as setas para ver os meses anteriores. Cada dia ganha uma bandeira: 🏁 quando você estudou, 🛞 quando um estepe salvou a sequência e 🚩 quando ficou sem estudo. Hoje fica destacado até o dia valer.</p>
          <p><strong>O que faz o dia valer:</strong> somar <strong>10 minutos de estudo ativo</strong> <strong>e</strong> terminar pelo menos <strong>um exercício inteiro</strong>: uma sessão de cards (a do dia, só revisão, só novas, um tema), uma aula ou prova da Autoescola, uma rodada de números, gramática, IPA, ditado ou Oficina, ou um chefão. Só os minutos não bastam (deixar um baralho aberto não conta), e só um exercício rápido também não. Embaixo do calendário, o app mostra o que falta e avisa quando a ofensiva do dia está garantida. Um dia que não cumpre as duas partes conta como dia sem estudo, e o estepe pode salvá-lo.</p>
          <p>Vale qualquer estudo: os cards da viagem, as aulas e a prática da Autoescola, a Trilha de IPA, a gramática, os números e a Oficina. Abrir o app sem responder nada não conta.</p>
          <p>O significado em inglês tem um 🔊 para ouvir, antes e depois de responder (nos chefões também, e depois da resposta dá para ouvir a frase completa). Depois de responder, o card mostra na mesma tela, sem rolar: se acertou ou errou (com a dica, se errou), a palavra em destaque com a pronúncia do seu sotaque, o 🔊 e a tradução, a frase, o significado, os quatro botões de nota e o botão Continuar. Ao lado do Continuar aparecem quando a palavra volta e a nova cor do semáforo. O resto fica recolhido em <strong>➕ Mais sobre a palavra</strong>: a nota de uso, a pronúncia do outro sotaque, a conjugação dos verbos, os sinônimos e o antônimo (cada um com a tradução) e o 🎙️ Treinar a pronúncia. Toque para abrir. O app lembra se você prefere deixar aberto.</p>
        </details>
        <details>
          <summary>🏨 Descanso no hotel (férias)</summary>
          <p>Folgas ganhas com a constância. A cada {HOTEL.earnEveryDays / 7} semanas seguidas de estudo você ganha 1 dia de hotel, e pode guardar até {HOTEL.maxDays}. No dia de hotel você não precisa estudar e a sequência continua, com o 🏨 no calendário.</p>
          <ul>
            <li><strong>Reservar:</strong> na tela inicial, no cartão da Autoescola → Prática livre → 🏨 Hotel (a peça abre ao vencer o chefão dos Lençóis Maranhenses; os dias ganhos antes disso ficam guardados e aparecem quando ela abrir), com pelo menos um dia de antecedência. Dá para cancelar as reservas que ainda não chegaram, e os dias voltam para você.</li>
            <li><strong>Automático:</strong> se faltar um dia sem estudo e não houver estepe, o app usa um dia de hotel sozinho para salvar a sequência.</li>
            <li><strong>Validade:</strong> cada dia vale por 6 meses. Se não for usado, vira {HOTEL.fuelPerExpiredDay} ⛽ para gastar na lojinha.</li>
          </ul>
          <p>As revisões esperam por você, e o modo recuperação ajuda a pôr tudo em dia na volta.</p>
        </details>
        <details>
          <summary>🛡️ Seguro do motorhome (backup)</summary>
          <p>Tudo fica guardado só neste aparelho. Em Ajustes → 🛡️ Seguro e sincronização você salva um arquivo com toda a sua viagem e pode carregá-lo depois, no mesmo celular ou em outro. O app lembra de renovar o seguro (semanal por padrão; dá para mudar ou desligar). E ao terminar uma sessão de cards ou um chefão, se o Google Drive estiver conectado, o app sincroniza sozinho; se não estiver (ou se a sincronização falhar), aparece um lembrete com o atalho para o seguro. Esse lembrete vem ligado e pode ser desligado em Ajustes.</p>
          <p>As atualizações do app não apagam o seu progresso: só o app muda, a sua viagem continua guardada. O que pode apagar os dados é limpar os dados do navegador, desinstalar o app ou, no iPhone, deixar o site 7 dias sem abrir sem ele estar instalado na tela inicial. Por isso vale instalar o WordTrip na tela inicial e manter o seguro em dia.</p>
        </details>
        <details>
          <summary>☁️ Sincronizar com o Google Drive</summary>
          <p>A sincronização abre depois do chefão da sua cidade (antes disso ela aparece com 🔒). Em Ajustes → 🛡️ Seguro e sincronização, toque em <strong>Conectar ao Google Drive</strong> e entre com a sua conta Google. A viagem fica guardada no seu próprio Drive, numa pasta escondida que só o WordTrip enxerga: o app não vê os seus outros arquivos.</p>
          <p>Depois disso o app sincroniza sozinho ao abrir e ao sair. O login do Google vale por cerca de uma hora; quando ele expira, aparece no Início o cartão "Sincronizar com o Google Drive" e basta um toque. Num aparelho novo, toque em "Já viajo em outro aparelho" logo na primeira tela, e a viagem vem inteira.</p>
          <p>Se você estudou nos dois aparelhos sem sincronizar no meio, o app pergunta qual viagem fica: a deste aparelho ou a do Drive. A outra é substituída, por isso vale sincronizar antes de trocar de aparelho. Cada sincronização também conta como seguro em dia.</p>
        </details>
        <details>
          <summary>🌱 Seu nível e o modo iniciante</summary>
          <p>No topo da tela inicial, o selo <strong>🎓</strong> mostra em que trecho você está: Autoescola, A1, A2, B1 ou B2.</p>
          <ul>
            <li><strong>Do zero ou pré-iniciante:</strong> começa na Autoescola; o mapa abre com a CNH.</li>
            <li><strong>Iniciante:</strong> vai direto para o mapa.</li>
            <li><strong>Intermediário ou avançado:</strong> todas as cidades do Brasil (A1) já começam abertas, então dá para estudar qualquer uma desde o primeiro dia. Quando quiser, faça a prova de nivelamento, que vem em degraus: a do A1 (50 perguntas do trecho, passando as cidades do Brasil ficam concluídas e o A2 abre) e depois a do A2 (passando, a América do Sul fica concluída e o B1 abre). Passar dá os km do trecho pulado, que também viram ⛽ ({fmt(PLACEMENT_BONUS.A1)} no A1 e {fmt(PLACEMENT_BONUS.A2)} no A2), e quem acerta tudo ganha mais {Math.round(PERFECT_BONUS_SHARE * 100)}% em ⛽. Cada degrau tem 5 tentativas: a segunda pode ser na hora, e depois cada uma espera mais (24 horas, 1 semana e, a última, 1 mês), para dar tempo de estudar no mapa entre elas. A prova só aceita a palavra exata do card, então sinônimos e outras formas certas na vida real podem contar como erro: vale fazer antes alguns exercícios das cidades para pegar o jeito do app. As palavras dos trechos pulados entram como revisões leves.</li>
          </ul>
          <p>No <strong>modo iniciante</strong> (ligado para os três primeiros níveis), a tradução da definição já vem aberta em todo card e não desconta na nota. Desligue em Ajustes quando entender a maioria das definições em inglês: aí o botão Traduzir volta a descontar.</p>
        </details>
        <details>
          <summary>🛣️ Km, combustível e nível</summary>
          <p>Cada resposta faz o motorhome rodar uma quantidade fixa de km, que não depende da nota e aumenta a cada trecho da viagem (vale o trecho em que você está):</p>
          <table className="manual-table">
            <thead><tr><th>Trecho</th><th>Revisão</th><th>Nova</th><th>Demais</th></tr></thead>
            <tbody>
              {(['A1', 'A2', 'B1', 'B2'] as const).map((leg) => (
                <tr key={leg}><td>{leg}</td><td>{KM_SCALE[leg].review} km</td><td>{KM_SCALE[leg].fresh} km</td><td>{KM_SCALE[leg].other} km</td></tr>
              ))}
            </tbody>
          </table>
          <p><strong>Demais</strong> são as respostas de prática: Autoescola, trilhas (IPA, ditado, números), gramática, Oficina, ditados da sessão e cards dos pacotes da lojinha.</p>
          <ul>
            <li>Os km nunca diminuem e definem o nível do viajante (100 km para o nível 2, mais 200 para o 3, e assim por diante).</li>
            <li>No mapa, cada cidade mostra quantos km um aluno médio, no ritmo padrão, costuma ter rodado ao chegar lá: uns {fmt(CITY_KM.A1)} km por cidade do A1, {fmt(CITY_KM.A2)} do A2, {fmt(CITY_KM.B1)} do B1 e {fmt(CITY_KM.B2)} do B2. É só uma referência para você se comparar.</li>
            <li>Cada km vira 1 ⛽ de combustível, que você gasta na lojinha do posto (veja abaixo). Gastar combustível nunca diminui os km nem o nível.</li>
            <li>Combustível extra, que não conta como km: chefão de cidade +{BOSS_FUEL.city} ⛽, chefão da fronteira +{BOSS_FUEL.border} ⛽, gabarito na primeira tentativa +{PERFECT_FIRST_TRY_FUEL} ⛽, vitória sobre o rival da Oficina +{RIVAL_FUEL} ⛽ e cada dia de hotel que vence sem uso +{HOTEL.fuelPerExpiredDay} ⛽.</li>
            <li>A prova de nivelamento dá os km do trecho pulado ({fmt(PLACEMENT_BONUS.A1)} km no A1 e {fmt(PLACEMENT_BONUS.A2)} no A2), para você cair no ponto certo do mapa.</li>
          </ul>
        </details>
        <details>
          <summary>⚔️ Chefões e cidades</summary>
          <ul>
            <li>🏆 O troféu é só dos chefões do mapa principal. Nas trilhas da Autoescola, nos pacotes e na Oficina, quem vence um mini chefão ganha a medalha 🥇. No Dashboard, cada prova mostra a medalha da sua melhor nota: 🥉 abaixo de 40%, 🥈 de 40% a 69% e 🥇 de 70% para cima (a nota que passa); os chefões do mapa vencidos ficam com o 🏆.</li>
            <li>Cada cidade tem o seu chefão, um personagem local inspirado na cultura do lugar: a vizinha curiosa da sua cidade, o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires… O nome dele aparece no mapa, na cidade atual.</li>
            <li>Toque no <strong>ⓘ</strong> ao lado do nome de uma cidade que você já desbloqueou para ler uma curiosidade sobre o lugar, em português ou em inglês.</li>
            <li>O chefão de uma cidade aparece quando {pass}% das palavras dela estiverem amarelas ou verdes.</li>
            <li>São {CITY_BOSS_QUESTIONS} perguntas escritas, sem tradução e sem dica. Acertando {pass}%, você vence.</li>
            <li>Vencendo: ganha o cartão-postal da cidade, a recompensa pessoal que você definiu (se definiu) e a próxima cidade abre.</li>
            <li>Perdendo: as palavras que você errou voltam para a revisão e você pode tentar de novo na hora, com perguntas novas. Depois de {BOSS_TRIES_IN_A_ROW} derrotas seguidas, a revanche abre em {BOSS_RETRY_HOURS} horas.</li>
            <li>Depois de cada resposta do chefão aparecem a tradução da palavra, da definição e da frase.</li>
            <li>Resposta de uma palavra precisa estar exata, como nas lições. Nas respostas digitadas valem também as contrações por extenso (I am no lugar de I'm), a grafia britânica (colour, favourite) e as alternativas cadastradas no card (airplane para plane, How are you doing para How are you). Fora isso, vale a palavra do card: quando você acerta com uma alternativa, o app mostra qual era a palavra do card.</li>
            <li>Os acertos ficam escondidos durante a prova; no fim aparecem o total, o percentual e se você venceu. Isso vale para todas as provas: chefões, mini-chefões dos pacotes, prova da CNH e nivelamento.</li>
            <li>Os mini chefões das trilhas da Autoescola (números, direções, IPA e ditado) não têm limite de tentativas, mas, se você tocar no menu de baixo no meio da prova, o app pergunta antes de sair: saindo, o mini chefão recomeça do zero na próxima vez.</li>
            <li>Cada palavra que o chefão (ou o mini chefão de um pacote) pegou conta como erro, mesmo se você vencer: ela volta para o 🔴 com revisão em minutos, e o erro entra nas 🧗 Palavras mais difíceis do Dashboard e na escolha das palavras da Oficina. Esses erros não dão km nem entram no percentual de acertos dos relatórios.</li>
            <li>No fim de cada chefão e mini chefão aparece <strong>🔍 Onde você mais errou</strong>: o app olha o que você digitou em cada erro e separa por tipo (3ª pessoa sem -s, passado com -ed, passado irregular, particípio, -ing, plural, forma base, ortografia, palavra trocada, fala escolhida errada), com o percentual de cada um. Cada tipo de gramática tem o botão <strong>📝 Treinar na Gramática</strong>, que abre um treino daquele assunto; ortografia e palavra trocada vão para a <strong>🔧 Oficina</strong>. O Dashboard junta os erros de todas as provas em <strong>🔍 Padrões de erro nas provas</strong>. Vale para as provas feitas a partir da versão 1.27.</li>
            <li>Antes de começar, o app pede para você reservar alguns minutos num lugar tranquilo. Depois de começar, <strong>sair da tela da prova (pela barra de baixo, recarregando ou fechando o app) conta como tentativa perdida</strong>, com as mesmas regras de espera de uma derrota. Se você tocar na barra de baixo no meio da prova, o app avisa e pergunta se quer sair mesmo assim. Dar uma olhada rápida em outro app e voltar não cancela: a prova continua de onde parou.</li>
            <li>Ao entrar no chefão, você vê a sua recompensa e as 🎛️ peças novas que o motorhome ganha ao vencer.</li>
            <li>Vencer um chefão de cidade rende <strong>+{BOSS_FUEL.city} ⛽</strong> (o da fronteira, <strong>+{BOSS_FUEL.border} ⛽</strong>). Gabaritando logo na primeira tentativa, ganha mais <strong>{PERFECT_FIRST_TRY_FUEL} ⛽</strong>. Os chefões dão só combustível: os km medem o estudo.</li>
            <li>Depois de vencer, o mapa mostra a recompensa conquistada (se você definiu uma) e o botão <strong>🗺️ Revisitar a cidade</strong>, com duas opções: <strong>treinar as palavras da cidade</strong> (até 20 das que você já estudou, primeiro as mais perto de serem esquecidas; vale como revisão normal, com km, semáforo e, se errar, a palavra volta para a fila de revisão) ou <strong>refazer a prova</strong> do chefão, para melhorar a nota (a sua melhor nota aparece no mapa, ao lado do troféu, e no Revisitar). As refeitas não dão prêmio nem têm espera, e aparecem separadas no Dashboard, para não misturar com as tentativas até passar. Os chefões dos desafios da Trilha de IPA também podem ser refeitos.</li>
            <li>Nenhuma prova do app repete a mesma pergunta na mesma rodada.</li>
            <li>Do B1 em diante, o chefão vira uma <strong>conversa</strong> com o personagem da cidade, usando as palavras e as frases de lá. O chefão tem várias conversas, e cada tentativa sorteia uma. Parte das falas é de escolher a mais natural e parte é de digitar a palavra que falta, sem tradução e sem dica. Só se digita palavra que você já estudou e que tem uma resposta clara; as outras são de escolher. As regras de liberar, vencer com {pass}% e tentar de novo são as mesmas.</li>
            <li>Na última cidade de cada trecho fica o chefão da fronteira, com {BORDER_BOSS_QUESTIONS} perguntas de todo o trecho. Vencendo, o motorhome ganha um upgrade.</li>
          </ul>
        </details>
        <details>
          <summary>🏕️ Trilha de IPA no camping</summary>
          <p>Na prática livre da Autoescola, a <strong>Trilha de IPA</strong> ensina os 39 sons do inglês, com o símbolo do IPA bem grande, a comparação com o português e dicas de pronúncia. Os sons ficam em 5 desafios pelo camping: 🎣 Pescaria (os 5 sons que mais confundem brasileiros: /ə/, /ɪ/, /iː/, /æ/ e /θ/), 🧗 Escalada (as outras vogais), 🌲 Trilha na mata (os ditongos), 🛶 Canoagem (as consoantes traiçoeiras) e 🔥 Fogueira (as consoantes que restam).</p>
          <p>Em <strong>Treinar</strong>, cada som vira um card com repetição espaçada, separado das palavras da viagem. São três tipos de pergunta: ouvir uma palavra e escolher o som, ver o símbolo e escolher a palavra, e o par mínimo (ouvir e dizer se foi "ship" ou "sheep"). Os sons novos vêm do desafio em que você está. Depois de vencer o chefão de um desafio, o botão <strong>👂 Treinar os sons deste desafio</strong> treina só aqueles sons, sem enfrentar o chefão de novo (o 🔁 Refazer o chefão continua lá para melhorar a nota).</p>
          <p>Quando 80% dos sons de um desafio estiverem em 🟡 Aprendendo ou 🟢 Aprendido, aparece o <strong>chefão</strong> do desafio. Acertando 70% das perguntas, o próximo desafio abre, sem depender do mapa. Cada desafio tem um ponto recomendado da viagem (o 2 depois da CNH, o 3 depois do chefão da sua cidade, o 4 depois do de São Paulo e o 5 depois do Rio): antes dele aparece um 💡 Recomendado, mas dá para treinar mesmo assim. Depois das 5 desafios vem o chefão final, o <strong>Guarda-florestal</strong>, com 20 perguntas de todos os sons; vencendo, você ganha o selo 👂 Ouvido afiado. Os chefões não mexem nas revisões e podem ser repetidos quando quiser. Os símbolos seguem o sotaque escolhido nos Ajustes.</p>
        </details>
        <details>
          <summary>🔢 Trilha dos números</summary>
          <p>Na prática livre, os números têm uma trilha de <strong>6 desafios</strong>, cada um num bloco que abre e fecha com um toque, com os seus níveis dentro:</p>
          <ul>
            <li><strong>Desafio 1 · Números:</strong> 🔢 Números 1 (até 100 e as centenas), livre desde o começo, e 🏙️ Números 2 (milhares, milhões, decimais e o zero falado como "oh"), que abre ao vencer o mini chefão de Números 1.</li>
            <li><strong>Desafio 2 · Preços:</strong> 💵 abre ao vencer o mini chefão de Números 1.</li>
            <li><strong>Desafio 3 · Horas:</strong> 🕒 abre ao vencer o mini chefão de Preços.</li>
            <li><strong>Desafio 4 · Datas:</strong> 📅 Datas 1 (dia, mês, ordinais, andares e endereços) abre ao vencer o mini chefão de Horas; 🗓️ Datas 2 (anos, since e between, décadas, séculos, BC e AD) ao vencer o de Datas 1.</li>
            <li><strong>Desafio 5 · Medidas:</strong> 📏 Medidas 1 abre ao vencer o mini chefão de Datas 1; 🔁 <strong>Medidas 2: conversões</strong> abre ao vencer o de Medidas 1. No nível 2 as perguntas são de escolher (quantos km tem uma milha? 75 °F é frio ou calor? você está acima do limite da placa?) e, depois de responder, aparece a frase em inglês para memorizar (One mile is about one point six kilometers). Nos dois níveis, embaixo da resposta fica a 📋 tabela da medida, retrátil, com a fórmula, os valores mais usados e um truque para converter de cabeça, como o poema da temperatura: 30 °C (86 °F) is hot, 20 °C (68 °F) is nice, 10 °C (50 °F) is cold, 0 °C (32 °F) is ice.</li>
            <li><strong>Desafio 6 · Contas:</strong> ➕ Contas 1 (as quatro operações e as frações) abre ao vencer o mini chefão de Medidas.</li>
            <li><strong>🏔️ Desafio avançado:</strong> um bloco à parte, abaixo do chefão final, com os níveis mais puxados: ✖️ Contas 2 (porcentagem, potência, raiz, média, negativos e sinais) abre ao vencer o mini chefão de Contas 1, e 📐 Contas 3 (geometria) ao vencer o de Contas 2. Eles não esperam a viagem, mas mostram um 💡 Recomendado: Contas 2 a partir do A2 (ou 6.000 km) e Contas 3 a partir do B1 (ou 15.000 km).</li>
          </ul>
          <p>Cada nível é um <strong>baralho de 30 cards</strong>, cada um com o seu semáforo, como nos pacotes da lojinha. O treino passa pelo baralho inteiro, primeiro os cards 🔴, e mistura três jeitos de perguntar: ouvir e digitar, ver e escolher como se fala, e ler por extenso e digitar em algarismos. O card é igual ao do mapa principal: a tarja de correto ou incorreto em cima, a bolinha do semáforo, a resposta por extenso com a tradução embaixo, a pronúncia nos dois sotaques e quando o card volta. Depois de acertar, você diz quão fácil foi (Difícil, Bom ou Fácil), e o app já deixa marcado o botão do seu último acerto; errar conta como Errei. Quando há dois jeitos de falar, eles aparecem um embaixo do outro, separados por "ou (or)", e o áudio faz uma pausa antes e depois do or. Ao lado do semáforo (🔴 🟡 🟢) aparece quantos dos 30 cards você já viu; os que você nunca respondeu ficam sem cor. Nos desafios com mais de um nível, cada nível abre e fecha ao tocar no título, e só o nível da vez (o primeiro aberto com o mini chefão ainda não vencido) já começa aberto; para treinar de novo um nível vencido, é só abrir o dele. Depois de vencido, o ícone do nível e o botão de enfrentar de novo ficam mais apagados, para o olho ir direto ao que ainda falta. Quando 24 dos 30 cards (80%) estiverem em 🟡 ou 🟢, aparece o <strong>mini chefão</strong> do nível: 20 perguntas sem repetir card, vencendo com 70%.</p>
          <p>Vencendo os mini chefões dos 6 desafios, abre o <strong>🏆 Chefão dos números</strong>, com 20 perguntas de todos esses níveis (o Desafio avançado fica de fora). Quem vence ganha o 🔢 Selo dos números no Mural de conquistas, no fim do mapa. Os mini chefões e o chefão final podem ser enfrentados de novo, e os resultados aparecem em Provas, no painel.</p>
          <p>Depois de cada resposta aparecem a forma falada, com a pronúncia em IPA do seu sotaque, os botões de ouvir e uma dica. Nas contas, a tela mostra os algarismos da pergunta e da resposta (4 ÷ 4 = 1). Os preços seguem o sotaque: dólar no americano, libra no britânico, com o jeito do dia a dia (twelve ninety-nine). Se você digitar o decimal com vírgula, vale, mas o app lembra que em inglês o ponto e a vírgula são invertidos. As medidas trazem a conversão nos dois sentidos (km e milhas, kg e libras, °C e °F).</p>
          <p>Abaixo da trilha fica o <strong>treino livre</strong>: escolha as categorias (cores também), o nível e a quantidade de perguntas. Ele não mexe na trilha.</p>
        </details>
        <details>
          <summary>🧭 Direções</summary>
          <p>Uma trilha da Autoescola para pedir informação e, principalmente, entender a resposta: na rua, no hostel, no shopping, no táxi e no GPS. Ela é aberta desde o começo, para quem vai viajar logo e precisa disso antes de chegar lá na rota.</p>
          <p>Cada desafio tem três partes: <strong>✍️ as palavras</strong> (rodadas de 10, vendo o português, o inglês ou só ouvindo), o <strong>🗺️ Siga o caminho</strong> (o app lê as instruções, que também aparecem escritas, e você toca no mapinha o lugar onde elas levam, saindo do 📍) e o <strong>⚔️ mini chefão</strong>, com 14 palavras e 6 caminhos misturados, que vence com 70% e abre o desafio seguinte. Como nas outras trilhas, sair no meio do mini chefão faz ele recomeçar do zero.</p>
          <p>Os desafios: 🧭 As palavras do caminho (esquerda, direita, esquina, quarteirão, em frente a…), 🏢 Em lugares fechados, 🚶 Na rua, 🚕 No transporte e 🛰️ GPS e instruções longas. Por enquanto só o primeiro está pronto; os outros chegam nas próximas versões.</p>
        </details>
        <details>
          <summary>🎧 Ditado</summary>
          <p>A partir de Medellín, no fim do trecho da América do Sul, a Sessão do dia traz alguns <strong>ditados</strong>: um a cada 6 cards, até 3 por sessão. O app lê uma frase em voz alta e você escreve a frase inteira. Ouça quantas vezes quiser, na velocidade normal ou devagar 🐢.</p>
          <p>Se todas as palavras ficarem verdes, aparece ✔ Perfeito!; com algum errinho pequeno (amarelo), a frase vale, com um 😉 Considerei correta. Na correção aparecem duas linhas: em cima, a frase exatamente como você escreveu; embaixo, a frase correta, com a tradução logo abaixo. As cores das duas linhas batem, palavra por palavra, para você achar onde errou: ✔ certa, ≈ quase (erro pequeno de ortografia), ✘ errada, … faltou e − a mais. Letras maiúsculas e pontuação não contam. As frases vêm das palavras que você já está revisando, começando pelas que você viu há mais tempo, e nunca das palavras da própria sessão. O ditado não muda o calendário de revisões, mas dá km e conta para a sequência de dias. Também dá para treinar em <strong>Prática livre → 🎧 Ditado</strong>.</p>
          <p>O ditado da Prática livre tem uma <strong>trilha própria</strong>, como a de IPA (Alfabeto Fonético Internacional): 8 desafios, cada um com treinos de 10 frases e um <strong>mini chefão</strong> de 8 frases (vence quem acerta 70% das palavras). O mini chefão aparece depois de 10 frases treinadas no desafio. O desafio seguinte abre quando você vence o mini chefão anterior, sem esperar a viagem. As frases sempre saem das palavras que você já estudou, então cada desafio tem um ponto recomendado (💡) em que a rodada já vem completa e variada. Os desafios e o ponto recomendado: 🚲 Frases curtas (primeiro chefão), 🛵 Frases médias (4ª cidade), 🔗 Contrações como I'm e don't (8ª cidade), 🚗 Frases longas (fim do A1), ⏩ Velocidade normal, sem o 🐢 e com no máximo 2 audições por frase (4ª cidade do A2), ❓ Perguntas e respostas (8ª cidade do A2), 💬 Frases do dia a dia (10ª cidade do A2) e 📜 Duas frases seguidas (1ª cidade do B1).</p>
          <p>Abaixo da trilha fica o <strong>treino livre</strong>, que ganha opções com os mini chefões: 🔀 Misturado (depois do desafio 1, com a maioria das frases das últimas 3 cidades), 🗂️ Por assunto (depois do desafio 2) e 🎯 As que mais errei (depois do desafio 3: as frases em que você mais tropeçou, até acertar todas as palavras delas). Antes de começar, você escolhe quantas frases quer.</p>
          <p>Na lojinha do posto há <strong>ditados temáticos</strong> ({fmt(DICTATION_PACK_PRICE)} ⛽ cada, o mesmo teto da prateleira Premium): Aeroporto e imigração, No restaurante e Hotel e hospedagem, com 20 frases cada. Cada rodada traz 10 frases, começando pelas que você ainda não domina; uma frase fica dominada quando você acerta 90% das palavras.</p>
        </details>
        <details>
          <summary>🔧 Oficina e o rival Zé Ferrugem</summary>
          <p>A <strong>Oficina</strong> junta as 10 palavras que você mais esquece e passa cada uma por quatro estações: ⚓ âncora (uma associação sua), ✍️ produção (do português para o inglês), 🎧 ditado e 💬 uma frase sua. Ela não mexe no calendário de revisões.</p>
          <p>Cada palavra tem <strong>uma âncora</strong>: se você escrever outra e salvar, ela substitui a anterior. A âncora aparece no card quando a palavra volta nas revisões. Uma palavra <strong>sai da Oficina</strong> quando você acerta ela 2 vezes seguidas nas revisões depois de passar pela Oficina. Para treinar só as palavras que estão lá, use <strong>🎯 Treinar estas palavras</strong>: uma sessão de cards só com elas, que vale como revisão (dá km e mexe no semáforo).</p>
          <p>Na estação ⚓ <strong>Crie uma âncora</strong>, as 600 palavras do A1 vêm com uma <strong>💡 sugestão</strong> de âncora, para servir de exemplo: toque em <strong>✏️ Usar esta âncora</strong> para copiá-la e depois salve do jeito que está ou adapte. Do A2 em diante, as âncoras são todas suas. Se travar em alguma palavra, peça uma ideia pelo formulário de 💡 Sugestões, em Ajustes.</p>
          <p>Toda palavra que passou pela Oficina fica guardada no banco do rival, mesmo depois de sair dela: se um dia ela deu trabalho, vale para o desafio. Quando o banco juntar <strong>10 palavras</strong> ainda não desafiadas, aparece o 🧰 <strong>Zé Ferrugem</strong>, um viajante rival que tira sarro delas e te desafia. O desafio é um mini chefão com essas 10 palavras: você lê a frase em português e digita a palavra que falta em inglês. Acertando 70%, ganha <strong>{RIVAL_FUEL} ⛽</strong> e uma conquista no Mural. Dá para tentar quantas vezes quiser, sempre com as mesmas palavras até vencer. Depois ele volta com as próximas 10. As palavras continuam nas revisões normais de qualquer jeito.</p>
        </details>
        <details>
          <summary>🎙️ Treinar a pronúncia</summary>
          <p>Depois de responder um card, abra <strong>➕ Mais sobre a palavra</strong> e depois <strong>🎙️ Treinar a pronúncia</strong>: ouça o modelo 🔊, toque em Gravar e fale a palavra ou a frase. A gravação para sozinha em 8 segundos.</p>
          <p>O app guarda a sua <strong>primeira</strong> gravação de cada palavra e a <strong>mais recente</strong>: cada nova gravação substitui a mais recente, e a primeira fica para você comparar daqui a alguns meses e ouvir o quanto evoluiu. Dá para apagar qualquer uma com 🗑️. As gravações ficam só neste aparelho: não vão para o seguro nem para o Google Drive. Em Ajustes → 🎙️ Suas gravações você vê quanto espaço elas ocupam, pode apagar todas e pode exportar: <strong>Baixar tudo em .zip</strong> (para guardar no Google Drive ou mandar como documento) ou, no celular, <strong>Compartilhar os áudios</strong> direto para o WhatsApp e outros apps.</p>
        </details>
        <details>
          <summary>🎭 Mini-diálogo</summary>
          <p>Do B1 em diante, cada cidade tem alguns <strong>mini-diálogos</strong> (três por cidade): cenas curtas da viagem, como reservar um passeio no balcão do hostel ou provar o café numa fazenda. Eles aparecem depois das frases da cidade. Você é o viajante 🧳: a outra pessoa fala, e na sua vez você escolhe a palavra que falta ou a fala mais natural entre opções com erros comuns de quem fala português. Cada lacuna repete a frase que você aprendeu na lição daquela palavra, agora dentro de uma conversa de verdade, para a palavra, a frase e o contexto ficarem juntos na memória.</p>
          <p>Cada cena é um card só, com semáforo e repetição espaçada. Ela conta como certa quando todas as suas falas estão certas. No começo tudo é de escolher; depois de alguns acertos, as lacunas passam a ser digitadas, e valem todas as palavras que fazem sentido. As lacunas abertas demais continuam sempre de escolher. Traduzir e Dica funcionam como nos outros cards, e no fim dá para ouvir a conversa inteira com a tradução de cada fala.</p>
        </details>
        <details>
          <summary>💬 Frases do dia a dia</summary>
          <p>A partir das últimas cidades do A2 aparecem cards com a etiqueta <strong>💬 frase do dia a dia</strong>: expressões prontas que os nativos usam o tempo todo, como "I’m running late" ou "No worries". O card mostra a situação em português e a frase com uma palavra faltando; depois de responder vêm a tradução, o áudio e uma dica de uso. Quando cabe mais de uma palavra na lacuna, todas as certas valem.</p>
          <p>As frases entram na repetição espaçada como as palavras e contam nas palavras novas da meta do dia, mas no A2 não entram no chefão nem no progresso da cidade. No B1 elas passam a fazer parte de cada cidade: cerca de 10 frases além das 50 palavras.</p>
        </details>
        <details>
          <summary>🎁 Recompensas</summary>
          <p>Ao chegar numa cidade, defina no mapa uma recompensa de verdade para quando vencer o chefão de lá: um açaí, um filme, um passeio, o que te motivar. Vale a pena fazer isso em toda cidade: ter um prêmio concreto à frente ajuda muito nos dias de preguiça. Quando você vence o chefão, a recompensa é liberada e vai para o Mural de conquistas, no fim do mapa.</p>
        </details>
        <details>
          <summary>🏪 Parada no posto (a lojinha)</summary>
          <p><strong>⭐ Favoritos:</strong> depois de responder um card, toque na ☆ ao lado da palavra para guardar aquele sentido nos favoritos (no Dicionário, a palavra mostra os seus cards dela, cada um com a sua ☆). A página fica na Autoescola → Prática livre → ⭐ Favoritos. Lá em cima, uma busca encontra qualquer palavra que você já viu, em inglês ou em português, inclusive das trilhas da Autoescola, para marcar ou desmarcar. O <strong>🎯 Treinar favoritos</strong> traz frases para completar com as suas favoritas (escolha a quantidade e, se quiser, só as 🔴); o 💡 Ver opções troca a digitação por quatro alternativas, sem penalidade. O treino dá km e conta para a sequência, mas não muda as revisões dos cards. Embaixo, as favoritas aparecem por tema, em ordem alfabética, com a pronúncia e a tradução; tocar na palavra abre o <strong>card</strong> dela, só para consultar (com as frases, a tradução, o significado e as duas pronúncias; tocar na palavra dentro do card abre o Dicionário). A busca e a lista incluem as palavras das trilhas da Autoescola que você já praticou (aulas iniciais, cores e Direções); essas aparecem num grupo próprio e não entram no treino, porque não têm frases. Os favoritos entram no backup e na sincronização.</p>
          <p><strong>🔁 Revisões:</strong> abre ao vencer o chefão de Foz do Iguaçu, na Autoescola → Prática livre. Monte um treino com os cards da rota que você já respondeu, com três filtros: nível (trecho), semáforo (🔴🟡🟢) e tema. Cada filtro tem uma chave: desligado, vale tudo. Escolha a quantidade (de 10 a 50). Os cards são sorteados na hora de começar, numa ordem nova a cada vez; com <strong>🎯 Priorizar os mais fracos</strong>, entram primeiro os que você tem mais risco de esquecer. As respostas valem como revisão (mexem no semáforo e na próxima data).</p>
          <p>Na <strong>lojinha do posto</strong> (na Prática livre da Autoescola e no fim do Mapa), aberta desde o começo da viagem, o combustível vira compras. A rota é sempre de graça: a lojinha só vende o que fica fora dela. Dicas e tradução nunca custam ⛽.</p>
          <ul>
            <li><strong>Pacotes de palavras:</strong> temas extras com 30 palavras cada, em quatro prateleiras retráteis (Prateleira 1 a 4), todas fechadas ao entrar para você ver as quatro de uma vez,, todas abertas desde o começo: quem precisa de um tema pode comprar já, em qualquer ponto da viagem. O preço sobe com a prateleira, dos temas mais simples aos mais avançados, e as prateleiras acima do seu trecho mostram um 💡 Recomendado. Dentro de cada prateleira, os pacotes ficam em ordem alfabética. 🧃 Básicos ({fmt(SHELVES[0].price)} ⛽, A1): Animais de estimação, Esportes, Família, Hobbies e tempo livre, Música, Namoro e relacionamentos e Roupas e moda. 🥨 Do dia a dia ({fmt(SHELVES[1].price)} ⛽, A2), ☕ Especiais ({fmt(SHELVES[2].price)} ⛽, B1) e 🎁 Premium ({fmt(SHELVES[3].price)} ⛽, B2) chegam nas próximas versões.</li>
            <li>Na versão 1.30 os preços caíram (antes eram 600, 1.200, 2.000 e 3.000 ⛽). Quem já tinha comprado um pacote recebeu a diferença de volta no tanque. Na versão 1.32 os ditados temáticos também caíram, de 800 para 400 ⛽, com a diferença devolvida do mesmo jeito.</li>
            <li>As palavras do pacote entram na mesma repetição espaçada, com a etiqueta 🏪. As novas contam nas palavras novas da meta do dia, e as revisões aparecem também na Sessão do dia. A primeira sessão de um pacote recém-comprado sempre traz uma <strong>degustação de 10 palavras</strong>, mesmo que as palavras novas do dia já tenham acabado. Depois disso vale o limite do dia; se quiser mais, dá para aumentar em Ajustes → Estudo → Cards por dia, sem exagerar, para não lotar as revisões dos próximos dias.</li>
            <li>Cada pacote tem um <strong>mini-chefão</strong>: com 80% das palavras do pacote amarelas ou verdes, ele aparece com 20 perguntas escritas (vence com 70%). Vencendo, você ganha um <strong>ímã de geladeira</strong>, que fica colado no motorhome ao lado dos cartões-postais.</li>
            <li><strong>🛞 Estepe</strong> ({fmt(SPARE_TIRE.price)} ⛽, até {SPARE_TIRE.max} guardados): se você ficar um dia sem estudar, no dia seguinte o app troca o pneu sozinho e a sequência de dias continua. Dois dias seguidos sem estudo pedem dois estepes. O dia coberto mantém a sequência, mas não soma um dia a mais.</li>
          </ul>
        </details>
        <details>
          <summary>🎛️ Garagem: o painel que cresce com a viagem</summary>
          <p>O motorhome começa com um painel simples e ganha uma <strong>peça nova</strong> a cada conquista. As trilhas de estudo da Autoescola ficam abertas desde o começo: números, horas e cores, IPA, ditado e gramática. Dentro de cada trilha, um desafio abre o seguinte, e o que estiver adiante da sua viagem mostra um 💡 Recomendado ao…, para você saber que está pulando etapas. Com a CNH aparecem, ainda com 🔒, a Caravana, o 🏨 Hotel e a sincronização; a lojinha fica aberta desde o começo; elas abrem nos primeiros chefões. O 📻 <strong>Rádio</strong>, para aprender com letras de música, aparece no meio do trecho A1 e abre na fronteira de Foz do Iguaçu (ele ainda está em construção). Assim você foca no seu nível e já vê o que vem pela frente, como numa vitrine.</p>
          <p>Cada botão com 🔒 mostra o que o abre, o convite do chefão mostra o que você ganha ao vencer, e ao vencer aparece o cartão 🆕 Peças novas no painel. A lista completa fica na <strong>🎛️ Garagem</strong>, na ordem em que a viagem libera cada peça (um botão da Prática livre, no cartão da Autoescola da tela inicial).</p>
        </details>
        <details>
          <summary>🅿️ Parada para descanso (pomodoro)</summary>
          <p>Durante as sessões de estudo, um cronômetro no alto mostra quanto falta para a próxima parada. Ele conta só o tempo em que você está estudando de verdade: se largar o celular, ele para. Quando chega a hora, o app espera você terminar o card e mostra a <strong>parada para descanso</strong>, com a contagem da pausa. Estique as pernas, beba água e volte para a estrada. Dá para voltar antes com "Voltar para a estrada agora".</p>
          <p>É o pomodoro tradicional: 25 minutos de estudo e 5 de pausa, com uma pausa longa de 15 minutos a cada 4 trechos. Ele vem ligado só para quem escolhe uma meta de mais de 30 minutos por dia, porque em sessões curtas as pausas mais atrapalham do que ajudam. Em Ajustes você muda a meta diária, liga ou desliga as pausas e muda os tempos. A meta também aparece no Plano de hoje ("12 de 30 min").</p>
        </details>
        <details>
          <summary>📓 Diário de bordo</summary>
          <p>Achou uma palavra em inglês por aí? Anote no Diário. Se ela já existe na rota, é estudada antes ("encontrada na estrada"). Se não existe, você cria o card. Também dá para importar um texto (um "Desvio") e estudar as palavras dele.</p>
        </details>
        <details>
          <summary>📊 Dashboard</summary>
          <p>O <strong>Dashboard</strong> (na barra de baixo) mostra sua evolução: quantas palavras estão em cada cor do semáforo, os dias seguidos de estudo, o tempo de estudo da última semana e quantas revisões chegam nos próximos 7 dias. Mostra também a porcentagem de acertos dos últimos 30 dias, as palavras que você mais erra (com atalho para a Oficina), o desempenho em cada tema e as cores dos sons da Trilha de IPA. No topo fica o <strong>🧭 Acumulado histórico</strong>, aberto: tudo o que você fez desde o primeiro dia. Depois vem o cartão 📝 <strong>Provas</strong>, com cada prova que você fez (chefões, mini-chefões, CNH e nivelamento): quantas tentativas, a melhor nota, a média e a evolução tentativa por tentativa, marcando as aprovadas, as reprovadas e as que você deixou no meio. Tudo é calculado no próprio aparelho. Cada cartão abre e fecha com um toque no título; ao entrar no Dashboard, só o primeiro (Suas palavras) vem aberto.</p>
          <p>No fim do Dashboard fica o <strong>🗓️ Relatório por período</strong>, com duas camadas: <strong>Mensal</strong> (cada mês em que você estudou, comparado com o mês anterior) e <strong>Anual</strong> (o acumulado de cada ano, comparado com o ano anterior). Os dois mostram os dias de estudo, os mini chefões das trilhas (numa lista que abre ao tocar), a maior sequência, o tempo (em minutos na primeira hora, como 33 min; em horas e minutos até 24 horas, como 2h45min; depois só em horas, como 73 horas), os km, as palavras novas, os acertos e as provas (o tempo vale também para o 🧭 Acumulado histórico). No começo de cada mês, o app avisa que o relatório do mês que passou está pronto.</p>
          <p><strong>🎉 Recados de incentivo:</strong> no fim de uma sessão pode aparecer um recado quando acontece algo novo: uma sequência de dias (3, 7, 14, 30…), palavras aprendidas (10, 50, 100…), palavras na bagagem, km rodados, uma semana melhor que a anterior ou o relatório do mês. No máximo um por sessão, e cada recado aparece uma vez só.</p>
        </details>
        <details>
          <summary>📤 Compartilhar com os amigos</summary>
          <p>Estudar junto anima muito mais. O app cria imagens prontas para mandar no WhatsApp ou postar no Instagram, com o link do WordTrip: o <strong>cartão-postal</strong> de cada chefão vencido, o <strong>resumo da semana</strong> (no Dashboard) e as <strong>conquistas</strong> (CNH, fim de trecho e Ouvido afiado). Que tal montar um grupo com amigos que também estudam inglês e postar o resumo todo domingo para ver quem rodou mais km?</p>
        </details>
        <details>
          <summary>🚐 Caravana e duelo por link</summary>
          <p>A <strong>Caravana</strong> (no Início) é para estudar com os amigos, mesmo sem internet no app:</p>
          <ul>
            <li><strong>Monte sua caravana:</strong> uma mensagem pronta para criar um grupo no WhatsApp, com o link do app e as regras (resumo da semana no domingo, desafio da semana e duelo na sexta).</li>
            <li><strong>Desafio da semana:</strong> uma meta igual para todo mundo (km, dias, minutos ou cards), de segunda a domingo. A barra mostra quanto falta.</li>
            <li><strong>Duelo por link:</strong> você responde a 10 perguntas de múltipla escolha com palavras que já estudou e manda o link com o seu placar. Quem abrir o link responde às mesmas perguntas e recebe o placar ("Ana 8 × 7 João") para mandar de volta, com botão de revanche. Se a pessoa ainda não usa o WordTrip, ela monta o motorhome primeiro e o desafio fica esperando no Início.</li>
            <li>Duelo é só diversão: não mexe nas revisões e não dá km.</li>
          </ul>
        </details>
        <details>
          <summary>📤 Exportar dados (planilha e SQL)</summary>
          <p>A exportação aparece com 🔒 depois do chefão da sua cidade e abre depois do chefão do Rio de Janeiro, quando já há dados para analisar. Em Ajustes → Exportar dados você leva seus dados para fora do app. A <strong>planilha (CSV)</strong> tem uma linha por palavra que você estuda: a palavra, a tradução, o nível, a cor do semáforo, quantas revisões e esquecimentos, o intervalo e a próxima revisão. Ela abre no Excel ou no Google Planilhas.</p>
          <p>O arquivo <strong>SQL</strong> traz todas as tabelas do app (cards, revisões, dias de estudo, chefões, compras, duelos e o resto), mais a tabela <strong>words</strong> com a palavra de cada senseId. Abra no DB Browser for SQLite e pratique consultas, por exemplo quais palavras você mais erra ou em que hora do dia acerta mais. A exportação não substitui o seguro: para guardar o progresso, use o 🛡️ Seguro do motorhome.</p>
        </details>
        <details>
          <summary>💡 Sugestões</summary>
          <p>Em Ajustes → Sugestões há um formulário rápido para contar um erro, uma tradução estranha ou uma ideia. O WordTrip é de código aberto e está em versão Beta: todas as sugestões são lidas e analisadas quando possível, e os ajustes podem levar algum tempo.</p>
        </details>
      </div>
      <div className="row">
        <Link className="button" to="/dicas">🧭 Como estudar melhor</Link>
        <Link className="button" to="/">Voltar ao início</Link>
      </div>
    </section>
  )
}
