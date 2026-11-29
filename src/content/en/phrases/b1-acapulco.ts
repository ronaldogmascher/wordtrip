import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Acapulco (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const acapulcoPhrases: Sense[] = [
  p('I’m afraid of heights', 'aɪm əˈfreɪd əv haɪts', 'aɪm əˈfreɪd əv haɪts', {
    definition: 'what you say when high places make you scared',
    definitionPt: 'Chamam você para olhar lá de cima do penhasco, mas você tem medo.',
    translationPt: 'Tenho medo de altura',
    example: { text: 'I can’t jump from there. I’m afraid of ____!', answer: 'heights', wrong: ['height', 'highs', 'tall'], pt: 'Não consigo pular dali. Tenho medo de altura!' },
    note: 'Em inglês é no plural: afraid of heights. E afraid sempre vem com of.',
    topics: ['feelings'],
  }),
  p('Hold on tight!', 'hoʊld ɑːn taɪt', 'həʊld ɒn taɪt', {
    definition: 'what you say to tell someone to hold something very firmly so they don’t fall',
    definitionPt: 'O barco acelera e você avisa o amigo para se segurar.',
    translationPt: 'Segura firme!',
    example: { text: 'The boat is going very fast. Hold on ____!', answer: 'tight', wrong: ['strong', 'straight', 'tied'], pt: 'O barco está indo muito rápido. Segura firme!' },
    topics: ['actions', 'transport'],
  }),
  p('Don’t look down!', 'doʊnt lʊk daʊn', 'dəʊnt lʊk daʊn', {
    definition: 'advice for someone who is in a high place and feels scared',
    definitionPt: 'Seu amigo está subindo a pedra e está com medo.',
    translationPt: 'Não olhe para baixo!',
    example: { text: 'You’re almost at the top. Don’t look ____!', answer: 'down', wrong: ['under', 'below of', 'low'], pt: 'Você está quase no alto. Não olhe para baixo!' },
    topics: ['communication', 'feelings'],
  }),
  p('That was close!', 'ðæt wʌz kloʊs', 'ðæt wɒz kləʊs', {
    definition: 'what you say when something bad almost happened, but it didn’t',
    definitionPt: 'Uma onda quase derrubou vocês, mas passou.',
    translationPt: 'Foi por pouco!',
    example: { text: 'The wave almost hit us. That was ____!', answer: 'close', wrong: ['near', 'closed', 'tight'], pt: 'A onda quase pegou a gente. Foi por pouco!' },
    note: 'Aqui close se fala com som de "s" (klous), não com som de "z" como o verbo to close (fechar).',
    topics: ['feelings', 'communication'],
  }),
  p('You scared me!', 'ju skerd miː', 'ju skeəd miː', {
    definition: 'what you say when someone surprises you and you feel afraid for a moment',
    definitionPt: 'Um amigo chegou por trás e você levou um susto.',
    translationPt: 'Você me assustou!',
    example: { text: 'Don’t do that! You ____ me!', answer: 'scared', accepted: ['frightened'], wrong: ['scary', 'afraid', 'fear'], pt: 'Não faça isso! Você me assustou!' },
    topics: ['feelings'],
  }),
  p('Let’s call it a night', 'lets kɔːl ɪt ə naɪt', 'lets kɔːl ɪt ə naɪt', {
    definition: 'an informal way to say that it’s time to stop the party and go home',
    definitionPt: 'Já são duas da manhã e você quer ir embora da balada.',
    translationPt: 'Vamos encerrar por hoje',
    example: { text: 'It’s two in the morning. Let’s call it a ____.', answer: 'night', wrong: ['dream', 'evening', 'sleep'], pt: 'São duas da manhã. Vamos encerrar por hoje.' },
    note: 'Durante o dia, para parar de trabalhar, diz-se: Let’s call it a day.',
    topics: ['time', 'communication'],
  }),
  p('Shall we dance?', 'ʃæl wi dæns', 'ʃæl wi dɑːns', {
    definition: 'a polite and a little old-fashioned way to invite someone to move to the music with you',
    definitionPt: 'A banda começou uma salsa e você chama alguém para a pista.',
    translationPt: 'Vamos dançar?',
    example: { text: 'The band is playing salsa. Shall we ____?', answer: 'dance', wrong: ['dancing', 'to dance', 'dances'], pt: 'A banda está tocando salsa. Vamos dançar?' },
    note: 'Shall we...? é um convite educado: Shall we go? Shall we start?',
    topics: ['music', 'hobbies'],
  }),
  p('Can we sit outside?', 'kæn wi sɪt ˌaʊtˈsaɪd', 'kæn wi sɪt ˌaʊtˈsaɪd', {
    definition: 'a question in a restaurant when you want a table in the open air',
    definitionPt: 'A noite está linda e você quer uma mesa na varanda.',
    translationPt: 'Podemos sentar lá fora?',
    example: { text: 'It’s a beautiful evening. Can we sit ____?', answer: 'outside', accepted: ['outdoors'], wrong: ['out', 'outer', 'outsider'], pt: 'A noite está linda. Podemos sentar lá fora?' },
    topics: ['food', 'places'],
  }),
  p('What’s the catch of the day?', 'wʌts ðə kætʃ əv ðə deɪ', 'wɒts ðə kætʃ əv ðə deɪ', {
    definition: 'a question in a restaurant to know which fresh fish they have today',
    definitionPt: 'No restaurante da praia, você quer saber qual peixe chegou hoje.',
    translationPt: 'Qual é o peixe do dia?',
    example: { text: 'Excuse me, what’s the ____ of the day?', answer: 'catch', wrong: ['fishing', 'hunt', 'capture'], pt: 'Com licença, qual é o peixe do dia?' },
    topics: ['food'],
  }),
  p('Stay calm', 'steɪ kɑːm', 'steɪ kɑːm', {
    definition: 'what you say to tell people not to be nervous in a difficult moment',
    definitionPt: 'Tocou o alarme e as pessoas começaram a correr.',
    translationPt: 'Mantenha a calma',
    example: { text: 'If you hear the siren, stay ____ and walk to the hill.', answer: 'calm', wrong: ['quiet of', 'calmly', 'peace'], pt: 'Se ouvir a sirene, mantenha a calma e caminhe até o morro.' },
    topics: ['feelings', 'communication'],
  }),
]

const fishingTrip: Sense = dialogue('acapulco-fishing-trip', 'A fishing trip', {
  cefr: 'B1',
  summaryPt: 'No barco de pesca: a isca, o anzol, um peixe puxando a linha e um pelicano esperto',
  topics: ['hobbies', 'animals'],
  dialogue: {
    scene: 'Early in the morning, you go fishing in a small boat with an old fisherman.',
    scenePt: 'Bem cedo, você sai para pescar num barquinho com um pescador velho.',
    partner: { name: 'Don Beto, o pescador', icon: '🎣' },
    turns: [
      { speaker: 'them', text: 'Good morning! Ready to catch some fish?', pt: 'Bom dia! Pronto para pegar uns peixes?' },
      { speaker: 'you', text: 'Yes! Yesterday we used shrimp as ____ and caught three fish. Is that good?', answer: 'bait', wrong: ['bat', 'baits', 'lure of'], pt: 'Sim! Ontem usamos camarão como isca e pegamos três peixes. Isso é bom?' },
      { speaker: 'them', text: 'Shrimp is perfect. Here, take this fishing rod.', pt: 'Camarão é perfeito. Tome, pegue esta vara de pescar.' },
      { speaker: 'you', text: 'OK. So I put a small piece of fish on the ____ and wait?', answer: 'hook', wrong: ['hock', 'hooks', 'book'], pt: 'Tá. Então eu coloco um pedacinho de peixe no anzol e espero?' },
      { speaker: 'them', text: 'Exactly. Be patient... Wait! Something is pulling!', pt: 'Isso. Tenha paciência... Espere! Tem alguma coisa puxando!' },
      { speaker: 'you', text: 'Wow, it’s strong! The boat is moving. Hold on ____!', answer: 'tight', wrong: ['strong', 'straight', 'tied'], pt: 'Nossa, é forte! O barco está se mexendo. Segura firme!' },
      { speaker: 'them', text: 'Ha! It’s just a small fish. Look, a big bird wants it!', pt: 'Ha! É só um peixinho. Olhe, um pássaro grande quer ele!' },
      { speaker: 'you', text: 'A ____ was waiting for fish next to the fishing boats this morning, too!', answer: 'pelican', wrong: ['pelicans', 'pelikan', 'penguin'], pt: 'Um pelicano também estava esperando peixe ao lado dos barcos de pesca hoje de manhã!' },
      { speaker: 'them', text: 'They know us. Let’s go back and cook the fish.', pt: 'Eles conhecem a gente. Vamos voltar e cozinhar o peixe.' },
      { speaker: 'you', text: 'Great! I’m starving.', wrong: ['Great! I’m starve.', 'Great! I have starving.', 'Great! I’m starved of.'], pt: 'Ótimo! Estou morrendo de fome.' },
    ],
  },
})

const seafood: Sense = dialogue('acapulco-seafood', 'At a seafood restaurant', {
  cefr: 'B1',
  summaryPt: 'No restaurante da praia: sentar lá fora, o peixe do dia, o ceviche e um drinque sem álcool',
  topics: ['food'],
  dialogue: {
    scene: 'In the evening, you go to a seafood restaurant on the beach.',
    scenePt: 'À noite, você vai a um restaurante de frutos do mar na praia.',
    partner: { name: 'Lupe, a garçonete', icon: '💁🏽‍♀️' },
    turns: [
      { speaker: 'them', text: 'Good evening! Inside or outside?', pt: 'Boa noite! Dentro ou fora?' },
      { speaker: 'you', text: 'It’s a beautiful evening. Can we sit ____?', answer: 'outside', accepted: ['outdoors'], wrong: ['out', 'outer', 'outsider'], pt: 'A noite está linda. Podemos sentar lá fora?' },
      { speaker: 'them', text: 'Of course. Here is the menu.', pt: 'Claro. Aqui está o cardápio.' },
      { speaker: 'you', text: 'Thank you. Excuse me, what’s the ____ of the day?', answer: 'catch', wrong: ['fishing', 'hunt', 'capture'], pt: 'Obrigado. Com licença, qual é o peixe do dia?' },
      { speaker: 'them', text: 'Red snapper. And we have fresh raw fish with lime, onion and chili.', pt: 'Pargo. E temos peixe cru fresquinho com limão, cebola e pimenta.' },
      { speaker: 'you', text: 'Great! This ____ is made with fresh fish, onion and chili, right? I’ll have that.', answer: 'ceviche', wrong: ['cebiche of', 'ceviches', 'civiche'], pt: 'Ótimo! Este ceviche é feito com peixe fresco, cebola e pimenta, né? Vou querer.' },
      { speaker: 'them', text: 'Good choice. And to drink?', pt: 'Boa escolha. E para beber?' },
      { speaker: 'you', text: 'A fruit ____ with no alcohol, please.', answer: 'cocktail', accepted: ['juice', 'drink'], wrong: ['cocktails', 'cock tail', 'coctel'], pt: 'Um drinque de frutas sem álcool, por favor.' },
      { speaker: 'them', text: 'Coming right up. Do you want extra lime with the fish?', pt: 'Já vem. Quer limão extra com o peixe?' },
      { speaker: 'you', text: 'Yes, please. In Mexico, people put ____ on almost everything!', answer: 'lime', wrong: ['lemonade', 'lima', 'line'], pt: 'Quero, por favor. No México, as pessoas colocam limão em quase tudo!' },
    ],
  },
})

const stormWarning: Sense = dialogue('acapulco-storm-warning', 'A storm warning', {
  cefr: 'B1',
  summaryPt: 'Alerta de furacão: a evacuação dos hotéis, a sirene e as placas até a área segura',
  topics: ['nature', 'places'],
  dialogue: {
    scene: 'Early in the morning, the hotel reception calls your room. The weather is changing fast.',
    scenePt: 'De manhã cedo, a recepção do hotel liga para o seu quarto. O tempo está mudando rápido.',
    partner: { name: 'Carlos, da recepção', icon: '🧑🏻‍💼' },
    turns: [
      { speaker: 'them', text: 'Good morning. I’m sorry to wake you. There is a problem with the weather.', pt: 'Bom dia. Desculpe acordar você. Há um problema com o tempo.' },
      { speaker: 'you', text: 'What happened? Is it a hurricane?', wrong: ['What happened? Is a hurricane?', 'What happen? Is it a hurricane?', 'What did happened? Is it a hurricane?'], pt: 'O que aconteceu? É um furacão?' },
      { speaker: 'them', text: 'Yes. The radio gave a hurricane warning for the whole coast.', pt: 'Sim. O rádio deu um alerta de furacão para todo o litoral.' },
      { speaker: 'you', text: 'Oh no. Are they going to ____ the hotels on the beach?', answer: 'evacuate', accepted: ['close', 'empty'], wrong: ['evacuation', 'evacuated', 'vacate of'], pt: 'Ah, não. Eles vão evacuar os hotéis da praia?' },
      { speaker: 'them', text: 'Maybe tonight. If you hear a loud alarm, go to the meeting point.', pt: 'Talvez hoje à noite. Se ouvir um alarme alto, vá para o ponto de encontro.' },
      { speaker: 'you', text: 'OK. So when I hear the ____, I go to the higher part of the city?', answer: 'siren', accepted: ['alarm'], wrong: ['sirene', 'sign', 'sirens'], pt: 'Tá. Então quando eu ouvir a sirene, vou para a parte mais alta da cidade?' },
      { speaker: 'them', text: 'Exactly. And please, don’t be afraid.', pt: 'Exatamente. E, por favor, não tenha medo.' },
      { speaker: 'you', text: 'Got it. If I hear the siren, I stay ____ and walk to the hill.', answer: 'calm', wrong: ['quiet of', 'calmly', 'peace'], pt: 'Entendi. Se eu ouvir a sirene, mantenho a calma e caminho até o morro.' },
      { speaker: 'them', text: 'Perfect. There are green signs on every street.', pt: 'Perfeito. Tem placas verdes em todas as ruas.' },
      { speaker: 'you', text: 'So I follow the ____ signs to the safe area?', answer: 'evacuation', wrong: ['evacuate', 'evacuations', 'exit of'], pt: 'Então eu sigo as placas de evacuação até a área segura?' },
      { speaker: 'them', text: 'Yes. Stay safe!', pt: 'Isso. Fique em segurança!' },
    ],
  },
})

export const acapulcoDialogues: Sense[] = [fishingTrip, seafood, stormWarning]

const diver = { name: 'Raúl, o mergulhador do penhasco', icon: '🏊🏽‍♂️' }

const cliffShow: Dialogue = {
  scene: 'At La Quebrada, Raúl, a cliff diver, shows you the place where he jumps into the sea every day.',
  scenePt: 'Em La Quebrada, Raúl, um mergulhador do penhasco, mostra o lugar de onde ele pula no mar todos os dias.',
  partner: diver,
  turns: [
    { speaker: 'them', text: 'Welcome to La Quebrada! I’m Raúl. I jump from these cliffs every day.', pt: 'Bem-vindo a La Quebrada! Sou o Raúl. Eu pulo destes penhascos todos os dias.' },
    { speaker: 'you', text: 'Every day? You ____ into the sea from a cliff thirty-five meters high?', answer: 'plunge', accepted: ['dive', 'jump'], wrong: ['plunging', 'plunges', 'plug'], pt: 'Todo dia? Você se lança no mar de um penhasco de trinta e cinco metros de altura?' },
    { speaker: 'them', text: 'Yes, five times a day. Come, I’ll show you the top.', pt: 'Sim, cinco vezes por dia. Venha, vou mostrar o alto.' },
    { speaker: 'you', text: 'Wow, so you jump from a ____ of thirty-five meters? That’s crazy!', answer: 'height', wrong: ['high', 'heights', 'hight'], pt: 'Nossa, então você pula de uma altura de trinta e cinco metros? Que loucura!' },
    { speaker: 'them', text: 'Ha! Do you want to look down?', pt: 'Ha! Quer olhar para baixo?' },
    { speaker: 'you', text: 'No, thanks! I’m afraid of ____!', answer: 'heights', wrong: ['height', 'highs', 'tall'], pt: 'Não, obrigado! Tenho medo de altura!' },
    { speaker: 'them', text: 'Before I jump, I always go to the little chapel on the cliff.', pt: 'Antes de pular, eu sempre vou à capelinha no penhasco.' },
    { speaker: 'you', text: 'I read that the ____ prays at a small altar before he jumps.', answer: 'diver', wrong: ['driver', 'dive', 'divers'], pt: 'Li que o mergulhador reza num pequeno altar antes de pular.' },
    { speaker: 'them', text: 'Yes. Then I go to a small flat rock and wait for the right wave.', pt: 'Isso. Depois vou para uma pedrinha plana e espero a onda certa.' },
    { speaker: 'you', text: 'So you stand on a small ____ and look at the waves?', answer: 'ledge', accepted: ['rock'], wrong: ['edge of', 'ledges', 'leg'], pt: 'Então você fica de pé numa pequena saliência e olha as ondas?' },
    { speaker: 'them', text: 'Exactly. If I jump too early, the water is not deep enough.', pt: 'Exatamente. Se eu pular cedo demais, a água não está funda o bastante.' },
    { speaker: 'you', text: 'I see. The rocks under the water can be ____.', answer: 'deadly', accepted: ['dangerous'], wrong: ['dead', 'deathly of', 'deadline'], pt: 'Entendi. As pedras embaixo da água podem ser mortais.' },
    { speaker: 'them', text: 'That’s why we train for years. Watch me now!', pt: 'Por isso treinamos por anos. Agora me veja!' },
    { speaker: 'you', text: 'Wow! He opened his arms and fell ____ into the water.', answer: 'gracefully', accepted: ['perfectly', 'beautifully'], wrong: ['graceful', 'gracious', 'grace'], pt: 'Uau! Ele abriu os braços e caiu com elegância na água.' },
    { speaker: 'them', text: '... I’m back! What did you think?', pt: '... Voltei! O que achou?' },
    { speaker: 'you', text: 'Everybody ____ when the diver came out of the water. It was amazing!', answer: 'applauded', accepted: ['clapped', 'cheered'], wrong: ['applause', 'applauding', 'applaud'], pt: 'Todo mundo aplaudiu quando o mergulhador saiu da água. Foi incrível!' },
    { speaker: 'them', text: 'Thank you! Come back tonight for the last show.', pt: 'Obrigado! Volte hoje à noite para o último show.' },
    { speaker: 'you', text: 'I wouldn’t miss it for anything!', wrong: ['I wouldn’t lose it for anything!', 'I won’t to miss it for anything!', 'I wouldn’t miss it for nothing of!'], pt: 'Eu não perderia por nada!' },
  ],
}

const nightShow: Dialogue = {
  scene: 'At night, Raúl, the cliff diver, gets ready for the last and most dangerous show of the day.',
  scenePt: 'À noite, Raúl, o mergulhador do penhasco, se prepara para o último e mais perigoso show do dia.',
  partner: diver,
  turns: [
    { speaker: 'them', text: 'Good evening! Tonight is special. It’s the last show of the day.', pt: 'Boa noite! Hoje é especial. É o último show do dia.' },
    { speaker: 'you', text: 'I know. The last ____ of the divers is at night, with fire.', answer: 'performance', accepted: ['show'], wrong: ['perform', 'performer', 'performing'], pt: 'Eu sei. A última apresentação dos mergulhadores é à noite, com fogo.' },
    { speaker: 'them', text: 'Yes! I will jump with fire in my hands.', pt: 'Sim! Vou pular com fogo nas mãos.' },
    { speaker: 'you', text: 'So at night, the diver jumps with a ____ in each hand?', answer: 'torch', wrong: ['touch', 'torches', 'lantern of'], pt: 'Então à noite o mergulhador pula com uma tocha em cada mão?' },
    { speaker: 'them', text: 'Exactly. And a strong light follows me in the air.', pt: 'Exatamente. E uma luz forte me acompanha no ar.' },
    { speaker: 'you', text: 'At night, a ____ follows the diver in the air. I want to take a picture!', answer: 'spotlight', accepted: ['light'], wrong: ['spot', 'spotlights', 'highlight'], pt: 'À noite, um holofote acompanha o mergulhador no ar. Quero tirar uma foto!' },
    { speaker: 'them', text: 'Sure. Are you nervous for me?', pt: 'Claro. Está nervoso por mim?' },
    { speaker: 'you', text: 'A little. This afternoon, I looked down ____ from the top of the cliff.', answer: 'nervously', wrong: ['nervous', 'nervosly', 'nerves'], pt: 'Um pouco. Hoje à tarde olhei para baixo, nervoso, do alto do penhasco.' },
    { speaker: 'them', text: 'Ha! The first time, I was very scared too.', pt: 'Ha! Na primeira vez, eu também fiquei com muito medo.' },
    { speaker: 'you', text: 'Really? I was ____ with fear at the top of the cliff!', answer: 'shivering', accepted: ['shaking', 'trembling'], wrong: ['shiver', 'shivered of', 'shaking of'], pt: 'Sério? Eu estava tremendo de medo no alto do penhasco!' },
    { speaker: 'them', text: 'Everybody is. But after many years, you learn.', pt: 'Todo mundo fica. Mas depois de muitos anos, a gente aprende.' },
    { speaker: 'you', text: 'You have to be ____ to jump from that cliff.', answer: 'fearless', accepted: ['brave', 'crazy'], wrong: ['fearful', 'fearlessly', 'fear'], choiceOnly: true, pt: 'Tem que ser destemido para pular daquele penhasco.' },
    { speaker: 'them', text: 'Not fearless. Just careful. Swimming here with a red flag is the real danger.', pt: 'Destemido, não. Só cuidadoso. Nadar aqui com bandeira vermelha é que é perigo de verdade.' },
    { speaker: 'you', text: 'You’re right. Swimming here when the red flag is up is ____.', answer: 'reckless', accepted: ['dangerous', 'crazy'], wrong: ['wreckless', 'recklessly', 'reckon'], choiceOnly: true, pt: 'Você tem razão. Nadar aqui com a bandeira vermelha levantada é imprudente.' },
    { speaker: 'them', text: 'Exactly. Now it’s time. Watch!', pt: 'Exatamente. Agora é a hora. Veja!' },
    { speaker: 'you', text: 'Wow! The most ____ divers jump at night.', answer: 'daring', accepted: ['brave'], wrong: ['dare', 'dared', 'daringly'], pt: 'Uau! Os mergulhadores mais ousados pulam à noite.' },
    { speaker: 'them', text: '... I’m back! Did you like it?', pt: '... Voltei! Gostou?' },
    { speaker: 'you', text: 'The show of the cliff divers is ____!', answer: 'spectacular', accepted: ['amazing', 'incredible'], wrong: ['spectacle', 'spectator', 'spectacularly'], choiceOnly: true, pt: 'O show dos mergulhadores do penhasco é espetacular!' },
  ],
}

const bayTour: Dialogue = {
  scene: 'On his day off, Raúl, the cliff diver, takes you around the bay in a friend’s boat until the sunset.',
  scenePt: 'No dia de folga, Raúl, o mergulhador do penhasco, leva você para passear pela baía no barco de um amigo até o pôr do sol.',
  partner: diver,
  turns: [
    { speaker: 'them', text: 'Today is my day off. Let’s take my friend’s boat around the bay!', pt: 'Hoje é a minha folga. Vamos dar uma volta pela baía no barco do meu amigo!' },
    { speaker: 'you', text: 'Great! Our hotel has a view of the whole ____, but I want to see it from the sea.', answer: 'bay', wrong: ['bays', 'bey', 'beach of'], pt: 'Ótimo! O nosso hotel tem vista para a baía inteira, mas quero ver do mar.' },
    { speaker: 'them', text: 'Look over there. That big white boat belongs to a movie star.', pt: 'Olhe lá. Aquele barco branco enorme é de uma estrela de cinema.' },
    { speaker: 'you', text: 'I saw it! A famous actor arrived in the bay on a white ____ yesterday.', answer: 'yacht', accepted: ['boat'], wrong: ['yatch', 'yachts', 'jet'], pt: 'Eu vi! Um ator famoso chegou à baía num iate branco ontem.' },
    { speaker: 'them', text: 'Many stars come here. In the past, it was even more famous.', pt: 'Muitas estrelas vêm aqui. No passado, era ainda mais famoso.' },
    { speaker: 'you', text: 'I know. In the 1960s, Acapulco was the most ____ beach in Mexico.', answer: 'glamorous', accepted: ['famous'], wrong: ['glamour', 'glamorously', 'glamorouse'], pt: 'Eu sei. Nos anos 1960, Acapulco era a praia mais glamorosa do México.' },
    { speaker: 'them', text: 'Yes. Look at the big houses on the hills.', pt: 'Sim. Olhe as casas enormes nos morros.' },
    { speaker: 'you', text: 'In the 1950s, Hollywood stars had ____ on the hills of Acapulco, right?', answer: 'mansions', accepted: ['houses'], wrong: ['mansion', 'mention', 'mansiones'], pt: 'Nos anos 1950, as estrelas de Hollywood tinham mansões nos morros de Acapulco, né?' },
    { speaker: 'them', text: 'Right. And the hotels on the beach are very expensive.', pt: 'Isso. E os hotéis da praia são caríssimos.' },
    { speaker: 'you', text: 'Only ____ people can stay in these hotels.', answer: 'wealthy', accepted: ['rich'], wrong: ['wealth', 'wealthily', 'healthy'], pt: 'Só gente rica pode se hospedar nestes hotéis.' },
    { speaker: 'them', text: 'True. But the city still has a special charm.', pt: 'É verdade. Mas a cidade ainda tem um charme especial.' },
    { speaker: 'you', text: 'Yes, Acapulco still has some of the ____ of the old Hollywood days.', answer: 'glamour', accepted: ['glamor', 'charm'], wrong: ['glamorous', 'glamor of', 'glam'], pt: 'É, Acapulco ainda tem um pouco do glamour dos velhos tempos de Hollywood.' },
    { speaker: 'them', text: 'Now let’s stop the boat here. We can swim.', pt: 'Agora vamos parar o barco aqui. Dá para nadar.' },
    { speaker: 'you', text: 'Great! So you drop the ____ near the beach so we can swim?', answer: 'anchor', wrong: ['anchors', 'anker', 'ancle'], pt: 'Ótimo! Então você joga a âncora perto da praia para a gente poder nadar?' },
    { speaker: 'them', text: 'Yes. And put on sunscreen. The sun is strong.', pt: 'Isso. E passe protetor. O sol está forte.' },
    { speaker: 'you', text: 'Don’t worry. I don’t want to burn, I just want to ____ a little.', answer: 'tan', wrong: ['tanned', 'tanning', 'tun'], pt: 'Não se preocupe. Não quero me queimar, só quero me bronzear um pouco.' },
    { speaker: 'them', text: 'Look, the sun is going down.', pt: 'Olhe, o sol está se pondo.' },
    { speaker: 'you', text: 'Wow! At sunset, the whole bay ____ orange and pink.', answer: 'glows', accepted: ['shines', 'turns'], wrong: ['glow', 'glowing', 'grows'], pt: 'Uau! No pôr do sol, a baía inteira brilha em laranja e rosa.' },
    { speaker: 'them', text: 'Beautiful, right? This is my favorite place in the world.', pt: 'Lindo, né? Este é o meu lugar preferido no mundo.' },
    { speaker: 'you', text: 'The view of the bay from here is ____.', answer: 'stunning', accepted: ['beautiful', 'amazing', 'gorgeous'], wrong: ['stunned', 'stun', 'stunningly'], choiceOnly: true, pt: 'A vista da baía daqui é deslumbrante.' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const acapulcoBosses: Dialogue[] = [cliffShow, nightShow, bayTour]
