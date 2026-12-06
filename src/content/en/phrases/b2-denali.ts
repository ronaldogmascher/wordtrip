import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Denali (B2): idioms and expressions, one long dialogue and the boss conversations (arguing about risk on the
// mountain and about tourism in the park). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const denaliPhrases: Sense[] = [
  p("Easier said than done", "ˈiːziɚ sed ðən dʌn", "ˈiːziə sed ðən dʌn", {
    definition: "it sounds simple, but it is difficult to do in real life",
    definitionPt: "Parece simples, mas é difícil de fazer na prática.",
    translationPt: "Falar é fácil",
    example: { text: "Just climb faster? That’s easier said than ____.", answer: "done", wrong: ["down", "dome", "did"], pt: "É só subir mais rápido? Falar é fácil." },
    topics: ['communication'],
  }),
  p("Don’t push your luck", "doʊnt pʊʃ jɔːr lʌk", "dəʊnt pʊʃ jɔː lʌk", {
    definition: "you were fortunate once, so don’t take the risk again",
    definitionPt: "Você teve sorte uma vez, então não arrisque de novo.",
    translationPt: "Não abuse da sorte",
    example: { text: "We were safe with the bear once. Don’t push your ____.", answer: "luck", wrong: ["lunch", "lock", "lucky"], pt: "Escapamos do urso uma vez. Não abuse da sorte." },
    topics: ['feelings'],
  }),
  p("Call the shots", "kɔːl ðə ʃɑːts", "kɔːl ðə ʃɒts", {
    definition: "be the person who makes the important decisions",
    definitionPt: "Ser a pessoa que toma as decisões importantes.",
    translationPt: "Dar as cartas, mandar",
    example: { text: "On this mountain, the guide calls the ____.", answer: "shots", wrong: ["shoots", "shirts", "shops"], pt: "Nesta montanha, quem manda é o guia." },
    topics: ['work'],
  }),
  p("Skating on thin ice", "ˈskeɪtɪŋ ɑːn θɪn aɪs", "ˈskeɪtɪŋ ɒn θɪn aɪs", {
    definition: "doing something risky that could get you into trouble",
    definitionPt: "Fazendo algo arriscado que pode causar problemas.",
    translationPt: "Pisando em ovos, brincando com fogo",
    example: { text: "If you ignore the rangers again, you’re skating on ____ ice.", answer: "thin", wrong: ["think", "tin", "thing"], pt: "Se ignorar os guardas de novo, você vai estar brincando com fogo." },
    topics: ['feelings'],
  }),
  p("Have second thoughts", "hæv ˈsekənd θɔːts", "hæv ˈsekənd θɔːts", {
    definition: "begin to doubt a decision you already made",
    definitionPt: "Começar a duvidar de uma decisão já tomada.",
    translationPt: "Repensar, ficar em dúvida",
    example: { text: "Now that I see the glacier, I’m having second ____.", answer: "thoughts", wrong: ["thought", "throats", "sorts"], pt: "Agora que estou vendo a geleira, estou repensando." },
    topics: ['feelings'],
  }),
  p("Let’s agree to disagree", "lets əˈɡriː tə ˌdɪsəˈɡriː", "lets əˈɡriː tə ˌdɪsəˈɡriː", {
    definition: "we have different opinions, so let’s stop arguing and accept that",
    definitionPt: "Temos opiniões diferentes, então vamos parar de discutir e aceitar isso.",
    translationPt: "Vamos concordar em discordar",
    example: { text: "We’ll never think the same about this road, so let’s agree to ____.", answer: "disagree", wrong: ["disagreed", "discover", "disappear"], pt: "Nunca vamos pensar igual sobre esta estrada, então vamos concordar em discordar." },
    topics: ['communication'],
  }),
  p("Weigh the pros and cons", "weɪ ðə proʊz ən kɑːnz", "weɪ ðə prəʊz ən kɒnz", {
    definition: "think about the advantages and disadvantages before you decide",
    definitionPt: "Pensar nas vantagens e desvantagens antes de decidir.",
    translationPt: "Pesar os prós e os contras",
    example: { text: "Before you decide, weigh the pros and ____.", answer: "cons", wrong: ["cones", "cans", "coins"], pt: "Antes de decidir, pese os prós e os contras." },
    topics: ['communication'],
  }),
  p("Play it by ear", "pleɪ ɪt baɪ ɪr", "pleɪ ɪt baɪ ɪə", {
    definition: "decide what to do as things happen, without a fixed plan",
    definitionPt: "Decidir o que fazer conforme as coisas acontecem, sem plano fixo.",
    translationPt: "Ver na hora, improvisar",
    example: { text: "We don’t know the weather, so let’s play it by ____.", answer: "ear", wrong: ["year", "air", "eye"], pt: "Não sabemos como vai estar o tempo, então vamos ver na hora." },
    topics: ['communication', 'time'],
  }),
  p("The tip of the iceberg", "ðə tɪp əv ði ˈaɪsbɝːɡ", "ðə tɪp əv ði ˈaɪsbɜːɡ", {
    definition: "a small, visible part of a much bigger problem",
    definitionPt: "Uma parte pequena e visível de um problema muito maior.",
    translationPt: "A ponta do iceberg",
    example: { text: "The traffic is just the tip of the ____.", answer: "iceberg", wrong: ["icebergs", "icebox", "iceboat"], pt: "O trânsito é só a ponta do iceberg." },
    topics: ['communication'],
  }),
  p("A blessing in disguise", "ə ˈblesɪŋ ɪn dɪsˈɡaɪz", "ə ˈblesɪŋ ɪn dɪsˈɡaɪz", {
    definition: "something that seems bad at first but brings something good",
    definitionPt: "Algo que parece ruim no começo, mas traz algo de bom.",
    translationPt: "Há males que vêm para o bem",
    example: { text: "Missing the bus was a blessing in ____: we saw a bear on the walk.", answer: "disguise", wrong: ["disgust", "disguises", "despair"], pt: "Perder o ônibus veio para o bem: vimos um urso na caminhada." },
    topics: ['feelings'],
  }),
  p("Keep your chin up", "kiːp jɔːr tʃɪn ʌp", "kiːp jɔː tʃɪn ʌp", {
    definition: "stay positive in a difficult situation",
    definitionPt: "Continue positivo numa situação difícil.",
    translationPt: "Cabeça erguida",
    example: { text: "It’s only rain. Keep your ____ up!", answer: "chin", wrong: ["chain", "chip", "shin"], pt: "É só chuva. Cabeça erguida!" },
    topics: ['feelings'],
  }),
  p("Against all odds", "əˈɡenst ɔːl ɑːdz", "əˈɡenst ɔːl ɒdz", {
    definition: "although it seemed almost impossible",
    definitionPt: "Embora parecesse quase impossível.",
    translationPt: "Contra todas as probabilidades",
    example: { text: "Against all ____, the climber survived two nights in the storm.", answer: "odds", wrong: ["ends", "odd", "adds"], pt: "Contra todas as probabilidades, o alpinista sobreviveu duas noites na tempestade." },
    topics: ['feelings'],
  }),
  p("You have a point", "juː hæv ə pɔɪnt", "juː hæv ə pɔɪnt", {
    definition: "what you say is reasonable, even if I didn’t agree at first",
    definitionPt: "O que você diz é razoável, mesmo que eu não concordasse no começo.",
    translationPt: "Você tem razão nisso",
    example: { text: "OK, you have a ____. The weather is changing.", answer: "point", wrong: ["paint", "pint", "points"], pt: "Tá, você tem razão nisso. O tempo está mudando." },
    topics: ['communication'],
  }),
  p("Throw in the towel", "θroʊ ɪn ðə ˈtaʊəl", "θrəʊ ɪn ðə ˈtaʊəl", {
    definition: "stop trying because you think you can’t succeed",
    definitionPt: "Parar de tentar por achar que não vai conseguir.",
    translationPt: "Jogar a toalha",
    example: { text: "I’m not going to throw in the ____ after one bad day.", answer: "towel", wrong: ["tower", "towels", "trowel"], pt: "Não vou jogar a toalha depois de um dia ruim." },
    topics: ['feelings'],
  }),
  p("It’s not worth the risk", "ɪts nɑːt wɝːθ ðə rɪsk", "ɪts nɒt wɜːθ ðə rɪsk", {
    definition: "the possible danger is bigger than the possible reward",
    definitionPt: "O perigo possível é maior que a recompensa possível.",
    translationPt: "Não vale o risco",
    example: { text: "The summit is beautiful, but it’s not worth the ____.", answer: "risk", wrong: ["rich", "risks", "rest"], pt: "O cume é lindo, mas não vale o risco." },
    topics: ['feelings', 'communication'],
  }),
]

const dlg1: Sense = dialogue("denali-park-bus", "Wildlife on the park road", {
  cefr: 'B2',
  summaryPt: "No ônibus do parque com uma guarda: caribus, urso-pardo, lagópode, predadores e o carcaju",
  topics: ['animals', 'nature'],
  dialogue: {
    scene: "You ride the green park bus deep into Denali. A ranger sits next to you with binoculars.",
    scenePt: "Você pega o ônibus verde do parque até o fundo de Denali. Uma guarda-parque senta do seu lado com um binóculo.",
    partner: { name: "Ranger Maria", icon: "🐻" },
    turns: [
      { speaker: 'them', text: "Welcome! Did you leave your motorhome at the entrance?", pt: "Bem-vindo! Deixou o motorhome na entrada?" },
      { speaker: 'you', text: "Yes. I know the rule: private cars can’t enter; you take the park ____.", answer: "shuttle", accepted: ["bus"], wrong: ["shuttles", "shutter", "subtle"], pt: "Sim. Conheço a regra: carros particulares não entram; você pega o ônibus do parque." },
      { speaker: 'them', text: "Exactly. It keeps the park quiet. What do you think so far?", pt: "Exatamente. Isso mantém o parque tranquilo. O que está achando até agora?" },
      { speaker: 'you', text: "It’s amazing. The ____ along the park road is unforgettable.", answer: "scenery", accepted: ["landscape"], wrong: ["scenario", "scenes", "machinery"], pt: "É incrível. A paisagem ao longo da estrada do parque é inesquecível." },
      { speaker: 'them', text: "Stop! Everybody look to the right!", pt: "Parem! Todo mundo olhe para a direita!" },
      { speaker: 'you', text: "Wow! A herd of ____ crossed the road in front of our bus!", answer: "caribou", accepted: ["reindeer"], wrong: ["caribous", "carib", "cardboard"], pt: "Uau! Uma manada de caribus atravessou a estrada na frente do nosso ônibus!" },
      { speaker: 'them', text: "And look, more of them by the water.", pt: "E olhe, mais deles perto da água." },
      { speaker: 'you', text: "Yes, a herd of caribou is ____ near the river.", answer: "grazing", accepted: ["eating", "feeding"], wrong: ["graze", "grazed", "gazing"], pt: "Sim, uma manada de caribus está pastando perto do rio." },
      { speaker: 'them', text: "Now, a quiz. What do you do if you meet a big brown bear on a trail?", pt: "Agora, um teste. O que você faz se encontrar um urso-pardo grande numa trilha?" },
      { speaker: 'you', text: "If you see a ____, don’t run; back away slowly.", answer: "grizzly", accepted: ["bear"], wrong: ["grizzlies", "grisly", "drizzly"], pt: "Se vir um urso-pardo, não corra; afaste-se devagar." },
      { speaker: 'them', text: "Perfect. You came at the best time of the year, too. Look at the colors.", pt: "Perfeito. E você veio na melhor época do ano. Olhe as cores." },
      { speaker: 'you', text: "Beautiful. In autumn, the ____ turns red, orange and gold.", answer: "tundra", wrong: ["thunder", "tundras", "tender"], pt: "Lindo. No outono, a tundra fica vermelha, laranja e dourada." },
      { speaker: 'them', text: "See that brown bird near the rocks? It changes color in winter.", pt: "Vê aquela ave marrom perto das pedras? Ela muda de cor no inverno." },
      { speaker: 'you', text: "I know that bird! In winter, the ____ turns completely white.", answer: "ptarmigan", wrong: ["ptarmigans", "pelican", "parmesan"], pt: "Conheço essa ave! No inverno, o lagópode fica todo branco." },
      { speaker: 'them', text: "Why do you think it does that?", pt: "Por que você acha que ela faz isso?" },
      { speaker: 'you', text: "To hide. The ptarmigan’s white feathers ____ it in the snow.", answer: "camouflage", accepted: ["hide"], wrong: ["camouflaged", "camera", "campaign"], pt: "Para se esconder. As penas brancas da lagópode a camuflam na neve." },
      { speaker: 'them', text: "Right. Hiding is important here, because many animals hunt.", pt: "Isso. Esconder-se é importante aqui, porque muitos animais caçam." },
      { speaker: 'you', text: "Of course. Wolves and bears are the top ____ in the park.", answer: "predators", wrong: ["predator", "predictors", "editors"], pt: "Claro. Os lobos e os ursos são os principais predadores do parque." },
      { speaker: 'them', text: "Those birds over there are eating a dead moose. Any advice for hikers?", pt: "Aquelas aves ali estão comendo um alce morto. Algum conselho para os trilheiros?" },
      { speaker: 'you', text: "Stay away from any ____; a bear may be nearby.", answer: "carcass", wrong: ["carcasses", "caucus", "carpet"], pt: "Fique longe de qualquer carcaça; pode ter um urso por perto." },
      { speaker: 'them', text: "Excellent. Is there an animal you really want to see?", pt: "Excelente. Tem algum bicho que você quer muito ver?" },
      { speaker: 'you', text: "A wolverine. But the wolverine is the most ____ animal in the park, right?", answer: "elusive", accepted: ["rare"], wrong: ["illusive", "exclusive", "abusive"], pt: "Um carcaju. Mas o carcaju é o animal mais esquivo do parque, né?" },
      { speaker: 'them', text: "Very true. And what do the caribou eat when everything is frozen?", pt: "Verdade. E o que os caribus comem quando está tudo congelado?" },
      { speaker: 'you', text: "In winter, caribou dig through the snow to eat ____.", answer: "lichen", wrong: ["lichens", "kitchen", "liken"], pt: "No inverno, os caribus cavam a neve para comer líquen." },
    ],
  },
})

export const denaliDialogues: Sense[] = [dlg1]

const hank = { name: "Hank, o guia de montanha teimoso", icon: "🏔️" }

const boss1: Dialogue = {
  scene: "High camp, 5,200 meters. Hank wants to go to the summit today. You see dark clouds coming and disagree.",
  scenePt: "Acampamento alto, 5.200 metros. O Hank quer ir ao cume hoje. Você vê nuvens escuras chegando e discorda.",
  partner: hank,
  turns: [
    { speaker: 'them', text: "Great morning! We leave for the summit in thirty minutes.", pt: "Ótima manhã! Saímos para o cume em trinta minutos." },
    { speaker: 'you', text: "Hank, look at those clouds. Never ____ the weather on this mountain.", answer: "underestimate", wrong: ["underestimated", "overestimate", "understand"], pt: "Hank, olhe aquelas nuvens. Nunca subestime o tempo nesta montanha." },
    { speaker: 'them', text: "Those clouds are far away. We’ll be back before they arrive.", pt: "Aquelas nuvens estão longe. Vamos voltar antes de elas chegarem." },
    { speaker: 'you', text: "Back fast? That’s easier said than ____. The ice on the upper glacier is treacherous.", answer: "done", wrong: ["down", "dome", "did"], pt: "Voltar rápido? Falar é fácil. O gelo da parte alta da geleira é traiçoeiro." },
    { speaker: 'them', text: "I’ve climbed it twelve times. I know the route.", pt: "Já subi doze vezes. Conheço a rota." },
    { speaker: 'you', text: "But the route changes. Fresh snow can hide a ____.", answer: "crevasse", wrong: ["crevice", "crevasses", "canvas"], pt: "Mas a rota muda. A neve fresca pode esconder uma fenda." },
    { speaker: 'them', text: "Everybody is strong today. We’re ready.", pt: "Todo mundo está forte hoje. Estamos prontos." },
    { speaker: 'you', text: "Not everybody. Yesterday two climbers turned back because of ____.", answer: "exhaustion", accepted: ["fatigue"], wrong: ["exhausted", "exhaust", "excursion"], pt: "Nem todo mundo. Ontem dois alpinistas voltaram por causa da exaustão." },
    { speaker: 'them', text: "That was another team. Our team is fine.", pt: "Aquilo foi outra equipe. A nossa equipe está bem." },
    { speaker: 'you', text: "Look at Paul. He can’t stop shaking. Shaking is the first sign of ____.", answer: "hypothermia", wrong: ["hyperthermia", "hypothesis", "hysteria"], pt: "Olhe o Paul. Ele não para de tremer. Tremer é o primeiro sinal de hipotermia." },
    { speaker: 'them', text: "He’ll warm up when we start walking.", pt: "Ele esquenta quando a gente começar a andar." },
    { speaker: 'you', text: "Hank, I respect you, but we must ____ safety over the summit.", answer: "prioritize", accepted: ["prioritise"], wrong: ["prioritized", "privatize", "patronize"], pt: "Hank, eu te respeito, mas temos que priorizar a segurança, não o cume." },
    { speaker: 'them', text: "And our permit? If we wait, we might lose it, and all your money.", pt: "E a nossa licença? Se esperarmos, podemos perdê-la, e todo o seu dinheiro." },
    { speaker: 'you', text: "Honestly, I’d rather ____ the money than risk our lives.", answer: "forfeit", accepted: ["lose"], wrong: ["forfeited", "forget", "forbid"], pt: "Sinceramente, prefiro perder o dinheiro a arriscar a nossa vida." },
    { speaker: 'them', text: "You came all this way. You’re giving up?", pt: "Você veio de tão longe. Vai desistir?" },
    { speaker: 'you', text: "No. Let’s ____ the climb until the storm passes. I’m not going to throw in the towel.", answer: "postpone", accepted: ["delay"], wrong: ["postponed", "propose", "post"], pt: "Não. Vamos adiar a escalada até a tempestade passar. Não vou jogar a toalha." },
    { speaker: 'them', text: "We were lucky last year in a storm like this one.", pt: "Tivemos sorte no ano passado numa tempestade igual a esta." },
    { speaker: 'you', text: "Exactly: you were lucky. Don’t push your ____.", answer: "luck", wrong: ["lunch", "lock", "lucky"], pt: "Exatamente: vocês tiveram sorte. Não abuse da sorte." },
    { speaker: 'them', text: "Fine. Let’s ask the team. Who wants to go up?", pt: "Tá bem. Vamos perguntar à equipe. Quem quer subir?" },
    { speaker: 'you', text: "See? There’s no ____ in the team about the route. Half want to stay.", answer: "consensus", accepted: ["agreement"], wrong: ["census", "consent", "nonsense"], pt: "Viu? Não há consenso na equipe sobre a rota. Metade quer ficar." },
    { speaker: 'them', text: "Hmm... and the radio says winds of 100 kilometers per hour this afternoon.", pt: "Hmm... e o rádio diz ventos de 100 quilômetros por hora à tarde." },
    { speaker: 'you', text: "The summit is beautiful, but it’s not worth the ____.", answer: "risk", wrong: ["rich", "risks", "rest"], pt: "O cume é lindo, mas não vale o risco." },
    { speaker: 'them', text: "OK, you have a point. We wait one day. If the sky is clear tomorrow, we go.", pt: "Tá, você tem razão nisso. Esperamos um dia. Se o céu estiver limpo amanhã, a gente vai." },
    { speaker: 'you', text: "Thank you. Everyone said yes, so the decision to turn back was ____.", answer: "unanimous", wrong: ["anonymous", "unanimously", "enormous"], pt: "Obrigado. Todo mundo disse sim, então a decisão de voltar foi unânime." },
  ],
}

const boss2: Dialogue = {
  scene: "Back at the lodge, Hank says the park should pave the road and build hotels inside so more people can visit. You don’t agree.",
  scenePt: "De volta ao hotel, o Hank diz que o parque deveria asfaltar a estrada e construir hotéis lá dentro para mais gente visitar. Você não concorda.",
  partner: hank,
  turns: [
    { speaker: 'them', text: "Here’s my idea: pave the road, let cars in, build hotels near the mountain.", pt: "A minha ideia é esta: asfaltar a estrada, deixar os carros entrarem, construir hotéis perto da montanha." },
    { speaker: 'you', text: "I see your idea, but if we build more roads, the park will become ____.", answer: "overcrowded", accepted: ["crowded"], wrong: ["overcrowd", "overcooked", "overclouded"], pt: "Entendo a sua ideia, mas se construirmos mais estradas, o parque vai ficar superlotado." },
    { speaker: 'them', text: "More visitors means more money for Alaska. What’s wrong with that?", pt: "Mais visitantes significa mais dinheiro para o Alasca. O que tem de errado nisso?" },
    { speaker: 'you', text: "Tourism brings money. ____, it also brings problems.", answer: "Nevertheless", accepted: ["nevertheless", "However", "however"], wrong: ["Nevermore", "Never", "Neither"], pt: "O turismo traz dinheiro. No entanto, também traz problemas." },
    { speaker: 'them', text: "What problems? Name one.", pt: "Que problemas? Cite um." },
    { speaker: 'you', text: "One ____ of mass tourism is the noise. The animals would leave.", answer: "drawback", accepted: ["disadvantage", "problem"], wrong: ["drawbacks", "drawbridge", "drawer"], pt: "Uma desvantagem do turismo de massa é o barulho. Os animais iriam embora." },
    { speaker: 'them', text: "Noise? Come on, that’s a small thing.", pt: "Barulho? Ah, isso é pouca coisa." },
    { speaker: 'you', text: "Not at all. The noise is just the tip of the ____: trash, traffic, accidents with bears.", answer: "iceberg", wrong: ["icebergs", "icebox", "iceboat"], pt: "De jeito nenhum. O barulho é só a ponta do iceberg: lixo, trânsito, acidentes com ursos." },
    { speaker: 'them', text: "But today most people can’t even see the mountain up close.", pt: "Mas hoje a maioria das pessoas nem consegue ver a montanha de perto." },
    { speaker: 'you', text: "True. Most of the park is ____ by car, and that’s what keeps it wild.", answer: "inaccessible", wrong: ["accessible", "inaccessibly", "incredible"], pt: "Verdade. A maior parte do parque é inacessível de carro, e é isso que o mantém selvagem." },
    { speaker: 'them', text: "So the gravel road is a mistake?", pt: "Então a estrada de cascalho é um erro?" },
    { speaker: 'you', text: "No, it’s a choice. The park ____ keeps the road unpaved to limit traffic.", answer: "deliberately", accepted: ["intentionally"], wrong: ["deliberate", "delicately", "desperately"], pt: "Não, é uma escolha. O parque mantém a estrada sem asfalto de propósito para limitar o trânsito." },
    { speaker: 'them', text: "And the climbing fees? They’re too expensive. People stay away.", pt: "E as taxas de escalada? São caras demais. As pessoas desistem." },
    { speaker: 'you', text: "Maybe that’s good. The high permit fee ____ some climbers, and fewer climbers means fewer rescues.", answer: "deters", accepted: ["discourages"], wrong: ["deter", "detects", "detours"], pt: "Talvez isso seja bom. A taxa alta da licença desencoraja alguns alpinistas, e menos alpinistas significa menos resgates." },
    { speaker: 'them', text: "You’re very sure of your opinion.", pt: "Você tem muita certeza da sua opinião." },
    { speaker: 'you', text: "I am. I ____ believe we should keep the park as it is.", answer: "firmly", accepted: ["strongly"], wrong: ["firm", "formerly", "finely"], pt: "Tenho. Eu acredito com firmeza que devemos manter o parque como está." },
    { speaker: 'them', text: "But the hotels would bring jobs for local families...", pt: "Mas os hotéis trariam emprego para as famílias locais..." },
    { speaker: 'you', text: "That’s a fair argument. Before you decide, weigh the pros and ____.", answer: "cons", wrong: ["cones", "cans", "coins"], pt: "Esse é um argumento justo. Antes de decidir, pese os prós e os contras." },
    { speaker: 'them', text: "I did. For me, the jobs win.", pt: "Pesei. Para mim, os empregos ganham." },
    { speaker: 'you', text: "For me, no. In my opinion, the risks ____ the benefits.", answer: "outweigh", wrong: ["outweighs", "outwit", "overweight"], pt: "Para mim, não. Na minha opinião, os riscos superam os benefícios." },
    { speaker: 'them', text: "Well, I don’t think either of us will change his mind tonight.", pt: "Bom, acho que nenhum de nós vai mudar de ideia hoje." },
    { speaker: 'you', text: "We’ll never think the same about this road, so let’s agree to ____. Another coffee?", answer: "disagree", wrong: ["disagreed", "discover", "disappear"], pt: "Nunca vamos pensar igual sobre esta estrada, então vamos concordar em discordar. Mais um café?" },
  ],
}

export const denaliBosses: Dialogue[] = [boss1, boss2]
