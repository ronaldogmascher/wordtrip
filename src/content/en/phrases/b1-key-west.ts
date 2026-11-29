import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Key West (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const keyWestPhrases: Sense[] = [
  p('Are we there yet?', 'ɑːr wi ðer jet', 'ɑː wi ðeə jet', {
    definition: 'what tired travelers, often children, ask again and again on a long trip',
    definitionPt: 'Depois de horas de estrada, alguém no banco de trás quer saber se falta muito.',
    translationPt: 'Já chegamos?',
    example: { text: 'Three hours in the motorhome... Are we there ____?', answer: 'yet', wrong: ['already', 'still', 'now of'], pt: 'Três horas no motorhome... Já chegamos?' },
    note: 'Yet, no fim de perguntas, quer dizer “já”: Have you eaten yet?',
    topics: ['transport', 'time'],
  }),
  p('Take it easy', 'teɪk ɪt ˈiːzi', 'teɪk ɪt ˈiːzi', {
    definition: 'relax, and don’t worry or hurry',
    definitionPt: 'Você está correndo e estressado, mas está de férias.',
    translationPt: 'Vai com calma, relaxa',
    example: { text: 'You’re on vacation! Take it ____.', answer: 'easy', wrong: ['easily', 'slow of', 'calm'], pt: 'Você está de férias! Vai com calma.' },
    note: 'Também serve para se despedir: Take it easy! (Até mais, se cuida!)',
    topics: ['feelings', 'communication'],
  }),
  p('Just in time!', 'dʒʌst ɪn taɪm', 'dʒʌst ɪn taɪm', {
    definition: 'what you say when you arrive at the last moment, but not late',
    definitionPt: 'Você chega correndo bem na hora em que o sol começa a se pôr.',
    translationPt: 'Bem na hora!',
    example: { text: 'The sun is going down. We’re just in ____!', answer: 'time', wrong: ['hour', 'times', 'on time'], pt: 'O sol está se pondo. Chegamos bem na hora!' },
    note: 'On time é “no horário marcado”; just in time é “no último minuto”.',
    topics: ['time'],
  }),
  p('Can I pet the cat?', 'kæn aɪ pet ðə kæt', 'kæn aɪ pet ðə kæt', {
    definition: 'a question to ask if you can touch an animal gently with your hand',
    definitionPt: 'Você vê um gatinho fofo e quer fazer carinho nele.',
    translationPt: 'Posso fazer carinho no gato?',
    example: { text: 'He’s so cute! Can I ____ the cat?', answer: 'pet', wrong: ['pat of', 'petting', 'pit'], pt: 'Ele é tão fofo! Posso fazer carinho no gato?' },
    topics: ['animals'],
  }),
  p('Is it safe to swim here?', 'ɪz ɪt seɪf tə swɪm hɪr', 'ɪz ɪt seɪf tə swɪm hɪə', {
    definition: 'a question to know if there is any danger in the water',
    definitionPt: 'Antes de pular no mar, você quer saber se tem perigo.',
    translationPt: 'É seguro nadar aqui?',
    example: { text: 'Are there sharks? Is it ____ to swim here?', answer: 'safe', wrong: ['save', 'safety', 'sure of'], pt: 'Tem tubarão? É seguro nadar aqui?' },
    topics: ['sports', 'nature'],
  }),
  p('What time does the ferry leave?', 'wʌt taɪm dʌz ðə ˈferi liːv', 'wɒt taɪm dʌz ðə ˈferi liːv', {
    definition: 'a question to know when the boat goes',
    definitionPt: 'Você quer saber o horário de saída da balsa.',
    translationPt: 'Que horas sai a balsa?',
    example: { text: 'Excuse me, what time does the ferry ____?', answer: 'leave', accepted: ['go', 'depart'], wrong: ['leaves', 'left', 'live'], pt: 'Com licença, que horas sai a balsa?' },
    topics: ['transport', 'time'],
  }),
  p('I feel seasick', 'aɪ fiːl ˈsiːsɪk', 'aɪ fiːl ˈsiːsɪk', {
    definition: 'what you say when the movement of a boat makes you want to vomit',
    definitionPt: 'O barco balança muito e o seu estômago reclama.',
    translationPt: 'Estou enjoado (no mar)',
    example: { text: 'The waves are too big. I feel ____.', answer: 'seasick', wrong: ['sea sick of', 'seasickness', 'sick sea'], pt: 'As ondas estão grandes demais. Estou enjoado.' },
    note: 'No carro é carsick; no avião, airsick.',
    topics: ['health', 'transport'],
  }),
  p('What a catch!', 'wʌt ə kætʃ', 'wɒt ə kætʃ', {
    definition: 'what you say when someone takes a very big or very good fish out of the water',
    definitionPt: 'Alguém do barco tira da água um peixe enorme.',
    translationPt: 'Que peixão! Que pescaria!',
    example: { text: 'Look at the size of that fish! What a ____!', answer: 'catch', wrong: ['fishing', 'catches', 'cash'], pt: 'Olha o tamanho desse peixe! Que pescaria!' },
    note: 'Também se diz de uma pessoa ótima para namorar: He’s a real catch!',
    topics: ['sports', 'feelings'],
  }),
  p('Better late than never', 'ˈbetɚ leɪt ðæn ˈnevɚ', 'ˈbetə leɪt ðæn ˈnevə', {
    definition: 'it is good that something happens, even if it happens later than it should',
    definitionPt: 'Alguém demorou muito para fazer algo, mas finalmente fez.',
    translationPt: 'Antes tarde do que nunca',
    example: { text: 'You finally learned to swim? Better late than ____!', answer: 'never', wrong: ['ever', 'not', 'nothing'], pt: 'Você finalmente aprendeu a nadar? Antes tarde do que nunca!' },
    topics: ['time', 'communication'],
  }),
  p('Wait for me!', 'weɪt fɔːr mi', 'weɪt fɔː mi', {
    definition: 'what you shout when you don’t want people to go without you',
    definitionPt: 'O grupo começa a andar e você ficou para trás.',
    translationPt: 'Me espera!',
    example: { text: 'Hey, don’t go without me! Wait ____ me!', answer: 'for', wrong: ['to', 'me of', 'at'], pt: 'Ei, não vão sem mim! Me esperem!' },
    note: 'Wait sempre pede for antes de quem você espera: I’m waiting for the bus.',
    topics: ['communication'],
  }),
]

const fishingCharter: Sense = dialogue('key-west-fishing-charter', 'A fishing trip', {
  cefr: 'B1',
  summaryPt: 'Na pescaria: o cais, o enjoo no mar, puxar a linha e um peixão',
  topics: ['sports', 'transport'],
  dialogue: {
    scene: 'Early in the morning, you go to the marina for a fishing trip on a small boat.',
    scenePt: 'Bem cedinho, você vai à marina para uma pescaria num barco pequeno.',
    partner: { name: 'Capitão Ray, o pescador', icon: '🎣' },
    turns: [
      { speaker: 'them', text: 'Good morning! Are you here for the fishing trip?', pt: 'Bom dia! Você veio para a pescaria?' },
      { speaker: 'you', text: 'Yes! You told me: meet me at the ____ at seven, next to the white boat.', answer: 'dock', accepted: ['pier'], wrong: ['duck', 'docks', 'deck of'], pt: 'Sim! Você me disse: me encontre no cais às sete, do lado do barco branco.' },
      { speaker: 'them', text: 'That’s right. I’m Captain Ray. All aboard! Here is your fishing rod.', pt: 'Isso. Sou o Capitão Ray. Todos a bordo! Aqui está a sua vara de pesca.' },
      { speaker: 'you', text: 'Thanks. Oh no... The waves are too big. I feel ____.', answer: 'seasick', wrong: ['sea sick of', 'seasickness', 'sick sea'], pt: 'Obrigado. Ai, não... As ondas estão grandes demais. Estou enjoado.' },
      { speaker: 'them', text: 'Look at the horizon. It helps. Hey! You’ve got a fish!', pt: 'Olhe para o horizonte. Ajuda. Ei! Tem peixe no seu anzol!' },
      { speaker: 'you', text: 'OK! Hold the rod and ____ in the fish slowly, right?', answer: 'reel', accepted: ['pull'], wrong: ['real', 'reels', 'roll'], pt: 'Tá! Segurar a vara e puxar o peixe devagar, né?' },
      { speaker: 'them', text: 'Yes! Slowly... slowly... Wow, it’s a sailfish!', pt: 'Isso! Devagar... devagar... Uau, é um agulhão-vela!' },
      { speaker: 'you', text: 'Look at the size of that fish! What a ____!', answer: 'catch', wrong: ['fishing', 'catches', 'cash'], pt: 'Olha o tamanho desse peixe! Que pescaria!' },
      { speaker: 'them', text: 'Not bad for your first time!', pt: 'Nada mal para a primeira vez!' },
      { speaker: 'you', text: 'It runs in the family! My uncle caught a ____ on his first day of fishing too.', answer: 'sailfish', wrong: ['sail fish of', 'sailfishes', 'swordfish'], pt: 'É de família! O meu tio também pegou um agulhão-vela no primeiro dia de pescaria.' },
      { speaker: 'them', text: 'Lucky family! Now let’s put it back in the sea.', pt: 'Família de sorte! Agora vamos devolver ao mar.' },
    ],
  },
})

const kayakTour: Sense = dialogue('key-west-kayak-tour', 'A kayak tour', {
  cefr: 'B1',
  summaryPt: 'No passeio de caiaque: se é seguro nadar, o tubarãozinho, a estrela-do-mar e ir com calma',
  topics: ['sports', 'nature'],
  dialogue: {
    scene: 'You join a kayak tour through the mangroves on a small island near Key West.',
    scenePt: 'Você entra num passeio de caiaque pelo mangue de uma ilhota perto de Key West.',
    partner: { name: 'Tasha, a guia de caiaque', icon: '👩🏾' },
    turns: [
      { speaker: 'them', text: 'Welcome! Ready for the mangrove tour?', pt: 'Bem-vindo! Pronto para o passeio no mangue?' },
      { speaker: 'you', text: 'Yes! But are there sharks? Is it ____ to swim here?', answer: 'safe', wrong: ['save', 'safety', 'sure of'], pt: 'Sim! Mas tem tubarão? É seguro nadar aqui?' },
      { speaker: 'them', text: 'Only small ones, and they are shy. But please stay in the kayak.', pt: 'Só pequenos, e eles são tímidos. Mas, por favor, fique no caiaque.' },
      { speaker: 'you', text: 'I know! Last time, we were ____ through the mangroves when we saw a baby shark.', answer: 'kayaking', accepted: ['paddling'], wrong: ['kayak', 'kayaks', 'hacking'], pt: 'Eu sei! Da última vez, a gente estava andando de caiaque pelo mangue quando viu um filhote de tubarão.' },
      { speaker: 'them', text: 'Ha! They live here. Now look down, in the clear water.', pt: 'Ha! Eles moram aqui. Agora olhe para baixo, na água clarinha.' },
      { speaker: 'you', text: 'Wow! We found an orange ____ in the shallow water!', answer: 'starfish', wrong: ['star fish of', 'starfishes', 'stairfish'], pt: 'Uau! A gente achou uma estrela-do-mar laranja na água rasa!' },
      { speaker: 'them', text: 'Beautiful, right? Hey, don’t paddle so fast. We have time.', pt: 'Linda, né? Ei, não reme tão rápido. A gente tem tempo.' },
      { speaker: 'you', text: 'You’re right. I’m on vacation. I should take it ____.', answer: 'easy', wrong: ['easily', 'slow of', 'calm'], pt: 'Você tem razão. Estou de férias. Tenho que ir com calma.' },
      { speaker: 'them', text: 'Exactly. Now let’s go back. Are your arms OK?', pt: 'Exatamente. Agora vamos voltar. Os seus braços estão bem?' },
      { speaker: 'you', text: 'Yes. Yesterday we ____ the little boat back to the beach, and it was much harder!', answer: 'rowed', accepted: ['paddled'], wrong: ['row', 'rode', 'rowing'], pt: 'Estão. Ontem a gente remou com o barquinho de volta para a praia, e foi bem mais difícil!' },
    ],
  },
})

const ferryOffice: Sense = dialogue('key-west-ferry-office', 'Buying ferry tickets', {
  cefr: 'B1',
  summaryPt: 'No guichê da balsa: o horário, passar a noite na ilha e o forte isolado',
  topics: ['transport', 'places'],
  dialogue: {
    scene: 'You want to visit Fort Jefferson, on the Dry Tortugas, and you go to the ferry ticket office.',
    scenePt: 'Você quer visitar o Fort Jefferson, em Dry Tortugas, e vai ao guichê da balsa.',
    partner: { name: 'Gus, o vendedor de passagens', icon: '🧔🏻' },
    turns: [
      { speaker: 'them', text: 'Hi there! Going to the Dry Tortugas?', pt: 'Oi! Vai para Dry Tortugas?' },
      { speaker: 'you', text: 'Yes. Excuse me, what time does the ferry ____?', answer: 'leave', accepted: ['go', 'depart'], wrong: ['leaves', 'left', 'live'], pt: 'Vou. Com licença, que horas sai a balsa?' },
      { speaker: 'them', text: 'At eight. The trip takes two and a half hours.', pt: 'Às oito. A viagem leva duas horas e meia.' },
      { speaker: 'you', text: 'Can we stay for the night? Last year, my friends camped ____ on the island near the old fort.', answer: 'overnight', wrong: ['over night of', 'tonight', 'nightly'], pt: 'Dá para passar a noite? No ano passado, os meus amigos acamparam durante a noite na ilha perto do velho forte.' },
      { speaker: 'them', text: 'Yes, but you need a camping permit.', pt: 'Dá, mas precisa de uma licença para acampar.' },
      { speaker: 'you', text: 'OK. Fort Jefferson is on an ____ island, seventy miles from Key West, right?', answer: 'isolated', accepted: ['remote'], wrong: ['isolation', 'island', 'insulated'], pt: 'Certo. O Fort Jefferson fica numa ilha isolada, a setenta milhas de Key West, né?' },
      { speaker: 'them', text: 'Right. There are no stores there. Take water and food.', pt: 'Isso. Não tem loja lá. Leve água e comida.' },
      { speaker: 'you', text: 'OK. Two tickets for tomorrow, please.', wrong: ['OK. Two tickets to tomorrow, please.', 'OK. Two ticket for tomorrow, please.', 'OK. Two tickets for the tomorrow, please.'], pt: 'Tá bom. Duas passagens para amanhã, por favor.' },
      { speaker: 'them', text: 'Here you go. Don’t be late! The boat doesn’t wait.', pt: 'Aqui estão. Não se atrase! O barco não espera.' },
    ],
  },
})

export const keyWestDialogues: Sense[] = [fishingCharter, kayakTour, ferryOffice]

const captainJo = { name: 'Capitã Jo, a caçadora de tesouros', icon: '🧭' }

const downTheKeys: Dialogue = {
  scene: 'Captain Jo, a treasure hunter, rides with you in the motorhome down the Overseas Highway to Key West.',
  scenePt: 'A Capitã Jo, uma caçadora de tesouros, vai com você no motorhome pela Overseas Highway até Key West.',
  partner: captainJo,
  turns: [
    { speaker: 'them', text: 'Hi! I’m Captain Jo. Thanks for the ride. It’s a long road to Key West.', pt: 'Oi! Sou a Capitã Jo. Obrigada pela carona. É uma estrada comprida até Key West.' },
    { speaker: 'you', text: 'No problem! I read that the Overseas Highway is a ____ that connects the islands with forty-two bridges.', answer: 'highway', accepted: ['road'], wrong: ['high way of', 'highways', 'hallway'], pt: 'Imagina! Eu li que a Overseas Highway é uma rodovia que liga as ilhas com quarenta e duas pontes.' },
    { speaker: 'them', text: 'Yes. The longest bridge is seven miles long. Look at the water on both sides!', pt: 'Isso. A ponte mais longa tem sete milhas. Olhe a água dos dois lados!' },
    { speaker: 'you', text: 'Wow! The drive to Key West is one of the most ____ in the country.', answer: 'scenic', accepted: ['beautiful'], wrong: ['scene', 'scenery', 'cynic'], choiceOnly: true, pt: 'Uau! A estrada até Key West é uma das mais bonitas do país.' },
    { speaker: 'them', text: 'Open the window. Feel the wind from the sea.', pt: 'Abra a janela. Sinta o vento do mar.' },
    { speaker: 'you', text: 'Hmm, nice. It was a ____ afternoon, perfect for sailing.', answer: 'breezy', accepted: ['windy'], wrong: ['breeze', 'breezily', 'freezing'], pt: 'Hum, que gostoso. Era uma tarde com brisa, perfeita para velejar.' },
    { speaker: 'them', text: 'You look tired. We still have one more hour.', pt: 'Você parece cansado. Ainda falta mais uma hora.' },
    { speaker: 'you', text: 'Three hours in the motorhome... Are we there ____?', answer: 'yet', wrong: ['already', 'still', 'now of'], pt: 'Três horas no motorhome... Já chegamos?' },
    { speaker: 'them', text: 'Ha! Almost. ... Here we are! This is the end of the road: Mile Zero.', pt: 'Ha! Quase. ... Chegamos! Este é o fim da estrada: a Milha Zero.' },
    { speaker: 'you', text: 'Is it true? Cuba is only ninety ____ from Key West.', answer: 'miles', wrong: ['mile', 'meals', 'miles of'], pt: 'É verdade? Cuba fica a só noventa milhas de Key West.' },
    { speaker: 'them', text: 'Yes! Come, let’s take a photo at the most famous spot in town.', pt: 'É! Venha, vamos tirar uma foto no lugar mais famoso da cidade.' },
    { speaker: 'you', text: 'Look at the line! Tourists take photos next to the big colorful ____ at the southernmost point.', answer: 'buoy', wrong: ['boy', 'buoys', 'boat'], pt: 'Olhe a fila! Os turistas tiram fotos ao lado da grande boia colorida no ponto mais ao sul.' },
    { speaker: 'them', text: 'From here, there is only the sea. This is the end of the United States.', pt: 'Daqui pra frente, só tem mar. Este é o fim dos Estados Unidos.' },
    { speaker: 'you', text: 'Key West is the ____ city in the continental United States.', answer: 'southernmost', wrong: ['southern', 'southest', 'most southern of'], choiceOnly: true, pt: 'Key West é a cidade mais ao sul dos Estados Unidos continentais.' },
    { speaker: 'them', text: 'Exactly. Now listen... Do you hear that?', pt: 'Exatamente. Agora escute... Está ouvindo?' },
    { speaker: 'you', text: 'A rooster? Is it true that in Key West, the roosters ____ at five in the morning?', answer: 'crow', accepted: ['sing'], wrong: ['crows', 'grow', 'crowd'], pt: 'Um galo? É verdade que em Key West os galos cantam às cinco da manhã?' },
    { speaker: 'them', text: 'Ha! Yes. They walk all over town, and nobody owns them.', pt: 'Ha! É. Eles andam pela cidade inteira, e não têm dono.' },
    { speaker: 'you', text: 'I see! Wild chickens ____ the streets of Key West.', answer: 'roam', accepted: ['walk'], wrong: ['roams', 'room', 'roaming'], pt: 'Entendi! Galinhas soltas perambulam pelas ruas de Key West.' },
    { speaker: 'them', text: 'Welcome to Key West, my friend!', pt: 'Bem-vindo a Key West, meu amigo!' },
  ],
}

const sunkenTreasure: Dialogue = {
  scene: 'In her small museum by the harbor, Captain Jo tells you about wreckers, pirates and sunken treasure.',
  scenePt: 'No seu pequeno museu perto do porto, a Capitã Jo conta sobre os resgatadores de naufrágios, os piratas e os tesouros afundados.',
  partner: captainJo,
  turns: [
    { speaker: 'them', text: 'Do you know why Key West was the richest city in Florida in the 1800s?', pt: 'Sabe por que Key West era a cidade mais rica da Flórida no século 19?' },
    { speaker: 'you', text: 'No idea. Tell me!', wrong: ['No idea. Say me!', 'No idea. Tell to me!', 'Any idea. Tell me!'], pt: 'Não faço ideia. Me conta!' },
    { speaker: 'them', text: 'Ships! Many ships hit the reef here, and people went out to help.', pt: 'Navios! Muitos navios batiam no recife aqui, e o pessoal saía para ajudar.' },
    { speaker: 'you', text: 'And in the 1800s, local sailors ____ the cargo of ships that sank near the islands?', answer: 'salvaged', accepted: ['saved'], wrong: ['salvage', 'savaged', 'salvation'], pt: 'E no século 19, os marinheiros da ilha resgatavam a carga dos navios que afundavam perto das ilhas?' },
    { speaker: 'them', text: 'Yes. They were called wreckers. And before them, there were worse people.', pt: 'Isso. Eram chamados de wreckers. E antes deles, tinha gente pior.' },
    { speaker: 'you', text: 'Pirates! Pirates ____ the ships that passed near the islands.', answer: 'looted', accepted: ['robbed', 'attacked'], wrong: ['loot', 'lotted', 'looked'], pt: 'Piratas! Os piratas saqueavam os navios que passavam perto das ilhas.' },
    { speaker: 'them', text: 'Exactly. My job today is to find old ships. I’m a treasure hunter.', pt: 'Exatamente. O meu trabalho hoje é achar navios antigos. Sou caçadora de tesouros.' },
    { speaker: 'you', text: 'Like the Atocha? A hurricane ____ the Spanish ship on the reef in 1622, right?', answer: 'wrecked', accepted: ['sank'], wrong: ['wreck', 'wretched', 'racked'], pt: 'Como o Atocha? Um furacão destruiu o navio espanhol no recife em 1622, né?' },
    { speaker: 'them', text: 'Yes! And people looked for it for sixteen years.', pt: 'Isso! E as pessoas procuraram por ele durante dezesseis anos.' },
    { speaker: 'you', text: 'I know. Treasure hunters looked for ____ ships for many years.', answer: 'sunken', accepted: ['old', 'lost'], wrong: ['sunk of', 'sinking', 'sunny'], pt: 'Eu sei. Caçadores de tesouro procuraram navios afundados por muitos anos.' },
    { speaker: 'them', text: 'And in 1985, our team found it!', pt: 'E em 1985, a nossa equipe achou!' },
    { speaker: 'you', text: 'Amazing! The divers found a ____ full of silver coins?', answer: 'chest', accepted: ['box'], wrong: ['chess', 'chests', 'cheese'], pt: 'Incrível! Os mergulhadores acharam um baú cheio de moedas de prata?' },
    { speaker: 'them', text: 'Many! And gold and emeralds. But tell me: how did ships find the way with no GPS?', pt: 'Vários! E ouro e esmeraldas. Mas me diga: como os navios achavam o caminho sem GPS?' },
    { speaker: 'you', text: 'Old sailors ____ by the stars at night.', answer: 'navigated', accepted: ['traveled'], wrong: ['navigate', 'navy gated', 'negotiated'], pt: 'Os marinheiros antigos se orientavam pelas estrelas à noite.' },
    { speaker: 'them', text: 'Yes, and with a small instrument, too. Look, here is one.', pt: 'Isso, e com um instrumento pequeno também. Olhe, aqui tem um.' },
    { speaker: 'you', text: 'The old sailors used a ____ to find the way.', answer: 'compass', wrong: ['compasses', 'campus', 'compose'], pt: 'Os marinheiros antigos usavam uma bússola para achar o caminho.' },
    { speaker: 'them', text: 'Right. And a hundred years ago, the boats here carried something different.', pt: 'Isso. E há cem anos, os barcos daqui levavam uma coisa diferente.' },
    { speaker: 'you', text: 'When alcohol was against the law, boats ____ rum from Cuba to Key West.', answer: 'smuggled', accepted: ['brought'], wrong: ['smuggle', 'snuggled', 'struggled'], pt: 'Quando o álcool era proibido, barcos contrabandeavam rum de Cuba para Key West.' },
    { speaker: 'them', text: 'Ha! You know your history. Tomorrow, let’s dive together.', pt: 'Ha! Você conhece a história. Amanhã, vamos mergulhar juntos.' },
    { speaker: 'you', text: 'Yes! Divers explore an old ____ at the bottom of the sea, right? I want to see one!', answer: 'shipwreck', accepted: ['wreck'], wrong: ['ship wrecked of', 'shipwrecks', 'shipyard'], pt: 'Sim! Os mergulhadores exploram um navio naufragado no fundo do mar, né? Quero ver um!' },
  ],
}

const hemingwayAndSunset: Dialogue = {
  scene: 'On your last day, Captain Jo takes you to Hemingway’s house and then to the sunset at Mallory Square.',
  scenePt: 'No seu último dia, a Capitã Jo leva você à casa do Hemingway e depois ao pôr do sol na Mallory Square.',
  partner: captainJo,
  turns: [
    { speaker: 'them', text: 'Today we visit the house of a famous writer. Can you guess who?', pt: 'Hoje vamos visitar a casa de um escritor famoso. Adivinha quem?' },
    { speaker: 'you', text: 'Hemingway! The famous ____ Ernest Hemingway lived in Key West for almost ten years.', answer: 'author', accepted: ['writer'], wrong: ['authors', 'other', 'autor'], pt: 'O Hemingway! O famoso escritor Ernest Hemingway morou em Key West por quase dez anos.' },
    { speaker: 'them', text: 'Yes. And look, his cats still live here.', pt: 'Isso. E olhe, os gatos dele ainda moram aqui.' },
    { speaker: 'you', text: 'How lovely! Look, the cats are ____ in the sun on the porch.', answer: 'basking', accepted: ['lying', 'sleeping'], wrong: ['bask', 'barking', 'baking'], pt: 'Que graça! Olhe, os gatos estão tomando sol na varanda.' },
    { speaker: 'them', text: 'Count their toes!', pt: 'Conte os dedos deles!' },
    { speaker: 'you', text: 'Wow! Some cats in Hemingway’s house have six ____ on each paw.', answer: 'toes', accepted: ['fingers'], wrong: ['toe', 'tows', 'feet'], pt: 'Nossa! Alguns gatos da casa do Hemingway têm seis dedos em cada pata.' },
    { speaker: 'them', text: 'Yes. Hemingway loved them. He worked upstairs, in his studio.', pt: 'É. O Hemingway adorava os gatos. Ele trabalhava lá em cima, no estúdio.' },
    { speaker: 'you', text: 'I saw it! Hemingway wrote his stories on an old ____.', answer: 'typewriter', wrong: ['typewriters', 'type writer of', 'typist'], pt: 'Eu vi! O Hemingway escrevia as suas histórias numa velha máquina de escrever.' },
    { speaker: 'them', text: 'Yes. This town always had strange and creative people.', pt: 'Sim. Esta cidade sempre teve gente estranha e criativa.' },
    { speaker: 'you', text: 'Key West is full of ____ artists and writers.', answer: 'eccentric', accepted: ['creative', 'strange'], wrong: ['eccentricity', 'electric', 'excellent'], choiceOnly: true, pt: 'Key West é cheia de artistas e escritores excêntricos.' },
    { speaker: 'them', text: 'Now hurry! Everybody watches the sunset at Mallory Square, and it’s starting!', pt: 'Agora rápido! Todo mundo vê o pôr do sol na Mallory Square, e já está começando!' },
    { speaker: 'you', text: 'Look! The sun is going down. We’re just in ____!', answer: 'time', wrong: ['hour', 'times', 'on time'], pt: 'Olhe! O sol está se pondo. Chegamos bem na hora!' },
    { speaker: 'them', text: 'And look at all the street artists.', pt: 'E olhe todos esses artistas de rua.' },
    { speaker: 'you', text: 'I love it! Every evening, ____ entertain the crowd in Mallory Square.', answer: 'buskers', accepted: ['artists', 'performers'], wrong: ['busker', 'bunkers', 'buses'], pt: 'Adoro! Todo fim de tarde, artistas de rua divertem o público na Mallory Square.' },
    { speaker: 'them', text: 'Look at that man with the knives!', pt: 'Olhe aquele homem com as facas!' },
    { speaker: 'you', text: 'Yesterday, at sunset, a man ____ five knives in Mallory Square, too!', answer: 'juggled', wrong: ['juggle', 'jiggled', 'joggled'], pt: 'Ontem, no pôr do sol, um homem também fez malabarismo com cinco facas na Mallory Square!' },
    { speaker: 'them', text: 'Ha! Now the sun is gone. Let’s eat something local.', pt: 'Ha! Agora o sol se foi. Vamos comer algo típico.' },
    { speaker: 'you', text: 'Locals eat fried ____ with lime and hot sauce, right? I want to try it.', answer: 'conch', wrong: ['conches', 'couch', 'conk of'], pt: 'Os moradores comem caramujo frito com limão e molho de pimenta, né? Quero provar.' },
    { speaker: 'them', text: 'And for dessert, the most famous dessert in Florida.', pt: 'E de sobremesa, a sobremesa mais famosa da Flórida.' },
    { speaker: 'you', text: 'Yesterday we ate key lime ____ on the porch. It was my favorite!', answer: 'pie', accepted: ['cake'], wrong: ['pies', 'pea', 'pay'], pt: 'Ontem a gente comeu torta de limão na varanda. Foi a minha favorita!' },
    { speaker: 'them', text: 'Goodbye, my friend! Take it easy on the road!', pt: 'Tchau, meu amigo! Vá com calma na estrada!' },
    { speaker: 'you', text: 'Thank you, Jo! I’ll never forget Key West.', wrong: ['Thank you, Jo! I’ll never forget of Key West.', 'Thanks you, Jo! I’ll never forget Key West.', 'Thank you, Jo! I’ll ever forget Key West.'], pt: 'Obrigado, Jo! Nunca vou esquecer Key West.' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const keyWestBosses: Dialogue[] = [downTheKeys, sunkenTreasure, hemingwayAndSunset]
