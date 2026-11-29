import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// New Orleans (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const newOrleansPhrases: Sense[] = [
  p('Let the good times roll!', 'let ðə ɡʊd taɪmz roʊl', 'let ðə ɡʊd taɪmz rəʊl', {
    definition: 'what people in New Orleans say to start a party and have fun',
    definitionPt: 'Começou o Mardi Gras e todo mundo grita a frase da cidade.',
    translationPt: 'Que comece a festa!',
    example: { text: 'It’s Mardi Gras! Let the good times ____!', answer: 'roll', wrong: ['run', 'go on of', 'rolling'], pt: 'É Mardi Gras! Que comece a festa!' },
    note: 'Vem do francês cajun "Laissez les bons temps rouler".',
    topics: ['feelings', 'greetings'],
  }),
  p('Throw me something!', 'θroʊ mi ˈsʌmθɪŋ', 'θrəʊ mi ˈsʌmθɪŋ', {
    definition: 'what people shout to the floats in a parade to get beads and small gifts',
    definitionPt: 'No desfile, você grita para ganhar colares dos carros alegóricos.',
    translationPt: 'Joga alguma coisa para mim!',
    example: { text: 'Hey, mister! Throw me ____!', answer: 'something', wrong: ['anything of', 'some', 'somewhere'], pt: 'Ei, moço! Joga alguma coisa para mim!' },
    topics: ['communication', 'hobbies'],
  }),
  p('What’s the cover charge?', 'wʌts ðə ˈkʌvɚ tʃɑːrdʒ', 'wɒts ðə ˈkʌvə tʃɑːdʒ', {
    definition: 'a question to know how much you have to pay to enter a bar or a club',
    definitionPt: 'Na porta do bar com música ao vivo, você pergunta quanto é a entrada.',
    translationPt: 'Quanto é a entrada? (o couvert)',
    example: { text: 'Is there live music tonight? What’s the cover ____?', answer: 'charge', accepted: ['fee'], wrong: ['price of', 'charging', 'tax'], pt: 'Tem música ao vivo hoje? Quanto é a entrada?' },
    topics: ['money', 'music'],
  }),
  p('Is there live music tonight?', 'ɪz ðer laɪv ˈmjuːzɪk təˈnaɪt', 'ɪz ðeər laɪv ˈmjuːzɪk təˈnaɪt', {
    definition: 'a question to know if musicians are going to play in a bar or a restaurant',
    definitionPt: 'Você quer saber se vai ter banda tocando no bar.',
    translationPt: 'Tem música ao vivo hoje?',
    example: { text: 'Excuse me, is there ____ music tonight?', answer: 'live', wrong: ['living', 'alive', 'life'], pt: 'Com licença, tem música ao vivo hoje?' },
    note: 'Aqui live se fala "laiv", como em five, e não "liv" como o verbo to live.',
    topics: ['music', 'places'],
  }),
  p('Keep it down, please', 'kiːp ɪt daʊn pliːz', 'kiːp ɪt daʊn pliːz', {
    definition: 'a polite way to ask people to make less noise',
    definitionPt: 'São duas da manhã e o quarto ao lado está fazendo barulho.',
    translationPt: 'Menos barulho, por favor',
    example: { text: 'It’s two in the morning! Keep it ____, please.', answer: 'down', accepted: ['quiet'], wrong: ['low of', 'under', 'off'], pt: 'São duas da manhã! Menos barulho, por favor.' },
    topics: ['communication'],
  }),
  p('I’ve got goosebumps', 'aɪv ɡɑːt ˈɡuːsbʌmps', 'aɪv ɡɒt ˈɡuːsbʌmps', {
    definition: 'what you say when you feel cold, scared or very moved and your skin reacts',
    definitionPt: 'A história de fantasma é tão assustadora que você se arrepia.',
    translationPt: 'Estou arrepiado',
    example: { text: 'This ghost story is scary. I’ve got ____!', answer: 'goosebumps', wrong: ['chicken skin', 'goose skin', 'bumps of'], pt: 'Esta história de fantasma dá medo. Estou arrepiado!' },
    note: 'Em português é "pele de galinha"; em inglês é de ganso: goose.',
    topics: ['feelings', 'health'],
  }),
  p('Count me out', 'kaʊnt mi aʊt', 'kaʊnt mi aʊt', {
    definition: 'an informal way to say that you don’t want to take part in something',
    definitionPt: 'Os amigos querem visitar o cemitério à noite, mas você não vai.',
    translationPt: 'Tô fora',
    example: { text: 'A night tour of the cemetery? Count me ____!', answer: 'out', wrong: ['off', 'away', 'of'], pt: 'Um passeio noturno pelo cemitério? Tô fora!' },
    note: 'O contrário é Count me in! (Tô dentro!)',
    topics: ['communication'],
  }),
  p('It’s to die for!', 'ɪts tə daɪ fɔːr', 'ɪts tə daɪ fɔː', {
    definition: 'an informal way to say that something, often food, is extremely good',
    definitionPt: 'Você prova os doces do café e acha bons demais.',
    translationPt: 'É de comer rezando! É bom demais!',
    example: { text: 'You have to try the beignets. They’re to ____ for!', answer: 'die', wrong: ['dye', 'dead', 'death'], pt: 'Você tem que provar os beignets. São bons demais!' },
    topics: ['food', 'feelings'],
  }),
  p('Can I have it to go?', 'kæn aɪ hæv ɪt tə ɡoʊ', 'kæn aɪ hæv ɪt tə ɡəʊ', {
    definition: 'a question in a café or restaurant when you want to take your food with you',
    definitionPt: 'Você está com pressa e quer levar o pedido para viagem.',
    translationPt: 'Pode ser para viagem?',
    example: { text: 'I’m in a hurry. Can I have it to ____?', answer: 'go', wrong: ['walk', 'carry', 'leave'], pt: 'Estou com pressa. Pode ser para viagem?' },
    note: 'No Reino Unido também se diz takeaway: Is it to eat in or takeaway?',
    topics: ['food'],
  }),
  p('Where’s the nearest ATM?', 'werz ðə ˈnɪrɪst ˌeɪtiːˈem', 'weəz ðə ˈnɪərɪst ˌeɪtiːˈem', {
    definition: 'a question to find the closest machine where you can take out cash',
    definitionPt: 'Você precisa de dinheiro vivo e procura um caixa eletrônico.',
    translationPt: 'Onde fica o caixa eletrônico mais perto?',
    example: { text: 'I need cash. Where’s the ____ ATM?', answer: 'nearest', wrong: ['nearer', 'next of', 'most near'], pt: 'Preciso de dinheiro. Onde fica o caixa eletrônico mais perto?' },
    topics: ['money', 'places'],
  }),
]

const jazzClub: Sense = dialogue('new-orleans-jazz-club', 'At a jazz club', {
  cefr: 'B1',
  summaryPt: 'Na porta do clube de jazz: música ao vivo, o preço da entrada e os músicos que improvisam',
  topics: ['music', 'money'],
  dialogue: {
    scene: 'It is night on Frenchmen Street, and you stop at the door of a small jazz club.',
    scenePt: 'É noite na Frenchmen Street, e você para na porta de um pequeno clube de jazz.',
    partner: { name: 'Darnell, o porteiro', icon: '🧑🏿' },
    turns: [
      { speaker: 'them', text: 'Hey there! Welcome. Want to come in?', pt: 'E aí! Bem-vindo. Quer entrar?' },
      { speaker: 'you', text: 'Yes! Excuse me, is there ____ music tonight?', answer: 'live', wrong: ['living', 'alive', 'life'], pt: 'Quero! Com licença, tem música ao vivo hoje?' },
      { speaker: 'them', text: 'Every night! A brass band starts at nine.', pt: 'Toda noite! Uma banda de metais começa às nove.' },
      { speaker: 'you', text: 'Great. What’s the cover ____?', answer: 'charge', accepted: ['fee'], wrong: ['price of', 'charging', 'tax'], pt: 'Ótimo. Quanto é a entrada?' },
      { speaker: 'them', text: 'Ten dollars, and you have to buy one drink.', pt: 'Dez dólares, e você tem que comprar uma bebida.' },
      { speaker: 'you', text: 'Fair enough. I heard that every night, local musicians ____ in the bars of Frenchmen Street.', answer: 'jam', accepted: ['play'], wrong: ['jams', 'jamming', 'jelly'], pt: 'Justo. Ouvi dizer que toda noite os músicos da cidade tocam de improviso nos bares da Frenchmen Street.' },
      { speaker: 'them', text: 'That’s right. Nobody plans anything here. They just play.', pt: 'Isso mesmo. Ninguém planeja nada aqui. Eles só tocam.' },
      { speaker: 'you', text: 'Jazz musicians often ____ on stage, so every concert is different!', answer: 'improvise', wrong: ['improvisation', 'improvised of', 'improve'], pt: 'Os músicos de jazz costumam improvisar no palco, então cada show é diferente!' },
      { speaker: 'them', text: 'Exactly. Go in and enjoy!', pt: 'Exatamente. Entre e aproveite!' },
    ],
  },
})

const cafe: Sense = dialogue('new-orleans-cafe', 'Breakfast at a café', {
  cefr: 'B1',
  summaryPt: 'No café: beignets para viagem, um doce bom demais e o caixa eletrônico mais perto',
  topics: ['food', 'money'],
  dialogue: {
    scene: 'In the morning, you go to an old café in the French Quarter, famous for its sweets.',
    scenePt: 'De manhã, você vai a um café antigo do French Quarter, famoso pelos doces.',
    partner: { name: 'Jolene, a garçonete', icon: '👩🏼' },
    turns: [
      { speaker: 'them', text: 'Morning, sugar! What can I get you?', pt: 'Bom dia, querido! O que vai ser?' },
      { speaker: 'you', text: 'Hi! Everybody told me about the beignets. I want to try them.', wrong: ['Hi! Everybody told me about the beignets. I want try them.', 'Hi! Everybody said me about the beignets. I want to try them.', 'Hi! Everybody told me of the beignets. I want to try they.'], pt: 'Oi! Todo mundo me falou dos beignets. Quero provar.' },
      { speaker: 'them', text: 'Good choice. Three beignets and a coffee?', pt: 'Boa escolha. Três beignets e um café?' },
      { speaker: 'you', text: 'Yes. I’m in a hurry. Can I have it to ____?', answer: 'go', wrong: ['walk', 'carry', 'leave'], pt: 'Isso. Estou com pressa. Pode ser para viagem?' },
      { speaker: 'them', text: 'Sure. Careful, there is a lot of sugar on top.', pt: 'Claro. Cuidado, tem muito açúcar em cima.' },
      { speaker: 'you', text: 'I can see it! Last night we ate hot ____ with coffee at an old café, too.', answer: 'beignets', wrong: ['beignet', 'begnets', 'bagels'], pt: 'Estou vendo! Ontem à noite a gente também comeu beignets quentinhos com café num café antigo.' },
      { speaker: 'them', text: 'And? How were they?', pt: 'E aí? Que tal?' },
      { speaker: 'you', text: 'Amazing! They’re to ____ for!', answer: 'die', wrong: ['dye', 'dead', 'death'], pt: 'Incríveis! São bons demais!' },
      { speaker: 'them', text: 'Ha! Come back tomorrow.', pt: 'Ha! Volte amanhã.' },
      { speaker: 'you', text: 'I will. Oh, I need cash. Where’s the ____ ATM?', answer: 'nearest', accepted: ['closest'], wrong: ['nearer', 'next of', 'most near'], pt: 'Volto. Ah, preciso de dinheiro. Onde fica o caixa eletrônico mais perto?' },
      { speaker: 'them', text: 'Right across the street.', pt: 'Bem do outro lado da rua.' },
    ],
  },
})

const ghostTour: Sense = dialogue('new-orleans-ghost-tour', 'A ghost tour', {
  cefr: 'B1',
  summaryPt: 'No passeio de fantasmas: o hotel assombrado, o arrepio, o cemitério à noite e os jazigos acima do chão',
  topics: ['places', 'feelings'],
  dialogue: {
    scene: 'At night, you join a ghost tour in the French Quarter with a small group of tourists.',
    scenePt: 'À noite, você entra num passeio de fantasmas pelo French Quarter com um grupinho de turistas.',
    partner: { name: 'Silas, o guia de fantasmas', icon: '🕯️' },
    turns: [
      { speaker: 'them', text: 'Good evening, everybody. Tonight we visit the scariest places in the French Quarter.', pt: 'Boa noite a todos. Hoje vamos visitar os lugares mais assustadores do French Quarter.' },
      { speaker: 'you', text: 'Is it true? People say a ghost ____ this old hotel.', answer: 'haunts', accepted: ['lives in'], wrong: ['haunt', 'hunts', 'haunting'], pt: 'É verdade? Dizem que um fantasma assombra este hotel antigo.' },
      { speaker: 'them', text: 'Yes. A lady in a white dress walks on the third floor at midnight.', pt: 'Sim. Uma moça de vestido branco anda pelo terceiro andar à meia-noite.' },
      { speaker: 'you', text: 'Oh no. This ghost story is scary. I’ve got ____!', answer: 'goosebumps', wrong: ['chicken skin', 'goose skin', 'bumps of'], pt: 'Ai, não. Esta história de fantasma dá medo. Estou arrepiado!' },
      { speaker: 'them', text: 'Ha! And now we go to the cemetery.', pt: 'Ha! E agora vamos ao cemitério.' },
      { speaker: 'you', text: 'A night tour of the cemetery? Count me ____!', answer: 'out', wrong: ['off', 'away', 'of'], pt: 'Um passeio noturno pelo cemitério? Tô fora!' },
      { speaker: 'them', text: 'Don’t worry, it’s safe. Look, the tombs are above the ground.', pt: 'Não se preocupe, é seguro. Olhe, os túmulos ficam acima do chão.' },
      { speaker: 'you', text: 'Why does each family have a ____ above the ground in this cemetery?', answer: 'crypt', accepted: ['tomb'], wrong: ['script', 'crypts', 'cript'], pt: 'Por que cada família tem um jazigo acima do chão neste cemitério?' },
      { speaker: 'them', text: 'Because the ground here is very wet. There is water everywhere.', pt: 'Porque o chão aqui é muito molhado. Tem água por todo lado.' },
      { speaker: 'you', text: 'That makes sense. It’s spooky, but beautiful.', wrong: ['That make sense. It’s spooky, but beautiful.', 'That makes sense. Is spooky, but beautiful.', 'That does sense. It’s spooky, but beautiful.'], pt: 'Faz sentido. É sinistro, mas lindo.' },
    ],
  },
})

export const newOrleansDialogues: Sense[] = [jazzClub, cafe, ghostTour]

const trumpeter = { name: 'Big Earl, o trompetista', icon: '🎺' }

const jazzHistory: Dialogue = {
  scene: 'In the French Quarter, Big Earl, an old trumpet player, tells you the story of jazz.',
  scenePt: 'No French Quarter, Big Earl, um trompetista veterano, conta a história do jazz.',
  partner: trumpeter,
  turns: [
    { speaker: 'them', text: 'Hey, friend! I’m Big Earl. I’ve played the trumpet in this city for forty years.', pt: 'E aí, amigo! Sou o Big Earl. Toco trompete nesta cidade há quarenta anos.' },
    { speaker: 'you', text: 'Wow! They say Louis Armstrong played the ____ like nobody else.', answer: 'trumpet', wrong: ['trumpets', 'trompet', 'trunk'], pt: 'Uau! Dizem que Louis Armstrong tocava trompete como ninguém.' },
    { speaker: 'them', text: 'Louis was the king. And he was born right here.', pt: 'O Louis era o rei. E ele nasceu bem aqui.' },
    { speaker: 'you', text: 'Of course. New Orleans is the birthplace of ____.', answer: 'jazz', wrong: ['jazzy', 'jaz', 'blues of'], pt: 'Claro. Nova Orleans é o berço do jazz.' },
    { speaker: 'them', text: 'Yes. Our music started with African rhythms, French songs and church music.', pt: 'Sim. A nossa música começou com ritmos africanos, canções francesas e música de igreja.' },
    { speaker: 'you', text: 'So New Orleans music ____ French, Spanish and African flavors, like the food?', answer: 'blends', accepted: ['mixes', 'combines'], wrong: ['blend', 'blender', 'blinds'], pt: 'Então a música de Nova Orleans mistura sabores franceses, espanhóis e africanos, como a comida?' },
    { speaker: 'them', text: 'Exactly! And then jazz went everywhere.', pt: 'Exatamente! E depois o jazz foi para todo lugar.' },
    { speaker: 'you', text: 'Jazz from New Orleans ____ music all over the world.', answer: 'influenced', accepted: ['changed'], wrong: ['influence', 'influent', 'influenza'], pt: 'O jazz de Nova Orleans influenciou a música do mundo inteiro.' },
    { speaker: 'them', text: 'That’s right. Now listen to my friend on the corner.', pt: 'Isso mesmo. Agora escute o meu amigo ali na esquina.' },
    { speaker: 'you', text: 'Wow, the man on the corner plays the ____ for tips? He’s great!', answer: 'saxophone', accepted: ['sax'], wrong: ['saxophones', 'xylophone', 'saxofone'], pt: 'Nossa, o homem da esquina toca saxofone em troca de gorjetas? Ele é ótimo!' },
    { speaker: 'them', text: 'He is. And at night, we all play together in the bars.', pt: 'É mesmo. E à noite a gente toca junto nos bares.' },
    { speaker: 'you', text: 'Every night, local musicians ____ in the bars of Frenchmen Street, right?', answer: 'jam', accepted: ['play'], wrong: ['jams', 'jamming', 'jelly'], pt: 'Toda noite, os músicos da cidade tocam de improviso nos bares da Frenchmen Street, né?' },
    { speaker: 'them', text: 'Yes. Come with me tonight. My club is small, dark and full of smoke.', pt: 'Isso. Venha comigo hoje à noite. O meu clube é pequeno, escuro e cheio de fumaça.' },
    { speaker: 'you', text: 'I love it when the jazz club is small, dark and ____.', answer: 'smoky', wrong: ['smoke', 'smoked', 'smoking'], pt: 'Eu adoro quando o clube de jazz é pequeno, escuro e enfumaçado.' },
    { speaker: 'them', text: 'Ha! And when the music is good, people go crazy.', pt: 'Ha! E quando a música é boa, o pessoal enlouquece.' },
    { speaker: 'you', text: 'Last night, the fans cheered ____ when the band came back on stage.', answer: 'wildly', accepted: ['loudly'], wrong: ['wild', 'wilder', 'wildness'], pt: 'Ontem à noite, o público vibrou loucamente quando a banda voltou ao palco.' },
    { speaker: 'them', text: 'That’s New Orleans!', pt: 'Isso é Nova Orleans!' },
  ],
}

const mardiGras: Dialogue = {
  scene: 'It is Mardi Gras. Big Earl, the trumpet player, takes you to watch the parade from the street.',
  scenePt: 'É Mardi Gras. Big Earl, o trompetista, leva você para ver o desfile na rua.',
  partner: trumpeter,
  turns: [
    { speaker: 'them', text: 'It’s Mardi Gras! The biggest party in the United States!', pt: 'É Mardi Gras! A maior festa dos Estados Unidos!' },
    { speaker: 'you', text: 'Let the good times ____!', answer: 'roll', wrong: ['run', 'go on of', 'rolling'], pt: 'Que comece a festa!' },
    { speaker: 'them', text: 'Yes! Look, the floats are coming. Get ready.', pt: 'Isso! Olhe, os carros alegóricos estão chegando. Prepare-se.' },
    { speaker: 'you', text: 'People on the floats ____ colorful beads to the crowd!', answer: 'toss', accepted: ['throw'], wrong: ['tosses', 'tossing', 'toast'], pt: 'As pessoas nos carros alegóricos jogam colares coloridos para a multidão!' },
    { speaker: 'them', text: 'Raise your hands and shout!', pt: 'Levante as mãos e grite!' },
    { speaker: 'you', text: 'Hey, mister! Throw me ____!', answer: 'something', wrong: ['anything of', 'some', 'somewhere'], pt: 'Ei, moço! Joga alguma coisa para mim!' },
    { speaker: 'them', text: 'Ha! You got some! How many do you have now?', pt: 'Ha! Você pegou! Quantos você tem agora?' },
    { speaker: 'you', text: 'At Mardi Gras, I caught twenty ____ from the floats!', answer: 'beads', accepted: ['necklaces'], wrong: ['bead', 'beds', 'birds'], pt: 'No Mardi Gras, peguei vinte colares de contas dos carros alegóricos!' },
    { speaker: 'them', text: 'Not bad! Now here comes my band.', pt: 'Nada mal! Agora lá vem a minha banda.' },
    { speaker: 'you', text: 'Look! The brass band ____ down the street, and everybody followed.', answer: 'marched', accepted: ['walked', 'played'], wrong: ['march', 'marching', 'matched'], pt: 'Olhe! A banda de metais desfilou pela rua, e todo mundo foi atrás.' },
    { speaker: 'them', text: 'Yes! Come on, dance with us!', pt: 'Isso! Vem, dança com a gente!' },
    { speaker: 'you', text: 'Look, people started dancing ____ in the street!', answer: 'spontaneously', wrong: ['spontaneous', 'spontaneity', 'simultaneously'], pt: 'Olhe, as pessoas começaram a dançar espontaneamente na rua!' },
    { speaker: 'them', text: 'And they will dance all night. The music never stops.', pt: 'E vão dançar a noite toda. A música nunca para.' },
    { speaker: 'you', text: 'The music goes on ____ during Mardi Gras.', answer: 'endlessly', accepted: ['nonstop', 'forever'], wrong: ['endless', 'end', 'endlessness'], pt: 'A música não para durante o Mardi Gras.' },
    { speaker: 'them', text: 'Exactly. The whole city is one big party.', pt: 'Exatamente. A cidade inteira é uma grande festa.' },
    { speaker: 'you', text: 'The whole city feels ____ during Mardi Gras.', answer: 'festive', accepted: ['happy', 'alive'], wrong: ['festival', 'festivity', 'festively'], choiceOnly: true, pt: 'A cidade inteira fica em clima de festa durante o Mardi Gras.' },
    { speaker: 'them', text: 'Now you’re a real New Orleanian!', pt: 'Agora você é um nova-orleanense de verdade!' },
  ],
}

const afterTheStorm: Dialogue = {
  scene: 'Big Earl, the trumpet player, takes you to the bayou and tells you how the city came back after Hurricane Katrina.',
  scenePt: 'Big Earl, o trompetista, leva você ao bayou e conta como a cidade se reergueu depois do furacão Katrina.',
  partner: trumpeter,
  turns: [
    { speaker: 'them', text: 'Today I’ll show you another side of my city. Let’s take a boat out of town.', pt: 'Hoje vou mostrar outro lado da minha cidade. Vamos pegar um barco fora da cidade.' },
    { speaker: 'you', text: 'Great! I always wanted to go on a boat through the ____ with a local guide.', answer: 'bayou', accepted: ['swamp'], wrong: ['bayous', 'bijou', 'buyout'], pt: 'Ótimo! Eu sempre quis fazer um passeio de barco pelo bayou com um guia da região.' },
    { speaker: 'them', text: 'Here we are. Be careful with your hands. There are big animals in the water.', pt: 'Chegamos. Cuidado com as mãos. Tem bichos grandes na água.' },
    { speaker: 'you', text: 'Alligators! On the tour, we saw alligators in the ____.', answer: 'swamp', accepted: ['water', 'bayou'], wrong: ['swap', 'swamps', 'swan'], pt: 'Jacarés! No passeio, vimos jacarés no pântano.' },
    { speaker: 'them', text: 'Yes. This wet land also protects the city from storms.', pt: 'Sim. Esta terra alagada também protege a cidade das tempestades.' },
    { speaker: 'you', text: 'But not always. In 2005, the ____ broke and water covered most of the city.', answer: 'levee', wrong: ['levy', 'level', 'lever'], pt: 'Mas nem sempre. Em 2005, o dique rompeu e a água cobriu a maior parte da cidade.' },
    { speaker: 'them', text: 'Yes. Hurricane Katrina. I lost my house and my trumpet.', pt: 'Sim. O furacão Katrina. Perdi a minha casa e o meu trompete.' },
    { speaker: 'you', text: 'I’m so sorry. After the storm, the whole city ____ for the people it lost.', answer: 'grieved', accepted: ['cried', 'mourned'], wrong: ['grief', 'grieve', 'grieving'], pt: 'Sinto muito. Depois da tempestade, a cidade inteira chorou as pessoas que perdeu.' },
    { speaker: 'them', text: 'It did. But the music brought us back.', pt: 'Chorou. Mas a música trouxe a gente de volta.' },
    { speaker: 'you', text: 'Musicians helped ____ the city after the hurricane.', answer: 'revive', accepted: ['rebuild', 'save'], wrong: ['revival', 'revived', 'survive'], pt: 'Os músicos ajudaram a reanimar a cidade depois do furacão.' },
    { speaker: 'them', text: 'Yes. And when my old friend died, we played for him in the street.', pt: 'Sim. E quando o meu velho amigo morreu, tocamos para ele na rua.' },
    { speaker: 'you', text: 'So the family ____ their friend with a jazz funeral?', answer: 'mourned', wrong: ['mourning', 'morning', 'mourn'], pt: 'Então a família se despediu do amigo com um funeral de jazz?' },
    { speaker: 'them', text: 'Yes. First, my daughter sang a slow, sad song.', pt: 'Sim. Primeiro, a minha filha cantou uma música lenta e triste.' },
    { speaker: 'you', text: 'So she sang a ____ song, and then the band played happy music?', answer: 'soulful', accepted: ['sad', 'slow'], wrong: ['soul', 'soulfully', 'sole'], choiceOnly: true, pt: 'Então ela cantou uma música cheia de sentimento, e depois a banda tocou música alegre?' },
    { speaker: 'them', text: 'Exactly. The music changes, and everybody dances for life.', pt: 'Exatamente. A música muda, e todo mundo dança pela vida.' },
    { speaker: 'you', text: 'I see. The band played an ____ song and everybody started dancing.', answer: 'upbeat', accepted: ['happy', 'fast'], wrong: ['beat up', 'upbeats', 'offbeat'], choiceOnly: true, pt: 'Entendi. A banda tocou uma música animada e todo mundo começou a dançar.' },
    { speaker: 'them', text: 'Now let’s finish the day on the river. My cousin works on an old boat.', pt: 'Agora vamos terminar o dia no rio. O meu primo trabalha num barco antigo.' },
    { speaker: 'you', text: 'Perfect! Last year we took a dinner cruise on an old ____ on the Mississippi.', answer: 'steamboat', accepted: ['boat', 'riverboat'], wrong: ['steamer of', 'stem boat', 'steamboats'], pt: 'Perfeito! No ano passado, fizemos um passeio com jantar num velho barco a vapor no Mississippi.' },
    { speaker: 'them', text: 'Then you know it. Goodbye, my friend. Keep the music in your heart!', pt: 'Então você já conhece. Tchau, meu amigo. Guarde a música no coração!' },
    { speaker: 'you', text: 'I will, Earl. Thank you for everything!', wrong: ['I will, Earl. Thanks you for everything!', 'I will, Earl. Thank you for all thing!', 'I’ll will, Earl. Thank you for everything!'], pt: 'Vou guardar, Earl. Obrigado por tudo!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const newOrleansBosses: Dialogue[] = [jazzHistory, mardiGras, afterTheStorm]
