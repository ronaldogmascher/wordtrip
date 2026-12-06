import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Seattle (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const seattlePhrases: Sense[] = [
  p("Rain or shine", "reɪn ɔːr ʃaɪn", "reɪn ɔː ʃaɪn", {
    definition: "in any weather; no matter what happens",
    definitionPt: "Faça chuva ou faça sol; aconteça o que acontecer.",
    translationPt: "Faça chuva ou faça sol",
    example: { text: "The market opens every day, rain or ____.", answer: "shine", wrong: ["shines", "shy", "sign"], pt: "O mercado abre todo dia, faça chuva ou faça sol." },
    topics: ['nature', 'time'],
  }),
  p("Heads up!", "hedz ʌp", "hedz ʌp", {
    definition: "be careful, something is coming toward you",
    definitionPt: "Cuidado, tem algo vindo na sua direção.",
    translationPt: "Atenção! / Olha aí!",
    example: { text: "____ up! A fish is flying your way!", answer: "Heads", accepted: ["heads"], wrong: ["Head", "Hands", "Hats"], pt: "Olha aí! Tem um peixe voando na sua direção!" },
    topics: ['communication'],
  }),
  p("Sleep on it", "sliːp ɑːn ɪt", "sliːp ɒn ɪt", {
    definition: "wait until tomorrow before you make an important choice",
    definitionPt: "Espere até amanhã antes de tomar uma decisão importante.",
    translationPt: "Pense com calma até amanhã",
    example: { text: "Don’t say yes now. ____ on it and call me tomorrow.", answer: "Sleep", accepted: ["sleep"], wrong: ["Slip", "Sleeps", "Step"], pt: "Não diga sim agora. Pense com calma e me ligue amanhã." },
    topics: ['communication', 'work'],
  }),
  p("There are plenty of fish in the sea", "ðer ɑːr ˈplenti əv fɪʃ ɪn ðə siː", "ðeər ɑː ˈplenti əv fɪʃ ɪn ðə siː", {
    definition: "there are many other people you can love, so don’t be sad about one",
    definitionPt: "Há muitas outras pessoas para amar, então não fique triste por uma.",
    translationPt: "Tem muito peixe no mar",
    example: { text: "Don’t cry over him. There are plenty of fish in the ____.", answer: "sea", wrong: ["see", "seas", "sky"], pt: "Não chore por ele. Tem muito peixe no mar." },
    topics: ['feelings', 'people'],
  }),
  p("Rock on!", "rɑːk ɑːn", "rɒk ɒn", {
    definition: "keep going, that’s great! (said to show you love something, often music)",
    definitionPt: "Continue assim, que demais! (dito para mostrar entusiasmo, muitas vezes com música)",
    translationPt: "Manda ver! / Arrasa!",
    example: { text: "What a concert! ____ on, Seattle!", answer: "Rock", accepted: ["rock"], wrong: ["Rocks", "Lock", "Rack"], pt: "Que show! Manda ver, Seattle!" },
    topics: ['music', 'feelings'],
  }),
  p("I’m on my way", "aɪm ɑːn maɪ weɪ", "aɪm ɒn maɪ weɪ", {
    definition: "I’m already going there now",
    definitionPt: "Já estou indo para aí agora.",
    translationPt: "Estou a caminho",
    example: { text: "I just left the office. I’m on my ____!", answer: "way", wrong: ["why", "ways", "weigh"], pt: "Acabei de sair do escritório. Estou a caminho!" },
    topics: ['communication', 'transport'],
  }),
  p("Back to work", "bæk tə wɝːk", "bæk tə wɜːk", {
    definition: "the break is over, and it’s time to do your job again",
    definitionPt: "A pausa acabou, e é hora de trabalhar de novo.",
    translationPt: "De volta ao trabalho",
    example: { text: "Lunch is over, everybody. Back to ____!", answer: "work", wrong: ["walk", "word", "works"], pt: "O almoço acabou, pessoal. De volta ao trabalho!" },
    topics: ['work'],
  }),
  p("Go with the flow", "ɡoʊ wɪð ðə floʊ", "ɡəʊ wɪð ðə fləʊ", {
    definition: "relax and accept what happens, without trying to control everything",
    definitionPt: "Relaxe e aceite o que acontecer, sem tentar controlar tudo.",
    translationPt: "Deixar a vida levar",
    example: { text: "Don’t plan every minute of the trip. Just go with the ____.", answer: "flow", wrong: ["flew", "floor", "flows"], pt: "Não planeje cada minuto da viagem. Deixe a vida levar." },
    topics: ['feelings'],
  }),
  p("Out of stock", "aʊt əv stɑːk", "aʊt əv stɒk", {
    definition: "the shop has sold all of this product and has none now",
    definitionPt: "A loja vendeu tudo deste produto e não tem mais agora.",
    translationPt: "Fora de estoque, esgotado",
    example: { text: "Sorry, the red jacket is out of ____.", answer: "stock", wrong: ["stuck", "stocks", "stick"], pt: "Desculpe, a jaqueta vermelha está esgotada." },
    topics: ['money'],
  }),
  p("Sold out", "soʊld aʊt", "səʊld aʊt", {
    definition: "there are no more tickets or products left to buy",
    definitionPt: "Não sobrou nenhum ingresso ou produto para comprar.",
    translationPt: "Esgotado",
    example: { text: "We wanted tickets for the concert, but it was sold ____.", answer: "out", wrong: ["our", "in", "at"], pt: "Queríamos ingressos para o show, mas estava esgotado." },
    topics: ['money', 'music'],
  }),
]

const dlg1: Sense = dialogue("seattle-delivery", "A package for the motorhome", {
  cefr: 'B1',
  summaryPt: "No camping, esperando uma entrega: rastreio, encomenda, papelão e um drone",
  topics: ['communication', 'home'],
  dialogue: {
    scene: "You ordered new rain boots online. The manager of the RV park comes to your motorhome.",
    scenePt: "Você comprou botas de chuva novas pela internet. O gerente do camping vem até o seu motorhome.",
    partner: { name: "Ben, the RV park manager", icon: "📦" },
    turns: [
        { speaker: 'them', text: "Hi! Are you waiting for something? A truck just left a box at the office.", pt: "Oi! Está esperando alguma coisa? Um caminhão acabou de deixar uma caixa no escritório." },
        { speaker: 'you', text: "Yes! I was following it. You can ____ your package on the app.", answer: "track", wrong: ["truck", "tracks", "trick"], pt: "Sim! Eu estava acompanhando. Você pode rastrear o seu pacote pelo aplicativo." },
        { speaker: 'them', text: "That was fast. When did you order it?", pt: "Foi rápido. Quando você pediu?" },
        { speaker: 'you', text: "This morning! The ____ arrived only two hours after I ordered.", answer: "delivery", wrong: ["deliver", "delivered", "discovery"], pt: "Hoje de manhã! A entrega chegou só duas horas depois do pedido." },
        { speaker: 'them', text: "Hmm, the box doesn’t look very good, though.", pt: "Hmm, mas a caixa não está com uma cara muito boa." },
        { speaker: 'you', text: "Oh no! The ____ came with a big hole in the box.", answer: "parcel", accepted: ["package"], wrong: ["parcels", "pencil", "partial"], pt: "Ah não! A encomenda chegou com um buraco grande na caixa." },
        { speaker: 'them', text: "Open it here. Are your boots OK?", pt: "Abra aqui. As suas botas estão bem?" },
        { speaker: 'you', text: "Wait... The kids are ____ the big box from the delivery. Yes, they’re fine!", answer: "unpacking", accepted: ["opening"], wrong: ["unpack", "packing", "unlocking"], pt: "Espera... As crianças estão desembalando a caixa grande da entrega. Sim, estão ótimas!" },
        { speaker: 'them', text: "Great. And what about the box? We recycle here.", pt: "Ótimo. E a caixa? Aqui a gente recicla." },
        { speaker: 'you', text: "Sure. I’ll fold the ____ before I put it in the bin.", answer: "cardboard", wrong: ["cupboard", "keyboard", "card"], pt: "Claro. Vou dobrar o papelão antes de pôr na lixeira." },
        { speaker: 'them', text: "You know, next year maybe the boxes will come from the sky!", pt: "Sabe, ano que vem talvez as caixas venham do céu!" },
        { speaker: 'you', text: "Ha! Some companies already deliver small packages by ____.", answer: "drone", wrong: ["drones", "throne", "drum"], pt: "Ha! Algumas empresas já entregam pacotes pequenos por drone." },
    ],
  },
})

const dlg2: Sense = dialogue("seattle-tech-office", "Visiting a tech company", {
  cefr: 'B1',
  summaryPt: "Visita a um amigo programador: sede, baia, algoritmo e robôs no armazém",
  topics: ['work', 'places'],
  dialogue: {
    scene: "An old friend works at a big tech company. She shows you her office during lunch.",
    scenePt: "Uma velha amiga trabalha numa grande empresa de tecnologia. Ela mostra o escritório na hora do almoço.",
    partner: { name: "Priya, the software engineer", icon: "💻" },
    turns: [
        { speaker: 'them', text: "Welcome! Seattle is full of companies like this one.", pt: "Bem-vindo! Seattle está cheia de empresas como esta." },
        { speaker: 'you', text: "I know. Many tech companies have their ____ in Seattle.", answer: "headquarters", accepted: ["offices"], wrong: ["headphones", "quarters", "headlines"], pt: "Eu sei. Muitas empresas de tecnologia têm sede em Seattle." },
        { speaker: 'them', text: "This is my desk. It’s small, but I like it.", pt: "Esta é a minha mesa. É pequena, mas eu gosto." },
        { speaker: 'you', text: "It’s like my old job. I sit in a tiny ____ eight hours a day... I mean, I did!", answer: "cubicle", wrong: ["cubicles", "cuticle", "bicycle"], pt: "Parece o meu antigo emprego. Eu fico numa baia minúscula oito horas por dia... quer dizer, ficava!" },
        { speaker: 'them', text: "Ha! And what do you think I do all day?", pt: "Ha! E o que você acha que eu faço o dia todo?" },
        { speaker: 'you', text: "You write programs! My neighbor is a ____ at a big tech company too.", answer: "coder", accepted: ["programmer"], wrong: ["coders", "cider", "order"], pt: "Você escreve programas! O meu vizinho também é programador numa grande empresa de tecnologia." },
        { speaker: 'them', text: "Right now I’m working on the music app. It chooses songs for you.", pt: "Agora estou trabalhando no aplicativo de música. Ele escolhe as músicas para você." },
        { speaker: 'you', text: "Oh, so the ____ chooses the songs I hear on the app!", answer: "algorithm", wrong: ["algorithms", "rhythm", "logarithm"], pt: "Ah, então o algoritmo escolhe as músicas que eu ouço no aplicativo!" },
        { speaker: 'them', text: "Yes. Look out the window. That building is our warehouse.", pt: "Isso. Olhe pela janela. Aquele prédio é o nosso armazém." },
        { speaker: 'you', text: "It’s huge! Many companies are ____ their warehouses with robots.", answer: "automating", wrong: ["automate", "automatic", "adopting"], pt: "É enorme! Muitas empresas estão automatizando os armazéns com robôs." },
        { speaker: 'them', text: "Do you want to work here? We need people!", pt: "Quer trabalhar aqui? Estamos precisando de gente!" },
        { speaker: 'you', text: "Wow, I don’t know. I’ll ____ on it and call you tomorrow.", answer: "sleep", wrong: ["slip", "sleeps", "step"], pt: "Nossa, não sei. Vou pensar com calma e te ligo amanhã." },
    ],
  },
})

const dlg3: Sense = dialogue("seattle-whale-watching", "Whale watching", {
  cefr: 'B1',
  summaryPt: "Num barco para ver orcas: redes de pesca, ondas que encharcam e orcas pulando",
  topics: ['animals', 'nature'],
  dialogue: {
    scene: "You take a small boat out to the islands to look for orcas. The captain talks to you on deck.",
    scenePt: "Você pega um barquinho até as ilhas para procurar orcas. A capitã conversa com você no convés.",
    partner: { name: "Captain Nora", icon: "⚓" },
    turns: [
        { speaker: 'them', text: "Hold on, everyone! The water is rough today.", pt: "Segurem-se, pessoal! A água está agitada hoje." },
        { speaker: 'you', text: "I can see that! The waves ____ everyone on the ferry deck, and here too!", answer: "drench", accepted: ["soak"], wrong: ["drenches", "trench", "drink"], pt: "Estou vendo! As ondas encharcam todo mundo no convés da balsa, e aqui também!" },
        { speaker: 'them', text: "Look at that fishing boat over there.", pt: "Olhe aquele barco de pesca ali." },
        { speaker: 'you', text: "Wow, the fishermen ____ the heavy nets onto the boat.", answer: "hauled", accepted: ["pulled"], wrong: ["haul", "howled", "called"], pt: "Uau, os pescadores puxaram as redes pesadas para dentro do barco." },
        { speaker: 'them', text: "They catch a lot here. This water is very rich.", pt: "Eles pescam muito aqui. Esta água é muito rica." },
        { speaker: 'you', text: "I believe it. There are plenty of fish in the ____!", answer: "sea", wrong: ["see", "seas", "sky"], pt: "Acredito. Tem muito peixe no mar!" },
        { speaker: 'them', text: "And where there are fish, there are orcas. Keep your eyes open!", pt: "E onde tem peixe, tem orca. Fiquem de olhos abertos!" },
        { speaker: 'you', text: "There! Look! The ____ are jumping out of the water!", answer: "orcas", wrong: ["orca", "orchids", "opera"], pt: "Ali! Olha! As orcas estão pulando para fora da água!" },
        { speaker: 'them', text: "Amazing! They’re very fast, aren’t they?", pt: "Incrível! Elas são muito rápidas, né?" },
        { speaker: 'you', text: "Yes. An ____ can swim faster than a boat.", answer: "orca", wrong: ["orcas", "order", "organ"], pt: "Sim. Uma orca consegue nadar mais rápido que um barco." },
        { speaker: 'them', text: "If you fall in the water, don’t worry. You’re wearing a life jacket.", pt: "Se cair na água, não se preocupe. Você está de colete salva-vidas." },
        { speaker: 'you', text: "Good. This jacket can keep you ____ if you fall in the water.", answer: "afloat", wrong: ["afloats", "aboard", "alone"], pt: "Ótimo. Este colete consegue manter você boiando se cair na água." },
    ],
  },
})

export const seattleDialogues: Sense[] = [dlg1, dlg2, dlg3]

const ray = { name: "Ray, o peixeiro do mercado", icon: "🐟" }

const boss1: Dialogue = {
  scene: "Ray works at the famous fish market by the water. He shouts, sings and throws fish.",
  scenePt: "O Ray trabalha no famoso mercado de peixe na beira da água. Ele grita, canta e arremessa peixe.",
  partner: ray,
  turns: [
    { speaker: 'them', text: "Hey, hey, hey! Welcome to the market! Watch this!", pt: "Ei, ei, ei! Bem-vindo ao mercado! Olha só!" },
    { speaker: 'you', text: "Wow! The ____ threw a huge fish, and his friend caught it!", answer: "fishmonger", wrong: ["fishmongers", "fisherman", "monger"], pt: "Uau! O peixeiro jogou um peixe enorme, e o colega pegou!" },
    { speaker: 'them', text: "Ha! It’s our tradition. Why do you think we throw them?", pt: "Ha! É a nossa tradição. Por que você acha que a gente joga?" },
    { speaker: 'you', text: "For the show! At the fish market, the workers ____ big fish to each other.", answer: "hurl", accepted: ["throw", "toss"], wrong: ["hurls", "hurt", "hurry"], pt: "Pelo show! No mercado de peixe, os funcionários lançam peixes grandes uns para os outros." },
    { speaker: 'them', text: "Careful! Here comes another one!", pt: "Cuidado! Lá vem outro!" },
    { speaker: 'you', text: "____ up! A fish is flying your way!", answer: "Heads", accepted: ["heads"], wrong: ["Head", "Hands", "Hats"], pt: "Olha aí! Tem um peixe voando na sua direção!" },
    { speaker: 'them', text: "Nice catch! Now, what do you want to buy?", pt: "Boa pegada! Agora, o que você quer comprar?" },
    { speaker: 'you', text: "Salmon, please. Wild ____ from Alaska is very popular here.", answer: "salmon", wrong: ["salmons", "lemon", "sermon"], pt: "Salmão, por favor. O salmão selvagem do Alasca é muito popular aqui." },
    { speaker: 'them', text: "Good choice. Do you want the whole fish?", pt: "Boa escolha. Quer o peixe inteiro?" },
    { speaker: 'you', text: "No bones, please. Could you ____ it for me, please?", answer: "fillet", wrong: ["fill", "filled", "follow"], pt: "Sem espinha, por favor. Você poderia filetar para mim, por favor?" },
    { speaker: 'them', text: "Of course. Here, touch this one. How does it feel?", pt: "Claro. Aqui, toque neste. Como é?" },
    { speaker: 'you', text: "Eww! Fish feel cold and ____ in your hands.", answer: "slimy", accepted: ["slippery"], wrong: ["slime", "slimmer", "shiny"], pt: "Eca! Peixe é frio e gosmento na mão." },
    { speaker: 'them', text: "Ha! Hungry? The restaurant next door has the best soup in town.", pt: "Ha! Com fome? O restaurante do lado tem a melhor sopa da cidade." },
    { speaker: 'you', text: "I know! Nothing is better than hot clam ____ on a rainy day.", answer: "chowder", wrong: ["chowders", "powder", "shower"], pt: "Eu sei! Nada é melhor que um chowder de mariscos quente num dia de chuva." },
    { speaker: 'them', text: "And how do you like it? Thin or thick?", pt: "E como você gosta? Ralo ou grosso?" },
    { speaker: 'you', text: "I like my chowder thick and ____.", answer: "chunky", wrong: ["chunks", "cheeky", "clunky"], pt: "Eu gosto do meu chowder grosso e cheio de pedaços." },
    { speaker: 'them', text: "A real Seattle person! Come back tomorrow, OK?", pt: "Um verdadeiro morador de Seattle! Volte amanhã, tá?" },
    { speaker: 'you', text: "Sure! The market opens every day, rain or ____.", answer: "shine", wrong: ["shines", "shy", "sign"], pt: "Claro! O mercado abre todo dia, faça chuva ou faça sol." },
  ],
}

const boss2: Dialogue = {
  scene: "On his day off, Ray takes you to see the salmon climbing the fish ladder, with the mountains behind.",
  scenePt: "Na folga, o Ray leva você para ver os salmões subindo a escada de peixes, com as montanhas ao fundo.",
  partner: ray,
  turns: [
    { speaker: 'them', text: "Here we are! Look through the window, under the water.", pt: "Chegamos! Olhe pela janela, debaixo d’água." },
    { speaker: 'you', text: "Amazing! Look! The ____ are jumping up the fish ladder.", answer: "salmon", wrong: ["salmons", "lemon", "sermon"], pt: "Incrível! Olha! Os salmões estão pulando a escada de peixes." },
    { speaker: 'them', text: "Where are they going? Do you know?", pt: "Para onde eles estão indo? Você sabe?" },
    { speaker: 'you', text: "Yes. Every fall, the salmon swim ____ to lay their eggs.", answer: "upstream", wrong: ["downstream", "upstairs", "uptown"], pt: "Sei. Todo outono, os salmões nadam rio acima para pôr os ovos." },
    { speaker: 'them', text: "Right. And they go back to the same place where they started life.", pt: "Isso. E eles voltam ao mesmo lugar onde começaram a vida." },
    { speaker: 'you', text: "Salmon swim back to the river where they were born to ____.", answer: "spawn", wrong: ["spoon", "spawns", "swan"], pt: "Os salmões nadam de volta ao rio onde nasceram para desovar." },
    { speaker: 'them', text: "And the babies? What do they do?", pt: "E os filhotes? O que eles fazem?" },
    { speaker: 'you', text: "The young salmon are swimming ____ to the sea.", answer: "downstream", wrong: ["upstream", "downstairs", "downtown"], pt: "Os salmões jovens estão nadando rio abaixo até o mar." },
    { speaker: 'them', text: "Very good. Now come outside. Look at that mountain!", pt: "Muito bem. Agora venha aqui fora. Olhe aquela montanha!" },
    { speaker: 'you', text: "Beautiful! On clear days, you can see ____ mountains from downtown.", answer: "snowcapped", accepted: ["snowy"], wrong: ["snowcap", "kidnapped", "snowballed"], pt: "Linda! Nos dias limpos, dá para ver montanhas nevadas do centro." },
    { speaker: 'them', text: "That’s Mount Rainier. It’s a volcano, you know.", pt: "Aquele é o Monte Rainier. É um vulcão, sabia?" },
    { speaker: 'you', text: "Yes, but it’s sleeping. Mount Rainier is a ____ volcano.", answer: "dormant", wrong: ["dominant", "doorman", "dorm"], pt: "Sim, mas está dormindo. O Monte Rainier é um vulcão adormecido." },
    { speaker: 'them', text: "We’re lucky today. Usually we can’t see it.", pt: "Hoje demos sorte. Normalmente não dá para ver." },
    { speaker: 'you', text: "I know. The sky in Seattle is ____ most of the year.", answer: "overcast", accepted: ["cloudy", "gray", "grey"], wrong: ["overcoat", "forecast", "overcame"], pt: "Eu sei. O céu de Seattle fica nublado a maior parte do ano." },
    { speaker: 'them', text: "Uh-oh. Speaking of clouds, look over there!", pt: "Ih. Falando em nuvem, olhe ali!" },
    { speaker: 'you', text: "Oh no! Dark ____ are coming from the sea.", answer: "rainclouds", accepted: ["clouds"], wrong: ["raincloud", "raincoats", "rainbows"], pt: "Ah não! Nuvens de chuva escuras estão vindo do mar." },
    { speaker: 'them', text: "Don’t worry, it’s Seattle. Are your boots OK in the rain?", pt: "Não se preocupe, é Seattle. As suas botas aguentam chuva?" },
    { speaker: 'you', text: "Yes, they’re new. You need ____ boots in Seattle.", answer: "waterproof", wrong: ["waterfall", "watertight", "weatherproof"], pt: "Sim, são novas. Em Seattle, você precisa de botas impermeáveis." },
    { speaker: 'them', text: "Ha! And your jacket? Mine is soft and warm.", pt: "Ha! E a sua jaqueta? A minha é macia e quente." },
    { speaker: 'you', text: "Mine too! Everybody in Seattle wears a ____ and a rain jacket.", answer: "fleece", wrong: ["fleas", "flees", "fleet"], pt: "A minha também! Todo mundo em Seattle usa um fleece e uma jaqueta de chuva." },
  ],
}

const boss3: Dialogue = {
  scene: "On your last night, Ray takes you to a small club where grunge music was born, and then to the Space Needle.",
  scenePt: "Na última noite, o Ray leva você a um clubinho onde o grunge nasceu, e depois ao Space Needle.",
  partner: ray,
  turns: [
    { speaker: 'them', text: "This little club is famous. Do you know why?", pt: "Este clubinho é famoso. Sabe por quê?" },
    { speaker: 'you', text: "Of course! ____ was born in Seattle in the late 1980s.", answer: "Grunge", accepted: ["grunge"], wrong: ["Grudge", "Lounge", "Sponge"], pt: "Claro! O grunge nasceu em Seattle no fim dos anos 1980." },
    { speaker: 'them', text: "Right. And a very famous musician was born here too, years before.", pt: "Isso. E um músico famosíssimo também nasceu aqui, anos antes." },
    { speaker: 'you', text: "I know! Jimi Hendrix, a famous ____, was born in Seattle.", answer: "guitarist", wrong: ["guitarists", "guitar", "pianist"], pt: "Eu sei! Jimi Hendrix, um guitarrista famoso, nasceu em Seattle." },
    { speaker: 'them', text: "Listen... the band is starting. It’s loud!", pt: "Escuta... a banda está começando. É alto!" },
    { speaker: 'you', text: "Very loud! The band played so loud that the ____ broke.", answer: "amplifier", accepted: ["amp"], wrong: ["amplifiers", "ampler", "applier"], pt: "Muito alto! A banda tocou tão alto que o amplificador quebrou." },
    { speaker: 'them', text: "Ha! Was it hard to get tickets?", pt: "Ha! Foi difícil conseguir ingresso?" },
    { speaker: 'you', text: "Very hard. We wanted tickets for the concert, but it was sold ____... and then a friend had two!", answer: "out", wrong: ["our", "in", "at"], pt: "Muito. Queríamos ingressos para o show, mas estava esgotado... e aí um amigo tinha dois!" },
    { speaker: 'them', text: "And at home, how do you listen to music?", pt: "E em casa, como você ouve música?" },
    { speaker: 'you', text: "On my phone. I ____ grunge music in the motorhome every day.", answer: "stream", wrong: ["streams", "scream", "steam"], pt: "No celular. Eu ouço grunge por streaming no motorhome todo dia." },
    { speaker: 'them', text: "The concert is over. What do you say to the band?", pt: "O show acabou. O que você diz para a banda?" },
    { speaker: 'you', text: "What a concert! ____ on, Seattle!", answer: "Rock", accepted: ["rock"], wrong: ["Rocks", "Lock", "Rack"], pt: "Que show! Manda ver, Seattle!" },
    { speaker: 'them', text: "Now, the Space Needle. How tall is it?", pt: "Agora, o Space Needle. Qual é a altura?" },
    { speaker: 'you', text: "The Space ____ is 184 meters tall.", answer: "Needle", accepted: ["needle"], wrong: ["Noodle", "Needles", "Nail"], pt: "O Space Needle tem 184 metros de altura." },
    { speaker: 'them', text: "From the top you can see everything. The lake, the houseboats...", pt: "Lá de cima dá para ver tudo. O lago, as casas-barco..." },
    { speaker: 'you', text: "Cool! Some people in Seattle live ____, in houseboats on the lake.", answer: "afloat", wrong: ["afloats", "aboard", "alone"], pt: "Legal! Algumas pessoas em Seattle moram sobre a água, em casas-barco no lago." },
    { speaker: 'them', text: "So, tomorrow you leave. Where are you going?", pt: "Então, amanhã você vai embora. Para onde?" },
    { speaker: 'you', text: "North! The Canadian border is only three hours ____.", answer: "ahead", wrong: ["ahold", "head", "aside"], pt: "Para o norte! A fronteira com o Canadá fica só três horas adiante." },
    { speaker: 'them', text: "Don’t plan too much in Canada. Just enjoy it.", pt: "Não planeje demais no Canadá. Só aproveite." },
    { speaker: 'you', text: "You’re right. Don’t plan every minute of the trip. Just go with the ____.", answer: "flow", wrong: ["flew", "floor", "flows"], pt: "Você tem razão. Não planeje cada minuto da viagem. Deixe a vida levar." },
  ],
}

export const seattleBosses: Dialogue[] = [boss1, boss2, boss3]
