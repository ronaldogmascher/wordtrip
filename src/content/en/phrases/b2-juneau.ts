import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Juneau (B2): idioms and expressions, one long dialogue and the boss conversations (a town debate about
// cruise ships and a complaint about a cancelled excursion). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const juneauPhrases: Sense[] = [
  p("Kill the goose that lays the golden eggs", "kɪl ðə ɡuːs ðæt leɪz ðə ˈɡoʊldən eɡz", "kɪl ðə ɡuːs ðæt leɪz ðə ˈɡəʊldən eɡz", {
    definition: "destroy the thing that gives you money or success, because you want too much too fast",
    definitionPt: "Destruir aquilo que te dá dinheiro ou sucesso, por querer demais rápido demais.",
    translationPt: "Matar a galinha dos ovos de ouro",
    example: { text: "If we bring too many ships, we’ll kill the goose that lays the golden ____.", answer: "eggs", wrong: ["edges", "eagles", "legs"], pt: "Se trouxermos navios demais, vamos matar a galinha dos ovos de ouro." },
    topics: ['money'],
  }),
  p("It’s a win-win situation", "ɪts ə ˌwɪn ˈwɪn ˌsɪtʃuˈeɪʃən", "ɪts ə ˌwɪn ˈwɪn ˌsɪtʃuˈeɪʃən", {
    definition: "everyone involved gets an advantage",
    definitionPt: "Todos os envolvidos saem ganhando.",
    translationPt: "Todo mundo sai ganhando",
    example: { text: "Cleaner ships and happier residents: it’s a win-win ____.", answer: "situation", wrong: ["situations", "station", "solution"], pt: "Navios mais limpos e moradores mais felizes: todo mundo sai ganhando." },
    topics: ['communication'],
  }),
  p("The bottom line is", "ðə ˈbɑːtəm laɪn ɪz", "ðə ˈbɒtəm laɪn ɪz", {
    definition: "the most important point, after everything else is said",
    definitionPt: "O ponto mais importante, depois de tudo o que foi dito.",
    translationPt: "O que importa é que",
    example: { text: "I understand the weather, but the bottom ____ is that I want my money back.", answer: "line", wrong: ["lane", "lion", "lines"], pt: "Entendo a questão do tempo, mas o que importa é que eu quero o meu dinheiro de volta." },
    topics: ['communication'],
  }),
  p("Draw the line", "drɔː ðə laɪn", "drɔː ðə laɪn", {
    definition: "decide on a limit and refuse to accept anything beyond it",
    definitionPt: "Definir um limite e não aceitar nada além dele.",
    translationPt: "Impor um limite",
    example: { text: "Five ships a day is fine, but we have to ____ the line somewhere.", answer: "draw", wrong: ["drew", "draws", "drop"], pt: "Cinco navios por dia está bom, mas temos que impor um limite em algum lugar." },
    topics: ['communication'],
  }),
  p("Find common ground", "faɪnd ˈkɑːmən ɡraʊnd", "faɪnd ˈkɒmən ɡraʊnd", {
    definition: "discover ideas or interests that both sides share",
    definitionPt: "Descobrir ideias ou interesses que os dois lados compartilham.",
    translationPt: "Encontrar um ponto em comum",
    example: { text: "We don’t agree on everything, so let’s try to find some common ____.", answer: "ground", wrong: ["grounds", "round", "crown"], pt: "Não concordamos em tudo, então vamos tentar encontrar um ponto em comum." },
    topics: ['communication'],
  }),
  p("On the fence", "ɑːn ðə fens", "ɒn ðə fens", {
    definition: "not yet decided between two choices",
    definitionPt: "Ainda sem decidir entre duas opções.",
    translationPt: "Em cima do muro, indeciso",
    example: { text: "I’m still on the ____ about the new dock.", answer: "fence", wrong: ["fan", "face", "fences"], pt: "Ainda estou em cima do muro sobre o novo cais." },
    topics: ['communication', 'feelings'],
  }),
  p("In the long run", "ɪn ðə lɔːŋ rʌn", "ɪn ðə lɒŋ rʌn", {
    definition: "after a long time; in the future",
    definitionPt: "Depois de muito tempo; no futuro.",
    translationPt: "A longo prazo",
    example: { text: "In the long ____, fewer ships will mean better tourism.", answer: "run", wrong: ["rain", "ran", "rung"], pt: "A longo prazo, menos navios vão significar um turismo melhor." },
    topics: ['time'],
  }),
  p("Play devil’s advocate", "pleɪ ˈdevəlz ˈædvəkət", "pleɪ ˈdevəlz ˈædvəkət", {
    definition: "argue for the other side, not because you believe it, but to test the idea",
    definitionPt: "Defender o outro lado, não por acreditar nele, mas para testar a ideia.",
    translationPt: "Bancar o advogado do diabo",
    example: { text: "I agree with you, but let me play devil’s ____ for a minute.", answer: "advocate", wrong: ["advocates", "avocado", "adventure"], pt: "Concordo com você, mas deixa eu bancar o advogado do diabo por um minuto." },
    topics: ['communication'],
  }),
  p("Look at the big picture", "lʊk æt ðə bɪɡ ˈpɪktʃɚ", "lʊk æt ðə bɪɡ ˈpɪktʃə", {
    definition: "think about the whole situation, not only a small part of it",
    definitionPt: "Pensar na situação como um todo, não só numa parte pequena.",
    translationPt: "Olhar o quadro geral",
    example: { text: "Don’t just think about this summer; look at the big ____.", answer: "picture", wrong: ["pitcher", "pictures", "puncture"], pt: "Não pense só neste verão; olhe o quadro geral." },
    topics: ['communication'],
  }),
  p("Pay your fair share", "peɪ jɔːr fer ʃer", "peɪ jɔː feə ʃeə", {
    definition: "pay the part of a cost that is right for you to pay",
    definitionPt: "Pagar a parte de um custo que é justo você pagar.",
    translationPt: "Pagar a sua parte justa",
    example: { text: "The cruise companies should pay their fair ____.", answer: "share", wrong: ["shore", "chair", "shares"], pt: "As empresas de cruzeiro deveriam pagar a parte justa delas." },
    topics: ['money'],
  }),
  p("Get out of hand", "ɡet aʊt əv hænd", "ɡet aʊt əv hænd", {
    definition: "become impossible to control",
    definitionPt: "Ficar impossível de controlar.",
    translationPt: "Sair do controle",
    example: { text: "The traffic downtown is getting out of ____.", answer: "hand", wrong: ["hands", "land", "hound"], pt: "O trânsito no centro está saindo do controle." },
    topics: ['communication'],
  }),
  p("Don’t beat around the bush", "doʊnt biːt əˈraʊnd ðə bʊʃ", "dəʊnt biːt əˈraʊnd ðə bʊʃ", {
    definition: "say what you mean directly, without avoiding the main point",
    definitionPt: "Diga o que quer dizer de forma direta, sem fugir do assunto principal.",
    translationPt: "Não enrole, vá direto ao ponto",
    example: { text: "Please, don’t beat around the ____: will I get a refund or not?", answer: "bush", wrong: ["bus", "brush", "push"], pt: "Por favor, não enrole: vou receber reembolso ou não?" },
    topics: ['communication'],
  }),
  p("A wake-up call", "ə ˈweɪk ʌp kɔːl", "ə ˈweɪk ʌp kɔːl", {
    definition: "an event that makes people suddenly understand a serious problem",
    definitionPt: "Acontecimento que faz as pessoas entenderem de repente um problema sério.",
    translationPt: "Um alerta, um sinal de alerta",
    example: { text: "The melting glacier is a wake-up ____ for all of us.", answer: "call", wrong: ["cold", "calls", "ball"], pt: "A geleira derretendo é um sinal de alerta para todos nós." },
    topics: ['nature', 'communication'],
  }),
  p("Go overboard", "ɡoʊ ˈoʊvɚbɔːrd", "ɡəʊ ˈəʊvəbɔːd", {
    definition: "do too much of something; react in an extreme way",
    definitionPt: "Exagerar; reagir de forma extrema.",
    translationPt: "Exagerar",
    example: { text: "We need limits, but let’s not go ____ and ban every ship.", answer: "overboard", wrong: ["aboard", "onboard", "overboards"], pt: "Precisamos de limites, mas não vamos exagerar e proibir todos os navios." },
    topics: ['communication'],
  }),
  p("Have a whale of a time", "hæv ə weɪl əv ə taɪm", "hæv ə weɪl əv ə taɪm", {
    definition: "enjoy yourself very much",
    definitionPt: "Divertir-se muito.",
    translationPt: "Divertir-se à beça",
    example: { text: "The kids had a whale of a ____ on the boat.", answer: "time", wrong: ["tide", "timer", "team"], pt: "As crianças se divertiram à beça no barco." },
    topics: ['feelings', 'hobbies'],
  }),
]

const dlg1: Sense = dialogue("juneau-whales-glacier", "Whales and a melting glacier", {
  cefr: 'B2',
  summaryPt: "Num barco com uma naturalista: jubartes, krill, salto de baleia e uma geleira que recua",
  topics: ['animals', 'nature'],
  dialogue: {
    scene: "You take a small boat into the channel to see whales, and then up to a glacier. A naturalist answers your questions.",
    scenePt: "Você pega um barquinho pelo canal para ver baleias e depois sobe até uma geleira. Uma naturalista responde às suas perguntas.",
    partner: { name: "Leah, the naturalist", icon: "🐋" },
    turns: [
      { speaker: 'them', text: "Welcome aboard! Do you know why so many whales come here?", pt: "Bem-vindos a bordo! Sabem por que tantas baleias vêm para cá?" },
      { speaker: 'you', text: "Yes! ____ come to Alaska every summer to eat.", answer: "Humpbacks", accepted: ["humpbacks", "Whales", "whales"], wrong: ["Humpback", "Hunchbacks", "Hubcaps"], pt: "Sim! As jubartes vêm ao Alasca todo verão para comer." },
      { speaker: 'them', text: "Exactly. And they eat a lot. Do you know what?", pt: "Exatamente. E comem muito. Sabem o quê?" },
      { speaker: 'you', text: "A humpback eats about a ton of ____ and small fish a day.", answer: "krill", wrong: ["grill", "krills", "kill"], pt: "Uma jubarte come cerca de uma tonelada de krill e peixinhos por dia." },
      { speaker: 'them', text: "Right. And the water here is only about five degrees. How do they stay warm?", pt: "Isso. E a água aqui tem só uns cinco graus. Como elas se mantêm aquecidas?" },
      { speaker: 'you', text: "A thick layer of ____ keeps whales warm in cold water.", answer: "blubber", accepted: ["fat"], wrong: ["rubber", "blubbers", "bubble"], pt: "Uma camada grossa de gordura mantém as baleias aquecidas na água fria." },
      { speaker: 'them', text: "Wow, look out! On the left!", pt: "Uau, olhem! À esquerda!" },
      { speaker: 'you', text: "Incredible! A humpback ____ right next to our boat!", answer: "breached", accepted: ["jumped"], wrong: ["breach", "bleached", "reached"], pt: "Incrível! Uma jubarte saltou bem do lado do nosso barco!" },
      { speaker: 'them', text: "You’re lucky today. Have you seen orcas too?", pt: "Vocês estão com sorte hoje. Já viram orcas também?" },
      { speaker: 'you', text: "Yes, yesterday a ____ of orcas swam past the ferry.", answer: "pod", accepted: ["group"], wrong: ["pot", "pods", "pond"], pt: "Sim, ontem um grupo de orcas passou nadando pela balsa." },
      { speaker: 'them', text: "Now we go north, between those cliffs.", pt: "Agora vamos para o norte, entre aqueles penhascos." },
      { speaker: 'you', text: "Wow, our boat sailed deep into the ____ to see the glacier!", answer: "fjord", accepted: ["inlet"], wrong: ["ford", "fjords", "fiord"], pt: "Uau, o nosso barco entrou fundo no fiorde para ver a geleira!" },
      { speaker: 'them', text: "Listen... that sound is like thunder. Keep watching the ice.", pt: "Escutem... esse barulho parece trovão. Continuem olhando o gelo." },
      { speaker: 'you', text: "The glacier ____ while we watched, and a huge wave hit the boat!", answer: "calved", wrong: ["carved", "calve", "called"], pt: "A geleira soltou um bloco enquanto olhávamos, e uma onda enorme atingiu o barco!" },
      { speaker: 'them', text: "Ha! Hold on. This glacier was much bigger when I was a child.", pt: "Ha! Segurem-se. Esta geleira era muito maior quando eu era criança." },
      { speaker: 'you', text: "I read about it. The glacier is ____ about fifty meters every year.", answer: "receding", accepted: ["retreating", "shrinking"], wrong: ["recede", "receiving", "reading"], pt: "Li sobre isso. A geleira está recuando uns cinquenta metros por ano." },
      { speaker: 'them', text: "And why is the lake near the visitor center so gray?", pt: "E por que o lago perto do centro de visitantes é tão cinza?" },
      { speaker: 'you', text: "The lake is gray because of the ____ from the glacier.", answer: "meltwater", wrong: ["melting", "meltwaters", "seawater"], pt: "O lago é cinza por causa da água de degelo da geleira." },
      { speaker: 'them', text: "Do you think the glacier can grow back?", pt: "Vocês acham que a geleira pode voltar a crescer?" },
      { speaker: 'you', text: "Not soon. Some of the damage to the glaciers is ____.", answer: "irreversible", accepted: ["permanent"], wrong: ["reversible", "irresistible", "irrelevant"], pt: "Não tão cedo. Parte do estrago nas geleiras é irreversível." },
      { speaker: 'them', text: "That’s why I love my job and why it makes me sad.", pt: "É por isso que eu amo o meu trabalho e por isso ele me deixa triste." },
      { speaker: 'you', text: "I understand. The melting glacier is a wake-up ____ for all of us.", answer: "call", wrong: ["cold", "calls", "ball"], pt: "Entendo. A geleira derretendo é um sinal de alerta para todos nós." },
      { speaker: 'them', text: "So, did your family enjoy the trip?", pt: "E então, a sua família curtiu o passeio?" },
      { speaker: 'you', text: "Very much! The kids had a whale of a ____ on the boat.", answer: "time", wrong: ["tide", "timer", "team"], pt: "Muito! As crianças se divertiram à beça no barco." },
    ],
  },
})

export const juneauDialogues: Sense[] = [dlg1]

const rick = { name: "Rick, o dono da agência de passeios", icon: "🚢" }

const boss1: Dialogue = {
  scene: "At a town meeting, Rick wants a new dock for even more cruise ships. You stand up to give your opinion.",
  scenePt: "Numa reunião da cidade, o Rick quer um novo cais para ainda mais navios de cruzeiro. Você se levanta para dar a sua opinião.",
  partner: rick,
  turns: [
    { speaker: 'them', text: "A new dock means two more ships a day. That’s good for everyone!", pt: "Um novo cais significa mais dois navios por dia. Isso é bom para todo mundo!" },
    { speaker: 'you', text: "Many cities have this problem. Venice, Barcelona and Juneau all fight ____.", answer: "overtourism", wrong: ["tourism", "overtime", "optimism"], pt: "Muitas cidades têm esse problema. Veneza, Barcelona e Juneau combatem o turismo excessivo." },
    { speaker: 'them', text: "Problem? What problem? The visitors love it here.", pt: "Problema? Que problema? Os visitantes adoram isto aqui." },
    { speaker: 'you', text: "But the residents don’t. When five ships arrive, downtown is completely ____.", answer: "congested", accepted: ["packed", "crowded"], wrong: ["congestion", "connected", "conquested"], pt: "Mas os moradores não. Quando chegam cinco navios, o centro fica completamente congestionado." },
    { speaker: 'them', text: "So we build bigger sidewalks.", pt: "Então construímos calçadas maiores." },
    { speaker: 'you', text: "It’s not just sidewalks. The tiny downtown can’t ____ twenty thousand visitors a day.", answer: "accommodate", accepted: ["handle", "hold"], wrong: ["accommodation", "accumulate", "accompany"], pt: "Não são só as calçadas. O centrinho não comporta vinte mil visitantes por dia." },
    { speaker: 'them', text: "And who pays for the schools and the roads? The tourists!", pt: "E quem paga as escolas e as ruas? Os turistas!" },
    { speaker: 'you', text: "I know cruise ships bring the city most of its summer ____. I’m not against tourism.", answer: "revenue", accepted: ["income", "money"], wrong: ["revenge", "revenues", "avenue"], pt: "Sei que os navios de cruzeiro trazem à cidade a maior parte da receita do verão. Não sou contra o turismo." },
    { speaker: 'them', text: "Then why do you want to hurt local businesses?", pt: "Então por que quer prejudicar o comércio local?" },
    { speaker: 'you', text: "I don’t. For many families here, tourism is their ____. That’s exactly why we must protect it.", answer: "livelihood", accepted: ["income"], wrong: ["likelihood", "lifetime", "neighborhood"], pt: "Não quero. Para muitas famílias daqui, o turismo é o sustento. É exatamente por isso que precisamos protegê-lo." },
    { speaker: 'them', text: "Protect it? By sending ships away?", pt: "Protegê-lo? Mandando os navios embora?" },
    { speaker: 'you', text: "Think about it: if we bring too many ships, we’ll kill the goose that lays the golden ____.", answer: "eggs", wrong: ["edges", "eagles", "legs"], pt: "Pense bem: se trouxermos navios demais, vamos matar a galinha dos ovos de ouro." },
    { speaker: 'them', text: "So what’s your proposal? Close the port?", pt: "E qual é a sua proposta? Fechar o porto?" },
    { speaker: 'you', text: "No. We need limits, but let’s not go ____ and ban every ship.", answer: "overboard", wrong: ["aboard", "onboard", "overboards"], pt: "Não. Precisamos de limites, mas não vamos exagerar e proibir todos os navios." },
    { speaker: 'them', text: "Limits like what?", pt: "Limites como o quê?" },
    { speaker: 'you', text: "A daily ____ of ships would protect the town. Five ships a day is fine, but we have to draw the line somewhere.", answer: "quota", accepted: ["limit"], wrong: ["quote", "quotas", "quarter"], pt: "Uma cota diária de navios protegeria a cidade. Cinco navios por dia está bom, mas temos que impor um limite em algum lugar." },
    { speaker: 'them', text: "And the air? People say the ships are dirty. I think it’s exaggerated.", pt: "E o ar? Dizem que os navios são sujos. Acho que é exagero." },
    { speaker: 'you', text: "It isn’t. But there’s a solution: ships could plug into shore power to reduce ____.", answer: "emissions", accepted: ["pollution"], wrong: ["emission", "missions", "omissions"], pt: "Não é. Mas tem solução: os navios poderiam se ligar à energia do porto para reduzir as emissões." },
    { speaker: 'them', text: "That costs money. Who pays for the cables?", pt: "Isso custa dinheiro. Quem paga os cabos?" },
    { speaker: 'you', text: "The cruise companies should pay their fair ____. They make billions.", answer: "share", wrong: ["shore", "chair", "shares"], pt: "As empresas de cruzeiro deveriam pagar a parte justa delas. Elas faturam bilhões." },
    { speaker: 'them', text: "Hmm. With a small fee per passenger?", pt: "Hmm. Com uma taxinha por passageiro?" },
    { speaker: 'you', text: "Exactly. So my question is: should the city raise the ____ to ten dollars?", answer: "levy", accepted: ["tax", "fee"], wrong: ["levee", "level", "lever"], pt: "Exatamente. Então a minha pergunta é: a cidade deveria aumentar a taxa para dez dólares?" },
    { speaker: 'them', text: "Ten dollars, five ships, clean power... I don’t hate it.", pt: "Dez dólares, cinco navios, energia limpa... não detesto a ideia." },
    { speaker: 'you', text: "Cleaner ships and happier residents: it’s a win-win ____.", answer: "situation", wrong: ["situations", "station", "solution"], pt: "Navios mais limpos e moradores mais felizes: todo mundo sai ganhando." },
    { speaker: 'them', text: "Maybe. But my business will make less money this year.", pt: "Talvez. Mas o meu negócio vai ganhar menos dinheiro este ano." },
    { speaker: 'you', text: "Maybe this year. But in the long ____, fewer ships will mean better tourism.", answer: "run", wrong: ["rain", "ran", "rung"], pt: "Talvez este ano. Mas a longo prazo, menos navios vão significar um turismo melhor." },
  ],
}

const boss2: Dialogue = {
  scene: "Your helicopter tour to the icefield was cancelled. Rick’s agency offers you a coupon instead of your money. You go to his office.",
  scenePt: "O seu passeio de helicóptero ao campo de gelo foi cancelado. A agência do Rick oferece um cupom em vez do dinheiro. Você vai ao escritório dele.",
  partner: rick,
  turns: [
    { speaker: 'them', text: "Good afternoon! How can I help you?", pt: "Boa tarde! Como posso ajudar?" },
    { speaker: 'you', text: "I paid twelve hundred dollars for your helicopter tour, and the ____ was cancelled because of the fog.", answer: "excursion", accepted: ["tour", "trip"], wrong: ["excursions", "exclusion", "expression"], pt: "Paguei mil e duzentos dólares pelo passeio de helicóptero de vocês, e a excursão foi cancelada por causa da neblina." },
    { speaker: 'them', text: "Ah yes, the fog. Terrible this week. As you know, safety comes first, and the weather in Alaska...", pt: "Ah, sim, a neblina. Terrível esta semana. Como você sabe, segurança em primeiro lugar, e o tempo no Alasca..." },
    { speaker: 'you', text: "I know. Please, don’t beat around the ____: will I get a refund or not?", answer: "bush", wrong: ["bus", "brush", "push"], pt: "Eu sei. Por favor, não enrole: vou receber reembolso ou não?" },
    { speaker: 'them', text: "We offer a coupon for next season. It’s our policy.", pt: "Oferecemos um cupom para a próxima temporada. É a nossa política." },
    { speaker: 'you', text: "A coupon is useless. We’re leaving tomorrow, and all ____ must be back on board by five p.m.", answer: "passengers", wrong: ["passenger", "messengers", "passages"], pt: "Um cupom não serve para nada. Vamos embora amanhã, e todos os passageiros devem estar de volta a bordo até as cinco da tarde." },
    { speaker: 'them', text: "I understand, but helicopters are very expensive to operate.", pt: "Entendo, mas helicópteros são muito caros de operar." },
    { speaker: 'you', text: "Expensive? Glacier helicopter tours are a very ____ business. You can afford a refund.", answer: "lucrative", accepted: ["profitable"], wrong: ["lucky", "decorative", "creative"], pt: "Caros? Os passeios de helicóptero na geleira são um negócio muito lucrativo. Vocês podem pagar um reembolso." },
    { speaker: 'them', text: "Other agencies have the same policy, you know.", pt: "Outras agências têm a mesma política, sabia?" },
    { speaker: 'you', text: "That’s part of the problem. A few big companies ____ the excursion business, so tourists have no choice.", answer: "monopolize", accepted: ["monopolise", "control", "dominate"], wrong: ["monopolized", "memorize", "mobilize"], pt: "Isso é parte do problema. Algumas poucas empresas grandes monopolizam o negócio dos passeios, então os turistas não têm escolha." },
    { speaker: 'them', text: "Also, the city stopped flights yesterday. It wasn’t our decision.", pt: "Além disso, a cidade suspendeu os voos ontem. Não foi decisão nossa." },
    { speaker: 'you', text: "Yes, the city ____ stopped all helicopter tours. That’s exactly why you couldn’t deliver the service.", answer: "temporarily", wrong: ["temporary", "contemporary", "tremendously"], pt: "Sim, a cidade suspendeu temporariamente todos os passeios de helicóptero. É exatamente por isso que vocês não puderam prestar o serviço." },
    { speaker: 'them', text: "Let me offer something else: a whale tour today. Our boat goes really, really close to the whales!", pt: "Deixa eu oferecer outra coisa: um passeio de baleias hoje. O nosso barco chega bem, bem pertinho das baleias!" },
    { speaker: 'you', text: "That’s not allowed. Strict laws ____ how close boats can go to whales.", answer: "regulate", accepted: ["control"], wrong: ["regular", "regulates", "relegate"], pt: "Isso não é permitido. Leis rígidas regulam o quanto os barcos podem se aproximar das baleias." },
    { speaker: 'them', text: "Well, nobody checks.", pt: "Bom, ninguém fiscaliza." },
    { speaker: 'you', text: "That’s not true. Rangers ____ the rule that boats stay 100 meters from whales.", answer: "enforce", accepted: ["apply"], wrong: ["enforced", "endorse", "reinforce"], pt: "Não é verdade. Os guardas fazem cumprir a regra de os barcos ficarem a 100 metros das baleias." },
    { speaker: 'them', text: "OK, OK. A legal whale tour, plus a coupon for half the price?", pt: "Tá, tá. Um passeio de baleias dentro da lei, mais um cupom de metade do preço?" },
    { speaker: 'you', text: "Hmm. I’m still on the ____ about your offer. A coupon doesn’t help me.", answer: "fence", wrong: ["fan", "face", "fences"], pt: "Hmm. Ainda estou em dúvida sobre a sua oferta. Um cupom não me ajuda." },
    { speaker: 'them', text: "Look, there are ten angry customers outside today...", pt: "Olha, tem dez clientes bravos lá fora hoje..." },
    { speaker: 'you', text: "Then the situation is getting out of ____. Give everyone their money back and the problem disappears.", answer: "hand", wrong: ["hands", "land", "hound"], pt: "Então a situação está saindo do controle. Devolva o dinheiro de todo mundo e o problema desaparece." },
    { speaker: 'them', text: "You’re a tough negotiator.", pt: "Você negocia duro." },
    { speaker: 'you', text: "I understand the weather, but the bottom ____ is that I want my money back.", answer: "line", wrong: ["lane", "lion", "lines"], pt: "Entendo a questão do tempo, mas o que importa é que eu quero o meu dinheiro de volta." },
    { speaker: 'them', text: "Fine. Full refund, and the whale tour is free. Deal?", pt: "Tá bem. Reembolso total, e o passeio de baleias é grátis. Fechado?" },
    { speaker: 'you', text: "Deal. We don’t agree on everything, so I’m glad we could find some common ____.", answer: "ground", wrong: ["grounds", "round", "crown"], pt: "Fechado. Não concordamos em tudo, então fico feliz que tenhamos encontrado um ponto em comum." },
  ],
}

export const juneauBosses: Dialogue[] = [boss1, boss2]
