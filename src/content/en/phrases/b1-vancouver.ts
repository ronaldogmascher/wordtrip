import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Vancouver (B1, the border of the leg): everyday phrases, mini-dialogues and the boss conversations,
// the last one a look back at the whole B1 trip. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const vancouverPhrases: Sense[] = [
  p("Anything to declare?", "ˈeniθɪŋ tə dɪˈkler", "ˈeniθɪŋ tə dɪˈkleə", {
    definition: "do you have any goods, food or large amounts of money that you must tell customs about?",
    definitionPt: "Você tem alguma mercadoria, comida ou muito dinheiro que precisa informar à alfândega?",
    translationPt: "Algo a declarar?",
    example: { text: "Good morning. Do you have anything to ____?", answer: "declare", wrong: ["declared", "decline", "clear"], pt: "Bom dia. Tem algo a declarar?" },
    topics: ['places', 'communication'],
  }),
  p("What’s the purpose of your visit?", "wʌts ðə ˈpɝːpəs əv jɔːr ˈvɪzɪt", "wɒts ðə ˈpɜːpəs əv jɔː ˈvɪzɪt", {
    definition: "why are you coming to this country? (a question at the border)",
    definitionPt: "Por que você está vindo a este país? (pergunta na fronteira)",
    translationPt: "Qual é o motivo da sua visita?",
    example: { text: "Welcome to Canada. What’s the ____ of your visit?", answer: "purpose", wrong: ["purposes", "propose", "purple"], pt: "Bem-vindo ao Canadá. Qual é o motivo da sua visita?" },
    topics: ['places', 'communication'],
  }),
  p("Enjoy your stay!", "ɪnˈdʒɔɪ jɔːr steɪ", "ɪnˈdʒɔɪ jɔː steɪ", {
    definition: "I hope you have a great time here",
    definitionPt: "Espero que você aproveite bastante aqui.",
    translationPt: "Aproveite a estadia!",
    example: { text: "Here’s your passport. Enjoy your ____!", answer: "stay", wrong: ["stays", "stair", "story"], pt: "Aqui está o seu passaporte. Aproveite a estadia!" },
    topics: ['greetings'],
  }),
  p("Welcome to Canada", "ˈwelkəm tə ˈkænədə", "ˈwelkəm tə ˈkænədə", {
    definition: "a friendly greeting for people who arrive in the country",
    definitionPt: "Saudação simpática para quem chega ao país.",
    translationPt: "Bem-vindo ao Canadá",
    example: { text: "The officer smiled and said: “____ to Canada!”", answer: "Welcome", accepted: ["welcome"], wrong: ["Welcomes", "Well", "Welcoming"], pt: "A agente sorriu e disse: “Bem-vindo ao Canadá!”" },
    topics: ['greetings', 'places'],
  }),
  p("Sorry, my bad", "ˈsɑːri maɪ bæd", "ˈsɒri maɪ bæd", {
    definition: "an informal way to say that a small mistake was your fault",
    definitionPt: "Jeito informal de dizer que um errinho foi culpa sua.",
    translationPt: "Foi mal",
    example: { text: "Oops, I took your seat. Sorry, my ____.", answer: "bad", wrong: ["bed", "bat", "bag"], pt: "Opa, peguei o seu lugar. Foi mal." },
    topics: ['communication'],
  }),
  p("Safe travels!", "seɪf ˈtrævəlz", "seɪf ˈtrævəlz", {
    definition: "I hope your trip goes well and you arrive without problems",
    definitionPt: "Espero que a sua viagem corra bem e que você chegue sem problemas.",
    translationPt: "Boa viagem!",
    example: { text: "Goodbye, my friend, and safe ____!", answer: "travels", wrong: ["traveled", "trails", "tables"], pt: "Tchau, meu amigo, e boa viagem!" },
    topics: ['greetings', 'transport'],
  }),
  p("Home sweet home", "hoʊm swiːt hoʊm", "həʊm swiːt həʊm", {
    definition: "said when you arrive back at your house and feel happy and comfortable",
    definitionPt: "Dito quando você volta para casa e se sente feliz e confortável.",
    translationPt: "Lar, doce lar",
    example: { text: "We opened the motorhome door and said: “Home ____ home!”", answer: "sweet", wrong: ["sweat", "suite", "sweets"], pt: "Abrimos a porta do motorhome e dissemos: “Lar, doce lar!”" },
    topics: ['home', 'feelings'],
  }),
  p("We’ve come a long way", "wiːv kʌm ə lɔːŋ weɪ", "wiːv kʌm ə lɒŋ weɪ", {
    definition: "we traveled very far, or we made a lot of progress",
    definitionPt: "Viajamos para muito longe, ou progredimos muito.",
    translationPt: "Já percorremos um longo caminho",
    example: { text: "Look at the map! We’ve come a ____ way since Costa Rica.", answer: "long", wrong: ["lung", "lone", "along"], pt: "Olhe o mapa! Já percorremos um longo caminho desde a Costa Rica." },
    topics: ['feelings', 'transport'],
  }),
  p("Mission accomplished", "ˈmɪʃən əˈkɑːmplɪʃt", "ˈmɪʃən əˈkʌmplɪʃt", {
    definition: "we did what we wanted to do; the job is done",
    definitionPt: "Fizemos o que queríamos fazer; o trabalho está feito.",
    translationPt: "Missão cumprida",
    example: { text: "We crossed the border. ____ accomplished!", answer: "Mission", accepted: ["mission"], wrong: ["Missing", "Mansion", "Motion"], pt: "Cruzamos a fronteira. Missão cumprida!" },
    topics: ['feelings', 'work'],
  }),
  p("I’m just passing through", "aɪm dʒʌst ˈpæsɪŋ θruː", "aɪm dʒʌst ˈpɑːsɪŋ θruː", {
    definition: "I’m only here for a short time on my way to another place",
    definitionPt: "Só estou aqui por pouco tempo, a caminho de outro lugar.",
    translationPt: "Só estou de passagem",
    example: { text: "I won’t stay long. I’m just passing ____.", answer: "through", wrong: ["though", "thought", "threw"], pt: "Não vou ficar muito. Só estou de passagem." },
    topics: ['transport', 'places'],
  }),
]

const dlg1: Sense = dialogue("vancouver-hockey", "A night at the hockey game", {
  cefr: 'B1',
  summaryPt: "No jogo de hóquei com um torcedor: rinque, goleiro, disco, gorro e poutine",
  topics: ['sports', 'food'],
  dialogue: {
    scene: "You go to your first hockey game. The fan in the next seat is wearing the team’s shirt.",
    scenePt: "Você vai ao seu primeiro jogo de hóquei. O torcedor do lado está com a camisa do time.",
    partner: { name: "Mike, the hockey fan", icon: "🏒" },
    turns: [
        { speaker: 'them', text: "Hey! Is this your first game? You look excited!", pt: "Ei! É o seu primeiro jogo? Você parece animado!" },
        { speaker: 'you', text: "Yes! ____ is the most popular sport in Canada, right?", answer: "Hockey", accepted: ["hockey"], wrong: ["Hockeys", "Jockey", "Hooky"], pt: "É! O hóquei é o esporte mais popular do Canadá, né?" },
        { speaker: 'them', text: "Of course! Look, here they come!", pt: "Claro! Olha, lá vêm eles!" },
        { speaker: 'you', text: "Wow! The players are coming onto the ____ now!", answer: "rink", accepted: ["ice"], wrong: ["ring", "drink", "rinks"], pt: "Uau! Os jogadores estão entrando no rinque agora!" },
        { speaker: 'them', text: "Watch number 35. He’s our best player.", pt: "Fique de olho no número 35. Ele é o nosso melhor jogador." },
        { speaker: 'you', text: "The one with the big mask? A hockey ____ wears a big mask and heavy pads.", answer: "goalie", accepted: ["goalkeeper"], wrong: ["goalies", "goal", "golly"], pt: "Aquele de máscara grande? O goleiro de hóquei usa uma máscara grande e caneleiras pesadas." },
        { speaker: 'them', text: "Watch out! Duck!", pt: "Cuidado! Abaixa!" },
        { speaker: 'you', text: "Look! The ____ flew into the crowd, and my son caught it!", answer: "puck", wrong: ["pack", "pucks", "duck"], pt: "Olha! O disco voou para a torcida, e o meu filho pegou!" },
        { speaker: 'them', text: "Lucky kid! Hey, I like your hat.", pt: "Que menino sortudo! Ei, gostei do seu gorro." },
        { speaker: 'you', text: "Thanks! I bought a red ____ with a maple leaf on it.", answer: "toque", accepted: ["tuque", "hat"], wrong: ["torque", "toques", "talk"], pt: "Obrigado! Comprei um gorro vermelho com uma folha de bordo." },
        { speaker: 'them', text: "We won! Let’s celebrate with some real Canadian food.", pt: "Ganhamos! Vamos comemorar com comida canadense de verdade." },
        { speaker: 'you', text: "Great idea! ____ is the perfect food after a cold hockey game.", answer: "Poutine", accepted: ["poutine"], wrong: ["Routine", "Pudding", "Poutines"], pt: "Boa ideia! Poutine é a comida perfeita depois de um jogo de hóquei no frio." },
    ],
  },
})

const dlg2: Sense = dialogue("vancouver-stanley-park", "Around Stanley Park", {
  cefr: 'B1',
  summaryPt: "Passeio de patins no Stanley Park: calçadão, totens, cedros, canoa e castor",
  topics: ['places', 'nature'],
  dialogue: {
    scene: "You rent skates and go around Stanley Park with a friendly local guide.",
    scenePt: "Você aluga patins e dá a volta no Stanley Park com uma guia simpática da cidade.",
    partner: { name: "Grace, the local guide", icon: "🌲" },
    turns: [
        { speaker: 'them', text: "Ready? We’re going all the way around the park.", pt: "Pronta? Vamos dar a volta inteira no parque." },
        { speaker: 'you', text: "Ready! The ____ around Stanley Park is about nine kilometers long, right?", answer: "seawall", wrong: ["seawalls", "seashell", "sidewalk"], pt: "Pronto! O calçadão em volta do Stanley Park tem uns nove quilômetros, né?" },
        { speaker: 'them', text: "Right. And look how many people are out today!", pt: "Isso. E olhe quanta gente na rua hoje!" },
        { speaker: 'you', text: "Thousands of people ____ around the park on Sundays.", answer: "rollerblade", accepted: ["skate"], wrong: ["rollerblades", "roller", "rollercoaster"], pt: "Milhares de pessoas andam de patins em volta do parque aos domingos." },
        { speaker: 'them', text: "Let’s stop here. These poles are very important.", pt: "Vamos parar aqui. Estes postes são muito importantes." },
        { speaker: 'you', text: "They’re beautiful. The ____ poles in Stanley Park tell old family stories.", answer: "totem", wrong: ["totems", "token", "total"], pt: "São lindos. Os totens do Stanley Park contam histórias antigas de família." },
        { speaker: 'them', text: "Now smell the air. Do you know these trees?", pt: "Agora sinta o ar. Conhece estas árvores?" },
        { speaker: 'you', text: "Mmm. The forest smells of ____ after the rain.", answer: "cedar", wrong: ["cedars", "cider", "ceiling"], pt: "Hum. A floresta tem cheiro de cedro depois da chuva." },
        { speaker: 'them', text: "Look at the lake. Do you want to try a boat later?", pt: "Olhe o lago. Quer andar de barco mais tarde?" },
        { speaker: 'you', text: "Yes! Yesterday we rented a ____ and paddled across the lake.", answer: "canoe", wrong: ["canoes", "canal", "cane"], pt: "Quero! Ontem alugamos uma canoa e remamos pelo lago." },
        { speaker: 'them', text: "Shh! Look at that animal near the water, with the flat tail.", pt: "Psiu! Olhe aquele bicho perto da água, de cauda achatada." },
        { speaker: 'you', text: "Oh! The ____ is a national symbol of Canada!", answer: "beaver", wrong: ["beavers", "bear", "believer"], pt: "Ah! O castor é um símbolo nacional do Canadá!" },
    ],
  },
})

const dlg3: Sense = dialogue("vancouver-mountain", "Up the snowy mountain", {
  cefr: 'B1',
  summaryPt: "Na montanha com neve: teleférico, snowboard, trenó, ar frio e um alce",
  topics: ['sports', 'nature'],
  dialogue: {
    scene: "Twenty minutes from downtown, you take a cable car up a mountain full of snow. A ski instructor sits next to you.",
    scenePt: "A vinte minutos do centro, você pega um teleférico montanha acima, cheia de neve. Um instrutor de esqui senta do seu lado.",
    partner: { name: "Luc, the ski instructor", icon: "🏂" },
    turns: [
        { speaker: 'them', text: "First time here? This is my favorite part of the day.", pt: "Primeira vez aqui? Esta é a minha parte favorita do dia." },
        { speaker: 'you', text: "Yes! The ____ is swinging a little in the wind... is that normal?", answer: "gondola", wrong: ["gondolas", "gorilla", "Angola"], pt: "É! O teleférico está balançando um pouco com o vento... isso é normal?" },
        { speaker: 'them', text: "Ha! Totally normal. Do you ski?", pt: "Ha! Totalmente normal. Você esquia?" },
        { speaker: 'you', text: "A little. Can you ____? I can only ski.", answer: "snowboard", wrong: ["snowboards", "snowball", "skateboard"], pt: "Um pouco. Você sabe fazer snowboard? Eu só sei esquiar." },
        { speaker: 'them', text: "Yes, I teach it! And what about your kids?", pt: "Sei, eu dou aula! E os seus filhos?" },
        { speaker: 'you', text: "They prefer sleds. Families ____ in the park when it snows, right?", answer: "toboggan", accepted: ["sled"], wrong: ["toboggans", "tobacco", "tomorrow"], pt: "Eles preferem trenó. As famílias andam de trenó no parque quando neva, né?" },
        { speaker: 'them', text: "Yes, there’s a great hill at the top. Here we are! Breathe in.", pt: "Sim, tem um morro ótimo lá em cima. Chegamos! Respire fundo." },
        { speaker: 'you', text: "Ahh! I love the ____ mountain air in the morning.", answer: "crisp", accepted: ["fresh"], wrong: ["crisps", "crispy", "grasp"], pt: "Ahh! Eu adoro o ar fresco e frio da montanha de manhã." },
        { speaker: 'them', text: "Are you warm enough? It’s minus eight up here.", pt: "Está bem agasalhado? Está oito graus negativos aqui em cima." },
        { speaker: 'you', text: "Yes. In the mountains, you need a good ____.", answer: "parka", accepted: ["coat", "jacket"], wrong: ["park", "parkas", "packet"], pt: "Sim. Nas montanhas, você precisa de uma boa parca." },
        { speaker: 'them', text: "Look over there, near the trees! Something big...", pt: "Olhe ali, perto das árvores! Uma coisa grande..." },
        { speaker: 'you', text: "Wow! A ____ is taller than a horse!", answer: "moose", wrong: ["mouse", "mousse", "goose"], pt: "Uau! O alce é mais alto que um cavalo!" },
    ],
  },
})

export const vancouverDialogues: Sense[] = [dlg1, dlg2, dlg3]

const claire = { name: "Agente Claire, da fronteira canadense", icon: "🍁" }

const boss1: Dialogue = {
  scene: "The last border of the B1 leg. Officer Claire looks at your passport through the window of her booth.",
  scenePt: "A última fronteira do trecho B1. A agente Claire olha o seu passaporte pela janela da cabine.",
  partner: claire,
  turns: [
    { speaker: 'them', text: "Good morning. Passports, please.", pt: "Bom dia. Passaportes, por favor." },
    { speaker: 'you', text: "Good morning! Here you are. I’m a Brazilian ____, traveling as a tourist.", answer: "citizen", wrong: ["citizens", "city", "kitchen"], pt: "Bom dia! Aqui estão. Sou cidadão brasileiro, viajando como turista." },
    { speaker: 'them', text: "Welcome to Canada. What’s the purpose of your visit?", pt: "Bem-vindo ao Canadá. Qual é o motivo da sua visita?" },
    { speaker: 'you', text: "Tourism! We’re going to New York by motorhome, so I won’t stay long. I’m just passing ____.", answer: "through", wrong: ["though", "thought", "threw"], pt: "Turismo! Estamos indo para Nova York de motorhome, então não vou ficar muito. Só estou de passagem." },
    { speaker: 'them', text: "One moment. Let me look at your documents.", pt: "Um momento. Deixe-me olhar os seus documentos." },
    { speaker: 'you', text: "Sure. I know what you’ll say: “One moment, please. I’m ____ your passport.”", answer: "verifying", accepted: ["checking"], wrong: ["verify", "verified", "varying"], pt: "Claro. Já sei o que você vai dizer: “Um momento, por favor. Estou verificando o seu passaporte.”" },
    { speaker: 'them', text: "Your passport looks new.", pt: "O seu passaporte parece novo." },
    { speaker: 'you', text: "It is. I ____ my passport before the trip.", answer: "renewed", wrong: ["renew", "removed", "reviewed"], pt: "É sim. Renovei o meu passaporte antes da viagem." },
    { speaker: 'them', text: "Good. Last week a man came with an old one. I couldn’t let him in.", pt: "Ótimo. Semana passada veio um homem com um velho. Não pude deixar ele entrar." },
    { speaker: 'you', text: "Poor man! Sorry, this passport is ____; it expired last week.", answer: "invalid", wrong: ["invalids", "valid", "invented"], pt: "Coitado! Desculpe, este passaporte é inválido; venceu semana passada." },
    { speaker: 'them', text: "Exactly what I told him. How long will you stay in Canada?", pt: "Foi exatamente o que eu disse a ele. Quanto tempo vocês vão ficar no Canadá?" },
    { speaker: 'you', text: "Two weeks. As tourists, we can ____ stay six months in Canada, but we have more trip ahead!", answer: "legally", wrong: ["legal", "loyally", "largely"], pt: "Duas semanas. Como turistas, podemos ficar legalmente seis meses no Canadá, mas ainda temos muita viagem pela frente!" },
    { speaker: 'them', text: "Good. Do you have any food? Fruit, meat, plants?", pt: "Certo. Vocês têm comida? Fruta, carne, plantas?" },
    { speaker: 'you', text: "Only apples. They can ____ fresh fruit and meat at the border, right?", answer: "confiscate", wrong: ["confiscated", "conflict", "concentrate"], pt: "Só maçãs. Vocês podem apreender fruta fresca e carne na fronteira, né?" },
    { speaker: 'them', text: "Yes. Sorry, I need to keep the apples. Please open your luggage too.", pt: "Sim. Desculpe, preciso ficar com as maçãs. Por favor, abra a bagagem também." },
    { speaker: 'you', text: "No problem. Please open your ____ for inspection... OK, it’s open!", answer: "luggage", accepted: ["bags", "baggage"], wrong: ["language", "luggages", "garbage"], pt: "Sem problema. Por favor, abra a sua bagagem para inspeção... Pronto, está aberta!" },
    { speaker: 'them', text: "All good. Here’s your stamp.", pt: "Tudo certo. Aqui está o seu carimbo." },
    { speaker: 'you', text: "Yes! With the stamp, we were ____ in Canada!", answer: "officially", wrong: ["official", "efficiently", "obviously"], pt: "Isso! Com o carimbo, estávamos oficialmente no Canadá!" },
  ],
}

const boss2: Dialogue = {
  scene: "Claire’s shift is over. She invites your family to a pancake breakfast and a walk in the city.",
  scenePt: "O turno da Claire acabou. Ela convida a sua família para um café da manhã com panquecas e um passeio pela cidade.",
  partner: claire,
  turns: [
    { speaker: 'them', text: "Welcome to my favorite café! What do you put on your pancakes?", pt: "Bem-vindos ao meu café favorito! O que vocês põem nas panquecas?" },
    { speaker: 'you', text: "Ha! Canadians put maple ____ on pancakes, bacon and even ice cream.", answer: "syrup", wrong: ["syrups", "sirup", "serum"], pt: "Ha! Os canadenses põem xarope de bordo na panqueca, no bacon e até no sorvete." },
    { speaker: 'them', text: "Exactly! And do you know our flag?", pt: "Exatamente! E você conhece a nossa bandeira?" },
    { speaker: 'you', text: "Of course. The red ____ leaf is on the Canadian flag.", answer: "maple", wrong: ["maples", "apple", "marble"], pt: "Claro. A folha vermelha de bordo está na bandeira do Canadá." },
    { speaker: 'them', text: "Let me pay with coins. Look at this one.", pt: "Deixa eu pagar com moedas. Olhe esta aqui." },
    { speaker: 'you', text: "A bird! The Canadian one-dollar coin has a ____ on it.", answer: "loon", wrong: ["moon", "loan", "loons"], pt: "Um pássaro! A moeda canadense de um dólar tem um mergulhão." },
    { speaker: 'them', text: "That’s why we call it a loonie! How much is it in your money?", pt: "Por isso a gente chama de loonie! Quanto dá no seu dinheiro?" },
    { speaker: 'you', text: "Wait... I’m ____ the prices into reais in my head.", answer: "converting", wrong: ["convert", "converted", "conversing"], pt: "Espera... estou convertendo os preços para reais de cabeça." },
    { speaker: 'them', text: "Ha! Oops, I spilled coffee on your hand. Sorry, sorry!", pt: "Ha! Ops, derrubei café na sua mão. Desculpa, desculpa!" },
    { speaker: 'you', text: "It’s nothing! Canadians are so ____: they say sorry when you step on their foot!", answer: "apologetic", accepted: ["polite"], wrong: ["apology", "energetic", "pathetic"], pt: "Não foi nada! Os canadenses vivem se desculpando: dizem sorry quando você pisa no pé deles!" },
    { speaker: 'them', text: "Ha! It’s true. How do you like the people here?", pt: "Ha! É verdade. O que você acha do pessoal daqui?" },
    { speaker: 'you', text: "I love them. Canadians are very ____ to visitors.", answer: "welcoming", accepted: ["friendly"], wrong: ["welcome", "welcomed", "becoming"], pt: "Adoro. Os canadenses são muito receptivos com os visitantes." },
    { speaker: 'them', text: "And Vancouver? People come from everywhere.", pt: "E Vancouver? Vem gente de todo lugar." },
    { speaker: 'you', text: "Vancouver is a very ____ city; you hear many languages on the bus.", answer: "cosmopolitan", accepted: ["international"], wrong: ["metropolitan", "cosmetic", "political"], pt: "Vancouver é uma cidade muito cosmopolita; você ouve muitas línguas no ônibus." },
    { speaker: 'them', text: "Right. Almost half of us were born in another country.", pt: "Isso. Quase metade de nós nasceu em outro país." },
    { speaker: 'you', text: "Wow! Almost half of the ____ of Vancouver were born in another country.", answer: "residents", accepted: ["people"], wrong: ["resident", "presidents", "residence"], pt: "Uau! Quase metade dos moradores de Vancouver nasceu em outro país." },
    { speaker: 'them', text: "And what do people here do on weekends?", pt: "E o que o pessoal daqui faz no fim de semana?" },
    { speaker: 'you', text: "People in Vancouver are very ____: they hike, bike and ski.", answer: "outdoorsy", accepted: ["active", "sporty"], wrong: ["outdoors", "outside", "doorsy"], pt: "O pessoal de Vancouver adora atividade ao ar livre: faz trilha, pedala e esquia." },
  ],
}

const boss3: Dialogue = {
  scene: "On the beach at sunset, with snowy mountains behind, Claire asks you about the whole trip from Costa Rica to Canada.",
  scenePt: "Na praia ao pôr do sol, com as montanhas nevadas atrás, a Claire pergunta sobre a viagem inteira, da Costa Rica ao Canadá.",
  partner: claire,
  turns: [
    { speaker: 'them', text: "So, tell me about your trip. Where did it start?", pt: "Então, me conte da sua viagem. Onde ela começou?" },
    { speaker: 'you', text: "In Costa Rica! We walked in the ____ and saw monkeys and toucans.", answer: "rainforest", accepted: ["jungle"], wrong: ["rainfall", "rainbow", "forester"], pt: "Na Costa Rica! Caminhamos na floresta tropical e vimos macacos e tucanos." },
    { speaker: 'them', text: "Lovely! What else did you see there?", pt: "Que lindo! O que mais vocês viram lá?" },
    { speaker: 'you', text: "We climbed an active ____ and saw smoke coming out of it!", answer: "volcano", wrong: ["volcanoes", "tornado", "potato"], pt: "Subimos um vulcão ativo e vimos fumaça saindo dele!" },
    { speaker: 'them', text: "Wow. And in the United States?", pt: "Uau. E nos Estados Unidos?" },
    { speaker: 'you', text: "We crossed the ____ in Arizona; it was hot and dry.", answer: "desert", wrong: ["dessert", "deserts", "dissent"], pt: "Cruzamos o deserto no Arizona; era quente e seco." },
    { speaker: 'them', text: "Did you visit Las Vegas?", pt: "Vocês visitaram Las Vegas?" },
    { speaker: 'you', text: "Yes, but we didn’t lose any money. We only looked at the ____!", answer: "casino", accepted: ["casinos"], wrong: ["cousin", "cuisine", "cashier"], pt: "Sim, mas não perdemos dinheiro. Só olhamos o cassino!" },
    { speaker: 'them', text: "Ha! Smart. And in California?", pt: "Ha! Espertos. E na Califórnia?" },
    { speaker: 'you', text: "We tried to ____ in San Diego. I fell a hundred times!", answer: "surf", wrong: ["serve", "surfs", "turf"], pt: "Tentamos surfar em San Diego. Eu caí cem vezes!" },
    { speaker: 'them', text: "And San Francisco? Did you see the famous bridge?", pt: "E San Francisco? Viram a ponte famosa?" },
    { speaker: 'you', text: "Only a little! There was so much ____ that we couldn’t see the top.", answer: "fog", wrong: ["frog", "fork", "fogs"], pt: "Só um pouquinho! Tinha tanta neblina que não dava para ver o topo." },
    { speaker: 'them', text: "Ha! Typical. What was the most difficult moment?", pt: "Ha! Típico. Qual foi o momento mais difícil?" },
    { speaker: 'you', text: "Climbing in Yosemite. But when we reached the ____, it was worth it.", answer: "summit", accepted: ["top"], wrong: ["submit", "summer", "sunset"], pt: "Escalar em Yosemite. Mas quando chegamos ao cume, valeu a pena." },
    { speaker: 'them', text: "And now you’re here, at the end of the B1 leg.", pt: "E agora vocês estão aqui, no fim do trecho B1." },
    { speaker: 'you', text: "I know! Look at the map! We’ve come a ____ way since Costa Rica.", answer: "long", wrong: ["lung", "lone", "along"], pt: "Pois é! Olhe o mapa! Já percorremos um longo caminho desde a Costa Rica." },
    { speaker: 'them', text: "How do you feel, looking at these mountains and the sea?", pt: "Como você se sente, olhando estas montanhas e o mar?" },
    { speaker: 'you', text: "The view from the mountain ____ me; I couldn’t speak. And now this beach...", answer: "overwhelmed", wrong: ["overwhelm", "overflowed", "overheard"], pt: "A vista da montanha me emocionou tanto que eu não conseguia falar. E agora esta praia..." },
    { speaker: 'them', text: "And your English? You speak very well now.", pt: "E o seu inglês? Você fala muito bem agora." },
    { speaker: 'you', text: "Thank you! I ____ thank you for your help on this trip.", answer: "sincerely", accepted: ["really"], wrong: ["sincere", "seriously", "securely"], pt: "Obrigado! Eu agradeço de coração a sua ajuda nesta viagem." },
    { speaker: 'them', text: "What did you learn from all the people you met?", pt: "O que você aprendeu com todas as pessoas que conheceu?" },
    { speaker: 'you', text: "To be kind. Be ____ to everyone, even when you’re tired.", answer: "courteous", accepted: ["polite", "kind"], wrong: ["curious", "courageous", "courtesy"], pt: "A ser gentil. Seja educado com todo mundo, mesmo quando estiver cansado." },
    { speaker: 'them', text: "It was a pleasure. And now, the big leg: B2, all the way to New York!", pt: "Foi um prazer. E agora, o grande trecho: B2, até Nova York!" },
    { speaker: 'you', text: "We crossed the border. ____ accomplished! Next stop: B2!", answer: "Mission", accepted: ["mission"], wrong: ["Missing", "Mansion", "Motion"], pt: "Cruzamos a fronteira. Missão cumprida! Próxima parada: B2!" },
    { speaker: 'them', text: "Goodbye, my friend, and safe travels!", pt: "Tchau, meu amigo, e boa viagem!" },
  ],
}

export const vancouverBosses: Dialogue[] = [boss1, boss2, boss3]
