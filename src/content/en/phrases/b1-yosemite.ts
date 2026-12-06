import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Yosemite (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const yosemitePhrases: Sense[] = [
  p("Bear country", "ˈber ˌkʌntri", "ˈbeə ˌkʌntri", {
    definition: "a place where wild bears live, so you must be careful",
    definitionPt: "Lugar onde vivem ursos selvagens, então é preciso tomar cuidado.",
    translationPt: "Terra de ursos",
    example: { text: "Lock your food; this is bear ____.", answer: "country", wrong: ["county", "countries", "century"], pt: "Tranque a comida; aqui é terra de ursos." },
    topics: ['animals', 'places'],
  }),
  p("Leave no trace", "liːv noʊ treɪs", "liːv nəʊ treɪs", {
    definition: "take all your trash with you and leave nature as you found it",
    definitionPt: "Leve todo o seu lixo e deixe a natureza do jeito que encontrou.",
    translationPt: "Não deixe rastros",
    example: { text: "Take your trash with you. Leave no ____.", answer: "trace", wrong: ["track", "race", "traces"], pt: "Leve o seu lixo com você. Não deixe rastros." },
    topics: ['nature'],
  }),
  p("I’m on top of the world", "aɪm ɑːn tɑːp əv ðə wɝːld", "aɪm ɒn tɒp əv ðə wɜːld", {
    definition: "I feel extremely happy",
    definitionPt: "Estou felicíssimo.",
    translationPt: "Estou nas nuvens",
    example: { text: "We reached the summit! I’m on top of the ____!", answer: "world", wrong: ["word", "work", "worlds"], pt: "Chegamos ao cume! Estou nas nuvens!" },
    topics: ['feelings'],
  }),
  p("One step at a time", "wʌn step ət ə taɪm", "wʌn step ət ə taɪm", {
    definition: "do a difficult thing slowly, little by little",
    definitionPt: "Faça uma coisa difícil devagar, aos pouquinhos.",
    translationPt: "Um passo de cada vez",
    example: { text: "The mountain is high, but go one step at a ____.", answer: "time", wrong: ["team", "tame", "times"], pt: "A montanha é alta, mas vá um passo de cada vez." },
    topics: ['feelings', 'actions'],
  }),
  p("No pain, no gain", "noʊ peɪn noʊ ɡeɪn", "nəʊ peɪn nəʊ ɡeɪn", {
    definition: "you must work hard and suffer a little to get good results",
    definitionPt: "É preciso se esforçar e sofrer um pouco para ter bons resultados.",
    translationPt: "Sem esforço, sem recompensa",
    example: { text: "My legs hurt, but no pain, no ____!", answer: "gain", wrong: ["game", "gains", "grain"], pt: "As minhas pernas doem, mas sem esforço não tem recompensa!" },
    topics: ['sports', 'feelings'],
  }),
  p("It’s freezing out here", "ɪts ˈfriːzɪŋ aʊt hɪr", "ɪts ˈfriːzɪŋ aʊt hɪə", {
    definition: "it is extremely cold outside",
    definitionPt: "Está um frio de rachar lá fora.",
    translationPt: "Está congelando aqui fora",
    example: { text: "Close the door! It’s freezing out ____.", answer: "here", wrong: ["hear", "hair", "her"], pt: "Feche a porta! Está congelando aqui fora." },
    topics: ['nature'],
  }),
  p("Stay together", "steɪ təˈɡeðɚ", "steɪ təˈɡeðə", {
    definition: "don’t separate from the group",
    definitionPt: "Não se separe do grupo.",
    translationPt: "Fiquem juntos",
    example: { text: "The forest is big, kids. Stay ____!", answer: "together", wrong: ["altogether", "tighter", "gather"], pt: "A floresta é grande, crianças. Fiquem juntos!" },
    topics: ['family', 'communication'],
  }),
  p("Almost there!", "ˈɔːlmoʊst ðer", "ˈɔːlməʊst ðeə", {
    definition: "we will arrive very soon",
    definitionPt: "Falta pouco para chegar.",
    translationPt: "Falta pouco!",
    example: { text: "Don’t stop now; we’re almost ____!", answer: "there", wrong: ["their", "they’re", "three"], pt: "Não pare agora; falta pouco!" },
    topics: ['transport', 'communication'],
  }),
  p("Rise and shine!", "raɪz ən ʃaɪn", "raɪz ən ʃaɪn", {
    definition: "wake up and get out of bed (said happily in the morning)",
    definitionPt: "Acorde e levante da cama (dito com alegria de manhã).",
    translationPt: "Bom dia, flor do dia! Hora de levantar!",
    example: { text: "It’s six o’clock, kids. Rise and ____!", answer: "shine", wrong: ["shin", "shiny", "sign"], pt: "São seis horas, crianças. Hora de levantar!" },
    topics: ['greetings', 'family'],
  }),
  p("You made it!", "ju meɪd ɪt", "ju meɪd ɪt", {
    definition: "congratulations, you arrived or you did it",
    definitionPt: "Parabéns, você chegou ou conseguiu.",
    translationPt: "Você conseguiu!",
    example: { text: "You reached the top. You ____ it!", answer: "made", wrong: ["make", "maid", "mad"], pt: "Você chegou ao topo. Você conseguiu!" },
    topics: ['feelings', 'communication'],
  }),
]

const dlg1: Sense = dialogue("yosemite-campfire", "Around the campfire", {
  cefr: 'B1',
  summaryPt: "Na fogueira com o vizinho de camping: barraca, toras, marshmallows e uma coruja",
  topics: ['hobbies', 'nature'],
  dialogue: {
    scene: "At night, your neighbor at the campsite invites you to sit by his campfire.",
    scenePt: "À noite, o seu vizinho de camping convida você para sentar perto da fogueira dele.",
    partner: { name: "Tom, the camper next door", icon: "🔥" },
    turns: [
        { speaker: 'them', text: "Hi, neighbors! Did you just arrive?", pt: "Oi, vizinhos! Acabaram de chegar?" },
        { speaker: 'you', text: "Yes! We ____ our tent next to the river before it got dark.", answer: "pitched", wrong: ["pitch", "patched", "pinched"], pt: "Sim! Armamos a barraca do lado do rio antes de escurecer." },
        { speaker: 'them', text: "Good choice. Do you want to join our campfire?", pt: "Boa escolha. Querem vir para a nossa fogueira?" },
        { speaker: 'you', text: "Sure! It’s cold. Put another ____ on the fire, please.", answer: "log", wrong: ["leg", "lock", "logs"], pt: "Claro! Está frio. Ponha mais uma tora no fogo, por favor." },
        { speaker: 'them', text: "Ha! Here, sit on this old tree.", pt: "Ha! Aqui, sente nesta árvore velha." },
        { speaker: 'you', text: "Thanks! This old ____ is so big that we can dance on it!", answer: "stump", wrong: ["stamp", "stumps", "stomp"], pt: "Obrigado! Este toco velho é tão grande que dá para dançar em cima!" },
        { speaker: 'them', text: "And now, the most important thing: dessert!", pt: "E agora, a coisa mais importante: a sobremesa!" },
        { speaker: 'you', text: "Yes! At the campfire, we cook ____ on long sticks.", answer: "marshmallows", wrong: ["marshmallow", "mushrooms", "marshes"], pt: "Isso! Na fogueira, a gente assa marshmallows em palitos compridos." },
        { speaker: 'them', text: "Shh... do you hear that? Hoo, hoo...", pt: "Psiu... está ouvindo? Hu, hu..." },
        { speaker: 'you', text: "It’s an owl! Yesterday we heard an ____ in the trees all night.", answer: "owl", wrong: ["howl", "oil", "owls"], pt: "É uma coruja! Ontem ouvimos uma coruja nas árvores a noite toda." },
        { speaker: 'them', text: "Right. And remember to put your food in the metal box.", pt: "Isso. E lembrem de pôr a comida na caixa de metal." },
        { speaker: 'you', text: "Of course. Lock your food; this is bear ____.", answer: "country", wrong: ["county", "countries", "century"], pt: "Claro. Tranque a comida; aqui é terra de ursos." },
    ],
  },
})

const dlg2: Sense = dialogue("yosemite-meadow", "A walk in the meadow", {
  cefr: 'B1',
  summaryPt: "Passeio na campina com uma guia: flores silvestres, cervos, pica-pau e sequoias",
  topics: ['nature', 'animals'],
  dialogue: {
    scene: "Early in the morning, a nature guide takes a small group for a walk in the valley.",
    scenePt: "De manhã cedo, uma guia leva um grupinho para caminhar no vale.",
    partner: { name: "Lily, the nature guide", icon: "🌼" },
    turns: [
        { speaker: 'them', text: "Good morning! Welcome to the meadow walk.", pt: "Bom dia! Bem-vindos à caminhada da campina." },
        { speaker: 'you', text: "Hi! In spring, the meadow is full of ____, right?", answer: "wildflowers", accepted: ["flowers"], wrong: ["wildflower", "wildfires", "sunflowers"], pt: "Oi! Na primavera, a campina fica cheia de flores silvestres, né?" },
        { speaker: 'them', text: "Yes! Yellow, purple, white... And look over there, near the trees.", pt: "Sim! Amarelas, roxas, brancas... E olhem ali, perto das árvores." },
        { speaker: 'you', text: "Oh! Deer eat grass in the ____ every evening, and in the morning too!", answer: "meadow", accepted: ["field"], wrong: ["meadows", "shadow", "middle"], pt: "Ah! Os cervos comem grama na campina todo fim de tarde, e de manhã também!" },
        { speaker: 'them', text: "Ha! Yes. They aren’t afraid of people here.", pt: "Ha! Sim. Aqui eles não têm medo de gente." },
        { speaker: 'you', text: "Look, two ____ are drinking from the river!", answer: "deer", wrong: ["dear", "deers", "beer"], pt: "Olha, dois cervos estão bebendo água no rio!" },
        { speaker: 'them', text: "Now we go into the forest. Listen... knock, knock!", pt: "Agora vamos entrar na floresta. Escutem... toc, toc!" },
        { speaker: 'you', text: "Knock, knock! A ____ is making a hole in that tree.", answer: "woodpecker", wrong: ["woodpeckers", "woodcutter", "pecker"], pt: "Toc, toc! Um pica-pau está fazendo um buraco naquela árvore." },
        { speaker: 'them', text: "Right! And this giant here is very, very old.", pt: "Isso! E este gigante aqui é muito, muito velho." },
        { speaker: 'you', text: "Wow! This giant ____ is about 3,000 years old?", answer: "sequoia", wrong: ["sequoias", "sequel", "sequence"], pt: "Uau! Esta sequoia-gigante tem uns 3 mil anos?" },
        { speaker: 'them', text: "About that. Touch the bark... careful, it’s sticky.", pt: "Por aí. Toque na casca... cuidado, é grudenta." },
        { speaker: 'you', text: "Oh no! I touched the tree, and now there’s ____ on my hands.", answer: "sap", wrong: ["soap", "sip", "sad"], pt: "Ah, não! Encostei na árvore, e agora tem resina nas minhas mãos." },
    ],
  },
})

const dlg3: Sense = dialogue("yosemite-ranger-station", "At the ranger station", {
  cefr: 'B1',
  summaryPt: "Na sede do parque: a trilha da cachoeira, gelo de manhã e a regra de não deixar rastros",
  topics: ['nature', 'communication'],
  dialogue: {
    scene: "Before a long hike, you stop at the ranger station to ask about the trail.",
    scenePt: "Antes de uma caminhada longa, você para na sede dos guardas para perguntar sobre a trilha.",
    partner: { name: "Diaz, the park ranger", icon: "🏔️" },
    turns: [
        { speaker: 'them', text: "Hi! How can I help you?", pt: "Oi! Como posso ajudar?" },
        { speaker: 'you', text: "We want to go to the top of the waterfall. My friend says the hike to the top of the waterfall was ____.", answer: "exhausting", accepted: ["tiring"], wrong: ["exhausted", "exhaust", "exciting"], pt: "Queremos ir ao topo da cachoeira. O meu amigo diz que a caminhada até o topo da cachoeira foi exaustiva." },
        { speaker: 'them', text: "It is! Seven kilometers, all uphill. Is your family ready?", pt: "É mesmo! Sete quilômetros, tudo subida. A sua família está preparada?" },
        { speaker: 'you', text: "I think so. My son is very ____; he wants to climb everything.", answer: "adventurous", accepted: ["brave"], wrong: ["adventure", "advantageous", "dangerous"], pt: "Acho que sim. O meu filho é muito aventureiro; quer escalar tudo." },
        { speaker: 'them', text: "Ha! Good. But be careful: it’s very cold early in the day.", pt: "Ha! Ótimo. Mas cuidado: fica muito frio de manhã cedo." },
        { speaker: 'you', text: "OK. The trail is ____ in the morning, so we’ll walk carefully.", answer: "icy", accepted: ["slippery"], wrong: ["ice", "spicy", "iced"], pt: "Tá. A trilha fica com gelo de manhã, então vamos andar com cuidado." },
        { speaker: 'them', text: "And take a jacket. Up there, you can see snow all year.", pt: "E levem jaqueta. Lá em cima, dá para ver neve o ano todo." },
        { speaker: 'you', text: "I know. The ____ mountains look beautiful in the sun, but they’re cold!", answer: "snowy", wrong: ["snow", "snowing", "showy"], pt: "Eu sei. As montanhas nevadas ficam lindas no sol, mas são frias!" },
        { speaker: 'them', text: "Last thing: don’t leave any trash on the trail.", pt: "Última coisa: não deixem lixo nenhum na trilha." },
        { speaker: 'you', text: "Of course. Take your trash with you. Leave no ____.", answer: "trace", wrong: ["track", "race", "traces"], pt: "Claro. Leve o seu lixo com você. Não deixe rastros." },
        { speaker: 'them', text: "Perfect. Have a great hike!", pt: "Perfeito. Boa caminhada!" },
        { speaker: 'you', text: "Thanks! The mountain is high, but we’ll go one step at a ____.", answer: "time", wrong: ["team", "tame", "times"], pt: "Obrigado! A montanha é alta, mas vamos um passo de cada vez." },
    ],
  },
})

export const yosemiteDialogues: Sense[] = [dlg1, dlg2, dlg3]

const rita = { name: "Rita, a escaladora do El Capitan", icon: "🧗" }

const boss1: Dialogue = {
  scene: "Rita takes you to the bottom of El Capitan, the most famous rock wall in the world.",
  scenePt: "A Rita leva você até o pé do El Capitan, o paredão de rocha mais famoso do mundo.",
  partner: rita,
  turns: [
    { speaker: 'them', text: "Welcome to El Capitan! Look up: almost 1,000 meters of rock.", pt: "Bem-vindo ao El Capitan! Olhe para cima: quase mil metros de rocha." },
    { speaker: 'you', text: "Wow! The walls of the valley are made of ____.", answer: "granite", wrong: ["granted", "granny", "garnet"], pt: "Uau! Os paredões do vale são de granito." },
    { speaker: 'them', text: "Yes, hard and beautiful. People come from everywhere to climb it.", pt: "Sim, duro e lindo. Vem gente de todo lugar para escalar." },
    { speaker: 'you', text: "I know. ____ from all over the world come to Yosemite.", answer: "Climbers", accepted: ["climbers"], wrong: ["Climber", "Clippers", "Climates"], pt: "Eu sei. Escaladores do mundo inteiro vêm a Yosemite." },
    { speaker: 'them', text: "The first team took 47 days. Do you know the year?", pt: "A primeira equipe levou 47 dias. Você sabe o ano?" },
    { speaker: 'you', text: "Yes. In 1958, a team ____ El Capitan for the first time.", answer: "scaled", accepted: ["climbed"], wrong: ["scale", "sailed", "sealed"], pt: "Sei. Em 1958, uma equipe escalou o El Capitan pela primeira vez." },
    { speaker: 'them', text: "Take my binoculars. What can you see?", pt: "Pegue o meu binóculo. O que você vê?" },
    { speaker: 'you', text: "Look! A climber is ____ from a rope high on the wall.", answer: "dangling", accepted: ["hanging"], wrong: ["dangle", "dancing", "tangling"], pt: "Olha! Um escalador está pendurado numa corda lá no alto do paredão." },
    { speaker: 'them', text: "He’s resting. How do climbers get their food and water up there?", pt: "Ele está descansando. Como os escaladores levam comida e água lá para cima?" },
    { speaker: 'you', text: "Climbers ____ their bags up the wall with a rope.", answer: "hoist", accepted: ["lift", "pull"], wrong: ["host", "hoists", "hoisted"], pt: "Os escaladores içam as mochilas pelo paredão com uma corda." },
    { speaker: 'them', text: "Right. Now your turn, on this small rock. Use your fingers!", pt: "Isso. Agora é a sua vez, nesta pedra pequena. Use os dedos!" },
    { speaker: 'you', text: "OK! Climbers ____ tiny holes in the rock with their fingers. Like this?", answer: "grip", accepted: ["hold", "grab"], wrong: ["grips", "grape", "trip"], pt: "Tá! Os escaladores agarram buraquinhos na rocha com os dedos. Assim?" },
    { speaker: 'them', text: "Perfect! Now, look up there, on the big rock.", pt: "Perfeito! Agora, olhe lá em cima, na pedra grande." },
    { speaker: 'you', text: "Look ____! There’s an eagle on the rock.", answer: "upward", accepted: ["up"], wrong: ["onward", "awkward", "outward"], pt: "Olhe para cima! Tem uma águia na rocha." },
    { speaker: 'them', text: "Beautiful. Don’t panic, but you’re three meters high now!", pt: "Linda. Não entre em pânico, mas você já está a três metros de altura!" },
    { speaker: 'you', text: "I know, I know! Don’t look ____ when you climb!", answer: "downward", accepted: ["down"], wrong: ["download", "awkward", "toward"], pt: "Eu sei, eu sei! Não olhe para baixo quando estiver escalando!" },
    { speaker: 'them', text: "Ha! Now move to the right, without going up.", pt: "Ha! Agora vá para a direita, sem subir." },
    { speaker: 'you', text: "Like a crab! Crabs always walk ____.", answer: "sideways", wrong: ["sidewalk", "sides", "always"], pt: "Igual a um caranguejo! Os caranguejos andam de lado." },
    { speaker: 'them', text: "Ha! Good. Now come down with the rope.", pt: "Ha! Muito bem. Agora desça com a corda." },
    { speaker: 'you', text: "(Later) Done! After the climb, we ____ down the rock with a long rope.", answer: "rappelled", wrong: ["rappel", "repelled", "rapped"], pt: "(Mais tarde) Pronto! Depois da escalada, descemos a rocha de rapel com uma corda comprida." },
    { speaker: 'them', text: "You did it! How do you feel?", pt: "Você conseguiu! Como você se sente?" },
    { speaker: 'you', text: "Amazing! We reached the summit! I’m on top of the ____!", answer: "world", wrong: ["word", "work", "worlds"], pt: "Incrível! Chegamos ao cume! Estou nas nuvens!" },
  ],
}

const boss2: Dialogue = {
  scene: "Rita is also a volunteer in the park. She teaches you the rules about the animals.",
  scenePt: "A Rita também é voluntária no parque. Ela ensina a você as regras sobre os bichos.",
  partner: rita,
  turns: [
    { speaker: 'them', text: "Rule number one in Yosemite: bears. What do you know about them?", pt: "Regra número um em Yosemite: ursos. O que você sabe sobre eles?" },
    { speaker: 'you', text: "____ can smell food from very far away.", answer: "Bears", accepted: ["bears"], wrong: ["Beers", "Bear", "Beards"], pt: "Os ursos sentem o cheiro de comida de muito longe." },
    { speaker: 'them', text: "Right. And what do they do at night?", pt: "Isso. E o que eles fazem à noite?" },
    { speaker: 'you', text: "At night, bears ____ for food near the campsites.", answer: "forage", accepted: ["search", "look"], wrong: ["forge", "foraged", "storage"], pt: "À noite, os ursos procuram comida perto dos campings." },
    { speaker: 'them', text: "And in winter?", pt: "E no inverno?" },
    { speaker: 'you', text: "Bears ____ in caves during the coldest months.", answer: "hibernate", accepted: ["sleep"], wrong: ["hibernation", "hesitate", "hibernates"], pt: "Os ursos hibernam em cavernas nos meses mais frios." },
    { speaker: 'them', text: "Good. Last week, another animal visited my car at night...", pt: "Ótimo. Semana passada, outro bicho visitou o meu carro à noite..." },
    { speaker: 'you', text: "Ha! A ____ opened our cooler and ate all the bread, too!", answer: "raccoon", wrong: ["raccoons", "cocoon", "raccoon’s"], pt: "Ha! Um guaxinim abriu o nosso isopor e comeu todo o pão também!" },
    { speaker: 'them', text: "Ha! They’re clever. And the little ones with stripes?", pt: "Ha! Eles são espertos. E os pequenininhos com listras?" },
    { speaker: 'you', text: "Oh, those! A ____ stole a cookie from my plate!", answer: "chipmunk", accepted: ["squirrel"], wrong: ["chipmunks", "chimpanzee", "monk"], pt: "Ah, esses! Uma tâmia roubou um biscoito do meu prato!" },
    { speaker: 'them', text: "Ha! And the big cat of the mountains?", pt: "Ha! E o gato grande das montanhas?" },
    { speaker: 'you', text: "____ are shy; people almost never see them.", answer: "Cougars", accepted: ["cougars"], wrong: ["Cougar", "Jaguars", "Cowards"], pt: "Os pumas são tímidos; as pessoas quase nunca os veem." },
    { speaker: 'them', text: "Right. But what do you do if you see one?", pt: "Isso. Mas o que você faz se vir um?" },
    { speaker: 'you', text: "If you see a ____, look big and don’t run.", answer: "cougar", accepted: ["puma"], wrong: ["cougars", "cigar", "sugar"], pt: "Se você vir um puma, faça-se de grande e não corra." },
    { speaker: 'them', text: "Perfect. And why can’t we make a campfire today?", pt: "Perfeito. E por que não podemos fazer fogueira hoje?" },
    { speaker: 'you', text: "Because the park ____ fires when the forest is dry.", answer: "bans", accepted: ["forbids"], wrong: ["ban", "bands", "burns"], pt: "Porque o parque proíbe fogueiras quando a floresta está seca." },
    { speaker: 'them', text: "Right. We must protect this place for our grandchildren.", pt: "Isso. Temos que proteger este lugar para os nossos netos." },
    { speaker: 'you', text: "I agree. National parks ____ nature for the future.", answer: "conserve", accepted: ["protect", "preserve"], wrong: ["converse", "conserves", "concern"], pt: "Concordo. Os parques nacionais conservam a natureza para o futuro." },
    { speaker: 'them', text: "And the last rule, the easiest one?", pt: "E a última regra, a mais fácil?" },
    { speaker: 'you', text: "Take your trash with you. Leave no ____.", answer: "trace", wrong: ["track", "race", "traces"], pt: "Leve o seu lixo com você. Não deixe rastros." },
  ],
}

const boss3: Dialogue = {
  scene: "In winter, Rita invites you to her cabin in the snowy mountains.",
  scenePt: "No inverno, a Rita convida você para a cabana dela nas montanhas nevadas.",
  partner: rita,
  turns: [
    { speaker: 'them', text: "Welcome to winter in Yosemite! It snowed a lot last night.", pt: "Bem-vindo ao inverno de Yosemite! Nevou muito ontem à noite." },
    { speaker: 'you', text: "Yes! Last night’s ____ closed all the mountain roads.", answer: "snowfall", accepted: ["snow"], wrong: ["snowflake", "nightfall", "snowballs"], pt: "Sim! A nevada de ontem à noite fechou todas as estradas da montanha." },
    { speaker: 'them', text: "And more is coming. Did you hear the news?", pt: "E vem mais. Você ouviu o noticiário?" },
    { speaker: 'you', text: "Oh no. The radio says a ____ will hit the mountains tonight.", answer: "blizzard", accepted: ["snowstorm"], wrong: ["lizard", "wizard", "blizzards"], pt: "Ah, não. O rádio diz que uma nevasca vai atingir as montanhas hoje à noite." },
    { speaker: 'them', text: "So no hiking on the high trails tomorrow. Do you know why?", pt: "Então nada de trilhas altas amanhã. Você sabe por quê?" },
    { speaker: 'you', text: "Yes. After a big snowfall, there is a danger of ____.", answer: "avalanches", accepted: ["avalanche"], wrong: ["avenues", "advantages", "balances"], pt: "Sei. Depois de uma nevasca forte, tem perigo de avalanche." },
    { speaker: 'them', text: "Right. And where are your gloves?", pt: "Isso. E cadê as suas luvas?" },
    { speaker: 'you', text: "Here! Wear gloves, or you can get ____ on your fingers.", answer: "frostbite", wrong: ["frost", "snowbite", "frostbitten"], pt: "Aqui! Use luvas, senão você pode ter queimadura de frio nos dedos." },
    { speaker: 'them', text: "Good. Look at my cabin. Beautiful, no?", pt: "Ótimo. Olhe a minha cabana. Linda, né?" },
    { speaker: 'you', text: "Very! Long ____ hang from the roof of the cabin.", answer: "icicles", wrong: ["icicle", "bicycles", "icebergs"], pt: "Muito! Pingentes de gelo compridos pendem do telhado da cabana." },
    { speaker: 'them', text: "And did you see the grass this morning?", pt: "E você viu a grama hoje de manhã?" },
    { speaker: 'you', text: "Yes! It was a ____ morning, and the grass was white.", answer: "frosty", accepted: ["cold"], wrong: ["frost", "frothy", "frosted"], pt: "Vi! Era uma manhã de geada, e a grama estava branca." },
    { speaker: 'them', text: "In spring, all this snow turns into water.", pt: "Na primavera, toda esta neve vira água." },
    { speaker: 'you', text: "I know. When the snow ____ in spring, the waterfalls get bigger.", answer: "thaws", accepted: ["melts"], wrong: ["thaw", "throws", "those"], pt: "Eu sei. Quando a neve derrete na primavera, as cachoeiras ficam maiores." },
    { speaker: 'them', text: "And then they’re so loud! You can hear them from the road.", pt: "E aí elas ficam tão barulhentas! Dá para ouvir da estrada." },
    { speaker: 'you', text: "Yes. In spring, the waterfall ____ down the granite wall.", answer: "thunders", accepted: ["roars", "crashes"], wrong: ["thunder", "wonders", "thundered"], pt: "Sim. Na primavera, a cachoeira despenca com estrondo pelo paredão de granito." },
    { speaker: 'them', text: "Do you know how this valley was made?", pt: "Você sabe como este vale se formou?" },
    { speaker: 'you', text: "Yes. Yosemite Valley is a ____ valley, cut by ice.", answer: "glacial", wrong: ["glacier", "racial", "glossy"], pt: "Sei. O vale de Yosemite é um vale glacial, cortado pelo gelo." },
    { speaker: 'them', text: "Ha! You know everything now. Do you want to go outside and play in the snow?", pt: "Ha! Agora você sabe tudo. Quer ir lá fora brincar na neve?" },
    { speaker: 'you', text: "Not yet! First, a hot chocolate. It’s freezing out ____!", answer: "here", wrong: ["hear", "hair", "her"], pt: "Ainda não! Primeiro, um chocolate quente. Está congelando aqui fora!" },
  ],
}

export const yosemiteBosses: Dialogue[] = [boss1, boss2, boss3]
