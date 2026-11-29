import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// San Antonio (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const sanAntonioPhrases: Sense[] = [
  p('Howdy!', 'ˈhaʊdi', 'ˈhaʊdi', {
    definition: 'a friendly and informal hello, very common in Texas and the South of the United States',
    definitionPt: 'O caubói cumprimenta você na entrada do rancho.',
    translationPt: 'Olá! E aí!',
    example: { text: '____, partner! Welcome to Texas!', answer: 'Howdy', wrong: ['Howday', 'Hallo', 'Hey of'], pt: 'E aí, parceiro! Bem-vindo ao Texas!' },
    note: 'Vem de "How do you do?". No Texas, você também vai ouvir y’all (vocês): How are y’all?',
    topics: ['greetings'],
  }),
  p('Remember the Alamo!', 'rɪˈmembɚ ðə ˈæləmoʊ', 'rɪˈmembə ðə ˈæləməʊ', {
    definition: 'the famous battle cry of the Texan army in 1836, still used today as a symbol of Texas',
    definitionPt: 'O grito de guerra que os texanos usaram na batalha de San Jacinto.',
    translationPt: 'Lembrem-se do Álamo!',
    example: { text: 'The soldiers shouted: “Remember the ____!”', answer: 'Alamo', wrong: ['Alamos', 'Alamo’s', 'Alamu'], pt: 'Os soldados gritaram: “Lembrem-se do Álamo!”' },
    topics: ['people', 'communication'],
  }),
  p('Everything is bigger in Texas', 'ˈevriθɪŋ ɪz ˈbɪɡɚ ɪn ˈteksəs', 'ˈevriθɪŋ ɪz ˈbɪɡə ɪn ˈteksəs', {
    definition: 'a popular saying about the huge size of things in Texas, from steaks to cars',
    definitionPt: 'O bife que chegou na mesa é enorme, e o garçom brinca com o ditado.',
    translationPt: 'No Texas tudo é maior',
    example: { text: 'Look at the size of this steak! Everything is ____ in Texas.', answer: 'bigger', wrong: ['more big', 'biggest', 'big'], pt: 'Olha o tamanho deste bife! No Texas tudo é maior.' },
    note: 'Adjetivo curto faz o comparativo com -er: big → bigger, hot → hotter. Nunca "more big".',
    topics: ['descriptions', 'places'],
  }),
  p('Can I pay by card?', 'kæn aɪ peɪ baɪ kɑːrd', 'kæn aɪ peɪ baɪ kɑːd', {
    definition: 'a question to know if a shop or a restaurant accepts payment without cash',
    definitionPt: 'Você está sem dinheiro vivo e quer pagar com cartão.',
    translationPt: 'Posso pagar com cartão?',
    example: { text: 'I don’t have cash. Can I pay by ____?', answer: 'card', wrong: ['cart', 'credit of', 'cards'], pt: 'Estou sem dinheiro. Posso pagar com cartão?' },
    note: 'Em inglês se paga BY card e IN cash: Can I pay in cash?',
    topics: ['money'],
  }),
  p('Could we get a table by the river?', 'kʊd wi ɡet ə ˈteɪbəl baɪ ðə ˈrɪvɚ', 'kʊd wi ɡet ə ˈteɪbl baɪ ðə ˈrɪvə', {
    definition: 'a polite question in a restaurant to sit next to the water',
    definitionPt: 'No River Walk, você quer uma mesa na beira do rio.',
    translationPt: 'Podemos ficar numa mesa na beira do rio?',
    example: { text: 'It’s a beautiful night. Could we get a table by the ____?', answer: 'river', wrong: ['rive', 'riverside of', 'rivers'], pt: 'A noite está linda. Podemos ficar numa mesa na beira do rio?' },
    note: 'by = ao lado de: a table by the window (perto da janela).',
    topics: ['food', 'places'],
  }),
  p('What’s in it?', 'wʌts ɪn ɪt', 'wɒts ɪn ɪt', {
    definition: 'a question to know the ingredients of a dish or a drink',
    definitionPt: 'O molho parece ótimo, mas você quer saber o que leva.',
    translationPt: 'O que tem nele? O que leva?',
    example: { text: 'This sauce looks great. What’s ____ it?', answer: 'in', wrong: ['on', 'of', 'at'], pt: 'Este molho parece ótimo. O que leva?' },
    topics: ['food'],
  }),
  p('I’m stuffed', 'aɪm stʌft', 'aɪm stʌft', {
    definition: 'an informal way to say that you ate so much that you can’t eat any more',
    definitionPt: 'O garçom oferece sobremesa, mas você não aguenta mais.',
    translationPt: 'Estou cheio, não cabe mais nada',
    example: { text: 'No dessert for me, thanks. I’m ____!', answer: 'stuffed', accepted: ['full'], wrong: ['stuff', 'stuffing', 'fulled'], pt: 'Sobremesa não, obrigado. Estou cheio!' },
    topics: ['food', 'feelings'],
  }),
  p('Let’s grab a bite', 'lets ɡræb ə baɪt', 'lets ɡræb ə baɪt', {
    definition: 'an informal way to invite someone to eat something quickly',
    definitionPt: 'Você está com fome e chama o amigo para comer alguma coisa rápida.',
    translationPt: 'Vamos comer alguma coisa',
    example: { text: 'I’m hungry. Let’s grab a ____ before the show.', answer: 'bite', wrong: ['bit', 'eat', 'bitten'], pt: 'Estou com fome. Vamos comer alguma coisa antes do show.' },
    topics: ['food', 'communication'],
  }),
  p('Can we split the bill?', 'kæn wi splɪt ðə bɪl', 'kæn wi splɪt ðə bɪl', {
    definition: 'a question in a restaurant when each person wants to pay a part of the total',
    definitionPt: 'Na hora de pagar, vocês querem dividir a conta.',
    translationPt: 'Podemos dividir a conta?',
    example: { text: 'Dinner was great. Can we ____ the bill?', answer: 'split', accepted: ['share', 'divide'], wrong: ['separate of', 'splitted', 'cut'], pt: 'O jantar estava ótimo. Podemos dividir a conta?' },
    note: 'split é irregular e não muda: split, split, split. Nunca "splitted".',
    topics: ['money', 'food'],
  }),
  p('Have a safe trip!', 'hæv ə seɪf trɪp', 'hæv ə seɪf trɪp', {
    definition: 'what you say to someone who is going to travel',
    definitionPt: 'Você se despede de um amigo que vai pegar a estrada.',
    translationPt: 'Boa viagem! Vá com Deus!',
    example: { text: 'Goodbye, my friend. Have a ____ trip!', answer: 'safe', accepted: ['good', 'nice', 'great'], wrong: ['save', 'safety', 'safely'], pt: 'Tchau, meu amigo. Boa viagem!' },
    topics: ['greetings', 'transport'],
  }),
]

const riverWalk: Sense = dialogue('san-antonio-river-walk', 'Dinner on the River Walk', {
  cefr: 'B1',
  summaryPt: 'No River Walk: a mesa na beira do rio, as fajitas, o molho, a sobremesa recusada e o cartão',
  topics: ['food', 'money'],
  dialogue: {
    scene: 'At night, you have dinner in a Tex-Mex restaurant on the River Walk, the famous walk along the river.',
    scenePt: 'À noite, você janta num restaurante tex-mex no River Walk, o famoso calçadão na beira do rio.',
    partner: { name: 'Miguel, o garçom', icon: '🧑🏽' },
    turns: [
      { speaker: 'them', text: 'Good evening! Welcome to the River Walk. Inside or outside?', pt: 'Boa noite! Bem-vindo ao River Walk. Dentro ou fora?' },
      { speaker: 'you', text: 'It’s a beautiful night. Could we get a table by the ____?', answer: 'river', wrong: ['rive', 'riverside of', 'rivers'], pt: 'A noite está linda. Podemos ficar numa mesa na beira do rio?' },
      { speaker: 'them', text: 'Of course. Here you go. Tonight’s special is grilled chicken with onions and peppers.', pt: 'Claro. Aqui está. O especial de hoje é frango grelhado com cebola e pimentão.' },
      { speaker: 'you', text: 'Great! Yesterday the chicken ____ came to the table on a hot pan. I loved it!', answer: 'fajitas', wrong: ['fajita', 'fajitos', 'fahitas'], pt: 'Ótimo! Ontem as fajitas de frango chegaram à mesa numa frigideira quente. Adorei!' },
      { speaker: 'them', text: 'Yes! And they come with tortillas made by hand.', pt: 'Isso! E vêm com tortilhas feitas à mão.' },
      { speaker: 'you', text: 'This sauce looks great. What’s ____ it?', answer: 'in', wrong: ['on', 'of', 'at'], pt: 'Este molho parece ótimo. O que leva?' },
      { speaker: 'them', text: 'Tomatoes, onion, chili and a family secret. ... How was everything?', pt: 'Tomate, cebola, pimenta e um segredo de família. ... Estava tudo bem?' },
      { speaker: 'you', text: 'Delicious! No dessert for me, thanks. I’m ____!', answer: 'stuffed', accepted: ['full'], wrong: ['stuff', 'stuffing', 'fulled'], pt: 'Delicioso! Sobremesa não, obrigado. Estou cheio!' },
      { speaker: 'them', text: 'Ha! Here is the check.', pt: 'Ha! Aqui está a conta.' },
      { speaker: 'you', text: 'Thanks. I don’t have cash. Can I pay by ____?', answer: 'card', wrong: ['cart', 'credit of', 'cards'], pt: 'Obrigado. Estou sem dinheiro. Posso pagar com cartão?' },
      { speaker: 'them', text: 'Sure. Enjoy the rest of your night!', pt: 'Claro. Aproveite o resto da noite!' },
    ],
  },
})

const ranchDay: Sense = dialogue('san-antonio-ranch', 'A day on a ranch', {
  cefr: 'B1',
  summaryPt: 'Num rancho: cumprimentar o caubói, aprender a selar o cavalo e ver o laço em ação',
  topics: ['animals', 'places'],
  dialogue: {
    scene: 'You spend a day on a big ranch outside San Antonio with a real cowboy.',
    scenePt: 'Você passa um dia num rancho grande perto de San Antonio, com um caubói de verdade.',
    partner: { name: 'Bill, o caubói', icon: '🐎' },
    turns: [
      { speaker: 'them', text: 'Hello there! Welcome to the ranch.', pt: 'Olá! Bem-vindo ao rancho.' },
      { speaker: 'you', text: '____, partner! Is this ranch very big?', answer: 'Howdy', wrong: ['Howday', 'Hallo', 'Hey of'], pt: 'E aí, parceiro! Este rancho é muito grande?' },
      { speaker: 'them', text: 'Pretty big. We have two thousand cows.', pt: 'Bem grande. Temos duas mil vacas.' },
      { speaker: 'you', text: 'Wow. So we are staying on a ____ with two thousand cows!', answer: 'ranch', accepted: ['farm'], wrong: ['branch', 'ranches', 'rench'], pt: 'Uau. Então vamos ficar num rancho com duas mil vacas!' },
      { speaker: 'them', text: 'Yep. Now let’s get you on a horse. First, the leather seat.', pt: 'Isso. Agora vamos colocar você num cavalo. Primeiro, o assento de couro.' },
      { speaker: 'you', text: 'So I put the ____ on the horse before I ride?', answer: 'saddle', wrong: ['sadle', 'saddles', 'seat of'], pt: 'Então eu coloco a sela no cavalo antes de montar?' },
      { speaker: 'them', text: 'Right. Now watch me catch that calf.', pt: 'Isso. Agora me veja pegar aquele bezerro.' },
      { speaker: 'you', text: 'Wow! The cowboy threw the ____ and caught the calf!', answer: 'lasso', accepted: ['rope'], wrong: ['lass', 'lassos', 'lace'], pt: 'Uau! O caubói jogou o laço e pegou o bezerro!' },
      { speaker: 'them', text: 'Want to try it?', pt: 'Quer tentar?' },
      { speaker: 'you', text: 'Maybe tomorrow. Today I just want to watch.', wrong: ['Maybe tomorrow. Today I just want watch.', 'Maybe tomorrow. Today I only want watching.', 'May be tomorrow. Today I just want to watch.'], pt: 'Talvez amanhã. Hoje só quero assistir.' },
    ],
  },
})

const fiesta: Sense = dialogue('san-antonio-fiesta', 'At the Fiesta', {
  cefr: 'B1',
  summaryPt: 'Na festa da cidade: comer algo rápido, as enchiladas, o mariachi, a sanfona e as duas línguas',
  topics: ['music', 'food'],
  dialogue: {
    scene: 'It is April, and the whole city is celebrating Fiesta San Antonio with food, music and parades.',
    scenePt: 'É abril, e a cidade inteira está comemorando a Fiesta San Antonio, com comida, música e desfiles.',
    partner: { name: 'Elena, uma moradora', icon: '💃🏽' },
    turns: [
      { speaker: 'them', text: 'Welcome to Fiesta San Antonio! Are you hungry?', pt: 'Bem-vindo à Fiesta San Antonio! Está com fome?' },
      { speaker: 'you', text: 'Yes! I’m hungry. Let’s grab a ____ before the parade.', answer: 'bite', wrong: ['bit', 'eat', 'bitten'], pt: 'Sim! Estou com fome. Vamos comer alguma coisa antes do desfile.' },
      { speaker: 'them', text: 'Try the food from that stand. It’s the best.', pt: 'Prove a comida daquela barraca. É a melhor.' },
      { speaker: 'you', text: 'OK. I ordered cheese ____ with red sauce. They look amazing!', answer: 'enchiladas', wrong: ['enchilada', 'enchilados', 'chiladas'], pt: 'Tá. Pedi enchiladas de queijo com molho vermelho. Parecem incríveis!' },
      { speaker: 'them', text: 'Listen! Do you hear the music? The band with big hats is coming.', pt: 'Escute! Está ouvindo a música? A banda de chapéus grandes está chegando.' },
      { speaker: 'you', text: 'I love it! Last night, a ____ band played at our table during dinner.', answer: 'mariachi', wrong: ['mariachis', 'mariache', 'mariage'], pt: 'Eu adoro! Ontem à noite, uma banda de mariachi tocou na nossa mesa durante o jantar.' },
      { speaker: 'them', text: 'And now they are playing Tejano music. Listen to that instrument.', pt: 'E agora estão tocando música tejana. Escute aquele instrumento.' },
      { speaker: 'you', text: 'Nice! In Tejano music, the ____ is very important, right?', answer: 'accordion', wrong: ['accordeon', 'according', 'accordions'], pt: 'Que legal! Na música tejana, a sanfona é muito importante, né?' },
      { speaker: 'them', text: 'Yes. And here, everyone speaks Spanish and English.', pt: 'Sim. E aqui todo mundo fala espanhol e inglês.' },
      { speaker: 'you', text: 'I noticed! Many people in San Antonio are ____ in English and Spanish.', answer: 'bilingual', wrong: ['bilingue', 'bilingually', 'bi-language'], pt: 'Eu percebi! Muita gente em San Antonio é bilíngue em inglês e espanhol.' },
      { speaker: 'them', text: 'Exactly. The city is very proud of its Mexican roots.', pt: 'Exatamente. A cidade tem muito orgulho das raízes mexicanas.' },
    ],
  },
})

export const sanAntonioDialogues: Sense[] = [riverWalk, ranchDay, fiesta]

const ranger = { name: 'Maria, a guarda-parque do Álamo', icon: '🎖️' }

const alamoSiege: Dialogue = {
  scene: 'Maria, a park ranger, tells you the story of the siege of the Alamo, inside the old chapel.',
  scenePt: 'Maria, uma guarda-parque, conta a história do cerco do Álamo, dentro da velha capela.',
  partner: ranger,
  turns: [
    { speaker: 'them', text: 'Welcome to the Alamo! I’m Maria, a park ranger. This is the most famous building in Texas.', pt: 'Bem-vindo ao Álamo! Sou a Maria, guarda-parque. Este é o prédio mais famoso do Texas.' },
    { speaker: 'you', text: 'Wow! The old ____ of the Alamo is the most famous building in Texas, and it’s so small!', answer: 'chapel', accepted: ['church'], wrong: ['chapter', 'chapels', 'chaple'], pt: 'Uau! A velha capela do Álamo é o prédio mais famoso do Texas, e é tão pequena!' },
    { speaker: 'them', text: 'Yes. In 1836, Texas was part of Mexico.', pt: 'Sim. Em 1836, o Texas fazia parte do México.' },
    { speaker: 'you', text: 'So Texas was Mexican ____ until 1836?', answer: 'territory', accepted: ['land'], wrong: ['terrier', 'territorial', 'terror'], pt: 'Então o Texas foi território mexicano até 1836?' },
    { speaker: 'them', text: 'Right. Many people from the United States moved here before that.', pt: 'Isso. Muita gente dos Estados Unidos se mudou para cá antes disso.' },
    { speaker: 'you', text: 'Many ____ came from the United States to Texas in the 1820s, right?', answer: 'settlers', accepted: ['families', 'people'], wrong: ['settler', 'settings', 'sellers'], pt: 'Muitos colonos vieram dos Estados Unidos para o Texas nos anos 1820, né?' },
    { speaker: 'them', text: 'Exactly. Then they wanted to be independent, and the Mexican army came.', pt: 'Exatamente. Depois eles quiseram a independência, e o exército mexicano veio.' },
    { speaker: 'you', text: 'And thousands of soldiers ____ the Alamo.', answer: 'besieged', accepted: ['surrounded', 'attacked'], wrong: ['besiege', 'siege', 'besieging'], pt: 'E milhares de soldados cercaram o Álamo.' },
    { speaker: 'them', text: 'Yes. And the men inside stayed. For how long, do you know?', pt: 'Sim. E os homens lá dentro ficaram. Por quanto tempo, você sabe?' },
    { speaker: 'you', text: 'The ____ of the Alamo lasted thirteen days.', answer: 'siege', wrong: ['seat', 'sieges', 'seige'], pt: 'O cerco do Álamo durou treze dias.' },
    { speaker: 'them', text: 'Right. And they were very few.', pt: 'Isso. E eles eram muito poucos.' },
    { speaker: 'you', text: 'So about two hundred men ____ for thirteen days?', answer: 'resisted', accepted: ['fought'], wrong: ['resist', 'resistance', 'insisted'], pt: 'Então cerca de duzentos homens resistiram por treze dias?' },
    { speaker: 'them', text: 'Yes, against an army of thousands.', pt: 'Sim, contra um exército de milhares.' },
    { speaker: 'you', text: 'The defenders were ____: two hundred men against thousands.', answer: 'outnumbered', wrong: ['numbered', 'outnumber', 'innumerable'], pt: 'Os defensores estavam em menor número: duzentos homens contra milhares.' },
    { speaker: 'them', text: 'And the Mexican general asked them to give up.', pt: 'E o general mexicano pediu que eles se entregassem.' },
    { speaker: 'you', text: 'But the defenders of the Alamo refused to ____.', answer: 'surrender', accepted: ['give up'], wrong: ['surrended', 'surrendered', 'render'], pt: 'Mas os defensores do Álamo se recusaram a se render.' },
    { speaker: 'them', text: 'Exactly. On the last day, the attack came early in the morning.', pt: 'Exatamente. No último dia, o ataque veio de madrugada.' },
    { speaker: 'you', text: 'The ____ of the Alamo lasted only ninety minutes, right?', answer: 'battle', accepted: ['fight'], wrong: ['bottle', 'battles', 'battel'], pt: 'A batalha do Álamo durou só noventa minutos, né?' },
    { speaker: 'them', text: 'Yes. Almost all the defenders died.', pt: 'Sim. Quase todos os defensores morreram.' },
  ],
}

const sanJacinto: Dialogue = {
  scene: 'Outside the Alamo, Maria, the park ranger, tells you about the heroes and how Texas became independent.',
  scenePt: 'Do lado de fora do Álamo, Maria, a guarda-parque, fala dos heróis e de como o Texas ficou independente.',
  partner: ranger,
  turns: [
    { speaker: 'them', text: 'Many famous men died at the Alamo. Do you know Davy Crockett?', pt: 'Muitos homens famosos morreram no Álamo. Você conhece o Davy Crockett?' },
    { speaker: 'you', text: 'Yes! Davy Crockett is a ____ in Texas.', answer: 'hero', accepted: ['legend'], wrong: ['heroes', 'hearo', 'heroic'], pt: 'Sim! Davy Crockett é um herói no Texas.' },
    { speaker: 'them', text: 'Right. Like the others, he gave his life for Texas.', pt: 'Isso. Como os outros, ele deu a vida pelo Texas.' },
    { speaker: 'you', text: 'They ____ their lives for their ideas.', answer: 'sacrificed', accepted: ['gave'], wrong: ['sacrifice', 'sacrificial', 'sacred'], pt: 'Eles sacrificaram a vida pelas suas ideias.' },
    { speaker: 'them', text: 'People say they fought like lions.', pt: 'Dizem que eles lutaram como leões.' },
    { speaker: 'you', text: 'The defenders fought ____ until the end.', answer: 'fiercely', accepted: ['bravely'], wrong: ['fierce', 'fiercly', 'firstly'], pt: 'Os defensores lutaram ferozmente até o fim.' },
    { speaker: 'them', text: 'Yes. It was very brave, even though they lost.', pt: 'Sim. Foi muito corajoso, mesmo eles perdendo.' },
    { speaker: 'you', text: 'The defenders made a ____ stand, but they lost.', answer: 'heroic', accepted: ['brave'], wrong: ['hero', 'heroically', 'heroism'], pt: 'Os defensores resistiram de forma heroica, mas perderam.' },
    { speaker: 'them', text: 'But six weeks later, the Texans won at San Jacinto.', pt: 'Mas seis semanas depois os texanos venceram em San Jacinto.' },
    { speaker: 'you', text: 'The Texans ____ the Mexican army at San Jacinto in 1836.', answer: 'defeated', accepted: ['beat'], wrong: ['defeat', 'defected', 'defeating'], pt: 'Os texanos derrotaram o exército mexicano em San Jacinto em 1836.' },
    { speaker: 'them', text: 'Yes. And during the battle, they shouted something famous.', pt: 'Sim. E durante a batalha eles gritaram algo famoso.' },
    { speaker: 'you', text: 'I know! The soldiers shouted: “Remember the ____!”', answer: 'Alamo', wrong: ['Alamos', 'Alamo’s', 'Alamu'], pt: 'Eu sei! Os soldados gritaram: “Lembrem-se do Álamo!”' },
    { speaker: 'them', text: 'Exactly! That day changed everything.', pt: 'Exatamente! Aquele dia mudou tudo.' },
    { speaker: 'you', text: 'The ____ at San Jacinto made Texas independent.', answer: 'victory', accepted: ['win'], wrong: ['victim', 'victorious', 'victories'], pt: 'A vitória em San Jacinto tornou o Texas independente.' },
    { speaker: 'them', text: 'And then Texas became a country, with its own president.', pt: 'E então o Texas virou um país, com presidente próprio.' },
    { speaker: 'you', text: 'Texas was an independent ____ for almost ten years.', answer: 'republic', accepted: ['country', 'nation'], wrong: ['public', 'republican', 'repúblic'], pt: 'O Texas foi uma república independente por quase dez anos.' },
    { speaker: 'them', text: 'Right. In 1845, it joined the United States. But you still see the Texas flag everywhere.', pt: 'Isso. Em 1845, entrou para os Estados Unidos. Mas até hoje a bandeira do Texas está em todo lugar.' },
    { speaker: 'you', text: 'Texans ____ fly their state flag in front of their houses.', answer: 'proudly', wrong: ['proud', 'pride', 'prouder'], pt: 'Os texanos hasteiam com orgulho a bandeira do estado na frente de casa.' },
    { speaker: 'them', text: 'Exactly. Today the Alamo is a special place for every Texan.', pt: 'Exatamente. Hoje o Álamo é um lugar especial para todo texano.' },
    { speaker: 'you', text: 'The Alamo is a ____ place for Texans.', answer: 'legendary', accepted: ['special', 'famous', 'sacred'], wrong: ['legend', 'legendarily', 'legendery'], choiceOnly: true, pt: 'O Álamo é um lugar lendário para os texanos.' },
  ],
}

const missionsAndFrontier: Dialogue = {
  scene: 'Maria, the park ranger, takes you to the old Spanish missions, tells you about the Wild West and walks with you by the river.',
  scenePt: 'Maria, a guarda-parque, leva você às velhas missões espanholas, conta do velho oeste e caminha com você na beira do rio.',
  partner: ranger,
  turns: [
    { speaker: 'them', text: 'Today, let’s visit the old missions. The Spanish built them three hundred years ago.', pt: 'Hoje vamos visitar as velhas missões. Os espanhóis construíram há trezentos anos.' },
    { speaker: 'you', text: 'They ____ the old mission church after many years of work, right?', answer: 'restored', accepted: ['repaired', 'rebuilt'], wrong: ['restore', 'restaurant', 'rested'], pt: 'Eles restauraram a velha igreja da missão depois de muitos anos de trabalho, né?' },
    { speaker: 'them', text: 'Yes. Now it looks like it did in the 1700s.', pt: 'Sim. Agora ela está como era no século 18.' },
    { speaker: 'you', text: 'San Antonio is proud of its Spanish and Mexican ____.', answer: 'heritage', accepted: ['history', 'culture'], wrong: ['heritance', 'heritages', 'hermitage'], pt: 'San Antonio se orgulha da sua herança espanhola e mexicana.' },
    { speaker: 'them', text: 'Exactly. Two hundred years ago, this was the edge of the country.', pt: 'Exatamente. Há duzentos anos, aqui era o limite do país.' },
    { speaker: 'you', text: 'In the 1800s, Texas was the wild ____ of the United States.', answer: 'frontier', wrong: ['front', 'frontiers', 'frontera'], pt: 'No século 19, o Texas era a fronteira selvagem dos Estados Unidos.' },
    { speaker: 'them', text: 'Yes. Families crossed the country with horses and wagons.', pt: 'Sim. Famílias atravessavam o país com cavalos e carroças.' },
    { speaker: 'you', text: 'The ____ crossed the country in wagons pulled by horses.', answer: 'pioneers', accepted: ['settlers'], wrong: ['pioneer', 'pioners', 'pioneering'], pt: 'Os pioneiros atravessaram o país em carroças puxadas por cavalos.' },
    { speaker: 'them', text: 'And then came the cowboys and the cows.', pt: 'E depois vieram os caubóis e as vacas.' },
    { speaker: 'you', text: 'In the past, cowboys ____ cattle from Texas to Kansas.', answer: 'herded', accepted: ['moved', 'drove'], wrong: ['herd', 'heard', 'herding'], pt: 'Antigamente, os caubóis levavam o gado do Texas até o Kansas.' },
    { speaker: 'them', text: 'Right. Today you can still see a lot of cows here.', pt: 'Isso. Até hoje dá para ver muita vaca por aqui.' },
    { speaker: 'you', text: 'You can see ____ everywhere in the Texas countryside.', answer: 'cattle', accepted: ['cows'], wrong: ['cattles', 'cattels', 'castle'], pt: 'Dá para ver gado em todo lugar no interior do Texas.' },
    { speaker: 'them', text: 'Life in the countryside is very different from the city.', pt: 'A vida no campo é bem diferente da cidade.' },
    { speaker: 'you', text: 'Life in ____ Texas is quiet and simple.', answer: 'rural', wrong: ['rurally', 'rurals', 'royal'], pt: 'A vida no interior do Texas é tranquila e simples.' },
    { speaker: 'them', text: 'True. Now let’s go back to the city and walk by the river.', pt: 'É verdade. Agora vamos voltar para a cidade e caminhar na beira do rio.' },
    { speaker: 'you', text: 'Great! In the evening, we ____ along the River Walk. It was beautiful.', answer: 'strolled', accepted: ['walked'], wrong: ['stroll', 'strolling', 'trolled'], pt: 'Ótimo! À noite, a gente passeou pelo River Walk. Foi lindo.' },
    { speaker: 'them', text: 'The River Walk is my favorite place at night.', pt: 'O River Walk é o meu lugar preferido à noite.' },
    { speaker: 'you', text: 'The River Walk is ____ at night, with lights in the trees.', answer: 'charming', accepted: ['beautiful', 'lovely', 'magical'], wrong: ['charmed', 'charm', 'charmingly'], choiceOnly: true, pt: 'O River Walk é encantador à noite, com luzes nas árvores.' },
    { speaker: 'them', text: 'And do you see those tall trees by the water?', pt: 'E está vendo aquelas árvores altas na beira da água?' },
    { speaker: 'you', text: 'Yes. Old ____ trees give shade along the river.', answer: 'cypress', wrong: ['cypresses', 'cyprus', 'express'], pt: 'Estou. Ciprestes antigos fazem sombra ao longo do rio.' },
    { speaker: 'them', text: 'Thank you for visiting San Antonio! Have a safe trip!', pt: 'Obrigada por visitar San Antonio! Boa viagem!' },
    { speaker: 'you', text: 'Thank you for everything, Maria. I’ll never forget the Alamo.', wrong: ['Thank you for everything, Maria. I’ll never forget of the Alamo.', 'Thanks you for everything, Maria. I’ll never forget the Alamo.', 'Thank you for all, Maria. I never will forget the Alamo.'], pt: 'Obrigado por tudo, Maria. Nunca vou esquecer o Álamo.' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const sanAntonioBosses: Dialogue[] = [alamoSiege, sanJacinto, missionsAndFrontier]
