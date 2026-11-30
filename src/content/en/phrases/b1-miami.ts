import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Miami (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const miamiPhrases: Sense[] = [
  p('Make it a double', 'meɪk ɪt ə ˈdʌbəl', 'meɪk ɪt ə ˈdʌbəl', {
    definition: 'what you say to order twice the normal amount of a drink',
    definitionPt: 'Um cafezinho só não basta: você pede em dose dupla.',
    translationPt: 'Faz dose dupla',
    example: { text: 'One espresso, please. Actually, make it a ____!', answer: 'double', wrong: ['twice', 'two of', 'dual'], pt: 'Um expresso, por favor. Aliás, faz duplo!' },
    topics: ['food'],
  }),
  p('How do you say it in English?', 'haʊ du ju seɪ ɪt ɪn ˈɪŋɡlɪʃ', 'haʊ du ju seɪ ɪt ɪn ˈɪŋɡlɪʃ', {
    definition: 'a question to learn a word you only know in another language',
    definitionPt: 'Você sabe a palavra em espanhol ou português e quer aprender em inglês.',
    translationPt: 'Como se diz isso em inglês?',
    example: { text: '“Cafecito”? How do you ____ it in English?', answer: 'say', wrong: ['speak', 'tell', 'talk'], pt: '“Cafecito”? Como se diz isso em inglês?' },
    note: 'Com say não se usa “to me”; com tell, sim: Tell me how to say it.',
    topics: ['communication'],
  }),
  p('We’re on the guest list', 'wɪr ɑːn ðə ɡest lɪst', 'wɪər ɒn ðə ɡest lɪst', {
    definition: 'what you say at the door of a club or a party when the people inside already have your name',
    definitionPt: 'Na porta da balada, você avisa que o seu nome já está com a casa.',
    translationPt: 'Estamos na lista',
    example: { text: 'Hi! We’re on the guest ____. The name is Silva.', answer: 'list', wrong: ['line', 'lists', 'paper of'], pt: 'Oi! Estamos na lista. O nome é Silva.' },
    topics: ['communication', 'places'],
  }),
  p('Is there a dress code?', 'ɪz ðer ə dres koʊd', 'ɪz ðeər ə dres kəʊd', {
    definition: 'a question to know which clothes you must wear to go into a place',
    definitionPt: 'Antes de sair, você quer saber se o lugar exige algum tipo de roupa.',
    translationPt: 'Tem traje obrigatório?',
    example: { text: 'Can we go in shorts? Is there a dress ____?', answer: 'code', wrong: ['rule of', 'codes', 'cord'], pt: 'Dá para ir de bermuda? Tem traje obrigatório?' },
    topics: ['clothes', 'places'],
  }),
  p('Dress to impress', 'dres tə ɪmˈpres', 'dres tə ɪmˈpres', {
    definition: 'put on your best clothes so that people notice and admire you',
    definitionPt: 'A noite é especial e todo mundo vai caprichar no visual.',
    translationPt: 'Caprichem no visual',
    example: { text: 'Tonight we’re going to a fancy club, so dress to ____!', answer: 'impress', wrong: ['impressive', 'express', 'press of'], pt: 'Hoje a gente vai a uma balada chique, então capricha no visual!' },
    topics: ['clothes'],
  }),
  p('What’s the Wi-Fi password?', 'wʌts ðə ˈwaɪfaɪ ˈpæswɝːd', 'wɒts ðə ˈwaɪfaɪ ˈpɑːswɜːd', {
    definition: 'a question to get the secret word you need to use the internet in a place',
    definitionPt: 'Você chegou ao hotel ou ao café e quer usar a internet.',
    translationPt: 'Qual é a senha do Wi-Fi?',
    example: { text: 'Excuse me, what’s the Wi-Fi ____?', answer: 'password', wrong: ['passport', 'pass of', 'keyword'], pt: 'Com licença, qual é a senha do Wi-Fi?' },
    note: 'Wi-Fi se fala “uai-fai” em inglês.',
    topics: ['communication', 'places'],
  }),
  p('Can you turn up the AC?', 'kæn ju tɝːn ʌp ði ˌeɪˈsiː', 'kæn ju tɜːn ʌp ði ˌeɪˈsiː', {
    definition: 'a question to ask someone to make the air cooler in a room or a car',
    definitionPt: 'Está um calor de matar e você quer o ar-condicionado mais forte.',
    translationPt: 'Pode aumentar o ar-condicionado?',
    example: { text: 'It’s so hot in here! Can you turn ____ the AC?', answer: 'up', wrong: ['upper', 'of', 'in to'], pt: 'Está muito quente aqui! Pode aumentar o ar-condicionado?' },
    note: 'AC (“ei-si”) é o jeito curto de dizer air conditioning.',
    topics: ['home', 'transport'],
  }),
  p('Let’s hit the beach!', 'lets hɪt ðə biːtʃ', 'lets hɪt ðə biːtʃ', {
    definition: 'an informal way to invite your friends to go to the sea',
    definitionPt: 'O sol abriu e você chama os amigos para a praia.',
    translationPt: 'Bora pra praia!',
    example: { text: 'The sun is out. Let’s ____ the beach!', answer: 'hit', wrong: ['beat', 'hits', 'knock of'], pt: 'O sol saiu. Bora pra praia!' },
    note: 'Hit aqui não é bater: é “ir para”. Também se diz hit the road (pegar a estrada).',
    topics: ['nature', 'hobbies'],
  }),
  p('Can I take a rain check?', 'kæn aɪ teɪk ə reɪn tʃek', 'kæn aɪ teɪk ə reɪn tʃek', {
    definition: 'a polite way to say no to an invitation now, but maybe yes another day',
    definitionPt: 'Você recebe um convite, mas hoje não dá: fica para a próxima.',
    translationPt: 'Fica para a próxima?',
    example: { text: 'Dinner tonight? I’m really tired. Can I take a ____ check?', answer: 'rain', wrong: ['raining', 'rainy', 'storm'], pt: 'Jantar hoje? Estou muito cansado. Fica para a próxima?' },
    note: 'Vem do beisebol: quando chovia, o público ganhava um ingresso para outro jogo.',
    topics: ['communication'],
  }),
  p('What a small world!', 'wʌt ə smɔːl wɝːld', 'wɒt ə smɔːl wɜːld', {
    definition: 'what you say when you meet, far from home, someone who knows your town or your friends',
    definitionPt: 'Longe de casa, você conhece alguém da sua cidade.',
    translationPt: 'Que mundo pequeno!',
    example: { text: 'You’re from Santo André too? What a ____ world!', answer: 'small', wrong: ['little of', 'short', 'tiny'], pt: 'Você também é de Santo André? Que mundo pequeno!' },
    topics: ['people', 'feelings'],
  }),
]

const coffeeWindow: Sense = dialogue('miami-coffee-window', 'At a Cuban coffee window', {
  cefr: 'B1',
  summaryPt: 'Na janelinha do café cubano: cafezinho duplo, doce de goiaba e o sotaque da atendente',
  topics: ['food', 'communication'],
  dialogue: {
    scene: 'In Little Havana, you stop at a ventanita, a small window where a café sells coffee to the street.',
    scenePt: 'Em Little Havana, você para numa ventanita, a janelinha onde o café vende para quem passa na rua.',
    partner: { name: 'Yamilé, a atendente', icon: '👩🏽' },
    turns: [
      { speaker: 'them', text: 'Buenos días! Good morning! What can I get you?', pt: 'Bom dia! Bom dia! O que vai ser?' },
      { speaker: 'you', text: 'One espresso, please. Actually, make it a ____!', answer: 'double', wrong: ['twice', 'two of', 'dual'], pt: 'Um expresso, por favor. Aliás, faz duplo!' },
      { speaker: 'them', text: 'A double cafecito, coming up!', pt: 'Um cafezinho duplo, saindo!' },
      { speaker: 'you', text: '“Cafecito”? How do you ____ it in English?', answer: 'say', wrong: ['speak', 'tell', 'talk'], pt: '“Cafecito”? Como se diz isso em inglês?' },
      { speaker: 'them', text: 'A little coffee. But here, everybody says cafecito.', pt: 'Um cafezinho. Mas aqui todo mundo fala cafecito.' },
      { speaker: 'you', text: 'I see! Yesterday I ate a guava ____ with my coffee. Can I have one, too?', answer: 'pastry', wrong: ['pasta', 'pastries', 'paste'], pt: 'Entendi! Ontem comi um folhado de goiabada com o meu café. Pode me dar um também?' },
      { speaker: 'them', text: 'Of course. They are fresh from the oven.', pt: 'Claro. Acabaram de sair do forno.' },
      { speaker: 'you', text: 'Your English is great. You speak English with a Cuban ____.', answer: 'accent', wrong: ['accents', 'ascent', 'access'], pt: 'O seu inglês é ótimo. Você fala inglês com sotaque cubano.' },
      { speaker: 'them', text: 'Thank you! I speak Spanish at home and English at work.', pt: 'Obrigada! Falo espanhol em casa e inglês no trabalho.' },
      { speaker: 'you', text: 'Most people in Miami speak Spanish and English ____.', answer: 'fluently', accepted: ['well'], wrong: ['fluent', 'fluency', 'fluidly'], pt: 'A maioria das pessoas em Miami fala espanhol e inglês fluentemente.' },
      { speaker: 'them', text: 'That’s Miami! Enjoy your coffee.', pt: 'Isso é Miami! Aproveite o café.' },
    ],
  },
})

const nightclub: Sense = dialogue('miami-nightclub', 'At the door of a nightclub', {
  cefr: 'B1',
  summaryPt: 'Na porta da balada: o nome na lista, os documentos e o traje que a casa exige',
  topics: ['clothes', 'places'],
  dialogue: {
    scene: 'It is Saturday night in South Beach, and you arrive with a friend at a famous nightclub.',
    scenePt: 'É sábado à noite em South Beach, e você chega com um amigo a uma balada famosa.',
    partner: { name: 'Marcus, o segurança', icon: '🧑🏾' },
    turns: [
      { speaker: 'them', text: 'Good evening. Names, please?', pt: 'Boa noite. Nomes, por favor?' },
      { speaker: 'you', text: 'Hi! We’re on the guest ____. The name is Silva.', answer: 'list', wrong: ['line', 'lists', 'paper of'], pt: 'Oi! Estamos na lista. O nome é Silva.' },
      { speaker: 'them', text: 'Silva... yes, here you are. I need to see your IDs.', pt: 'Silva... sim, estão aqui. Preciso ver os documentos.' },
      { speaker: 'you', text: 'Sure. Here are our passports.', wrong: ['Sure. Here is our passports.', 'Sure. Here are ours passports.', 'Sure. There are our passports.'], pt: 'Claro. Aqui estão os nossos passaportes.' },
      { speaker: 'them', text: 'Thank you. But sorry, your friend can’t come in like that.', pt: 'Obrigado. Mas desculpe, o seu amigo não pode entrar assim.' },
      { speaker: 'you', text: 'Oh no. Can we go in shorts? Is there a dress ____?', answer: 'code', wrong: ['rule of', 'codes', 'cord'], pt: 'Ah, não. Dá para ir de bermuda? Tem traje obrigatório?' },
      { speaker: 'them', text: 'Yes. Long pants and real shoes. No flip-flops.', pt: 'Tem. Calça comprida e sapato de verdade. Nada de chinelo.' },
      { speaker: 'you', text: 'I told you! Tonight we’re going to a fancy club, so dress to ____!', answer: 'impress', wrong: ['impressive', 'express', 'press of'], pt: 'Eu avisei! Hoje a gente vai a uma balada chique, então capricha no visual!' },
      { speaker: 'them', text: 'Ha! Come back in the right clothes and you can come in.', pt: 'Ha! Voltem com a roupa certa e podem entrar.' },
      { speaker: 'you', text: 'No problem. We’ll be back in ten minutes.', wrong: ['No problem. We’ll be back in ten minutes ago.', 'No problem. We be back in ten minutes.', 'No problem. We’ll be back since ten minutes.'], pt: 'Sem problema. Voltamos em dez minutos.' },
    ],
  },
})

const frontDesk: Sense = dialogue('miami-front-desk', 'At the hotel front desk', {
  cefr: 'B1',
  summaryPt: 'Na recepção do hotel: a senha do Wi-Fi, o ar-condicionado, a praia e um convite para outro dia',
  topics: ['places', 'communication'],
  dialogue: {
    scene: 'It is a very hot morning, and you go down to the front desk of your hotel in Miami Beach.',
    scenePt: 'É uma manhã muito quente, e você desce até a recepção do seu hotel em Miami Beach.',
    partner: { name: 'Andrés, o recepcionista', icon: '🧑🏻' },
    turns: [
      { speaker: 'them', text: 'Good morning! How can I help you?', pt: 'Bom dia! Como posso ajudar?' },
      { speaker: 'you', text: 'Good morning. Excuse me, what’s the Wi-Fi ____?', answer: 'password', wrong: ['passport', 'pass of', 'keyword'], pt: 'Bom dia. Com licença, qual é a senha do Wi-Fi?' },
      { speaker: 'them', text: 'It’s on the card in your room: “sunshine”, all small letters.', pt: 'Está no cartão do seu quarto: “sunshine”, tudo minúsculo.' },
      { speaker: 'you', text: 'Thanks. And wow, it’s so hot in here! Can you turn ____ the AC?', answer: 'up', wrong: ['upper', 'of', 'in to'], pt: 'Obrigado. E nossa, está muito quente aqui! Pode aumentar o ar-condicionado?' },
      { speaker: 'them', text: 'Sure. Sorry, we have a heatwave this week.', pt: 'Claro. Desculpe, estamos com uma onda de calor esta semana.' },
      { speaker: 'you', text: 'Again? Last summer, during the ____, it was 38 degrees every day.', answer: 'heatwave', accepted: ['heat wave'], wrong: ['heat', 'heatwaves', 'hot wave'], pt: 'De novo? No verão passado, durante a onda de calor, fez 38 graus todo dia.' },
      { speaker: 'them', text: 'Today is a little cooler. It’s a great day for the beach.', pt: 'Hoje está um pouco mais fresco. É um ótimo dia para a praia.' },
      { speaker: 'you', text: 'Perfect. The sun is out. Let’s ____ the beach!', answer: 'hit', wrong: ['beat', 'hits', 'knock of'], pt: 'Perfeito. O sol saiu. Bora pra praia!' },
      { speaker: 'them', text: 'Enjoy! And tonight there is a salsa class by the pool. Do you want to join?', pt: 'Aproveite! E hoje à noite tem aula de salsa na piscina. Quer participar?' },
      { speaker: 'you', text: 'Hmm, I’m really tired. Can I take a ____ check?', answer: 'rain', wrong: ['raining', 'rainy', 'storm'], pt: 'Hum, estou muito cansado. Fica para a próxima?' },
      { speaker: 'them', text: 'Of course! There is another class on Friday.', pt: 'Claro! Tem outra aula na sexta.' },
    ],
  },
})

export const miamiDialogues: Sense[] = [coffeeWindow, nightclub, frontDesk]

const marisol = { name: 'Tía Marisol, a dona do café cubano', icon: '👵🏽' }

const littleHavana: Dialogue = {
  scene: 'In Little Havana, Tía Marisol, the owner of an old Cuban café, tells you the story of her family.',
  scenePt: 'Em Little Havana, Tía Marisol, a dona de um velho café cubano, conta a história da família dela.',
  partner: marisol,
  turns: [
    { speaker: 'them', text: '¡Hola, mi amor! Welcome to my café. I’m Marisol, but everybody calls me Tía.', pt: 'Olá, meu amor! Bem-vindo ao meu café. Sou a Marisol, mas todo mundo me chama de Tía.' },
    { speaker: 'you', text: 'Nice to meet you! In Little Havana, people drink Cuban ____ with a lot of sugar, right?', answer: 'espresso', accepted: ['coffee'], wrong: ['express', 'espressos', 'expresso of'], pt: 'Prazer! Em Little Havana, o pessoal toma cafezinho cubano com muito açúcar, né?' },
    { speaker: 'them', text: 'Yes! Sweet and strong. My parents brought this recipe from Havana in 1961.', pt: 'Isso! Doce e forte. Os meus pais trouxeram esta receita de Havana em 1961.' },
    { speaker: 'you', text: 'I read that many Cuban families ____ to Miami in the 1960s.', answer: 'immigrated', accepted: ['moved', 'came'], wrong: ['immigrate', 'immigrant', 'migrating'], pt: 'Eu li que muitas famílias cubanas imigraram para Miami nos anos 1960.' },
    { speaker: 'them', text: 'That’s right. They thought it was for a few months. They never went back.', pt: 'Isso mesmo. Achavam que seria por alguns meses. Nunca voltaram.' },
    { speaker: 'you', text: 'So they came to Miami and lived in ____ for the rest of their lives?', answer: 'exile', wrong: ['exit', 'exiles', 'island of'], pt: 'Então eles vieram para Miami e viveram no exílio pelo resto da vida?' },
    { speaker: 'them', text: 'Yes. But Miami became our home. Look at the little park across the street.', pt: 'Sim. Mas Miami virou a nossa casa. Olhe a pracinha do outro lado da rua.' },
    { speaker: 'you', text: 'Oh! Old men play ____ every afternoon in the little park.', answer: 'dominoes', wrong: ['domino', 'dominance', 'dice'], pt: 'Ah! Os senhores jogam dominó toda tarde na pracinha.' },
    { speaker: 'them', text: 'Every day! And next door, my cousin works with tobacco.', pt: 'Todo dia! E aqui do lado, o meu primo trabalha com tabaco.' },
    { speaker: 'you', text: 'I know! In Little Havana, you can watch a man roll each ____ by hand.', answer: 'cigar', wrong: ['cigars', 'sugar', 'cigarette'], pt: 'Eu sei! Em Little Havana, dá para ver um homem enrolar cada charuto à mão.' },
    { speaker: 'them', text: 'Exactly. Here we speak Spanish all day. But English, too.', pt: 'Exatamente. Aqui a gente fala espanhol o dia inteiro. Mas inglês também.' },
    { speaker: 'you', text: 'Most people in Miami speak Spanish and English ____.', answer: 'fluently', accepted: ['well'], wrong: ['fluent', 'fluency', 'fluidly'], pt: 'A maioria das pessoas em Miami fala espanhol e inglês fluentemente.' },
    { speaker: 'them', text: 'And now people come from everywhere: Haiti, Venezuela, Colombia, Brazil...', pt: 'E agora vem gente de todo lugar: Haiti, Venezuela, Colômbia, Brasil...' },
    { speaker: 'you', text: 'Miami is a ____ city where you hear Spanish, English and Creole.', answer: 'multicultural', accepted: ['diverse'], wrong: ['multiculture', 'multicolored', 'multiple'], choiceOnly: true, pt: 'Miami é uma cidade multicultural, onde se ouve espanhol, inglês e crioulo haitiano.' },
    { speaker: 'them', text: 'Yes, and this city opened its arms to all of us.', pt: 'Sim, e esta cidade abriu os braços para todos nós.' },
    { speaker: 'you', text: 'That’s beautiful. Miami ____ people from all over Latin America.', answer: 'embraces', accepted: ['welcomes'], wrong: ['embrace', 'embraced of', 'embarrasses'], pt: 'Que bonito. Miami acolhe gente de toda a América Latina.' },
    { speaker: 'them', text: 'Now try my guava pastry, mi amor.', pt: 'Agora prove o meu folhado de goiabada, meu amor.' },
    { speaker: 'you', text: 'Yesterday I ate a guava ____ with my coffee, and it was amazing!', answer: 'pastry', wrong: ['pasta', 'pastries', 'paste'], pt: 'Ontem eu comi um folhado de goiabada com o meu café, e estava incrível!' },
    { speaker: 'them', text: 'Wait until you try mine!', pt: 'Espere até provar o meu!' },
  ],
}

const oceanDrive: Dialogue = {
  scene: 'Tía Marisol walks with you on Ocean Drive and tells you how the old hotels came back to life.',
  scenePt: 'Tía Marisol passeia com você pela Ocean Drive e conta como os velhos hotéis voltaram à vida.',
  partner: marisol,
  turns: [
    { speaker: 'them', text: 'Today I’ll show you Ocean Drive. When I was young, it was very different.', pt: 'Hoje vou mostrar a Ocean Drive. Quando eu era jovem, era bem diferente.' },
    { speaker: 'you', text: 'Really? Now Ocean Drive is full of tall ____ trees and colorful hotels.', answer: 'palm', wrong: ['palms', 'pine', 'pump'], pt: 'É mesmo? Agora a Ocean Drive é cheia de palmeiras altas e hotéis coloridos.' },
    { speaker: 'them', text: 'Yes. But in the 1970s, the old hotels were ugly and empty.', pt: 'Sim. Mas nos anos 1970, os velhos hotéis estavam feios e vazios.' },
    { speaker: 'you', text: 'And then, in the 1980s, people ____ the old Art Deco hotels on Ocean Drive.', answer: 'renovated', accepted: ['restored', 'repaired'], wrong: ['renovate', 'innovated', 'renewing'], pt: 'E aí, nos anos 1980, as pessoas reformaram os velhos hotéis Art Deco da Ocean Drive.' },
    { speaker: 'them', text: 'Yes! Look at this one. Isn’t it pretty?', pt: 'Isso! Olhe este aqui. Não é bonito?' },
    { speaker: 'you', text: 'The ____ of this hotel is pink and white, in the Art Deco style.', answer: 'facade', accepted: ['front'], wrong: ['face', 'fasade', 'facades'], pt: 'A fachada deste hotel é rosa e branca, no estilo Art Deco.' },
    { speaker: 'them', text: 'All the buildings here have soft colors, like ice cream.', pt: 'Todos os prédios daqui têm cores suaves, como sorvete.' },
    { speaker: 'you', text: 'Yes, the Art Deco buildings are painted in ____ colors.', answer: 'pastel', wrong: ['pastels', 'pasta', 'plastic'], pt: 'É, os prédios Art Deco são pintados em tons pastel.' },
    { speaker: 'them', text: 'And at night, they turn on all the lights.', pt: 'E à noite eles acendem todas as luzes.' },
    { speaker: 'you', text: 'At night, the hotels on Ocean Drive shine with pink and blue ____ lights.', answer: 'neon', wrong: ['neons', 'nylon', 'new'], pt: 'À noite, os hotéis da Ocean Drive brilham com luzes de neon rosa e azul.' },
    { speaker: 'them', text: 'Look at that car! The people here love to show their money.', pt: 'Olhe aquele carro! O pessoal daqui adora mostrar o dinheiro.' },
    { speaker: 'you', text: 'Wow! He drives a ____ red sports car!', answer: 'flashy', wrong: ['flash', 'fleshy', 'flashily'], pt: 'Nossa! Ele dirige um carro esporte vermelho chamativo!' },
    { speaker: 'them', text: 'Ha! On this street, everybody wants to be seen.', pt: 'Ha! Nesta rua, todo mundo quer ser visto.' },
    { speaker: 'you', text: 'On Ocean Drive, rich people ____ their fancy cars.', answer: 'flaunt', accepted: ['show off'], wrong: ['flaunts', 'float', 'flout'], pt: 'Na Ocean Drive, os ricos ostentam os seus carros chiques.' },
    { speaker: 'them', text: 'And the young people skate on the path by the beach.', pt: 'E os jovens patinam no caminho da praia.' },
    { speaker: 'you', text: 'Me too! Yesterday we ____ along the beach path at sunset.', answer: 'skated', wrong: ['skate', 'skating', 'skied'], pt: 'Eu também! Ontem a gente patinou pela ciclovia da praia no pôr do sol.' },
    { speaker: 'them', text: 'Good for you! And your face is very brown now.', pt: 'Que bom! E o seu rosto está bem moreno agora.' },
    { speaker: 'you', text: 'Ha! After a week at the beach, we were all very ____.', answer: 'tanned', accepted: ['tan'], wrong: ['tanning', 'tank', 'tinned'], pt: 'Ha! Depois de uma semana na praia, estávamos todos bem bronzeados.' },
    { speaker: 'them', text: 'Just don’t forget your sunscreen, mi amor!', pt: 'Só não esqueça o protetor solar, meu amor!' },
  ],
}

const theBay: Dialogue = {
  scene: 'On your last night in Miami, Tía Marisol takes you on her nephew’s boat on Biscayne Bay, and then to a party.',
  scenePt: 'Na sua última noite em Miami, Tía Marisol leva você ao barco do sobrinho dela na baía de Biscayne e depois a uma festa.',
  partner: marisol,
  turns: [
    { speaker: 'them', text: 'Tonight my nephew takes us on his boat on the bay. Come!', pt: 'Hoje à noite o meu sobrinho leva a gente no barco dele pela baía. Venha!' },
    { speaker: 'you', text: 'Great! Yesterday we drove across the ____ from Miami to Miami Beach. Now we go by boat!', answer: 'causeway', accepted: ['bridge'], wrong: ['cause', 'causeways', 'cruise way'], pt: 'Ótimo! Ontem a gente atravessou de carro a via sobre a baía, de Miami até Miami Beach. Agora vamos de barco!' },
    { speaker: 'them', text: 'Look down! Something big is in the water.', pt: 'Olhe para baixo! Tem algo grande na água.' },
    { speaker: 'you', text: 'Wow! We saw a ____ swimming slowly near the boat!', answer: 'manatee', wrong: ['manatees', 'mantis', 'mandate'], pt: 'Uau! A gente viu um peixe-boi nadando devagar perto do barco!' },
    { speaker: 'them', text: 'They are very gentle. And look up! The birds are fishing.', pt: 'Eles são muito mansos. E olhe para cima! Os pássaros estão pescando.' },
    { speaker: 'you', text: 'Yes! Pelicans ____ low over the water, looking for fish.', answer: 'glide', accepted: ['fly'], wrong: ['glides', 'glad', 'gliding'], pt: 'É! Os pelicanos planam baixinho sobre a água, procurando peixe.' },
    { speaker: 'them', text: 'And there is the city. Take a photo!', pt: 'E lá está a cidade. Tire uma foto!' },
    { speaker: 'you', text: 'From the boat, we took photos of the Miami ____.', answer: 'skyline', wrong: ['sky', 'skylight', 'sideline'], pt: 'Do barco, a gente tirou fotos dos prédios de Miami.' },
    { speaker: 'them', text: 'It’s beautiful at night, no?', pt: 'É lindo à noite, não é?' },
    { speaker: 'you', text: 'Very! At night, the lights of the city ____ on the bay.', answer: 'sparkle', accepted: ['shine'], wrong: ['sparkles', 'spark of', 'speckle'], pt: 'Muito! À noite, as luzes da cidade cintilam na baía.' },
    { speaker: 'them', text: 'Now let’s go to a party. My nephew’s friends are on the roof of a hotel.', pt: 'Agora vamos a uma festa. Os amigos do meu sobrinho estão no terraço de um hotel.' },
    { speaker: 'you', text: 'Nice! Last week we watched the sunset from a ____ bar.', answer: 'rooftop', accepted: ['roof'], wrong: ['rooftops', 'root', 'rooster'], pt: 'Legal! Semana passada a gente viu o pôr do sol de um bar no terraço.' },
    { speaker: 'them', text: 'Don’t stay in the corner tonight. Talk to people!', pt: 'Não fique no canto hoje. Converse com as pessoas!' },
    { speaker: 'you', text: 'Don’t worry! Last time, at the rooftop party, we ____ with people from many countries.', answer: 'mingled', accepted: ['talked', 'danced'], wrong: ['mingle', 'mangled', 'mingling'], pt: 'Pode deixar! Da última vez, na festa no terraço, a gente se enturmou com gente de vários países.' },
    { speaker: 'them', text: 'Look, this is my nephew’s girlfriend. She’s from Santo André, in Brazil!', pt: 'Olhe, esta é a namorada do meu sobrinho. Ela é de Santo André, no Brasil!' },
    { speaker: 'you', text: 'You’re from Santo André too? What a ____ world!', answer: 'small', wrong: ['little of', 'short', 'tiny'], pt: 'Você também é de Santo André? Que mundo pequeno!' },
    { speaker: 'them', text: 'Ha! Now everybody, raise your glass. It’s your last night with us.', pt: 'Ha! Agora todo mundo levante o copo. É a sua última noite com a gente.' },
    { speaker: 'you', text: 'Raise your glasses and ____ to our trip!', answer: 'toast', accepted: ['drink'], wrong: ['toasts', 'taste', 'roast'], pt: 'Levantem os copos e brindem à nossa viagem!' },
    { speaker: 'them', text: 'To your trip! And come back to visit Tía Marisol!', pt: 'À sua viagem! E volte para visitar a Tía Marisol!' },
    { speaker: 'you', text: 'Thank you for everything, Marisol. I will miss you!', wrong: ['Thank you for everything, Marisol. I will miss of you!', 'Thanks you for everything, Marisol. I will miss you!', 'Thank you for all, Marisol. I will lose you!'], pt: 'Obrigado por tudo, Marisol. Vou sentir saudade!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const miamiBosses: Dialogue[] = [littleHavana, oceanDrive, theBay]
