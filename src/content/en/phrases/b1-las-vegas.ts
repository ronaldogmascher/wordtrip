import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Las Vegas (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const lasVegasPhrases: Sense[] = [
  p("I’m feeling lucky", "aɪm ˈfiːlɪŋ ˈlʌki", "aɪm ˈfiːlɪŋ ˈlʌki", {
    definition: "I think I will win today",
    definitionPt: "Hoje você acha que vai ganhar.",
    translationPt: "Hoje estou com sorte",
    example: { text: "Give me the dice. I’m feeling ____ tonight!", answer: "lucky", wrong: ["luck", "luckily", "locked"], pt: "Me dá os dados. Hoje estou com sorte!" },
    topics: ['feelings', 'hobbies'],
  }),
  p("What happens in Vegas stays in Vegas", "wʌt ˈhæpənz ɪn ˈveɪɡəs steɪz ɪn ˈveɪɡəs", "wɒt ˈhæpənz ɪn ˈveɪɡəs steɪz ɪn ˈveɪɡəs", {
    definition: "a funny way to say that what we did on this trip is a secret",
    definitionPt: "Brincadeira para dizer que o que aconteceu na viagem fica em segredo.",
    translationPt: "O que acontece em Vegas fica em Vegas",
    example: { text: "Don’t tell Mom! What happens in Vegas ____ in Vegas.", answer: "stays", wrong: ["stay", "stayed", "states"], pt: "Não conte para a mamãe! O que acontece em Vegas fica em Vegas." },
    topics: ['communication', 'places'],
  }),
  p("Double or nothing", "ˈdʌbəl ɔːr ˈnʌθɪŋ", "ˈdʌbəl ɔː ˈnʌθɪŋ", {
    definition: "a bet where you win two times the money or lose it all",
    definitionPt: "Uma aposta: ou ganha o dobro, ou perde tudo.",
    translationPt: "Dobro ou nada",
    example: { text: "You lost? OK, let’s play again: double or ____?", answer: "nothing", wrong: ["nobody", "something", "none"], pt: "Perdeu? Tá, vamos jogar de novo: dobro ou nada?" },
    topics: ['money', 'hobbies'],
  }),
  p("The house always wins", "ðə haʊs ˈɔːlweɪz wɪnz", "ðə haʊs ˈɔːlweɪz wɪnz", {
    definition: "in the end, the casino gets more money than the players",
    definitionPt: "No fim, quem ganha dinheiro é o cassino.",
    translationPt: "A banca sempre ganha",
    example: { text: "Don’t bet too much. The ____ always wins.", answer: "house", wrong: ["home", "horse", "hose"], pt: "Não aposte demais. A banca sempre ganha." },
    topics: ['money'],
  }),
  p("I’m broke", "aɪm broʊk", "aɪm brəʊk", {
    definition: "I have no money left",
    definitionPt: "Você ficou sem dinheiro nenhum.",
    translationPt: "Estou duro",
    example: { text: "I lost everything at the casino. I’m ____!", answer: "broke", wrong: ["broken", "break", "brake"], pt: "Perdi tudo no cassino. Estou duro!" },
    topics: ['money', 'feelings'],
  }),
  p("All you can eat", "ɔːl ju kæn iːt", "ɔːl ju kæn iːt", {
    definition: "you pay one price and have as much food as you want",
    definitionPt: "Você paga um preço só e come à vontade.",
    translationPt: "Coma à vontade",
    example: { text: "The buffet is forty dollars, and it’s all you can ____!", answer: "eat", wrong: ["ate", "eaten", "eats"], pt: "O bufê custa quarenta dólares, e é à vontade!" },
    topics: ['food', 'money'],
  }),
  p("You only live once", "ju ˈoʊnli lɪv wʌns", "ju ˈəʊnli lɪv wʌns", {
    definition: "enjoy life now and do exciting things",
    definitionPt: "Aproveite a vida agora: só se vive uma vez.",
    translationPt: "Só se vive uma vez",
    example: { text: "Let’s go on the roller coaster! You only live ____!", answer: "once", wrong: ["one", "ones", "twice"], pt: "Vamos na montanha-russa! Só se vive uma vez!" },
    topics: ['feelings', 'communication'],
  }),
  p("I lost track of time", "aɪ lɔːst træk əv taɪm", "aɪ lɒst træk əv taɪm", {
    definition: "I didn’t notice how many hours went by",
    definitionPt: "Você nem percebeu as horas passarem.",
    translationPt: "Perdi a noção do tempo",
    example: { text: "Is it 4 a.m.? Sorry, I lost track of ____!", answer: "time", wrong: ["times", "timer", "tame"], pt: "São 4 da manhã? Desculpe, perdi a noção do tempo!" },
    topics: ['time'],
  }),
  p("Let’s try our luck", "lets traɪ ˈaʊɚ lʌk", "lets traɪ ˈaʊə lʌk", {
    definition: "let’s play and see if we win",
    definitionPt: "Vamos jogar para ver se ganhamos.",
    translationPt: "Vamos tentar a sorte",
    example: { text: "We have twenty dollars. Let’s try our ____ at the slot machines!", answer: "luck", wrong: ["lucky", "look", "lock"], pt: "Temos vinte dólares. Vamos tentar a sorte nas máquinas caça-níqueis!" },
    topics: ['money', 'hobbies'],
  }),
  p("Luck is on my side", "lʌk ɪz ɑːn maɪ saɪd", "lʌk ɪz ɒn maɪ saɪd", {
    definition: "I keep winning, everything is going well for me",
    definitionPt: "Você está ganhando sem parar, tudo dá certo.",
    translationPt: "A sorte está do meu lado",
    example: { text: "I won again! Luck is on my ____!", answer: "side", wrong: ["sight", "size", "slide"], pt: "Ganhei de novo! A sorte está do meu lado!" },
    topics: ['feelings', 'hobbies'],
  }),
]

const dlg1: Sense = dialogue("las-vegas-hotel", "Checking in on the Strip", {
  cefr: 'B1',
  summaryPt: "Chegada ao hotel na Strip: o manobrista, o carregador de malas e uma surpresa no quarto",
  topics: ['places', 'money'],
  dialogue: {
    scene: "You drive your old motorhome to the door of a huge hotel on the Strip.",
    scenePt: "Você dirige o seu motorhome velho até a porta de um hotel enorme na Strip.",
    partner: { name: "Marco, hotel staff", icon: "🛎️" },
    turns: [
        { speaker: 'them', text: "Welcome to the Starlight Hotel! Can I take your keys?", pt: "Bem-vindo ao Starlight Hotel! Posso pegar as suas chaves?" },
        { speaker: 'you', text: "Sure! Ha! At the last hotel, we gave our keys to the ____ at the door, and he was scared of the motorhome!", answer: "valet", wrong: ["valley", "valets", "ballet"], pt: "Claro! Ha! No último hotel, entregamos as chaves ao manobrista na porta, e ele ficou com medo do motorhome!" },
        { speaker: 'them', text: "Don’t worry, I can park anything. And your bags?", pt: "Não se preocupe, eu estaciono qualquer coisa. E as malas?" },
        { speaker: 'you', text: "Here. The ____ will bring them up, right?", answer: "bellhop", accepted: ["porter"], wrong: ["bellhops", "bulldog", "bishop"], pt: "Aqui. O carregador vai levá-las lá para cima, né?" },
        { speaker: 'them', text: "Yes. And the front desk is through the casino, on the left.", pt: "Sim. E a recepção fica passando pelo cassino, à esquerda." },
        { speaker: 'you', text: "Wow. So we walk through the ____ to get to our room?", answer: "casino", wrong: ["cousin", "casinos", "cashier"], pt: "Uau. Então a gente atravessa o cassino para chegar ao quarto?" },
        { speaker: 'them', text: "Yes! Everybody does. ... And good news: you have an upgrade!", pt: "Sim! Todo mundo atravessa. ... E boa notícia: vocês ganharam um upgrade!" },
        { speaker: 'you', text: "Really? So our ____ has two bathrooms and a big sofa?", answer: "suite", wrong: ["sweet", "suit", "suites"], pt: "Sério? Então a nossa suíte tem dois banheiros e um sofá enorme?" },
        { speaker: 'them', text: "Yes! But not a private pool. That’s the penthouse.", pt: "Sim! Mas não tem piscina própria. Isso é a cobertura." },
        { speaker: 'you', text: "Ha! We can’t pay for the ____: it costs 10,000 dollars a night!", answer: "penthouse", wrong: ["penthouses", "pantheon", "lighthouse"], pt: "Ha! A gente não pode pagar a cobertura: custa 10 mil dólares a diária!" },
        { speaker: 'them', text: "Ha! Maybe one day. Do you need anything else?", pt: "Ha! Quem sabe um dia. Precisam de mais alguma coisa?" },
        { speaker: 'you', text: "Yes. My friend said: “Ask the ____ for a good restaurant.” Where is that person?", answer: "concierge", wrong: ["conscience", "concert", "cashier"], pt: "Sim. O meu amigo disse: “Peça ao concierge um bom restaurante.” Onde fica essa pessoa?" },
    ],
  },
})

const dlg2: Sense = dialogue("las-vegas-buffet", "At the buffet", {
  cefr: 'B1',
  summaryPt: "No bufê: comida de vinte países, preço único e sobremesa demais",
  topics: ['food', 'money'],
  dialogue: {
    scene: "It’s lunchtime, and you are in line for the most famous buffet on the Strip.",
    scenePt: "É hora do almoço, e você está na fila do bufê mais famoso da Strip.",
    partner: { name: "Rosa, the cashier", icon: "🍽️" },
    turns: [
        { speaker: 'them', text: "Hi! One adult? It’s forty dollars.", pt: "Oi! Um adulto? São quarenta dólares." },
        { speaker: 'you', text: "Forty dollars? Wow. Hotels on the Strip are ____, and the food too!", answer: "pricey", accepted: ["expensive"], wrong: ["price", "prices", "spicy"], pt: "Quarenta dólares? Nossa. Os hotéis da Strip são caros, e a comida também!" },
        { speaker: 'them', text: "Yes, but you can eat as much as you want.", pt: "Sim, mas você pode comer quanto quiser." },
        { speaker: 'you', text: "Oh, OK! So it’s all you can ____?", answer: "eat", wrong: ["ate", "eaten", "eats"], pt: "Ah, tá! Então é à vontade?" },
        { speaker: 'them', text: "Exactly. Sushi, pizza, tacos, crab legs... everything.", pt: "Exatamente. Sushi, pizza, tacos, patas de caranguejo... tudo." },
        { speaker: 'you', text: "Amazing! The hotel ____ has food from twenty countries, right?", answer: "buffet", wrong: ["buffets", "bouquet", "buffer"], pt: "Incrível! O bufê do hotel tem comida de vinte países, né?" },
        { speaker: 'them', text: "Twenty-two! Here’s your plate. Enjoy!", pt: "Vinte e dois! Aqui está o seu prato. Bom apetite!" },
        { speaker: 'you', text: "(One hour later) Oh no. The buffet ____ me, so I ate three desserts!", answer: "tempted", wrong: ["tempt", "attempted", "temptation"], pt: "(Uma hora depois) Ah, não. O bufê me tentou, e eu comi três sobremesas!" },
        { speaker: 'them', text: "Ha! Everybody does that here. Do you want a coffee?", pt: "Ha! Todo mundo faz isso aqui. Quer um café?" },
        { speaker: 'you', text: "Yes, please! After a ____ night at the casino, I need coffee.", answer: "sleepless", wrong: ["sleeping", "sleepiness", "slippers"], pt: "Sim, por favor! Depois de uma noite em claro no cassino, eu preciso de café." },
        { speaker: 'them', text: "Ha! Welcome to Las Vegas, the city that never sleeps.", pt: "Ha! Bem-vindo a Las Vegas, a cidade que nunca dorme." },
        { speaker: 'you', text: "True! The casinos are open ____, 24 hours a day.", answer: "nonstop", wrong: ["nonsense", "nonstops", "stopped"], pt: "Verdade! Os cassinos funcionam sem parar, 24 horas por dia." },
    ],
  },
})

const dlg3: Sense = dialogue("las-vegas-chapel", "The little wedding chapel", {
  cefr: 'B1',
  summaryPt: "Na capelinha de casamento: um casal que fugiu para casar e um Elvis de mentira",
  topics: ['family', 'feelings'],
  dialogue: {
    scene: "Walking on the Strip, you see a couple in wedding clothes in front of a small chapel. They ask you for help.",
    scenePt: "Andando pela Strip, você vê um casal vestido de noivos na frente de uma capelinha. Eles pedem a sua ajuda.",
    partner: { name: "Jess, the bride", icon: "👰" },
    turns: [
        { speaker: 'them', text: "Excuse me! Can you be our witness? We’re getting married in ten minutes!", pt: "Com licença! Você pode ser a nossa testemunha? Vamos casar em dez minutos!" },
        { speaker: 'you', text: "Me? Sure! Wow. Many couples ____ because a big wedding is too expensive, right?", answer: "elope", wrong: ["elopes", "escape", "envelope"], pt: "Eu? Claro! Uau. Muitos casais fogem para casar porque um casamento grande é caro demais, né?" },
        { speaker: 'them', text: "Yes, and our families don’t know! It’s a secret.", pt: "Sim, e as nossas famílias não sabem! É segredo." },
        { speaker: 'you', text: "Ha! So you are getting married ____ in a small chapel, like in the movies!", answer: "secretly", wrong: ["secret", "secretive", "secrecy"], pt: "Ha! Então vocês vão casar em segredo numa capelinha, como nos filmes!" },
        { speaker: 'them', text: "Exactly! And look who is coming: Elvis!", pt: "Exatamente! E olhe quem está chegando: o Elvis!" },
        { speaker: 'you', text: "Ha! In Las Vegas, many singers ____ Elvis.", answer: "impersonate", accepted: ["imitate"], wrong: ["impersonates", "improvise", "impress"], pt: "Ha! Em Las Vegas, muitos cantores imitam o Elvis." },
        { speaker: 'them', text: "He’s singing “Love Me Tender”! ... OK, you may kiss the bride!", pt: "Ele está cantando “Love Me Tender”! ... Pronto, pode beijar a noiva!" },
        { speaker: 'you', text: "Congratulations! I’m sure the hotel will give the ____ a free bottle of champagne!", answer: "newlyweds", wrong: ["newsweeks", "newlyweeds", "nearly"], pt: "Parabéns! Tenho certeza de que o hotel vai dar uma garrafa de champanhe grátis aos recém-casados!" },
        { speaker: 'them', text: "Ha! Thank you! And remember: don’t tell anyone!", pt: "Ha! Obrigada! E lembre-se: não conte para ninguém!" },
        { speaker: 'you', text: "I promise. What happens in Vegas ____ in Vegas!", answer: "stays", wrong: ["stay", "stayed", "states"], pt: "Prometo. O que acontece em Vegas fica em Vegas!" },
        { speaker: 'them', text: "Ha! Perfect. Our moms will be surprised... next year!", pt: "Ha! Perfeito. As nossas mães vão ter uma surpresa... ano que vem!" },
        { speaker: 'you', text: "Ha! People will say the chapel is ____, but it’s fun!", answer: "tacky", wrong: ["tricky", "tracks", "taco"], pt: "Ha! As pessoas vão dizer que a capela é brega, mas é divertida!" },
    ],
  },
})

export const lasVegasDialogues: Sense[] = [dlg1, dlg2, dlg3]

const boss1: Dialogue = {
  scene: "At night, Vinnie the magician takes you into a big casino to teach you the games.",
  scenePt: "À noite, o mágico Vinnie leva você a um cassino enorme para ensinar os jogos.",
  partner: { name: "Vinnie, o mágico da Strip", icon: "🎩" },
  turns: [
    { speaker: 'them', text: "So, my friend, your first night in Las Vegas! First lesson: there are no clocks here. Why?", pt: "Então, meu amigo, primeira noite em Las Vegas! Primeira lição: aqui não tem relógio. Por quê?" },
    { speaker: 'you', text: "I know! Casinos are ____, so you forget the time.", answer: "windowless", wrong: ["windows", "windowsill", "windless"], pt: "Eu sei! Os cassinos não têm janelas, para você esquecer a hora." },
    { speaker: 'them', text: "Smart! Second lesson: the money. You can’t play with dollars at the tables.", pt: "Esperto! Segunda lição: o dinheiro. Nas mesas não dá para jogar com dólares." },
    { speaker: 'you', text: "Right. I must change my money for ____ at the cashier.", answer: "chips", wrong: ["chops", "cheaps", "ships"], pt: "Certo. Eu tenho que trocar o meu dinheiro por fichas no caixa." },
    { speaker: 'them', text: "Good. Now, this table. The game is 21.", pt: "Ótimo. Agora, esta mesa. O jogo é o 21." },
    { speaker: 'you', text: "Yes! In ____, you want 21 points or close to it.", answer: "blackjack", wrong: ["blackjacks", "backpack", "jackpot"], pt: "Sim! No blackjack, você quer 21 pontos ou chegar perto disso." },
    { speaker: 'them', text: "Exactly. And look at her hands. Fast, right?", pt: "Exatamente. E olhe as mãos dela. Rápidas, né?" },
    { speaker: 'you', text: "Very! The ____ shuffled the cards very fast.", answer: "dealer", wrong: ["dealers", "leader", "dealt"], pt: "Muito! A crupiê embaralhou as cartas muito rápido." },
    { speaker: 'them', text: "Now the wheel. Red or black?", pt: "Agora a roleta. Vermelho ou preto?" },
    { speaker: 'you', text: "Red! I put all my chips on red at the ____ table!", answer: "roulette", wrong: ["roulettes", "route", "rulers"], pt: "Vermelho! Pus todas as minhas fichas no vermelho na mesa de roleta!" },
    { speaker: 'them', text: "And... red! You won! Lucky!", pt: "E... vermelho! Você ganhou! Que sorte!" },
    { speaker: 'you', text: "Yes! I ____ my money at the roulette table!", answer: "doubled", wrong: ["double", "doubles", "dabbled"], pt: "Isso! Dobrei o meu dinheiro na roleta!" },
    { speaker: 'them', text: "Careful now. One more time?", pt: "Cuidado agora. Mais uma vez?" },
    { speaker: 'you', text: "Hmm. The ____ of winning the jackpot are very small, right?", answer: "odds", accepted: ["chances"], wrong: ["adds", "oddly", "orders"], pt: "Hmm. As chances de ganhar a bolada são mínimas, né?" },
    { speaker: 'them', text: "Very small. And remember: the casino always gets the money in the end.", pt: "Mínimas. E lembre-se: no fim, o dinheiro sempre fica com o cassino." },
    { speaker: 'you', text: "I know. Don’t bet too much. The ____ always wins.", answer: "house", wrong: ["home", "horse", "hose"], pt: "Eu sei. Não aposte demais. A banca sempre ganha." },
  ],
}

const boss2: Dialogue = {
  scene: "After his show, Vinnie takes you backstage to meet the artists.",
  scenePt: "Depois do show, o Vinnie leva você aos bastidores para conhecer os artistas.",
  partner: { name: "Vinnie, o mágico da Strip", icon: "🎩" },
  turns: [
    { speaker: 'them', text: "Did you like the show?", pt: "Você gostou do show?" },
    { speaker: 'you', text: "I loved it! My son said: “The ____ made a car disappear on stage!” How did you do it?", answer: "magician", wrong: ["magic", "musician", "magicians"], pt: "Adorei! O meu filho disse: “O mágico fez um carro sumir no palco!” Como você fez isso?" },
    { speaker: 'them', text: "Ha! A magician never tells. It’s not magic, it’s...", pt: "Ha! Mágico nunca conta. Não é mágica, é..." },
    { speaker: 'you', text: "I know: it looks real, but it’s an ____!", answer: "illusion", accepted: ["trick"], wrong: ["allusion", "elusion", "illusions"], pt: "Eu sei: parece real, mas é uma ilusão!" },
    { speaker: 'them', text: "Exactly! Now, meet my friends. These ladies dance in the big show next door.", pt: "Exatamente! Agora, conheça os meus amigos. Estas moças dançam no grande show aqui do lado." },
    { speaker: 'you', text: "Wow, the ____ wear huge hats with feathers!", answer: "showgirls", accepted: ["dancers"], wrong: ["showgirl", "showers", "cowgirls"], pt: "Uau, as dançarinas usam chapéus enormes de plumas!" },
    { speaker: 'them', text: "And these guys fly! Every night, without a net.", pt: "E estes rapazes voam! Toda noite, sem rede." },
    { speaker: 'you', text: "Amazing. The ____ fly high above the water in the show.", answer: "acrobats", wrong: ["acrobat", "aerobics", "acrobatic"], pt: "Incrível. Os acrobatas voam bem alto sobre a água no show." },
    { speaker: 'them', text: "Las Vegas shows are the biggest in the world. Lights, water, fire...", pt: "Os shows de Las Vegas são os maiores do mundo. Luzes, água, fogo..." },
    { speaker: 'you', text: "Yes. The shows in Las Vegas are big and ____.", answer: "extravagant", wrong: ["extravagance", "extravaganza", "extraordinarily"], pt: "Sim. Os shows de Las Vegas são grandes e extravagantes." },
    { speaker: 'them', text: "And the costumes! Like Elvis in the old days.", pt: "E os figurinos! Como o Elvis nos velhos tempos." },
    { speaker: 'you', text: "Ha! Elvis was famous for his ____ white suits.", answer: "flamboyant", accepted: ["flashy"], wrong: ["flamingo", "buoyant", "flamboyance"], pt: "Ha! O Elvis era famoso pelos ternos brancos espalhafatosos." },
    { speaker: 'them', text: "Now, look at the street from this window. What do you see?", pt: "Agora, olhe a rua desta janela. O que você vê?" },
    { speaker: 'you', text: "Lights everywhere! At night, the lights of the Strip ____ like diamonds.", answer: "glitter", accepted: ["sparkle", "shine"], wrong: ["glitters", "litter", "gutter"], pt: "Luzes por todo lado! À noite, as luzes da Strip brilham como diamantes." },
    { speaker: 'them', text: "And the signs with the names of the stars.", pt: "E os letreiros com os nomes das estrelas." },
    { speaker: 'you', text: "I want my name up there! My friend always says: “Your name will be on the ____ one day!”", answer: "marquee", accepted: ["sign"], wrong: ["marquis", "market", "mosque"], pt: "Eu quero o meu nome lá em cima! A minha amiga sempre diz: “Um dia o seu nome vai estar no letreiro!”" },
  ],
}

const boss3: Dialogue = {
  scene: "On your last night, Vinnie plays a friendly game of cards with you in a quiet bar.",
  scenePt: "Na sua última noite, o Vinnie joga uma partida amigável de cartas com você num bar tranquilo.",
  partner: { name: "Vinnie, o mágico da Strip", icon: "🎩" },
  turns: [
    { speaker: 'them', text: "Last night in Vegas! Let’s play a little poker. No money, just for fun.", pt: "Última noite em Vegas! Vamos jogar um pouquinho de pôquer. Sem dinheiro, só por diversão." },
    { speaker: 'you', text: "Great! Can you ____ the cards, please?", answer: "shuffle", accepted: ["mix"], wrong: ["shovel", "shuffles", "scuffle"], pt: "Ótimo! Você pode embaralhar as cartas, por favor?" },
    { speaker: 'them', text: "Of course. Watch my hands... and now you give the cards.", pt: "Claro. Olhe as minhas mãos... e agora você dá as cartas." },
    { speaker: 'you', text: "OK. It’s my turn. I’ll ____ this time.", answer: "deal", wrong: ["dealt", "dial", "doll"], pt: "Tá. É a minha vez. Eu dou as cartas desta vez." },
    { speaker: 'them', text: "Hmm, I have very good cards. Very, very good.", pt: "Hum, estou com cartas muito boas. Muito, muito boas." },
    { speaker: 'you', text: "Ha! I think you are ____: your cards are bad.", answer: "bluffing", wrong: ["blushing", "bluffed", "buffing"], pt: "Ha! Acho que você está blefando: as suas cartas são ruins." },
    { speaker: 'them', text: "Ha! You caught me. You learn fast. Do you know how many people lose everything here?", pt: "Ha! Você me pegou. Aprende rápido. Sabe quantas pessoas perdem tudo aqui?" },
    { speaker: 'you', text: "Yes. Some tourists spend money ____ in Las Vegas.", answer: "recklessly", accepted: ["carelessly"], wrong: ["reckless", "restlessly", "relentlessly"], pt: "Sim. Alguns turistas gastam dinheiro de forma imprudente em Las Vegas." },
    { speaker: 'them', text: "My old friend Sal. He lost his house at the poker table.", pt: "O meu velho amigo Sal. Ele perdeu a casa numa mesa de pôquer." },
    { speaker: 'you', text: "That’s sad. A smart ____ knows when to stop.", answer: "gambler", accepted: ["player"], wrong: ["gamble", "gambles", "grumbler"], pt: "Que triste. Um jogador esperto sabe a hora de parar." },
    { speaker: 'them', text: "True. And the machines are the worst. Ding, ding, ding... all night.", pt: "Verdade. E as máquinas são as piores. Plim, plim, plim... a noite toda." },
    { speaker: 'you', text: "I know. My grandmother plays the ____ machines for hours.", answer: "slot", wrong: ["slit", "slots", "sloth"], pt: "Eu sei. A minha avó joga nas máquinas caça-níqueis por horas." },
    { speaker: 'them', text: "Oh no! Tell her to be careful.", pt: "Ah, não! Diga para ela tomar cuidado." },
    { speaker: 'you', text: "I do! Slot machines are very ____. She plays every day.", answer: "addictive", wrong: ["addicted", "addiction", "additive"], pt: "Eu digo! As máquinas caça-níqueis são muito viciantes. Ela joga todo dia." },
    { speaker: 'them', text: "And you? Did you win or lose this week?", pt: "E você? Ganhou ou perdeu esta semana?" },
    { speaker: 'you', text: "A little of both. My uncle ____ his salary on the slot machines, but not me!", answer: "squandered", accepted: ["wasted"], wrong: ["squander", "wandered", "squared"], pt: "Um pouco de cada. O meu tio torrou o salário nas máquinas caça-níqueis, mas eu não!" },
    { speaker: 'them', text: "Good! Tomorrow you leave. Where to?", pt: "Ótimo! Amanhã você vai embora. Para onde?" },
    { speaker: 'you', text: "California! You only live ____, so we want to see the ocean!", answer: "once", wrong: ["one", "ones", "twice"], pt: "Califórnia! Só se vive uma vez, então queremos ver o mar!" },
    { speaker: 'them', text: "Then go, my friend. But look at the time!", pt: "Então vá, meu amigo. Mas olhe a hora!" },
    { speaker: 'you', text: "Is it 4 a.m.? Sorry, I lost track of ____! Good night, Vinnie!", answer: "time", wrong: ["times", "timer", "tame"], pt: "São 4 da manhã? Desculpe, perdi a noção do tempo! Boa noite, Vinnie!" },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const lasVegasBosses: Dialogue[] = [boss1, boss2, boss3]
