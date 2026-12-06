import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// San Diego (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const sanDiegoPhrases: Sense[] = [
  p("Surf’s up!", "sɝːfs ʌp", "sɜːfs ʌp", {
    definition: "the waves are good for surfing now",
    definitionPt: "As ondas estão boas: hora de surfar!",
    translationPt: "Hora de surfar!",
    example: { text: "Look at those big waves. Surf’s ____!", answer: "up", wrong: ["on", "off", "out"], pt: "Olha essas ondas grandes. Hora de surfar!" },
    topics: ['sports', 'nature'],
  }),
  p("Hang loose", "hæŋ luːs", "hæŋ luːs", {
    definition: "relax, don’t worry (a friendly way to say goodbye, used by surfers)",
    definitionPt: "Relaxa, fica tranquilo: jeito de surfista se despedir.",
    translationPt: "Fica de boa",
    example: { text: "See you tomorrow, dude. Hang ____!", answer: "loose", wrong: ["lose", "lost", "loosen"], pt: "Até amanhã, cara. Fica de boa!" },
    topics: ['greetings', 'communication'],
  }),
  p("Bundle up", "ˈbʌndəl ʌp", "ˈbʌndəl ʌp", {
    definition: "put on warm clothes because it is cold",
    definitionPt: "Vista roupa quente, que está frio.",
    translationPt: "Agasalhe-se",
    example: { text: "It’s cold by the water tonight, so ____ up!", answer: "bundle", wrong: ["bubble", "bundles", "buckle"], pt: "Está frio perto da água hoje à noite, então se agasalhe!" },
    topics: ['clothes', 'nature'],
  }),
  p("Thank you for your service", "θæŋk ju fɔːr jʊr ˈsɝːvɪs", "θæŋk ju fə jɔː ˈsɜːvɪs", {
    definition: "what Americans often say to people who were soldiers or sailors",
    definitionPt: "O que os americanos costumam dizer a quem serviu nas Forças Armadas.",
    translationPt: "Obrigado por servir ao país",
    example: { text: "You were in the navy? Thank you for your ____!", answer: "service", wrong: ["serving", "services", "surface"], pt: "O senhor foi da Marinha? Obrigado por servir ao país!" },
    topics: ['communication', 'work'],
  }),
  p("Don’t feed the animals", "doʊnt fiːd ði ˈænəməlz", "dəʊnt fiːd ði ˈænɪməlz", {
    definition: "do not give food to the animals",
    definitionPt: "Não dê comida aos animais.",
    translationPt: "Não alimente os animais",
    example: { text: "Read the sign: don’t ____ the animals.", answer: "feed", wrong: ["food", "fed", "feet"], pt: "Leia a placa: não alimente os animais." },
    topics: ['animals', 'food'],
  }),
  p("Keep your distance", "kiːp jʊr ˈdɪstəns", "kiːp jɔː ˈdɪstəns", {
    definition: "don’t go too near",
    definitionPt: "Não chegue perto demais.",
    translationPt: "Mantenha distância",
    example: { text: "Seals can bite. Please keep your ____.", answer: "distance", wrong: ["distant", "instance", "distances"], pt: "As focas podem morder. Por favor, mantenha distância." },
    topics: ['animals', 'communication'],
  }),
  p("The fog will burn off", "ðə fɑːɡ wɪl bɝːn ɔːf", "ðə fɒɡ wɪl bɜːn ɒf", {
    definition: "the cloud near the ground will go away when the sun gets hot",
    definitionPt: "A neblina vai sumir quando o sol esquentar.",
    translationPt: "A neblina vai se dissipar",
    example: { text: "Don’t worry about the gray sky. The fog will ____ off by noon.", answer: "burn", wrong: ["burns", "born", "turn"], pt: "Não se preocupe com o céu cinza. A neblina vai sumir até o meio-dia." },
    topics: ['nature', 'time'],
  }),
  p("What a view!", "wʌt ə vjuː", "wɒt ə vjuː", {
    definition: "this place is beautiful to look at",
    definitionPt: "Que paisagem linda!",
    translationPt: "Que vista!",
    example: { text: "Look at the ocean from up here. What a ____!", answer: "view", wrong: ["few", "viewer", "review"], pt: "Olha o mar daqui de cima. Que vista!" },
    topics: ['places', 'feelings'],
  }),
  p("Living the dream", "ˈlɪvɪŋ ðə driːm", "ˈlɪvɪŋ ðə driːm", {
    definition: "having the life you always wanted",
    definitionPt: "Você está vivendo a vida que sempre quis.",
    translationPt: "Vivendo o sonho",
    example: { text: "A motorhome, the beach and tacos every day? I’m living the ____!", answer: "dream", wrong: ["drum", "dreamed", "cream"], pt: "Motorhome, praia e taco todo dia? Estou vivendo o sonho!" },
    topics: ['feelings'],
  }),
  p("Catch a wave", "kætʃ ə weɪv", "kætʃ ə weɪv", {
    definition: "start riding the water on a surfboard when the sea lifts you up",
    definitionPt: "Pegar uma onda com a prancha.",
    translationPt: "Pegar uma onda",
    example: { text: "Paddle fast, and you can catch a ____!", answer: "wave", wrong: ["wove", "waves", "wake"], pt: "Reme rápido, e você consegue pegar uma onda!" },
    topics: ['sports', 'nature'],
  }),
]

const dlg1: Sense = dialogue("san-diego-zoo", "A morning at the zoo", {
  cefr: 'B1',
  summaryPt: "No zoológico: pandas, coalas, gorilas dormindo e um leão barulhento",
  topics: ['animals', 'places'],
  dialogue: {
    scene: "You arrive at the famous zoo early, and a zookeeper shows you around.",
    scenePt: "Você chega cedo ao famoso zoológico, e uma tratadora mostra o lugar.",
    partner: { name: "Kim, the zookeeper", icon: "🐼" },
    turns: [
        { speaker: 'them', text: "Good morning! I’m Kim. I take care of the pandas here.", pt: "Bom dia! Eu sou a Kim. Eu cuido dos pandas aqui." },
        { speaker: 'you', text: "Nice to meet you! So the ____ feeds the pandas every morning at nine?", answer: "zookeeper", wrong: ["zookeepers", "goalkeeper", "zoology"], pt: "Prazer! Então a tratadora dá comida aos pandas toda manhã às nove?" },
        { speaker: 'them', text: "That’s me! Look, there’s our big boy... eating, as always.", pt: "Sou eu! Olha, lá está o nosso grandão... comendo, como sempre." },
        { speaker: 'you', text: "Ha! A giant ____ eats bamboo for many hours a day, right?", answer: "panda", wrong: ["pandas", "polar", "panic"], pt: "Ha! Um panda-gigante come bambu durante muitas horas por dia, né?" },
        { speaker: 'them', text: "Exactly. And over there, in the trees, our koalas. Sorry, no touching! It’s a rule.", pt: "Exatamente. E ali, nas árvores, os nossos coalas. Desculpe, não pode tocar! É regra." },
        { speaker: 'you', text: "I see. Visitors can’t ____ the koalas, but they can take pictures.", answer: "cuddle", accepted: ["hug"], wrong: ["cuddly", "cuddles", "curdle"], pt: "Entendi. Os visitantes não podem abraçar os coalas, mas podem tirar fotos." },
        { speaker: 'them', text: "Right. And be careful: they look soft, but...", pt: "Isso. E cuidado: eles parecem macios, mas..." },
        { speaker: 'you', text: "I know. Koalas look ____, but they have sharp claws.", answer: "cuddly", accepted: ["cute"], wrong: ["cuddle", "cloudy", "curly"], pt: "Eu sei. Os coalas parecem fofinhos, mas têm garras afiadas." },
        { speaker: 'them', text: "Now the gorillas. Shh, be quiet.", pt: "Agora os gorilas. Psiu, silêncio." },
        { speaker: 'you', text: "Oh, look! Shh! The gorillas are ____ in the shade.", answer: "napping", accepted: ["sleeping", "resting"], wrong: ["nipping", "napped", "mapping"], pt: "Ah, olha! Psiu! Os gorilas estão cochilando na sombra." },
        { speaker: 'them', text: "Yes, they always rest after lunch. And here are the lions.", pt: "Sim, eles sempre descansam depois do almoço. E aqui estão os leões." },
        { speaker: 'you', text: "Wow! The lion ____ so loudly that the children jumped!", answer: "roared", wrong: ["roar", "rowed", "reared"], pt: "Uau! O leão rugiu tão alto que as crianças pularam de susto!" },
        { speaker: 'them', text: "Ha! He does that every day at this time. Look at the babies, too.", pt: "Ha! Ele faz isso todo dia a esta hora. Olha os bebês também." },
        { speaker: 'you', text: "So cute! The lion ____ are playing with their mother.", answer: "cubs", wrong: ["cub", "cups", "clubs"], pt: "Que fofos! Os filhotes de leão estão brincando com a mãe." },
        { speaker: 'them', text: "And remember the sign on the fence.", pt: "E lembre-se da placa na cerca." },
        { speaker: 'you', text: "Yes, I read the sign: don’t ____ the animals.", answer: "feed", wrong: ["food", "fed", "feet"], pt: "Sim, eu li a placa: não alimente os animais." },
    ],
  },
})

const dlg2: Sense = dialogue("san-diego-tacos", "Fish tacos at the beach", {
  cefr: 'B1',
  summaryPt: "Na barraca de tacos da praia: surfistas, abacate e a vida tranquila",
  topics: ['food', 'sports'],
  dialogue: {
    scene: "After a walk on the beach, you stop at a small taco stand full of surfers.",
    scenePt: "Depois de uma caminhada na praia, você para numa barraquinha de tacos cheia de surfistas.",
    partner: { name: "Luis, the taco cook", icon: "🌮" },
    turns: [
        { speaker: 'them', text: "Hey, friend! What can I get you?", pt: "E aí, amigo! O que vai ser?" },
        { speaker: 'you', text: "Hi! In San Diego, people eat fish ____ at the beach, right? Two, please!", answer: "tacos", wrong: ["taco", "tacks", "tickets"], pt: "Oi! Em San Diego, as pessoas comem taco de peixe na praia, né? Dois, por favor!" },
        { speaker: 'them', text: "Fish tacos, coming up! With guacamole?", pt: "Tacos de peixe, saindo! Com guacamole?" },
        { speaker: 'you', text: "Yes! California grows most of the ____ in the United States, so it must be good!", answer: "avocados", wrong: ["avocado", "advocates", "avalanches"], pt: "Sim! A Califórnia produz a maior parte dos abacates dos Estados Unidos, então deve ser bom!" },
        { speaker: 'them', text: "The best! Look at those guys in the water.", pt: "O melhor! Olha aqueles caras na água." },
        { speaker: 'you', text: "The ____ are waiting for a big wave.", answer: "surfers", wrong: ["surfer", "servers", "surfaces"], pt: "Os surfistas estão esperando uma onda grande." },
        { speaker: 'them', text: "Not anymore. Look, a big one is coming!", pt: "Não mais. Olha, vem vindo uma grande!" },
        { speaker: 'you', text: "Look at those big waves. Surf’s ____!", answer: "up", wrong: ["on", "off", "out"], pt: "Olha essas ondas grandes. Hora de surfar!" },
        { speaker: 'them', text: "Ha! You talk like a surfer already. Here are your tacos.", pt: "Ha! Você já fala como surfista. Aqui estão os seus tacos." },
        { speaker: 'you', text: "Thanks! Nobody is in a hurry here. People in San Diego are friendly and ____.", answer: "laid-back", accepted: ["relaxed"], wrong: ["lay-back", "laid-off", "layback"], pt: "Obrigado! Aqui ninguém tem pressa. As pessoas em San Diego são simpáticas e tranquilas." },
        { speaker: 'them', text: "Yes, it’s the beach life. And you? Are you on vacation?", pt: "Sim, é a vida de praia. E você? Está de férias?" },
        { speaker: 'you', text: "A motorhome, the beach and tacos every day? I’m living the ____!", answer: "dream", wrong: ["drum", "dreamed", "cream"], pt: "Motorhome, praia e taco todo dia? Estou vivendo o sonho!" },
        { speaker: 'them', text: "Ha! Enjoy it, my friend. See you!", pt: "Ha! Aproveite, meu amigo. Até mais!" },
        { speaker: 'you', text: "See you tomorrow! Hang ____!", answer: "loose", wrong: ["lose", "lost", "loosen"], pt: "Até amanhã! Fica de boa!" },
    ],
  },
})

const dlg3: Sense = dialogue("san-diego-ship-museum", "On the old navy ship", {
  cefr: 'B1',
  summaryPt: "No navio-museu: marinheiros, fardas e um veterano de verdade",
  topics: ['work', 'transport'],
  dialogue: {
    scene: "You visit an old aircraft carrier that is now a museum in San Diego Bay.",
    scenePt: "Você visita um antigo porta-aviões que hoje é um museu na baía de San Diego.",
    partner: { name: "Frank, the museum guide", icon: "🚢" },
    turns: [
        { speaker: 'them', text: "Welcome aboard! This ship was at sea for almost fifty years.", pt: "Bem-vindo a bordo! Este navio passou quase cinquenta anos no mar." },
        { speaker: 'you', text: "Amazing! My uncle joined the ____ when he was eighteen. He loves ships like this.", answer: "navy", wrong: ["navies", "nave", "novel"], pt: "Incrível! O meu tio entrou para a Marinha aos dezoito anos. Ele adora navios assim." },
        { speaker: 'them', text: "Then he would love it here! Look at the old photos on the wall.", pt: "Então ele ia adorar isto aqui! Olhe as fotos antigas na parede." },
        { speaker: 'you', text: "Wow. Sailors wear a white ____ in summer, right?", answer: "uniform", wrong: ["uniforms", "unicorn", "universe"], pt: "Uau. Os marinheiros usam farda branca no verão, né?" },
        { speaker: 'them', text: "Yes, and a dark blue one in winter. And what do they do when an officer passes?", pt: "Sim, e uma azul-escura no inverno. E o que eles fazem quando passa um oficial?" },
        { speaker: 'you', text: "I know! Sailors ____ when an officer walks by.", answer: "salute", wrong: ["salutes", "salt", "salad"], pt: "Eu sei! Os marinheiros batem continência quando um oficial passa." },
        { speaker: 'them', text: "Very good! Have you seen the other museum ships?", pt: "Muito bem! Você já viu os outros navios do museu?" },
        { speaker: 'you', text: "Yes! We visited an old ____ at the museum; it was very small inside.", answer: "submarine", wrong: ["submarines", "subway", "sardine"], pt: "Sim! Visitamos um submarino antigo no museu; era bem apertado por dentro." },
        { speaker: 'them', text: "Ha! Not good if you don’t like small spaces. Oh, see that man in the cap? He worked on this ship.", pt: "Ha! Ruim para quem não gosta de lugar apertado. Ah, está vendo aquele senhor de boné? Ele trabalhou neste navio." },
        { speaker: 'you', text: "Really? So he is a ____ who fought in the war when he was young?", answer: "veteran", wrong: ["veterans", "veterinarian", "vitamin"], pt: "Sério? Então ele é um veterano que lutou na guerra quando era jovem?" },
        { speaker: 'them', text: "Yes. He was here in 1970. Go and say hello!", pt: "Sim. Ele esteve aqui em 1970. Vá dar um oi!" },
        { speaker: 'you', text: "(To the man) You were in the navy? Thank you for your ____!", answer: "service", wrong: ["serving", "services", "surface"], pt: "(Para o senhor) O senhor foi da Marinha? Obrigado por servir ao país!" },
    ],
  },
})

export const sanDiegoDialogues: Sense[] = [dlg1, dlg2, dlg3]

const bill = { name: "Sargento Bill, o veterano da Marinha", icon: "🎖️" }

const boss1: Dialogue = {
  scene: "Bill takes you to the top of the old aircraft carrier to look at the bay.",
  scenePt: "O Bill leva você ao alto do antigo porta-aviões para olhar a baía.",
  partner: bill,
  turns: [
    { speaker: 'them', text: "So, this is San Diego Bay. Look at all those gray ships!", pt: "Então, esta é a baía de San Diego. Olhe todos esses navios cinza!" },
    { speaker: 'you', text: "Wow! A big ____ of navy ships is in the bay today.", answer: "fleet", wrong: ["flight", "fleets", "feet"], pt: "Uau! Uma grande frota de navios da Marinha está na baía hoje." },
    { speaker: 'them', text: "That’s right. This city has always loved the sea and its ships.", pt: "Isso mesmo. Esta cidade sempre amou o mar e os seus navios." },
    { speaker: 'you', text: "I read that San Diego has the biggest ____ base on the West Coast.", answer: "navy", wrong: ["navies", "nave", "novel"], pt: "Eu li que San Diego tem a maior base da Marinha da Costa Oeste." },
    { speaker: 'them', text: "Yes, and the people who work on the ships live all over the city.", pt: "Sim, e quem trabalha nos navios mora pela cidade toda." },
    { speaker: 'you', text: "Thousands of ____ live and work in San Diego, right?", answer: "sailors", wrong: ["sailor", "sellers", "tailors"], pt: "Milhares de marinheiros moram e trabalham em San Diego, né?" },
    { speaker: 'them', text: "Right. I was one of them, forty years ago. I went to many countries.", pt: "Certo. Eu fui um deles, quarenta anos atrás. Conheci muitos países." },
    { speaker: 'you', text: "Like my grandfather! He served ____ for two years.", answer: "overseas", accepted: ["abroad"], wrong: ["oversees", "overseen", "overhead"], pt: "Como o meu avô! Ele serviu no exterior por dois anos." },
    { speaker: 'them', text: "Good man. And do you know who gives orders to the whole fleet?", pt: "Bom homem. E você sabe quem dá ordens para a frota inteira?" },
    { speaker: 'you', text: "Yes, the ____ is the most important officer on the ship.", answer: "admiral", wrong: ["admirals", "admire", "animal"], pt: "Sei, o almirante é o oficial mais importante do navio." },
    { speaker: 'them', text: "Correct. And what are those small gray boats doing near the beach?", pt: "Correto. E o que aqueles barquinhos cinza estão fazendo perto da praia?" },
    { speaker: 'you', text: "Navy ships ____ the coast day and night.", answer: "patrol", wrong: ["petrol", "patrols", "control"], pt: "Os navios da Marinha patrulham a costa dia e noite." },
    { speaker: 'them', text: "Good. And far out at sea, there’s a big one. Can you see it?", pt: "Ótimo. E lá longe, no mar, tem um grandão. Está vendo?" },
    { speaker: 'you', text: "Yes! A big navy ship is waiting ____.", answer: "offshore", wrong: ["ashore", "offshoot", "onshore"], pt: "Sim! Um navio grande da Marinha está esperando ao largo." },
    { speaker: 'them', text: "And under the water, maybe something you can’t see...", pt: "E debaixo d’água, talvez algo que você não consegue ver..." },
    { speaker: 'you', text: "Right! A ____ can stay under the water for months.", answer: "submarine", wrong: ["submarines", "subway", "sardine"], pt: "Isso! Um submarino consegue ficar debaixo d’água por meses." },
    { speaker: 'them', text: "Last question, sailor: who comes to visit this old ship?", pt: "Última pergunta, marujo: quem vem visitar este navio antigo?" },
    { speaker: 'you', text: "Many ____ visit the old ship to remember their years at sea.", answer: "veterans", wrong: ["veteran", "vegetarians", "vendors"], pt: "Muitos veteranos visitam o navio antigo para lembrar os anos no mar." },
  ],
}

const boss2: Dialogue = {
  scene: "Early in the morning, Bill takes you to La Jolla to see the seals on the beach.",
  scenePt: "De manhã cedo, o Bill leva você a La Jolla para ver as focas na praia.",
  partner: bill,
  turns: [
    { speaker: 'them', text: "Brr! The sun isn’t out yet. What do you think of the weather?", pt: "Brr! O sol ainda não saiu. O que você acha do tempo?" },
    { speaker: 'you', text: "Mornings by the ocean are ____, even in summer.", answer: "chilly", accepted: ["cold", "cool"], wrong: ["chili", "chill", "silly"], pt: "As manhãs perto do mar são friozinhas, mesmo no verão." },
    { speaker: 'them', text: "And the sky is gray. People here call it “June Gloom”.", pt: "E o céu está cinza. O pessoal daqui chama isso de “June Gloom”." },
    { speaker: 'you', text: "Yes. In June, the sky in San Diego is often ____ in the morning.", answer: "gloomy", accepted: ["dark"], wrong: ["gloom", "glossy", "roomy"], pt: "Sim. Em junho, o céu de San Diego costuma ficar cinzento de manhã." },
    { speaker: 'them', text: "And look at the water. You can’t see very far.", pt: "E olhe a água. Não dá para enxergar muito longe." },
    { speaker: 'you', text: "In June, there is a lot of ____ by the ocean in the morning.", answer: "fog", accepted: ["mist"], wrong: ["frog", "fig", "fogs"], pt: "Em junho, tem muita neblina perto do mar de manhã." },
    { speaker: 'them', text: "Now, look at the beach. What are those animals?", pt: "Agora, olhe a praia. Que bichos são aqueles?" },
    { speaker: 'you', text: "Seals! Hundreds of ____ sleep on the beach at La Jolla.", answer: "seals", wrong: ["seal", "sails", "heels"], pt: "Focas! Centenas de focas dormem na praia de La Jolla." },
    { speaker: 'them', text: "And the little ones? They were born this winter.", pt: "E os pequenininhos? Nasceram neste inverno." },
    { speaker: 'you', text: "Yes, in winter, the mother seals have their ____ on the beach.", answer: "pups", wrong: ["pup", "pops", "puppets"], pt: "Sim, no inverno, as mães focas têm os filhotes na praia." },
    { speaker: 'them', text: "Aren’t they cute?", pt: "Não são uns amores?" },
    { speaker: 'you', text: "The seal pups are ____!", answer: "adorable", accepted: ["cute"], wrong: ["adore", "adorably", "durable"], pt: "Os filhotes de foca são uma graça!" },
    { speaker: 'them', text: "Careful! One is coming this way.", pt: "Cuidado! Uma está vindo para cá." },
    { speaker: 'you', text: "Wow! On land, the seals ____ slowly over the rocks.", answer: "waddle", wrong: ["waddles", "waddling", "wattle"], pt: "Uau! Em terra, as focas andam gingando devagar pelas pedras." },
    { speaker: 'them', text: "It came very close! What did it do?", pt: "Ela chegou bem perto! O que ela fez?" },
    { speaker: 'you', text: "The young seal ____ my shoe and went back to the water!", answer: "sniffed", accepted: ["smelled"], wrong: ["sniff", "snuffed", "stiffed"], pt: "A focazinha cheirou o meu sapato e voltou para a água!" },
    { speaker: 'them', text: "Ha! It likes you. And what about the smell here?", pt: "Ha! Ela gostou de você. E o cheiro daqui?" },
    { speaker: 'you', text: "Ugh! The rocks where the sea lions sleep are very ____.", answer: "smelly", wrong: ["smell", "smelling", "smiley"], pt: "Eca! As pedras onde os leões-marinhos dormem são muito fedorentas." },
    { speaker: 'them', text: "Ha! Yes. And remember: these animals are not fish.", pt: "Ha! Pois é. E lembre-se: esses bichos não são peixes." },
    { speaker: 'you', text: "I know: whales and seals are ____, not fish.", answer: "mammals", wrong: ["mammal", "camels", "mammoths"], pt: "Eu sei: baleias e focas são mamíferos, não peixes." },
    { speaker: 'them', text: "Good. Now, that one is waking up. Look!", pt: "Muito bem. Agora, aquela ali está acordando. Olhe!" },
    { speaker: 'you', text: "Watch ____: the seal is opening its eyes!", answer: "closely", accepted: ["carefully"], wrong: ["close", "closed", "closet"], pt: "Olhe com atenção: a foca está abrindo os olhos!" },
    { speaker: 'them', text: "Beautiful, no? And how do they swim so well?", pt: "Lindo, né? E como elas nadam tão bem?" },
    { speaker: 'you', text: "Seals use their ____ to swim and to move on land.", answer: "flippers", wrong: ["flipper", "flip-flops", "fingers"], pt: "As focas usam as nadadeiras para nadar e para se mexer em terra." },
    { speaker: 'them', text: "Last thing: the rangers say you shouldn’t go too near.", pt: "Última coisa: os guardas do parque dizem para não chegar muito perto." },
    { speaker: 'you', text: "Right. Seals can bite. Please keep your ____.", answer: "distance", wrong: ["distant", "instance", "distances"], pt: "Certo. As focas podem morder. Por favor, mantenha distância." },
  ],
}

const boss3: Dialogue = {
  scene: "On your last day, Bill shows you the city, the coast and a whale-watching boat.",
  scenePt: "No seu último dia, o Bill mostra a cidade, a costa e um barco de observação de baleias.",
  partner: bill,
  turns: [
    { speaker: 'them', text: "Good morning! The sky is gray again, but don’t worry.", pt: "Bom dia! O céu está cinza de novo, mas não se preocupe." },
    { speaker: 'you', text: "I know. Don’t worry about the gray sky. The fog will ____ off by noon.", answer: "burn", wrong: ["burns", "born", "turn"], pt: "Eu sei. Não se preocupe com o céu cinza. A neblina vai sumir até o meio-dia." },
    { speaker: 'them', text: "Ha! You sound like a local. Did you walk a lot yesterday?", pt: "Ha! Você fala como quem é daqui. Andou muito ontem?" },
    { speaker: 'you', text: "Yes! San Diego is a ____ city, so bring good shoes.", answer: "hilly", wrong: ["hill", "hills", "holy"], pt: "Sim! San Diego é uma cidade cheia de morros, então traga um sapato bom." },
    { speaker: 'them', text: "Ha! True. Did you see the old part of the city?", pt: "Ha! É verdade. Você viu a parte antiga da cidade?" },
    { speaker: 'you', text: "Yes. We took the trolley ____ to see the old buildings.", answer: "downtown", wrong: ["downturn", "download", "countdown"], pt: "Vi. Pegamos o bondinho para o centro para ver os prédios antigos." },
    { speaker: 'them', text: "Good. And the drive along the beach to get here?", pt: "Ótimo. E o caminho pela praia para chegar aqui?" },
    { speaker: 'you', text: "Beautiful! We love driving on ____ roads with ocean views.", answer: "coastal", wrong: ["coast", "costly", "castle"], pt: "Lindo! A gente adora dirigir em estradas litorâneas com vista para o mar." },
    { speaker: 'them', text: "Now, the boat trip! It’s winter, so we can see something special...", pt: "Agora, o passeio de barco! É inverno, então dá para ver uma coisa especial..." },
    { speaker: 'you', text: "I know! Gray whales ____ along the coast of California every winter.", answer: "migrate", wrong: ["migrant", "migrates", "mitigate"], pt: "Eu sei! As baleias-cinzentas migram pela costa da Califórnia todo inverno." },
    { speaker: 'them', text: "Exactly. Can we see them from the beach?", pt: "Exatamente. Dá para vê-las da praia?" },
    { speaker: 'you', text: "Not really. Whales swim a few miles ____ in winter, so we need a boat.", answer: "offshore", wrong: ["ashore", "offshoot", "onshore"], pt: "Não muito. As baleias nadam a alguns quilômetros da costa no inverno, então precisamos de um barco." },
    { speaker: 'them', text: "(On the boat) Look down! What are those big brown plants?", pt: "(No barco) Olhe para baixo! Que plantas marrons enormes são essas?" },
    { speaker: 'you', text: "That’s kelp! Many fish hide in the ____ forests off the coast.", answer: "kelp", wrong: ["help", "kept", "yelp"], pt: "São algas gigantes! Muitos peixes se escondem nas florestas de algas perto da costa." },
    { speaker: 'them', text: "And look who is sleeping on the water!", pt: "E olhe quem está dormindo na água!" },
    { speaker: 'you', text: "Sea ____ float on their backs and hold hands when they sleep!", answer: "otters", wrong: ["otter", "others", "hotter"], pt: "As lontras-marinhas boiam de barriga para cima e dão as mãos quando dormem!" },
    { speaker: 'them', text: "Ha! And now one is playing with a stone.", pt: "Ha! E agora uma está brincando com uma pedra." },
    { speaker: 'you', text: "Otters are very ____; they play with stones and shells.", answer: "playful", wrong: ["play", "playing", "plateful"], pt: "As lontras são muito brincalhonas; elas brincam com pedras e conchas." },
    { speaker: 'them', text: "(Back on the beach) So, after the boat, what did you do?", pt: "(De volta à praia) E então, depois do barco, o que vocês fizeram?" },
    { speaker: 'you', text: "We ____ into the ocean up to our knees. It was cold!", answer: "waded", wrong: ["wade", "waited", "faded"], pt: "Entramos no mar com a água até os joelhos. Estava gelada!" },
    { speaker: 'them', text: "Ha! And your son? I saw him on the rocks near the sea lions.", pt: "Ha! E o seu filho? Eu o vi nas pedras perto dos leões-marinhos." },
    { speaker: 'you', text: "Yes! My son ____ the sea lions, and everybody laughed.", answer: "imitated", wrong: ["imitate", "irritated", "initiated"], pt: "Sim! O meu filho imitou os leões-marinhos, e todo mundo riu." },
    { speaker: 'them', text: "Ha! Now, before you go back to your motorhome...", pt: "Ha! Agora, antes de voltar para o motorhome..." },
    { speaker: 'you', text: "I know. Please ____ the sand off your feet before you get in the motorhome.", answer: "rinse", wrong: ["rinses", "rinsed", "rise"], pt: "Eu sei. Por favor, tire a areia dos pés com água antes de entrar no motorhome." },
    { speaker: 'them', text: "Ha! Exactly. And look at the ocean from this hill. The sun is out!", pt: "Ha! Exatamente. E olhe o mar deste morro. O sol saiu!" },
    { speaker: 'you', text: "Look at the ocean from up here. What a ____!", answer: "view", wrong: ["few", "viewer", "review"], pt: "Olha o mar daqui de cima. Que vista!" },
  ],
}

export const sanDiegoBosses: Dialogue[] = [boss1, boss2, boss3]
