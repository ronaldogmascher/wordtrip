import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Mexico City (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const mexicoCityPhrases: Sense[] = [
  p('How do I get to the museum?', 'haʊ duː aɪ ɡet tə ðə mjuˈziːəm', 'haʊ duː aɪ ɡet tə ðə mjuˈziːəm', {
    definition: 'a question to ask for directions to a place',
    definitionPt: 'Você está no centro e não sabe o caminho até o museu.',
    translationPt: 'Como eu chego ao museu?',
    example: { text: 'Excuse me, how do I ____ to the Frida Kahlo Museum?', answer: 'get', wrong: ['arrive', 'reach to', 'come'], pt: 'Com licença, como eu chego ao Museu Frida Kahlo?' },
    note: 'get to = chegar a. Serve para qualquer lugar: How do I get to the station? To the airport?',
    topics: ['places', 'transport'],
  }),
  p('Which line goes downtown?', 'wɪtʃ laɪn ɡoʊz ˌdaʊnˈtaʊn', 'wɪtʃ laɪn ɡəʊz ˌdaʊnˈtaʊn', {
    definition: 'a question in the metro to know which train goes to the center of the city',
    definitionPt: 'No metrô, você quer saber que linha vai para o centro.',
    translationPt: 'Que linha vai para o centro?',
    example: { text: 'Sorry, which ____ goes downtown? The pink one or the blue one?', answer: 'line', wrong: ['row', 'queue', 'lane'], pt: 'Desculpe, que linha vai para o centro? A rosa ou a azul?' },
    note: 'downtown é o centro da cidade, sem "to": go downtown, live downtown.',
    topics: ['transport', 'places'],
  }),
  p('Is this seat taken?', 'ɪz ðɪs siːt ˈteɪkən', 'ɪz ðɪs siːt ˈteɪkən', {
    definition: 'a polite question to know if you can sit in the free place next to someone',
    definitionPt: 'Tem uma cadeira vazia do lado de alguém e você quer sentar.',
    translationPt: 'Este lugar está ocupado?',
    example: { text: 'Excuse me, is this ____ taken? Can I sit here?', answer: 'seat', wrong: ['chair of', 'sit', 'seating'], pt: 'Com licença, este lugar está ocupado? Posso sentar aqui?' },
    note: 'A resposta mais comum quando está livre: No, go ahead! (Não, pode sentar!)',
    topics: ['communication', 'transport'],
  }),
  p('Could you take a picture of us?', 'kʊd ju teɪk ə ˈpɪktʃɚ əv ʌs', 'kʊd ju teɪk ə ˈpɪktʃə əv ʌs', {
    definition: 'a polite question to ask someone to photograph you and your friends',
    definitionPt: 'Você e seus amigos querem uma foto juntos na frente da catedral.',
    translationPt: 'Você pode tirar uma foto da gente?',
    example: { text: 'We’re in front of the cathedral! Could you take a ____ of us?', answer: 'picture', accepted: ['photo'], wrong: ['foto', 'painting', 'pictures'], pt: 'Estamos na frente da catedral! Você pode tirar uma foto da gente?' },
    note: 'Em inglês se "pega" a foto: take a picture, nunca "pull" nem "draw".',
    topics: ['communication', 'hobbies'],
  }),
  p('What is this made of?', 'wʌt ɪz ðɪs meɪd əv', 'wɒt ɪz ðɪs meɪd ɒv', {
    definition: 'a question to find out the material or the ingredients in something',
    definitionPt: 'No mercado, você vê uma caveira colorida e quer saber do que é feita.',
    translationPt: 'Do que isto é feito?',
    example: { text: 'This skull is so colorful! What is it made ____?', answer: 'of', wrong: ['in', 'by', 'for'], pt: 'Esta caveira é tão colorida! Do que ela é feita?' },
    note: 'A resposta usa o mesmo of: It’s made of sugar. It’s made of wood.',
    topics: ['communication', 'food'],
  }),
  p('Not too spicy, please', 'nɑːt tuː ˈspaɪsi pliːz', 'nɒt tuː ˈspaɪsi pliːz', {
    definition: 'what you say when you order food and you want only a little pepper',
    definitionPt: 'Na barraca de tacos, você pede para não vir muito ardido.',
    translationPt: 'Não muito apimentado, por favor',
    example: { text: 'Two tacos with chili sauce, but not too ____, please.', answer: 'spicy', accepted: ['hot'], wrong: ['spice', 'spiced', 'peppered'], pt: 'Dois tacos com molho de pimenta, mas não muito apimentado, por favor.' },
    note: 'hot pode ser quente ou apimentado. Para não ter dúvida, use spicy.',
    topics: ['food'],
  }),
  p('I think I’m lost', 'aɪ θɪŋk aɪm lɔːst', 'aɪ θɪŋk aɪm lɒst', {
    definition: 'what you say when you don’t know where you are or how to go somewhere',
    definitionPt: 'Você andou demais e não sabe mais onde está.',
    translationPt: 'Acho que estou perdido',
    example: { text: 'Excuse me, I think I’m ____. Where is the metro station?', answer: 'lost', wrong: ['lose', 'losing', 'loosed'], pt: 'Com licença, acho que estou perdido. Onde fica a estação de metrô?' },
    topics: ['places', 'communication'],
  }),
  p('It’s packed!', 'ɪts pækt', 'ɪts pækt', {
    definition: 'an informal way to say that a place is very full of people',
    definitionPt: 'O vagão do metrô está tão cheio que não cabe mais ninguém.',
    translationPt: 'Está lotado! Está entupido de gente!',
    example: { text: 'Look at the metro at rush hour. It’s ____!', answer: 'packed', accepted: ['crowded', 'full'], wrong: ['packing', 'package', 'pack'], pt: 'Olha o metrô na hora do rush. Está lotado!' },
    topics: ['places', 'transport'],
  }),
  p('Keep the change', 'kiːp ðə tʃeɪndʒ', 'kiːp ðə tʃeɪndʒ', {
    definition: 'what you say when you pay and you don’t want the extra money back',
    definitionPt: 'Você paga o táxi com uma nota grande e deixa o resto de gorjeta.',
    translationPt: 'Pode ficar com o troco',
    example: { text: 'Here are a hundred pesos. Keep the ____!', answer: 'change', wrong: ['rest', 'money back', 'coins'], pt: 'Aqui estão cem pesos. Pode ficar com o troco!' },
    note: 'Troco é change, não "rest". Para pedir o troco: Can I have my change, please?',
    topics: ['money'],
  }),
  p('Cheers!', 'tʃɪrz', 'tʃɪəz', {
    definition: 'what you say when people touch glasses before they drink together',
    definitionPt: 'Na mesa do bar, todo mundo levanta o copo para brindar.',
    translationPt: 'Saúde! (no brinde)',
    example: { text: 'Let’s raise our glasses. ____!', answer: 'Cheers', wrong: ['Health', 'Cheer', 'Salute'], pt: 'Vamos levantar os copos. Saúde!' },
    note: 'No Reino Unido, cheers também quer dizer obrigado ou tchau, bem informal.',
    topics: ['greetings', 'food'],
  }),
]

const metro: Sense = dialogue('mexico-city-metro', 'Taking the metro', {
  cefr: 'B1',
  summaryPt: 'No metrô: achar a estação, a linha certa, a baldeação e a passagem',
  topics: ['transport', 'places'],
  dialogue: {
    scene: 'You are in the historic center of Mexico City and want to go to Coyoacán by metro.',
    scenePt: 'Você está no centro histórico da Cidade do México e quer ir de metrô até Coyoacán.',
    partner: { name: 'Luis, um passageiro', icon: '🧔🏽' },
    turns: [
      { speaker: 'them', text: 'You look a little confused. Can I help you?', pt: 'Você parece meio confuso. Posso ajudar?' },
      { speaker: 'you', text: 'Yes, please. I think I’m ____. Where is the metro station?', answer: 'lost', wrong: ['lose', 'losing', 'loosed'], pt: 'Sim, por favor. Acho que estou perdido. Onde fica a estação de metrô?' },
      { speaker: 'them', text: 'It’s right there, behind the cathedral. Where are you going?', pt: 'É logo ali, atrás da catedral. Para onde você vai?' },
      { speaker: 'you', text: 'To Coyoacán. Which ____ goes there?', answer: 'line', wrong: ['row', 'queue', 'lane'], pt: 'Para Coyoacán. Que linha vai para lá?' },
      { speaker: 'them', text: 'Take the blue line. But it doesn’t go straight there.', pt: 'Pegue a linha azul. Mas ela não vai direto.' },
      { speaker: 'you', text: 'So to get to the museum, I have to ____ at the next station?', answer: 'transfer', accepted: ['change'], wrong: ['transport', 'transferring', 'transfers'], pt: 'Então para chegar ao museu eu tenho que fazer baldeação na próxima estação?' },
      { speaker: 'them', text: 'Yes, change to the green line. And the ticket is cheap.', pt: 'Isso, troque para a linha verde. E a passagem é barata.' },
      { speaker: 'you', text: 'I know! The metro ____ is only five pesos, one of the cheapest in the world.', answer: 'fare', wrong: ['fair', 'far', 'fares'], pt: 'Eu sei! A passagem do metrô custa só cinco pesos, uma das mais baratas do mundo.' },
      { speaker: 'them', text: 'Exactly. But be careful, it’s rush hour now.', pt: 'Exatamente. Mas cuidado, agora é hora do rush.' },
      { speaker: 'you', text: 'Wow, look at the train. It’s ____!', answer: 'packed', accepted: ['crowded', 'full'], wrong: ['packing', 'package', 'pack'], pt: 'Nossa, olha o trem. Está lotado!' },
      { speaker: 'them', text: 'Ha! Welcome to Mexico City! Have a good trip.', pt: 'Ha! Bem-vindo à Cidade do México! Boa viagem.' },
    ],
  },
})

const tacoStand: Sense = dialogue('mexico-city-taco-stand', 'At a taco stand', {
  cefr: 'B1',
  summaryPt: 'Na barraca de tacos: pedir lugar, escolher o molho sem exagerar na pimenta e deixar o troco',
  topics: ['food', 'money'],
  dialogue: {
    scene: 'It is late at night, and you stop at a busy taco stand on the street.',
    scenePt: 'É tarde da noite, e você para numa barraca de tacos cheia, na rua.',
    partner: { name: 'Don Chucho, o taqueiro', icon: '👨🏽‍🍳' },
    turns: [
      { speaker: 'them', text: 'Good evening! What would you like?', pt: 'Boa noite! O que vai ser?' },
      { speaker: 'you', text: 'Two tacos, please. Is this ____ taken? Can I sit here?', answer: 'seat', wrong: ['chair of', 'sit', 'seating'], pt: 'Dois tacos, por favor. Este lugar está ocupado? Posso sentar aqui?' },
      { speaker: 'them', text: 'Sure, sit down. Do you want the red sauce?', pt: 'Claro, senta aí. Quer o molho vermelho?' },
      { speaker: 'you', text: 'Is it hot? I heard this sauce has three kinds of ____, so it’s very spicy.', answer: 'chili', accepted: ['pepper'], wrong: ['chilly', 'chile of', 'chilling'], pt: 'É ardido? Ouvi dizer que este molho tem três tipos de pimenta, então é muito apimentado.' },
      { speaker: 'them', text: 'Yes! It’s very hot. Many tourists cry.', pt: 'É! É muito ardido. Muitos turistas choram.' },
      { speaker: 'you', text: 'Then the red sauce, but not too ____, please.', answer: 'spicy', accepted: ['hot'], wrong: ['spice', 'spiced', 'peppered'], pt: 'Então o molho vermelho, mas não muito apimentado, por favor.' },
      { speaker: 'them', text: 'Here you go. Two tacos with a little sauce. That’s forty pesos.', pt: 'Aqui está. Dois tacos com um pouquinho de molho. São quarenta pesos.' },
      { speaker: 'you', text: 'Here are fifty pesos. Keep the ____!', answer: 'change', wrong: ['rest', 'money back', 'coins'], pt: 'Aqui estão cinquenta pesos. Pode ficar com o troco!' },
      { speaker: 'them', text: 'Thank you! Enjoy your tacos.', pt: 'Obrigado! Bom apetite.' },
    ],
  },
})

const luchaNight: Sense = dialogue('mexico-city-lucha-libre', 'A night of lucha libre', {
  cefr: 'B1',
  summaryPt: 'Na luta livre: pedir uma foto, ver os lutadores mascarados e brindar com a torcida',
  topics: ['sports', 'hobbies'],
  dialogue: {
    scene: 'You go to a lucha libre show, the Mexican wrestling with masks, and sit next to a big fan.',
    scenePt: 'Você vai a uma noite de lucha libre, a luta livre mexicana com máscaras, e senta do lado de uma grande fã.',
    partner: { name: 'Valeria, fã de luta livre', icon: '🙋🏽‍♀️' },
    turns: [
      { speaker: 'them', text: 'Is this your first lucha libre night?', pt: 'É a sua primeira noite de luta livre?' },
      { speaker: 'you', text: 'Yes! Could you take a ____ of us with the ring behind?', answer: 'picture', accepted: ['photo'], wrong: ['foto', 'painting', 'pictures'], pt: 'É! Você pode tirar uma foto da gente com o ringue atrás?' },
      { speaker: 'them', text: 'Sure! Smile! ... Look, the first fight is starting.', pt: 'Claro! Sorriam! ... Olha, a primeira luta está começando.' },
      { speaker: 'you', text: 'Wow! The ____ wore a silver mask and jumped from the ropes!', answer: 'wrestler', accepted: ['fighter'], wrong: ['wrestle', 'wrestling', 'westler'], pt: 'Uau! O lutador usava uma máscara prateada e pulou das cordas!' },
      { speaker: 'them', text: 'That’s El Ángel, my favorite. The masks are very important here.', pt: 'Esse é o El Ángel, o meu preferido. As máscaras são muito importantes aqui.' },
      { speaker: 'you', text: 'Everybody is shouting! The fans at the wrestling match are loud and ____.', answer: 'passionate', accepted: ['excited', 'crazy'], wrong: ['passion', 'passioned', 'passionately'], pt: 'Todo mundo está gritando! Os torcedores na luta livre são barulhentos e apaixonados.' },
      { speaker: 'them', text: 'Of course! He won! Come on, let’s get a drink.', pt: 'Claro! Ele ganhou! Vem, vamos tomar alguma coisa.' },
      { speaker: 'you', text: 'Great idea. Let’s raise our glasses. ____!', answer: 'Cheers', wrong: ['Health', 'Cheer', 'Salute'], pt: 'Boa ideia. Vamos levantar os copos. Saúde!' },
    ],
  },
})

export const mexicoCityDialogues: Sense[] = [metro, tacoStand, luchaNight]

const artGuide = { name: 'Rosa, a guia de arte', icon: '👩🏽‍🎨' }

const blueHouse: Dialogue = {
  scene: 'Rosa, an art guide, shows you the Blue House, where the painter Frida Kahlo lived.',
  scenePt: 'Rosa, uma guia de arte, mostra a Casa Azul, onde morou a pintora Frida Kahlo.',
  partner: artGuide,
  turns: [
    { speaker: 'them', text: 'Welcome to the Blue House, where Frida Kahlo was born and lived. I’m Rosa, your guide.', pt: 'Bem-vindo à Casa Azul, onde Frida Kahlo nasceu e morou. Sou a Rosa, sua guia.' },
    { speaker: 'you', text: 'Wow! Frida’s house is painted a ____ blue.', answer: 'vivid', accepted: ['bright', 'beautiful', 'strong'], wrong: ['vivacious', 'vividly', 'alive'], choiceOnly: true, pt: 'Uau! A casa da Frida é pintada de um azul vibrante.' },
    { speaker: 'them', text: 'Yes. Inside you can see her paintings, her clothes and her bed.', pt: 'Sim. Lá dentro dá para ver os quadros, as roupas e a cama dela.' },
    { speaker: 'you', text: 'I read that Frida painted more than fifty ____ of herself.', answer: 'portraits', accepted: ['pictures', 'paintings'], wrong: ['portrait', 'portraiture', 'portrays'], pt: 'Eu li que Frida pintou mais de cinquenta retratos de si mesma.' },
    { speaker: 'them', text: 'That’s true. Why do you think she painted herself so much?', pt: 'É verdade. Por que você acha que ela se pintava tanto?' },
    { speaker: 'you', text: 'I think Frida ____ painted herself, because she spent a lot of time alone.', answer: 'mostly', accepted: ['mainly'], wrong: ['most', 'almost', 'mostlier'], pt: 'Acho que Frida pintava principalmente a si mesma, porque passava muito tempo sozinha.' },
    { speaker: 'them', text: 'Exactly. When she was eighteen, she had a terrible bus accident.', pt: 'Exatamente. Aos dezoito anos, ela sofreu um acidente de ônibus terrível.' },
    { speaker: 'you', text: 'And after her bus accident, Frida’s body never ____ completely, right?', answer: 'healed', accepted: ['recovered'], wrong: ['heal', 'healthy', 'healing'], pt: 'E depois do acidente de ônibus, o corpo de Frida nunca sarou completamente, né?' },
    { speaker: 'them', text: 'Right. She had more than thirty operations. But she never stopped working.', pt: 'Isso. Ela passou por mais de trinta cirurgias. Mas nunca parou de trabalhar.' },
    { speaker: 'you', text: 'Frida painted with great ____, even when she was in bed.', answer: 'courage', accepted: ['bravery'], wrong: ['courageous', 'encourage', 'corage'], pt: 'Frida pintava com muita coragem, mesmo quando estava de cama.' },
    { speaker: 'them', text: 'Yes. She used a mirror over her bed. Her paintings show her pain, but also her strength.', pt: 'Sim. Ela usava um espelho em cima da cama. Os quadros mostram a dor dela, mas também a força.' },
    { speaker: 'you', text: 'So Frida Kahlo ____ her pain in her paintings.', answer: 'expressed', accepted: ['showed'], wrong: ['express', 'expression', 'expressive'], pt: 'Então Frida Kahlo expressava a sua dor nos quadros.' },
    { speaker: 'them', text: 'Exactly. And her husband, Diego Rivera, was also a famous painter.', pt: 'Exatamente. E o marido dela, Diego Rivera, também foi um pintor famoso.' },
    { speaker: 'you', text: 'Frida and Diego had a difficult ____, but they loved each other.', answer: 'marriage', accepted: ['relationship'], wrong: ['married', 'marry', 'mariage'], pt: 'Frida e Diego tiveram um casamento difícil, mas se amavam.' },
    { speaker: 'them', text: 'Very difficult! They got divorced and married again a year later.', pt: 'Muito difícil! Eles se divorciaram e se casaram de novo um ano depois.' },
    { speaker: 'you', text: 'I heard that Frida was ____ because Diego had other girlfriends.', answer: 'jealous', accepted: ['angry', 'sad'], wrong: ['jealousy', 'zealous', 'jealously'], pt: 'Ouvi dizer que Frida tinha ciúme porque Diego tinha outras namoradas.' },
    { speaker: 'them', text: 'That’s true. She also fought for women’s rights.', pt: 'É verdade. Ela também lutou pelos direitos das mulheres.' },
    { speaker: 'you', text: 'Yes, Frida believed that women and men should be ____.', answer: 'equal', wrong: ['equality', 'equally', 'same of'], pt: 'Sim, Frida acreditava que mulheres e homens deviam ser iguais.' },
    { speaker: 'them', text: 'You know a lot about her! Let’s go to the garden.', pt: 'Você sabe muito sobre ela! Vamos ao jardim.' },
    { speaker: 'you', text: 'Thank you, Rosa. This house is full of stories.', wrong: ['Thank you, Rosa. This house is full with stories.', 'Thank you, Rosa. This house is fully of stories.', 'Thanks you, Rosa. This house is full of histories.'], pt: 'Obrigado, Rosa. Esta casa é cheia de histórias.' },
  ],
}

const historicCenter: Dialogue = {
  scene: 'Rosa, the art guide, walks with you around the historic center and shows you the murals of Diego Rivera.',
  scenePt: 'Rosa, a guia de arte, caminha com você pelo centro histórico e mostra os murais de Diego Rivera.',
  partner: artGuide,
  turns: [
    { speaker: 'them', text: 'Today we are in the Zócalo, the main square. Five hundred years ago, this was the Aztec capital.', pt: 'Hoje estamos no Zócalo, a praça principal. Quinhentos anos atrás, aqui era a capital asteca.' },
    { speaker: 'you', text: 'And the Spanish ____ the Aztec city in 1521, right?', answer: 'conquered', accepted: ['destroyed'], wrong: ['conquer', 'conquest', 'conquering'], pt: 'E os espanhóis conquistaram a cidade asteca em 1521, né?' },
    { speaker: 'them', text: 'Yes. They built the cathedral with stones from the Aztec temples.', pt: 'Sim. Eles construíram a catedral com pedras dos templos astecas.' },
    { speaker: 'you', text: 'Is it true that the ____ in the main square is slowly sinking into the ground?', answer: 'cathedral', accepted: ['church'], wrong: ['cathedrals', 'catedral', 'church of'], pt: 'É verdade que a catedral da praça principal está afundando aos poucos no chão?' },
    { speaker: 'them', text: 'Yes! The city was built on a lake. Now, let’s go inside the building next to it.', pt: 'É! A cidade foi construída em cima de um lago. Agora vamos entrar no prédio ao lado.' },
    { speaker: 'you', text: 'I know this place! The National ____ has murals that tell the history of Mexico.', answer: 'Palace', wrong: ['Palaces', 'Pallace', 'Place'], pt: 'Eu conheço este lugar! O Palácio Nacional tem murais que contam a história do México.' },
    { speaker: 'them', text: 'Exactly. Look at this wall. It’s huge!', pt: 'Exatamente. Olhe esta parede. É enorme!' },
    { speaker: 'you', text: 'Diego Rivera painted a huge ____ on the walls of the palace, didn’t he?', answer: 'mural', accepted: ['painting'], wrong: ['wall', 'murals', 'moral'], pt: 'Diego Rivera pintou um mural enorme nas paredes do palácio, não foi?' },
    { speaker: 'them', text: 'Yes, and it shows many moments of our history, like the French army.', pt: 'Sim, e ele mostra muitos momentos da nossa história, como o exército francês.' },
    { speaker: 'you', text: 'The French army ____ Mexico in 1862, but it lost the battle of Puebla.', answer: 'invaded', accepted: ['attacked'], wrong: ['invade', 'invasion', 'invading'], pt: 'O exército francês invadiu o México em 1862, mas perdeu a batalha de Puebla.' },
    { speaker: 'them', text: 'Exactly. That’s why we celebrate the fifth of May. And when did Mexico become free?', pt: 'Exatamente. Por isso comemoramos o Cinco de Maio. E quando o México ficou livre?' },
    { speaker: 'you', text: 'Mexico became ____ from Spain in 1821.', answer: 'independent', accepted: ['free'], wrong: ['independence', 'independently', 'depend'], pt: 'O México ficou independente da Espanha em 1821.' },
    { speaker: 'them', text: 'Very good! And then, in 1910, another war started.', pt: 'Muito bem! E depois, em 1910, começou outra guerra.' },
    { speaker: 'you', text: 'Yes, the Mexican ____ started in 1910 and lasted ten years.', answer: 'Revolution', wrong: ['Revolutionary', 'Evolution', 'Revolt of'], pt: 'Sim, a Revolução Mexicana começou em 1910 e durou dez anos.' },
    { speaker: 'them', text: 'Exactly. Now let’s walk to the Palace of Fine Arts.', pt: 'Exatamente. Agora vamos caminhar até o Palácio de Belas Artes.' },
    { speaker: 'you', text: 'Wow, the Palace of Fine Arts is an ____ white building.', answer: 'elegant', accepted: ['amazing', 'enormous'], wrong: ['elegance', 'elegantly', 'elegante'], choiceOnly: true, pt: 'Uau, o Palácio de Belas Artes é um prédio branco elegante.' },
    { speaker: 'them', text: 'Inside, there are paintings and photos from all over Mexico.', pt: 'Lá dentro há quadros e fotos do México inteiro.' },
    { speaker: 'you', text: 'Great! And there is a new photo ____ at the museum this month.', answer: 'exhibition', accepted: ['exhibit', 'show'], wrong: ['exhibitor', 'exhibitions', 'exhibiting'], pt: 'Ótimo! E tem uma exposição nova de fotos no museu este mês.' },
    { speaker: 'them', text: 'Yes. And look at this painting. Many people think it’s a masterpiece.', pt: 'Sim. E olhe este quadro. Muita gente acha que é uma obra-prima.' },
    { speaker: 'you', text: 'Honestly, I don’t understand ____ art. It’s only lines and circles!', answer: 'abstract', accepted: ['modern'], wrong: ['abstraction', 'abstractly', 'extract'], pt: 'Sinceramente, eu não entendo arte abstrata. São só linhas e círculos!' },
    { speaker: 'them', text: 'Ha! You are not the only one.', pt: 'Ha! Você não é o único.' },
  ],
}

const dayOfTheDead: Dialogue = {
  scene: 'It is the Day of the Dead. Rosa, the art guide, takes you through Coyoacán and the big city at night.',
  scenePt: 'É Dia dos Mortos. Rosa, a guia de arte, leva você por Coyoacán e pela cidade grande à noite.',
  partner: artGuide,
  turns: [
    { speaker: 'them', text: 'Welcome to Coyoacán! Today is the Day of the Dead, the most important party of the year.', pt: 'Bem-vindo a Coyoacán! Hoje é o Dia dos Mortos, a festa mais importante do ano.' },
    { speaker: 'you', text: 'Coyoacán is a colorful ____ with markets and old houses. I love it!', answer: 'district', accepted: ['neighborhood', 'area', 'place'], wrong: ['distinct', 'districts', 'destrict'], pt: 'Coyoacán é um bairro colorido, com mercados e casas antigas. Adorei!' },
    { speaker: 'them', text: 'Look at the market. It’s full of sugar skulls.', pt: 'Olhe o mercado. Está cheio de caveiras de açúcar.' },
    { speaker: 'you', text: 'Yes! The market ____ hundreds of colorful sugar skulls for the Day of the Dead.', answer: 'displays', accepted: ['shows', 'sells', 'has'], wrong: ['display', 'displaying', 'displayed of'], pt: 'É! O mercado exibe centenas de caveiras coloridas de açúcar para o Dia dos Mortos.' },
    { speaker: 'them', text: 'Do you know why there are skulls everywhere?', pt: 'Você sabe por que tem caveira em todo lugar?' },
    { speaker: 'you', text: 'Because for the Day of the Dead, people make ____ out of sugar?', answer: 'skulls', wrong: ['skull', 'scales', 'skeletons of'], pt: 'Porque no Dia dos Mortos as pessoas fazem caveiras de açúcar?' },
    { speaker: 'them', text: 'Yes, and they write the names of the dead on them. Look at this table with flowers.', pt: 'Sim, e escrevem nelas os nomes dos mortos. Olhe esta mesa com flores.' },
    { speaker: 'you', text: 'My friend’s family built an ____ with photos of her grandparents, too.', answer: 'altar', wrong: ['alter', 'altars', 'alto'], pt: 'A família da minha amiga também montou um altar com fotos dos avós dela.' },
    { speaker: 'them', text: 'Beautiful. Families put food, flowers and water there for the spirits.', pt: 'Que lindo. As famílias colocam ali comida, flores e água para os espíritos.' },
    { speaker: 'you', text: 'And at night, the cemetery is full of ____ and orange flowers, right?', answer: 'candles', accepted: ['lights', 'people'], wrong: ['candle', 'candies', 'candels'], pt: 'E à noite o cemitério fica cheio de velas e flores laranja, né?' },
    { speaker: 'them', text: 'Exactly. Let’s take a taxi to the cemetery. Oh no, look at the traffic!', pt: 'Exatamente. Vamos de táxi até o cemitério. Ah não, olhe o trânsito!' },
    { speaker: 'you', text: 'The traffic in Mexico City is ____ at rush hour.', answer: 'chaotic', accepted: ['crazy', 'terrible', 'awful'], wrong: ['chaos', 'chaotically', 'caotic'], pt: 'O trânsito na Cidade do México é caótico na hora do rush.' },
    { speaker: 'them', text: 'And the drivers love to make noise with their cars.', pt: 'E os motoristas adoram fazer barulho com o carro.' },
    { speaker: 'you', text: 'Yes! In the traffic downtown, the drivers ____ all the time.', answer: 'honk', accepted: ['beep'], wrong: ['honks', 'honking', 'horn'], pt: 'É! No trânsito do centro, os motoristas buzinam o tempo todo.' },
    { speaker: 'them', text: 'Let’s walk. It’s faster. But stay on the side of the street.', pt: 'Vamos a pé. É mais rápido. Mas fique na beira da rua.' },
    { speaker: 'you', text: 'OK, but yesterday the ____ was so crowded that we walked in the street!', answer: 'sidewalk', accepted: ['pavement'], wrong: ['sideway', 'sidewalks', 'side walk of'], pt: 'Tá, mas ontem a calçada estava tão cheia que andamos pela rua!' },
    { speaker: 'them', text: 'Mexico City has more than twenty million people, and many come from far away every day.', pt: 'A Cidade do México tem mais de vinte milhões de pessoas, e muitas vêm de longe todo dia.' },
    { speaker: 'you', text: 'I know. Millions of people ____ by metro every day in Mexico City.', answer: 'commute', accepted: ['travel'], wrong: ['commuter', 'commutes', 'commuting'], pt: 'Eu sei. Milhões de pessoas vão e voltam do trabalho de metrô todo dia na Cidade do México.' },
    { speaker: 'them', text: 'Here we are! Look at the cemetery.', pt: 'Chegamos! Olhe o cemitério.' },
    { speaker: 'you', text: 'It’s beautiful. It’s not a sad party at all.', wrong: ['It’s beautiful. It’s not a sad party at nothing.', 'Is beautiful. It’s not a sad party at all.', 'It’s beautiful. It’s no a sad party at all.'], pt: 'Que lindo. Não é uma festa triste de jeito nenhum.' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const mexicoCityBosses: Dialogue[] = [blueHouse, historicCenter, dayOfTheDead]
