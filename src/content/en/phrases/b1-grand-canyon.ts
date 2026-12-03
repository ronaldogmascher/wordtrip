import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Grand Canyon (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const grandCanyonPhrases: Sense[] = [
  p("Stay on the trail", "steɪ ɑːn ðə treɪl", "steɪ ɒn ðə treɪl", {
    definition: "don’t walk off the path, because it is dangerous",
    definitionPt: "Não saia do caminho marcado, porque é perigoso.",
    translationPt: "Não saia da trilha",
    example: { text: "Please stay on the ____. The edge is dangerous.", answer: "trail", wrong: ["trial", "trails", "tail"], pt: "Por favor, não saia da trilha. A beirada é perigosa." },
    topics: ['nature', 'sports'],
  }),
  p("Not much farther", "nɑːt mʌtʃ ˈfɑːrðɚ", "nɒt mʌtʃ ˈfɑːðə", {
    definition: "we are almost at the place we are going to",
    definitionPt: "Vocês estão quase chegando.",
    translationPt: "Falta pouco",
    example: { text: "Don’t stop now. The river is not much ____.", answer: "farther", wrong: ["father", "faster", "farthest"], pt: "Não pare agora. Falta pouco para o rio." },
    topics: ['actions', 'communication'],
  }),
  p("I’m out of breath", "aɪm aʊt əv breθ", "aɪm aʊt əv breθ", {
    definition: "I am breathing fast and hard because I ran or climbed",
    definitionPt: "Você subiu muito e está ofegante.",
    translationPt: "Estou sem fôlego",
    example: { text: "Wait, please. I’m out of ____!", answer: "breath", wrong: ["breathe", "breaths", "bread"], pt: "Espere, por favor. Estou sem fôlego!" },
    topics: ['health', 'sports'],
  }),
  p("I’ve never seen anything like it", "aɪv ˈnevɚ siːn ˈeniθɪŋ laɪk ɪt", "aɪv ˈnevə siːn ˈeniθɪŋ laɪk ɪt", {
    definition: "what you say when something is new and amazing to you",
    definitionPt: "Você está diante de algo incrível e diferente de tudo.",
    translationPt: "Nunca vi nada igual",
    example: { text: "This canyon is amazing. I’ve never seen anything like ____!", answer: "it", wrong: ["its", "eat", "in"], pt: "Este cânion é incrível. Nunca vi nada igual!" },
    topics: ['communication', 'feelings'],
  }),
  p("Stay hydrated", "steɪ ˈhaɪdreɪtɪd", "steɪ haɪˈdreɪtɪd", {
    definition: "drink water often so your body has enough",
    definitionPt: "Beba água sempre para o corpo não secar.",
    translationPt: "Mantenha-se hidratado",
    example: { text: "Drink water every hour and stay ____.", answer: "hydrated", wrong: ["hydrate", "hydration", "watered"], pt: "Beba água toda hora e mantenha-se hidratado." },
    topics: ['health'],
  }),
  p("Just in case", "dʒʌst ɪn keɪs", "dʒʌst ɪn keɪs", {
    definition: "because something bad could happen, so it is good to be ready",
    definitionPt: "Você se prepara porque algo pode dar errado.",
    translationPt: "Só por precaução",
    example: { text: "Take an extra bottle of water, just in ____.", answer: "case", wrong: ["cases", "cause", "chase"], pt: "Leve uma garrafa de água extra, só por precaução." },
    topics: ['health', 'communication'],
  }),
  p("Keep going!", "kiːp ˈɡoʊɪŋ", "kiːp ˈɡəʊɪŋ", {
    definition: "don’t stop, continue",
    definitionPt: "Não pare, continue!",
    translationPt: "Continue!",
    example: { text: "You’re almost at the top. Keep ____!", answer: "going", wrong: ["go", "went", "gone"], pt: "Você está quase no topo. Continue!" },
    topics: ['sports', 'communication'],
  }),
  p("I can’t feel my legs", "aɪ kænt fiːl maɪ leɡz", "aɪ kɑːnt fiːl maɪ leɡz", {
    definition: "a funny way to say that you walked so much that you are very tired",
    definitionPt: "Um jeito engraçado de dizer que as pernas estão muito cansadas.",
    translationPt: "Não sinto mais as minhas pernas",
    example: { text: "Three hours uphill! I can’t feel my ____.", answer: "legs", wrong: ["legged", "lags", "logs"], pt: "Três horas morro acima! Não sinto mais as minhas pernas." },
    topics: ['health', 'sports'],
  }),
  p("It’s a long way down", "ɪts ə lɔːŋ weɪ daʊn", "ɪts ə lɒŋ weɪ daʊn", {
    definition: "it is very high here and the bottom is far",
    definitionPt: "Você está no alto e o chão está bem longe.",
    translationPt: "É muito alto",
    example: { text: "Don’t look over the edge. It’s a long way ____.", answer: "down", wrong: ["up", "low", "under"], pt: "Não olhe pela beirada. É muito alto." },
    topics: ['nature', 'descriptions'],
  }),
  p("Let’s call it a day", "lets kɑːl ɪt ə deɪ", "lets kɔːl ɪt ə deɪ", {
    definition: "let’s stop working or walking now and rest",
    definitionPt: "Vamos parar por hoje e descansar.",
    translationPt: "Vamos encerrar por hoje",
    example: { text: "It’s getting dark. Let’s call it a ____.", answer: "day", wrong: ["days", "date", "dawn"], pt: "Está escurecendo. Vamos encerrar por hoje." },
    topics: ['time', 'communication'],
  }),
]

const dlg1: Sense = dialogue("grand-canyon-visitor", "At the visitor center", {
  cefr: 'B1',
  summaryPt: "No centro de visitantes: a licença, o cantil e o perigo do calor",
  topics: ['places', 'health'],
  dialogue: {
    scene: "You arrive at the Grand Canyon visitor center. A ranger is at the desk.",
    scenePt: "Você chega ao centro de visitantes do Grand Canyon. Uma guarda-parque está no balcão.",
    partner: { name: "Ranger Kim", icon: "🏕️" },
    turns: [
        { speaker: 'them', text: "Hi there! Welcome to the Grand Canyon. How can I help?", pt: "Olá! Bem-vindo ao Grand Canyon. Como posso ajudar?" },
        { speaker: 'you', text: "We want to sleep at the bottom. Do we need a ____ to camp at the bottom of the canyon?", answer: "permit", wrong: ["permits", "permission", "promise"], pt: "Queremos dormir lá no fundo. Precisamos de uma licença para acampar no fundo do cânion?" },
        { speaker: 'them', text: "Yes, you do. I have one left for tomorrow. Where do you start?", pt: "Sim, precisam. Tenho uma sobrando para amanhã. Por onde vocês começam?" },
        { speaker: 'you', text: "At Bright Angel. Does the bus stop right at the ____?", answer: "trailhead", wrong: ["trailheads", "headlight", "trail head of"], pt: "No Bright Angel. O ônibus para bem no início da trilha?" },
        { speaker: 'them', text: "Yes, at 6 a.m. And how much water do you have?", pt: "Sim, às 6 da manhã. E quanta água vocês têm?" },
        { speaker: 'you', text: "One bottle each. My guidebook says: “Fill your ____ before you start the hike.”", answer: "canteen", accepted: ["bottle"], wrong: ["canteens", "cantina", "kitchen"], pt: "Uma garrafa cada. O meu guia diz: “Encha o seu cantil antes de começar a trilha.”" },
        { speaker: 'them', text: "Take two liters each, at least. In summer it’s over 40 degrees down there.", pt: "Levem pelo menos dois litros cada. No verão passa de 40 graus lá embaixo." },
        { speaker: 'you', text: "Wow. So drink a lot of water, or you might get ____?", answer: "heatstroke", wrong: ["heartstroke", "heatwave", "heat strokes of"], pt: "Nossa. Então é beber bastante água, ou a gente pode ter insolação?" },
        { speaker: 'them', text: "Exactly. And never hike in the middle of the day.", pt: "Exatamente. E nunca façam trilha no meio do dia." },
        { speaker: 'you', text: "OK. And is it hard? I heard the trail goes down the wall in many ____.", answer: "switchbacks", accepted: ["turns"], wrong: ["switchback", "switches", "feedbacks"], pt: "Tá. E é difícil? Ouvi dizer que a trilha desce a parede em muitas curvas em zigue-zague." },
        { speaker: 'them', text: "Yes, about thirty. Go slowly and enjoy the view.", pt: "Sim, umas trinta. Vão devagar e aproveitem a vista." },
        { speaker: 'you', text: "Thank you! We will take an extra bottle of water, just in ____.", answer: "case", wrong: ["cases", "cause", "chase"], pt: "Obrigado! Vamos levar uma garrafa de água extra, só por precaução." },
    ],
  },
})

const dlg2: Sense = dialogue("grand-canyon-mule", "The mule ride", {
  cefr: 'B1',
  summaryPt: "O passeio de mula: descendo o cânion devagar e com cuidado",
  topics: ['animals', 'transport'],
  dialogue: {
    scene: "Early in the morning, you meet a cowboy and a line of mules at the top of the trail.",
    scenePt: "De manhã cedinho, você encontra um caubói e uma fila de mulas no alto da trilha.",
    partner: { name: "Cowboy Ray", icon: "🤠" },
    turns: [
        { speaker: 'them', text: "Good morning! Ready for the ride? This is Daisy, your mule.", pt: "Bom dia! Pronto para o passeio? Esta é a Daisy, a sua mula." },
        { speaker: 'you', text: "Hi, Daisy! So we ride a ____ down to the bottom of the canyon?", answer: "mule", wrong: ["mules", "mole", "mile"], pt: "Oi, Daisy! Então a gente desce até o fundo do cânion de mula?" },
        { speaker: 'them', text: "That’s right. Five hours down. Are you scared?", pt: "Isso mesmo. Cinco horas de descida. Está com medo?" },
        { speaker: 'you', text: "A little. But I read that these mules are small but very ____.", answer: "sturdy", accepted: ["strong"], wrong: ["study", "steady", "sturdily"], pt: "Um pouco. Mas li que estas mulas são pequenas mas muito robustas." },
        { speaker: 'them', text: "Very! Daisy has done this trail a thousand times.", pt: "Muito! A Daisy já fez esta trilha mil vezes." },
        { speaker: 'you', text: "Great. Tomorrow we will ____ to the river at the bottom, right?", answer: "descend", accepted: ["go down"], wrong: ["descent", "descends", "decide"], pt: "Ótimo. Amanhã vamos descer até o rio lá embaixo, né?" },
        { speaker: 'them', text: "No, today! Hold on, and don’t look over the edge.", pt: "Não, hoje! Segurem firme e não olhem pela beirada." },
        { speaker: 'you', text: "I’m trying! It’s a long way ____!", answer: "down", wrong: ["up", "low", "under"], pt: "Estou tentando! É muito alto!" },
        { speaker: 'them', text: "Ha! Daisy goes slowly. She’s very careful.", pt: "Ha! A Daisy vai devagar. Ela é muito cuidadosa." },
        { speaker: 'you', text: "Yes, the mule is moving ____ down the trail.", answer: "cautiously", accepted: ["carefully", "slowly"], wrong: ["cautious", "caution", "curiously"], pt: "Sim, a mula está descendo a trilha com cautela." },
        { speaker: 'them', text: "We stop at the rest house in an hour, for lunch.", pt: "Paramos na casa de descanso daqui a uma hora, para almoçar." },
        { speaker: 'you', text: "Good. The rest house is ____ down the trail, right?", answer: "halfway", accepted: ["midway"], wrong: ["half", "highway", "halfways"], pt: "Ótimo. A casa de descanso fica no meio da trilha, né?" },
        { speaker: 'them', text: "Right. And look, the river is down there. You can see the rapids!", pt: "Isso. E olhe, o rio está lá embaixo. Dá para ver as corredeiras!" },
        { speaker: 'you', text: "Wow! The river flows fast through the narrow ____.", answer: "gorge", accepted: ["canyon"], wrong: ["gorges", "gorgeous", "George"], pt: "Uau! O rio corre rápido pelo desfiladeiro estreito." },
    ],
  },
})

const dlg3: Sense = dialogue("grand-canyon-raft", "Rafting on the Colorado", {
  cefr: 'B1',
  summaryPt: "Rafting no rio Colorado: pedregulhos, ecos e um condor no céu",
  topics: ['sports', 'nature'],
  dialogue: {
    scene: "You are on a rubber raft on the Colorado River with a guide and five other tourists.",
    scenePt: "Você está num bote no rio Colorado com uma guia e mais cinco turistas.",
    partner: { name: "Guide Sam", icon: "🚣" },
    turns: [
        { speaker: 'them', text: "Paddles up, everyone! Welcome to the Colorado River!", pt: "Remos para cima, pessoal! Bem-vindos ao rio Colorado!" },
        { speaker: 'you', text: "This is my dream! I always wanted to ____ down the Colorado River.", answer: "raft", wrong: ["rafts", "rift", "craft"], pt: "É o meu sonho! Eu sempre quis descer o rio Colorado de bote." },
        { speaker: 'them', text: "Ha! Get ready. There are rapids ahead. Look at the rocks!", pt: "Ha! Preparem-se. Tem corredeiras à frente. Olhem as pedras!" },
        { speaker: 'you', text: "Yes! The river is full of ____ here, so be careful!", answer: "boulders", accepted: ["rocks"], wrong: ["boulder", "builders", "bowlers"], pt: "Sim! O rio está cheio de pedregulhos aqui, então cuidado!" },
        { speaker: 'them', text: "Paddle left! Left! ... Great job! Now shout, everyone!", pt: "Remem para a esquerda! Esquerda! ... Muito bem! Agora gritem, todo mundo!" },
        { speaker: 'you', text: "Hellooo! Did you hear that? Our voices ____ in the canyon!", answer: "echoed", wrong: ["echoes", "echoing", "etched"], pt: "Alôôô! Ouviu isso? As nossas vozes ecoaram no cânion!" },
        { speaker: 'them', text: "And look up! What’s that big bird?", pt: "E olhem para cima! Que pássaro grande é aquele?" },
        { speaker: 'you', text: "It’s a condor! Look up! A condor is ____ over the rim.", answer: "soaring", accepted: ["flying"], wrong: ["soared", "sawing", "sorting"], pt: "É um condor! Olhem para cima! Um condor está planando sobre a borda." },
        { speaker: 'them', text: "You’re lucky. There are only about a hundred here. Look at the walls, too.", pt: "Vocês têm sorte. Só existem uns cem por aqui. Olhem as paredes também." },
        { speaker: 'you', text: "Amazing. Each ____ of rock in the canyon has a different color.", answer: "layer", wrong: ["layers", "lawyer", "player"], pt: "Incrível. Cada camada de rocha do cânion tem uma cor diferente." },
        { speaker: 'them', text: "Two billion years of history! And the water is brown today, see?", pt: "Dois bilhões de anos de história! E a água está marrom hoje, viram?" },
        { speaker: 'you', text: "I see. The water is brown because it’s carrying ____.", answer: "sediment", accepted: ["mud"], wrong: ["sentiment", "segment", "settlement"], pt: "Estou vendo. A água está marrom porque está carregando sedimento." },
    ],
  },
})

export const grandCanyonDialogues: Sense[] = [dlg1, dlg2, dlg3]

const boss1: Dialogue = {
  scene: "At sunrise, Ranger Nina meets you on the South Rim for a walk about the rocks.",
  scenePt: "Ao nascer do sol, a guarda-parque Nina encontra você na borda sul para um passeio sobre as rochas.",
  partner: { name: "Nina, a guarda-parque do cânion", icon: "🥾" },
  turns: [
    { speaker: 'them', text: "Good morning! You came early. Isn’t it beautiful?", pt: "Bom dia! Você veio cedo. Não é lindo?" },
    { speaker: 'you', text: "It’s incredible! The canyon looks ____ at sunrise.", answer: "majestic", accepted: ["beautiful"], wrong: ["magnetic", "majesty", "majestically"], pt: "É incrível! O cânion fica majestoso ao nascer do sol." },
    { speaker: 'them', text: "Do you know how old the life in these rocks is?", pt: "Você sabe quantos anos tem a vida nestas rochas?" },
    { speaker: 'you', text: "Very old! Some ____ here are 500 million years old.", answer: "fossils", wrong: ["fossil", "facials", "faucets"], pt: "Muito antiga! Alguns fósseis aqui têm 500 milhões de anos." },
    { speaker: 'them', text: "Right! And the rocks at the bottom are almost two billion years old. How did the river make all this?", pt: "Isso! E as rochas lá no fundo têm quase dois bilhões de anos. Como o rio fez tudo isto?" },
    { speaker: 'you', text: "The river ____ the canyon over millions of years.", answer: "eroded", accepted: ["cut"], wrong: ["erupted", "eroding", "erosion"], pt: "O rio erodiu o cânion ao longo de milhões de anos." },
    { speaker: 'them', text: "Yes! Water, and also wind and ice. Geologists have a word for that.", pt: "Isso! Água, e também vento e gelo. Os geólogos têm uma palavra para isso." },
    { speaker: 'you', text: "I know. Millions of years of ____ made the canyon.", answer: "erosion", wrong: ["erasing", "explosion", "erosions"], pt: "Eu sei. Milhões de anos de erosão formaram o cânion." },
    { speaker: 'them', text: "Exactly. And look at the colors of the walls. Red, white, brown...", pt: "Exatamente. E olhe as cores das paredes. Vermelho, branco, marrom..." },
    { speaker: 'you', text: "Yes! The ____ rocks look like a giant cake.", answer: "layered", wrong: ["layer", "layers", "played"], pt: "Sim! As rochas em camadas parecem um bolo gigante." },
    { speaker: 'them', text: "Ha! A geologist’s cake. Each layer was once sand, mud or a sea.", pt: "Ha! Um bolo de geólogo. Cada camada já foi areia, lama ou mar." },
    { speaker: 'you', text: "And today the river carries a lot of red ____, too.", answer: "sediment", accepted: ["mud"], wrong: ["sentiment", "segment", "settlement"], pt: "E hoje o rio carrega muito sedimento vermelho também." },
    { speaker: 'them', text: "Right. And look at the edge here. It’s not very strong.", pt: "Isso. E olhe a beirada aqui. Ela não é muito firme." },
    { speaker: 'you', text: "I see. This old rock ____ when you touch it.", answer: "crumbles", accepted: ["breaks"], wrong: ["crumble", "crumbs", "grumbles"], pt: "Estou vendo. Esta rocha velha se esfarela quando você toca nela." },
    { speaker: 'them', text: "So stay behind the fence, OK?", pt: "Então fique atrás da cerca, tá?" },
    { speaker: 'you', text: "Of course. Don’t walk too close to the ____!", answer: "rim", accepted: ["edge"], wrong: ["rims", "ram", "room"], pt: "Claro. Não ande perto demais da borda!" },
    { speaker: 'them', text: "Good. Did you come here yesterday, too?", pt: "Ótimo. Você veio aqui ontem também?" },
    { speaker: 'you', text: "Yes. Yesterday we ____ at the canyon for an hour without a word.", answer: "gazed", accepted: ["stared"], wrong: ["grazed", "gazes", "glazed"], pt: "Sim. Ontem a gente contemplou o cânion por uma hora sem dizer nada." },
  ],
}

const boss2: Dialogue = {
  scene: "At noon, on the trail into the canyon, Nina stops you at a rest house.",
  scenePt: "Ao meio-dia, na trilha que desce o cânion, a Nina para você numa casa de descanso.",
  partner: { name: "Nina, a guarda-parque do cânion", icon: "🥾" },
  turns: [
    { speaker: 'them', text: "Hey! Stop for a minute, please. How are you feeling?", pt: "Ei! Pare um minuto, por favor. Como você está se sentindo?" },
    { speaker: 'you', text: "Better now. But after four hours in the sun, I was ____.", answer: "dehydrated", accepted: ["thirsty"], wrong: ["dedicated", "dehydrate", "hydrate"], pt: "Melhor agora. Mas depois de quatro horas no sol, eu estava desidratado." },
    { speaker: 'them', text: "That’s dangerous. Here, fill your bottle at the tap. Where are you going?", pt: "Isso é perigoso. Aqui, encha a sua garrafa na torneira. Para onde você vai?" },
    { speaker: 'you', text: "To the river, and then back up. Last year we ____ for three days through the canyon, too.", answer: "trekked", accepted: ["hiked", "walked"], wrong: ["tricked", "trek", "trucked"], pt: "Para o rio, e depois de volta. No ano passado a gente caminhou três dias pelo cânion também." },
    { speaker: 'them', text: "Then you know: going down is easy, coming back is hard.", pt: "Então você sabe: descer é fácil, voltar é difícil." },
    { speaker: 'you', text: "Yes. Walking ____ is hard on your knees, but...", answer: "downhill", wrong: ["download", "downtown", "downhills"], pt: "Sim. Andar morro abaixo cansa os joelhos, mas..." },
    { speaker: 'them', text: "...but walking up is hard on everything! Ha!", pt: "...mas subir cansa tudo! Ha!" },
    { speaker: 'you', text: "Ha! True. The way back is all ____.", answer: "uphill", wrong: ["upward", "uphills", "upheld"], pt: "Ha! Verdade. A volta é toda morro acima." },
    { speaker: 'them', text: "So start early tomorrow, before the sun. And watch your feet. The trail has loose rocks.", pt: "Então comece cedo amanhã, antes do sol. E cuidado com os pés. A trilha tem pedras soltas." },
    { speaker: 'you', text: "I know. I ____ on a rock and almost fell this morning!", answer: "stumbled", accepted: ["tripped"], wrong: ["stumble", "stumbles", "stabled"], pt: "Eu sei. Tropecei numa pedra e quase caí hoje de manhã!" },
    { speaker: 'them', text: "Watch your step! And be careful where you put your hands, too.", pt: "Cuidado onde pisa! E cuidado onde põe as mãos também." },
    { speaker: 'you', text: "I know. Never put your hand in a ____: there could be a snake.", answer: "crevice", accepted: ["crack"], wrong: ["crevices", "service", "device"], pt: "Eu sei. Nunca ponha a mão numa fenda: pode ter uma cobra." },
    { speaker: 'them', text: "Exactly. And keep your sandwich in your bag. The animals here are smart.", pt: "Exatamente. E guarde o sanduíche na mochila. Os animais aqui são espertos." },
    { speaker: 'you', text: "Ha! Look, a ____ is trying to steal our sandwiches!", answer: "squirrel", wrong: ["squirrels", "squeal", "squire"], pt: "Ha! Olhe, um esquilo está tentando roubar os nossos sanduíches!" },
    { speaker: 'them', text: "Shoo! Go away! Please don’t feed them. And show me your shoes. Are they good?", pt: "Xô! Vai embora! Por favor, não os alimente. E me mostre os seus sapatos. São bons?" },
    { speaker: 'you', text: "Yes. I know you need ____ boots for this trail.", answer: "sturdy", accepted: ["strong"], wrong: ["study", "steady", "sturdily"], pt: "Sim. Eu sei que você precisa de botas firmes para esta trilha." },
    { speaker: 'them', text: "Very good. You will be OK. Keep going, and don’t forget the water!", pt: "Muito bem. Você vai ficar bem. Continue, e não esqueça a água!" },
    { speaker: 'you', text: "Thanks, Nina! I will drink every hour and stay ____.", answer: "hydrated", wrong: ["hydrate", "hydration", "watered"], pt: "Obrigado, Nina! Vou beber água toda hora e me manter hidratado." },
  ],
}

const boss3: Dialogue = {
  scene: "At sunset, Nina takes you to her secret viewpoint on the edge of the canyon.",
  scenePt: "No pôr do sol, a Nina leva você ao mirante secreto dela, na beira do cânion.",
  partner: { name: "Nina, a guarda-parque do cânion", icon: "🥾" },
  turns: [
    { speaker: 'them', text: "You made it back up! Congratulations. Welcome to my favorite place.", pt: "Você conseguiu voltar lá para cima! Parabéns. Bem-vindo ao meu lugar favorito." },
    { speaker: 'you', text: "Thank you! This ____ is the best place to watch the sunset.", answer: "viewpoint", accepted: ["overlook"], wrong: ["viewpoints", "viewer", "checkpoint"], pt: "Obrigado! Este mirante é o melhor lugar para ver o pôr do sol." },
    { speaker: 'them', text: "I know. Look down. The walls go straight down for hundreds of meters.", pt: "Eu sei. Olhe para baixo. As paredes descem retas por centenas de metros." },
    { speaker: 'you', text: "Wow. The canyon walls are ____ and very high.", answer: "sheer", accepted: ["steep", "vertical"], wrong: ["share", "shear", "cheer"], pt: "Uau. As paredes do cânion são a pique e altíssimas." },
    { speaker: 'them', text: "And the north side, over there, is wild. No roads, no hotels.", pt: "E o lado norte, ali, é selvagem. Sem estradas, sem hotéis." },
    { speaker: 'you', text: "Yes. The north side of the canyon is more ____ and quiet.", answer: "rugged", accepted: ["wild"], wrong: ["rigid", "ragged", "rugby"], pt: "Sim. O lado norte do cânion é mais acidentado e tranquilo." },
    { speaker: 'them', text: "Listen... do you hear that? Wings.", pt: "Escute... está ouvindo? Asas." },
    { speaker: 'you', text: "Look up! A ____ is flying over the canyon right now!", answer: "condor", accepted: ["bird"], wrong: ["condors", "candor", "conductor"], pt: "Olhe para cima! Um condor está voando sobre o cânion agora mesmo!" },
    { speaker: 'them', text: "Yes! Number 87. She is twenty years old. Big birds love the warm air at sunset.", pt: "Sim! A número 87. Ela tem vinte anos. Os pássaros grandes adoram o ar quente do pôr do sol." },
    { speaker: 'you', text: "I see. Big birds ____ above the canyon all day.", answer: "soar", accepted: ["fly"], wrong: ["sore", "soars", "sour"], pt: "Entendi. Pássaros grandes planam sobre o cânion o dia todo." },
    { speaker: 'them', text: "And there, in the trees near the road. Do you see the big animal?", pt: "E ali, nas árvores perto da estrada. Está vendo o animal grande?" },
    { speaker: 'you', text: "Yes! Yesterday an ____ walked across the road in front of our car, too.", answer: "elk", wrong: ["elf", "ilk", "eel"], pt: "Sim! Ontem um uapiti atravessou a rua na frente do nosso carro também." },
    { speaker: 'them', text: "Ha! They love the roads. And what was your favorite moment this week?", pt: "Ha! Eles adoram as estradas. E qual foi o seu momento favorito da semana?" },
    { speaker: 'you', text: "The flight! We flew over the canyon in a ____.", answer: "helicopter", wrong: ["helicopters", "elevator", "escalator"], pt: "O voo! Sobrevoamos o cânion de helicóptero." },
    { speaker: 'them', text: "Lucky you! And tonight? Where are you sleeping?", pt: "Que sorte! E hoje à noite? Onde você vai dormir?" },
    { speaker: 'you', text: "In the same place. We stayed in an old ____ on the rim last night.", answer: "lodge", accepted: ["hotel"], wrong: ["lodges", "large", "ledge"], pt: "No mesmo lugar. A gente ficou numa pousada antiga na borda ontem à noite." },
    { speaker: 'them', text: "The sun is going down. What do you think of the Grand Canyon?", pt: "O sol está se pondo. O que você acha do Grand Canyon?" },
    { speaker: 'you', text: "It’s big! The canyon is ____: it’s 446 kilometers long! I will never forget it.", answer: "colossal", accepted: ["huge", "enormous"], wrong: ["colonial", "colossus", "closely"], pt: "É grande! O cânion é colossal: tem 446 quilômetros de comprimento! Nunca vou esquecer." },
    { speaker: 'them', text: "Then my job is done. Tomorrow, Monument Valley! Drive carefully.", pt: "Então o meu trabalho está feito. Amanhã, Monument Valley! Dirija com cuidado." },
    { speaker: 'you', text: "I will, Nina. Thank you! It’s getting dark. Let’s call it a ____.", answer: "day", wrong: ["days", "date", "dawn"], pt: "Pode deixar, Nina. Obrigado! Está escurecendo. Vamos encerrar por hoje." },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const grandCanyonBosses: Dialogue[] = [boss1, boss2, boss3]
