import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Tikal (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const tikalPhrases: Sense[] = [
  p('It’s up to you', 'ɪts ʌp tə juː', 'ɪts ʌp tə juː', {
    definition: 'what you say when you let the other person decide',
    definitionPt: 'O amigo pergunta qual passeio fazer e você deixa ele escolher.',
    translationPt: 'Você que sabe, você decide',
    example: { text: '“Sunrise tour or afternoon tour?” “It’s ____ to you.”', answer: 'up', wrong: ['on', 'for', 'with'], pt: '“Passeio do nascer do sol ou da tarde?” “Você que sabe.”' },
    note: 'Também serve para dizer de quem é a responsabilidade: "It’s up to you to book the tickets."',
    topics: ['communication'],
  }),
  p('Watch your step', 'wɑːtʃ jʊr step', 'wɒtʃ jɔː step', {
    definition: 'a warning to be careful where you put your feet',
    definitionPt: 'O guia avisa que a escada da pirâmide é íngreme.',
    translationPt: 'Cuidado onde pisa',
    example: { text: 'The stairs are very steep. Watch your ____!', answer: 'step', wrong: ['foot', 'feet', 'walk'], pt: 'A escada é muito íngreme. Cuidado onde pisa!' },
    topics: ['communication', 'places'],
  }),
  p('I didn’t catch that', 'aɪ ˈdɪdənt kætʃ ðæt', 'aɪ ˈdɪdnt kætʃ ðæt', {
    definition: 'what you say when you did not hear or understand what someone said',
    definitionPt: 'O guia fala rápido e você não entende uma palavra.',
    translationPt: 'Não entendi, não peguei',
    example: { text: 'Sorry, I didn’t ____ that. Could you say it again?', answer: 'catch', accepted: ['get', 'hear', 'understand'], wrong: ['take', 'grab', 'listen'], pt: 'Desculpa, não entendi. Pode repetir?' },
    note: 'catch = pegar no ar, e aqui é pegar o que alguém disse. "I didn’t listen" quer dizer que você não prestou atenção.',
    topics: ['communication'],
  }),
  p('What does it mean?', 'wʌt dʌz ɪt miːn', 'wɒt dʌz ɪt miːn', {
    definition: 'a question to ask about the sense of a word, a symbol or a sign',
    definitionPt: 'Você vê um símbolo maia entalhado na pedra e pergunta ao guia.',
    translationPt: 'O que significa?',
    example: { text: 'This symbol is beautiful. What does it ____?', answer: 'mean', wrong: ['means', 'meaning', 'want'], pt: 'Este símbolo é lindo. O que ele significa?' },
    note: 'Depois de does o verbo fica sem s: What does it mean? Para uma palavra: "What does ‘drought’ mean?"',
    topics: ['communication'],
  }),
  p('I’m running out of water', 'aɪm ˈrʌnɪŋ aʊt əv ˈwɔːtɚ', 'aɪm ˈrʌnɪŋ aʊt əv ˈwɔːtə', {
    definition: 'what you say when you have almost no water left',
    definitionPt: 'Faz calor na trilha e sua garrafa está quase vazia.',
    translationPt: 'Minha água está acabando',
    example: { text: 'It’s so hot. I’m running ____ of water.', answer: 'out', wrong: ['off', 'away', 'over'], pt: 'Está tão quente. Minha água está acabando.' },
    note: 'run out of serve para qualquer coisa: run out of time, run out of money, run out of gas.',
    topics: ['communication', 'food'],
  }),
  p('Let’s take a break', 'lets teɪk ə breɪk', 'lets teɪk ə breɪk', {
    definition: 'a suggestion to stop for a short rest',
    definitionPt: 'Vocês andaram horas pelas ruínas e você sugere parar um pouco.',
    translationPt: 'Vamos fazer uma pausa',
    example: { text: 'We’ve been walking for hours. Let’s take a ____.', answer: 'break', accepted: ['rest'], wrong: ['stop', 'relax', 'sit'], pt: 'Estamos andando há horas. Vamos fazer uma pausa.' },
    topics: ['communication', 'time'],
  }),
  p('No way!', 'noʊ weɪ', 'nəʊ weɪ', {
    definition: 'an informal reply that shows surprise, or that you can’t believe something',
    definitionPt: 'O guia conta que o templo tem mais de mil anos.',
    translationPt: 'Não acredito! Sério?',
    example: { text: '“This temple is more than a thousand years old.” “No ____!”', answer: 'way', wrong: ['road', 'how', 'yes'], pt: '“Este templo tem mais de mil anos.” “Não acredito!”' },
    note: 'Também quer dizer "de jeito nenhum": "Swim with crocodiles? No way!"',
    topics: ['feelings', 'communication'],
  }),
  p('Make sure', 'meɪk ʃʊr', 'meɪk ʃɔː', {
    definition: 'to check or do something so that you are certain it happens',
    definitionPt: 'O guia avisa o que levar para o passeio na selva.',
    translationPt: 'Certifique-se, não esqueça de',
    example: { text: 'Make ____ you bring enough water and a hat.', answer: 'sure', wrong: ['safe', 'true', 'right'], pt: 'Não esqueça de trazer água suficiente e um chapéu.' },
    note: 'make sure + frase: Make sure the door is closed. É bem mais comum do que "certify".',
    topics: ['communication'],
  }),
  p('It’s getting late', 'ɪts ˈɡetɪŋ leɪt', 'ɪts ˈɡetɪŋ leɪt', {
    definition: 'what you say when the day is ending and you should go',
    definitionPt: 'O parque vai fechar e você avisa o grupo.',
    translationPt: 'Está ficando tarde',
    example: { text: 'It’s getting ____. The park closes at six.', answer: 'late', wrong: ['later', 'lately', 'last'], pt: 'Está ficando tarde. O parque fecha às seis.' },
    note: 'get + adjetivo = ficar: It’s getting dark, it’s getting cold, I’m getting tired.',
    topics: ['time'],
  }),
  p('Take your time', 'teɪk jʊr taɪm', 'teɪk jɔː taɪm', {
    definition: 'a polite way to tell someone that they do not need to hurry',
    definitionPt: 'Seu amigo quer tirar muitas fotos e você diz que não tem pressa.',
    translationPt: 'Sem pressa, vá com calma',
    example: { text: 'There’s no rush. Take your ____.', answer: 'time', wrong: ['hour', 'minute', 'tempo'], pt: 'Não tem pressa. Vá com calma.' },
    topics: ['communication', 'time'],
  }),
]

const ticketBooth: Sense = dialogue('tikal-tickets', 'At the park entrance', {
  cefr: 'B1',
  summaryPt: 'Na bilheteria do parque: ingresso normal ou passeio do nascer do sol',
  topics: ['places', 'money'],
  dialogue: {
    scene: 'At the entrance of Tikal National Park, you buy your ticket.',
    scenePt: 'Na entrada do Parque Nacional de Tikal, você compra o ingresso.',
    partner: { name: 'Lucía, da bilheteria', icon: '👩🏽' },
    turns: [
      { speaker: 'them', text: 'Good morning! Do you want the regular ticket or the sunrise tour?', pt: 'Bom dia! Você quer o ingresso normal ou o passeio do nascer do sol?' },
      { speaker: 'you', text: 'What’s the difference between them?', wrong: ['Which is the difference of them?', 'What’s the different between they?', 'What is difference between them?'], pt: 'Qual é a diferença entre eles?' },
      { speaker: 'them', text: 'The sunrise tour starts at four in the morning. You watch the sun come up from Temple Four, above the jungle.', pt: 'O passeio do nascer do sol começa às quatro da manhã. Você vê o sol nascer do Templo Quatro, acima da selva.' },
      { speaker: 'you', text: 'Wow, that sounds amazing!', wrong: ['Wow, that sounds amazed!', 'Wow, that listens amazing!', 'Wow, it sounds like amazing!'], pt: 'Uau, parece incrível!' },
      { speaker: 'them', text: 'It is. But it’s very early, and you need a flashlight.', pt: 'E é. Mas é bem cedo, e você precisa de lanterna.' },
      { speaker: 'you', text: 'That’s OK. It’s ____ the trip!', answer: 'worth', wrong: ['value', 'worthy', 'cost'], pt: 'Tudo bem. Vale a viagem!' },
      { speaker: 'them', text: 'Great. Here you go. And watch your step on the stairs: they are very steep.', pt: 'Ótimo. Aqui está. E cuidado onde pisa na escada: ela é bem íngreme.' },
      { speaker: 'you', text: 'Thanks! I’ll ____ sure I bring water too.', answer: 'make', wrong: ['do', 'take', 'be'], pt: 'Obrigado! Vou lembrar de trazer água também.' },
    ],
  },
})

const archaeologist: Sense = dialogue('tikal-archaeologist', 'Meeting an archaeologist', {
  cefr: 'B1',
  summaryPt: 'Conversa com uma arqueóloga: a tumba real e por que a cidade foi abandonada',
  topics: ['work', 'communication'],
  dialogue: {
    scene: 'Near a temple, you meet an archaeologist who is working on a new excavation.',
    scenePt: 'Perto de um templo, você conhece uma arqueóloga que trabalha numa escavação nova.',
    partner: { name: 'Dra. Elena, arqueóloga', icon: '👩🏻‍🔬' },
    turns: [
      { speaker: 'them', text: 'Hi! I’m an archaeologist. We are working on a new excavation here.', pt: 'Oi! Sou arqueóloga. Estamos trabalhando numa escavação nova aqui.' },
      { speaker: 'you', text: 'Really? Did your team ____ a tomb under the temple?', answer: 'uncover', accepted: ['find', 'discover'], wrong: ['uncovered', 'uncovering', 'cover'], pt: 'Sério? Sua equipe desenterrou uma tumba embaixo do templo?' },
      { speaker: 'them', text: 'Yes! We found a royal tomb with jade masks.', pt: 'Sim! Encontramos uma tumba real com máscaras de jade.' },
      { speaker: 'you', text: 'No way! How old is it?', wrong: ['No way! How many years it has?', 'No road! How old is it?', 'No way! How old it is?'], pt: 'Não acredito! Quantos anos ela tem?' },
      { speaker: 'them', text: 'We estimate it is about thirteen hundred years old.', pt: 'Estimamos que tenha uns mil e trezentos anos.' },
      { speaker: 'you', text: 'Is it true that the Maya ____ the city more than a thousand years ago? Why?', answer: 'abandoned', accepted: ['left'], wrong: ['abandon', 'abandoning', 'abandonment'], pt: 'É verdade que os maias abandonaram a cidade há mais de mil anos? Por quê?' },
      { speaker: 'them', text: 'Nobody knows for sure. One theory is a long drought, but there are other theories too.', pt: 'Ninguém sabe ao certo. Uma teoria é uma longa seca, mas também há outras teorias.' },
      { speaker: 'you', text: 'Sorry, I didn’t ____ that. A long what?', answer: 'catch', accepted: ['get', 'hear'], wrong: ['take', 'grab', 'listen'], pt: 'Desculpe, não entendi. Uma longa o quê?' },
      { speaker: 'them', text: 'A drought: a long time without rain. The crops died, and people moved away.', pt: 'Uma seca: muito tempo sem chuva. As plantações morreram, e as pessoas foram embora.' },
      { speaker: 'you', text: 'That makes sense. Thanks for explaining!', wrong: ['That has sense. Thanks for explain!', 'That makes sense. Thanks to explain!', 'This does sense. Thanks for explaining!'], pt: 'Faz sentido. Obrigado por explicar!' },
    ],
  },
})

const trailBreak: Sense = dialogue('tikal-break', 'A break on the trail', {
  cefr: 'B1',
  summaryPt: 'Uma pausa na trilha: calor, macacos e a hora de voltar',
  topics: ['nature', 'communication'],
  dialogue: {
    scene: 'On a hot afternoon, you and a friend walk between the temples.',
    scenePt: 'Numa tarde quente, você e um amigo caminham entre os templos.',
    partner: { name: 'Tom, um amigo de viagem', icon: '🧑🏼' },
    turns: [
      { speaker: 'them', text: 'Wow, it’s so hot and humid here. I’m running out of water.', pt: 'Nossa, está muito quente e úmido aqui. Minha água está acabando.' },
      { speaker: 'you', text: 'Me too. Let’s take a ____ in the shade.', answer: 'break', accepted: ['rest'], wrong: ['stop', 'relax', 'sit'], pt: 'A minha também. Vamos fazer uma pausa na sombra.' },
      { speaker: 'them', text: 'Good idea. Look, there are monkeys in the trees!', pt: 'Boa ideia. Olha, tem macacos nas árvores!' },
      { speaker: 'you', text: 'How many ____ of monkeys live here?', answer: 'species', accepted: ['kinds', 'types'], wrong: ['specie', 'spices', 'especies'], pt: 'Quantas espécies de macacos vivem aqui?' },
      { speaker: 'them', text: 'Two, I think: howler monkeys and spider monkeys. It’s getting late, though.', pt: 'Duas, eu acho: bugios e macacos-aranha. Mas está ficando tarde.' },
      { speaker: 'you', text: 'You’re right. Should we head back?', wrong: ['You have reason. Should we head back?', 'You’re right. We should to head back?', 'You are right. Should we heading back?'], pt: 'Você tem razão. Vamos voltar?' },
      { speaker: 'them', text: 'Yes, but take your time. There’s no rush. Look, people are walking to the main plaza.', pt: 'Sim, mas sem pressa. Não tem correria. Olha, tem gente indo para a praça principal.' },
      { speaker: 'you', text: 'I read that thousands of people ____ in the main plaza for the ceremonies.', answer: 'gathered', accepted: ['met'], wrong: ['gathers', 'gathering', 'together'], pt: 'Li que milhares de pessoas se reuniam na praça principal para as cerimônias.' },
    ],
  },
})

export const tikalDialogues: Sense[] = [ticketBooth, archaeologist, trailBreak]

const guide = { name: 'Ixchel, a guia maia', icon: '👩🏽' }

const sunrise: Dialogue = {
  scene: 'Climbing Temple Four before sunrise with Ixchel, a Maya guide.',
  scenePt: 'A subida ao Templo Quatro antes do nascer do sol com Ixchel, a guia maia.',
  partner: guide,
  turns: [
    { speaker: 'them', text: 'Good morning! I’m Ixchel. My ancestors built this city. Are you ready to climb Temple Four?', pt: 'Bom dia! Sou a Ixchel. Meus antepassados construíram esta cidade. Pronto para subir o Templo Quatro?' },
    { speaker: 'you', text: 'Ready! It’s so dark. I’ll watch my step.', wrong: ['Ready! Is so dark. I’ll watch my foot.', 'Ready! It’s so dark. I’ll look my step.', 'Ready! It’s very dark. I watch my step will.'], pt: 'Pronto! Está tão escuro. Vou tomar cuidado onde piso.' },
    { speaker: 'them', text: 'Don’t worry, there are wooden stairs. It’s about seventy meters to the top.', pt: 'Não se preocupe, há escadas de madeira. São uns setenta metros até o topo.' },
    { speaker: 'you', text: 'Temple Four is a ____ building! How did they build it?', answer: 'massive', accepted: ['huge', 'enormous', 'amazing', 'incredible', 'impressive', 'giant', 'remarkable'], wrong: ['mass', 'massively', 'massed'], choiceOnly: true, pt: 'O Templo Quatro é uma construção enorme! Como eles construíram isso?' },
    { speaker: 'them', text: 'With stone, wood and a lot of people. The Maya were a very advanced civilization.', pt: 'Com pedra, madeira e muita gente. Os maias eram uma civilização muito avançada.' },
    { speaker: 'you', text: 'They also studied the stars, right? I read that the Maya used ____ to plan their festivals.', answer: 'astronomy', accepted: ['science'], wrong: ['astronomer', 'astronaut', 'astronomic'], pt: 'Eles também estudavam as estrelas, né? Li que os maias usavam a astronomia para planejar as festas.' },
    { speaker: 'them', text: 'Yes! Their calendar was very accurate.', pt: 'Sim! O calendário deles era muito preciso.' },
    { speaker: 'you', text: 'Amazing! Is it true that Maya astronomers ____ eclipses of the sun?', answer: 'predicted', accepted: ['calculated', 'studied'], wrong: ['prediction', 'predicting', 'predictable'], choiceOnly: true, pt: 'Incrível! É verdade que os astrônomos maias previam eclipses do sol?' },
    { speaker: 'them', text: 'They did. Look, the sun is coming up over the jungle.', pt: 'Previam. Olhe, o sol está nascendo sobre a selva.' },
    { speaker: 'you', text: 'What a view! It was worth getting up early.', wrong: ['What a vision! It valued getting up early.', 'Which view! It was worth to get up early.', 'What a view! It was worth get up early.'], pt: 'Que vista! Valeu a pena acordar cedo.' },
    { speaker: 'them', text: 'Listen... those are howler monkeys. They wake up the whole jungle.', pt: 'Escute... são os bugios. Eles acordam a selva inteira.' },
    { speaker: 'you', text: 'They’re so loud! Is this place still ____ for the Maya?', answer: 'sacred', accepted: ['holy', 'special', 'important'], wrong: ['sacrifice', 'sacredly', 'secret'], choiceOnly: true, pt: 'Eles são tão barulhentos! Este lugar ainda é sagrado para os maias?' },
    { speaker: 'them', text: 'Yes. Some families come here for ceremonies.', pt: 'É sim. Algumas famílias vêm aqui para cerimônias.' },
    { speaker: 'you', text: 'The Maya ____ the sun, the rain and the corn, right? Do people still pray here?', answer: 'worshipped', accepted: ['worshiped'], wrong: ['worshipping', 'warship', 'worshipper'], pt: 'Os maias adoravam o sol, a chuva e o milho, né? As pessoas ainda rezam aqui?' },
    { speaker: 'them', text: 'Some do. Now the mist is going away, and you can see the other temples.', pt: 'Algumas fazem. Agora a névoa está indo embora, e dá para ver os outros templos.' },
    { speaker: 'you', text: 'No ____! I can see five temples from here.', answer: 'way', wrong: ['road', 'how', 'yes'], pt: 'Não acredito! Dá para ver cinco templos daqui.' },
    { speaker: 'them', text: 'Six, actually. Let’s go down slowly for breakfast.', pt: 'Seis, na verdade. Vamos descer devagar para o café da manhã.' },
  ],
}

const museum: Dialogue = {
  scene: 'A visit to the Tikal museum with Ixchel, the Maya guide.',
  scenePt: 'Uma visita ao museu de Tikal com Ixchel, a guia maia.',
  partner: guide,
  turns: [
    { speaker: 'them', text: 'Welcome to the museum. Here you can see objects that were found in the tombs.', pt: 'Bem-vindo ao museu. Aqui você vê objetos que foram encontrados nas tumbas.' },
    { speaker: 'you', text: 'This green stone is beautiful. For the Maya, ____ was more precious than gold, right?', answer: 'jade', wrong: ['jail', 'jaded', 'jacket'], pt: 'Esta pedra verde é linda. Para os maias, o jade era mais precioso que o ouro, né?' },
    { speaker: 'them', text: 'Exactly. They used it for masks and jewelry.', pt: 'Exatamente. Eles usavam para máscaras e joias.' },
    { speaker: 'you', text: 'Who could wear it? Only the ____ family?', answer: 'royal', accepted: ['rich'], wrong: ['loyal', 'royalty', 'roll'], pt: 'Quem podia usar? Só a família real?' },
    { speaker: 'them', text: 'Mostly the rulers and their families. Look at this carving of a king.', pt: 'Principalmente os governantes e suas famílias. Olhe este entalhe de um rei.' },
    { speaker: 'you', text: 'It’s so detailed! What does it mean?', wrong: ['It’s so detailed! What does it means?', 'Is so detailed! What it means?', 'It’s so detailed! What does it meaning?'], pt: 'É tão detalhado! O que significa?' },
    { speaker: 'them', text: 'It shows a ruler with a warrior. It tells the story of a battle.', pt: 'Mostra um governante com um guerreiro. Conta a história de uma batalha.' },
    { speaker: 'you', text: 'Do scientists also ____ the bones to learn how people lived?', answer: 'examine', accepted: ['study'], wrong: ['examination', 'examines', 'examined'], choiceOnly: true, pt: 'Os cientistas também examinam os ossos para saber como as pessoas viviam?' },
    { speaker: 'them', text: 'Exactly. They also found evidence of a big population: maybe ninety thousand people.', pt: 'Exatamente. Também encontraram evidências de uma grande população: talvez noventa mil pessoas.' },
    { speaker: 'you', text: 'At six this morning, the plaza was completely ____. It’s hard to imagine so many people here!', answer: 'deserted', accepted: ['empty'], wrong: ['desert', 'deserts', 'dessert'], pt: 'Às seis da manhã de hoje, a praça estava completamente deserta. É difícil imaginar tanta gente aqui!' },
    { speaker: 'them', text: 'The city collapsed more than a thousand years ago. Nobody knows exactly why.', pt: 'A cidade entrou em colapso há mais de mil anos. Ninguém sabe exatamente por quê.' },
    { speaker: 'you', text: 'Apparently, there was a long drought, right?', wrong: ['Apparently, had a long drought, right?', 'Apparently, there was a long dry, right?', 'Apparent, there was a long drought, right?'], pt: 'Pelo que dizem, houve uma longa seca, né?' },
    { speaker: 'them', text: 'That’s one theory. Others talk about wars or too many people.', pt: 'Essa é uma teoria. Outras falam de guerras ou de gente demais.' },
    { speaker: 'you', text: 'The history of the Maya is ____. I love it!', answer: 'fascinating', accepted: ['interesting', 'amazing', 'incredible'], wrong: ['fascinated', 'fascinate', 'fascination'], choiceOnly: true, pt: 'A história dos maias é fascinante. Eu adoro!' },
    { speaker: 'them', text: 'Me too. Take your time in the museum. Enjoy!', pt: 'Eu também. Fique à vontade no museu. Aproveite!' },
    { speaker: 'you', text: 'Thank you! I’m ____ to see more of the ruins.', answer: 'eager', accepted: ['excited', 'happy', 'ready'], wrong: ['eagerly', 'anger', 'eagle'], choiceOnly: true, pt: 'Obrigado! Estou louco para ver mais das ruínas.' },
  ],
}

const lostInJungle: Dialogue = {
  scene: 'Lost on a jungle path in Tikal, you meet Ixchel, the Maya guide.',
  scenePt: 'Perdido numa trilha da selva em Tikal, você encontra Ixchel, a guia maia.',
  partner: guide,
  turns: [
    { speaker: 'them', text: 'Hey, traveler! This path goes deep into the jungle. Are you lost?', pt: 'Ei, viajante! Esta trilha entra fundo na selva. Você está perdido?' },
    { speaker: 'you', text: 'I think so. Could you give me a hand?', wrong: ['I think yes. Could you give me a help?', 'I think so. Could you give a hand for me?', 'I think so. Can you to give me a hand?'], pt: 'Acho que sim. Você pode me dar uma mão?' },
    { speaker: 'them', text: 'Of course. The main plaza is that way. Did you see the old buildings under the plants?', pt: 'Claro. A praça principal é por ali. Você viu as construções antigas embaixo das plantas?' },
    { speaker: 'you', text: 'Yes! Is it true that the temples were ____ painted red?', answer: 'originally', accepted: ['first', 'once'], wrong: ['original', 'origin', 'originals'], choiceOnly: true, pt: 'Vi! É verdade que os templos eram originalmente pintados de vermelho?' },
    { speaker: 'them', text: 'Yes, red and other bright colors. These buildings were houses. The Maya settled here more than two thousand years ago.', pt: 'Sim, de vermelho e de outras cores fortes. Estas construções eram casas. Os maias se estabeleceram aqui há mais de dois mil anos.' },
    { speaker: 'you', text: 'And the jungle ____ covered the whole city.', answer: 'eventually', accepted: ['later', 'finally'], wrong: ['eventual', 'event', 'events'], choiceOnly: true, pt: 'E, no fim, a selva cobriu a cidade inteira.' },
    { speaker: 'them', text: 'Exactly. People abandoned the city, and the trees grew over it.', pt: 'Exatamente. As pessoas abandonaram a cidade, e as árvores cresceram por cima.' },
    { speaker: 'you', text: 'Last year, a team ____ a tomb under a temple near here, right?', answer: 'uncovered', accepted: ['found', 'discovered'], wrong: ['uncover', 'uncovering', 'covers'], pt: 'No ano passado, uma equipe desenterrou uma tumba embaixo de um templo aqui perto, né?' },
    { speaker: 'them', text: 'Yes, and they find new things every year. Some think there are thousands of buildings still hidden.', pt: 'Sim, e eles acham coisas novas todo ano. Há quem ache que ainda existem milhares de construções escondidas.' },
    { speaker: 'you', text: 'Wow. The jungle is so ____ here.', answer: 'dense', accepted: ['thick', 'green', 'dark', 'big', 'wild'], wrong: ['density', 'densely', 'denseness'], choiceOnly: true, pt: 'Nossa. A selva é tão fechada aqui.' },
    { speaker: 'them', text: 'It is! Be careful: it’s getting late, and the park closes soon.', pt: 'É mesmo! Cuidado: está ficando tarde, e o parque fecha logo.' },
    { speaker: 'you', text: 'Thanks for the warning. I’ll head back now.', wrong: ['Thanks for the warn. I go head back now.', 'Thanks for warning. I’ll return back now.', 'Thanks to the warning. I’ll head to back now.'], pt: 'Obrigado pelo aviso. Vou voltar agora.' },
    { speaker: 'them', text: 'Good. Follow this path and you’ll reach the plaza in ten minutes.', pt: 'Ótimo. Siga esta trilha e você chega à praça em dez minutos.' },
    { speaker: 'you', text: 'Thank you so much. Take ____!', answer: 'care', wrong: ['caution', 'attention', 'cares'], pt: 'Muito obrigado. Se cuida!' },
    { speaker: 'them', text: 'You too. Nowadays few visitors come this way. You were lucky to find me!', pt: 'Você também. Hoje em dia poucos visitantes vêm por aqui. Você teve sorte de me encontrar!' },
    { speaker: 'you', text: '____, I found you!', answer: 'Fortunately', accepted: ['Luckily'], wrong: ['Fortunate', 'Fortune', 'Unfortunately'], pt: 'Por sorte, encontrei você!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const tikalBosses: Dialogue[] = [sunrise, museum, lostInJungle]
