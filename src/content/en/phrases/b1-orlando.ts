import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Orlando (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const orlandoPhrases: Sense[] = [
  p('How long is the wait?', 'haʊ lɔːŋ ɪz ðə weɪt', 'haʊ lɒŋ ɪz ðə weɪt', {
    definition: 'a question to know how much time you will spend in line',
    definitionPt: 'A fila do brinquedo é enorme e você quer saber quanto tempo vai demorar.',
    translationPt: 'Quanto tempo de espera?',
    example: { text: 'Excuse me, how long is the ____ for this ride?', answer: 'wait', wrong: ['waiting', 'line of', 'queue of'], pt: 'Com licença, quanto tempo de espera para este brinquedo?' },
    note: 'Aqui wait é substantivo: a espera. It’s a two-hour wait = são duas horas de espera.',
    topics: ['time', 'hobbies'],
  }),
  p('Are you tall enough?', 'ɑːr ju tɔːl ɪˈnʌf', 'ɑː ju tɔːl ɪˈnʌf', {
    definition: 'a question about the minimum height a child needs for a ride',
    definitionPt: 'Na entrada do brinquedo, tem uma régua com a altura mínima.',
    translationPt: 'Você tem altura suficiente?',
    example: { text: 'You have to be 1.20 meters for this ride. Are you tall ____?', answer: 'enough', wrong: ['enought', 'so', 'too'], pt: 'Precisa ter 1,20 metro para este brinquedo. Você tem altura suficiente?' },
    note: 'Enough vem depois do adjetivo: old enough, tall enough, big enough.',
    topics: ['descriptions', 'people'],
  }),
  p('Let’s split up', 'lets splɪt ʌp', 'lets splɪt ʌp', {
    definition: 'let’s go in different directions for some time and meet again later',
    definitionPt: 'O grupo quer ir a brinquedos diferentes e se encontrar depois.',
    translationPt: 'Vamos nos separar',
    example: { text: 'The lines are long. Let’s split ____ and meet at noon.', answer: 'up', wrong: ['off', 'out', 'down of'], pt: 'As filas estão compridas. Vamos nos separar e nos encontrar ao meio-dia.' },
    note: 'Split up também quer dizer terminar um namoro: They split up last year.',
    topics: ['communication', 'people'],
  }),
  p('It’s pouring!', 'ɪts ˈpɔːrɪŋ', 'ɪts ˈpɔːrɪŋ', {
    definition: 'it is raining very, very hard',
    definitionPt: 'Começa uma chuva fortíssima de repente no meio do parque.',
    translationPt: 'Está caindo um toró!',
    example: { text: 'Run to the shelter! It’s ____!', answer: 'pouring', wrong: ['pour', 'poring', 'raining of'], pt: 'Corre para o abrigo! Está caindo um toró!' },
    note: 'Pour é despejar: pour the milk. A chuva “despeja” água do céu.',
    topics: ['nature'],
  }),
  p('Smile for the camera!', 'smaɪl fɚ ðə ˈkæmərə', 'smaɪl fə ðə ˈkæmərə', {
    definition: 'what you say just before you take a photo of someone',
    definitionPt: 'Você vai tirar uma foto da família na frente do castelo.',
    translationPt: 'Sorria para a foto!',
    example: { text: 'Everybody together now. Smile for the ____!', answer: 'camera', wrong: ['camara', 'cameras', 'picture of'], pt: 'Todo mundo junto agora. Sorriam para a foto!' },
    note: 'Também se diz: Say cheese! (Diga “xis”!)',
    topics: ['hobbies', 'communication'],
  }),
  p('Where’s the lost and found?', 'werz ðə lɔːst ən faʊnd', 'weəz ðə lɒst ən faʊnd', {
    definition: 'a question to know where people keep the things that visitors forget or drop',
    definitionPt: 'Você perdeu alguma coisa no parque e quer saber onde ficam os achados e perdidos.',
    translationPt: 'Onde ficam os achados e perdidos?',
    example: { text: 'I lost my phone on the ride. Where’s the lost and ____?', answer: 'found', wrong: ['find', 'founded', 'losing'], pt: 'Perdi o celular no brinquedo. Onde ficam os achados e perdidos?' },
    note: 'Em inglês a ordem é ao contrário do português: lost and found.',
    topics: ['places'],
  }),
  p('Never again!', 'ˈnevɚ əˈɡen', 'ˈnevə əˈɡen', {
    definition: 'what you say when you hated something and won’t do it one more time',
    definitionPt: 'Você desce do brinquedo pálido e tremendo.',
    translationPt: 'Nunca mais!',
    example: { text: 'That ride was terrible. Never ____!', answer: 'again', wrong: ['more', 'ever', 'gain'], pt: 'Aquele brinquedo foi horrível. Nunca mais!' },
    note: 'Cuidado: “nunca mais” não é never more, é never again.',
    topics: ['feelings'],
  }),
  p('One more time!', 'wʌn mɔːr taɪm', 'wʌn mɔː taɪm', {
    definition: 'what you say when you loved something and want to do it again',
    definitionPt: 'Você amou a montanha-russa e quer ir de novo.',
    translationPt: 'Mais uma vez!',
    example: { text: 'That was amazing! One more ____!', answer: 'time', wrong: ['times', 'turn of', 'hour'], pt: 'Foi incrível! Mais uma vez!' },
    topics: ['feelings', 'time'],
  }),
  p('Watch your head!', 'wɑːtʃ jɚ hed', 'wɒtʃ jə hed', {
    definition: 'be careful, there is something low and you can hit it',
    definitionPt: 'A porta do brinquedo é baixinha e alguém alto vai passar.',
    translationPt: 'Cuidado com a cabeça!',
    example: { text: 'The door is very low here. Watch your ____!', answer: 'head', wrong: ['heads', 'had', 'hat'], pt: 'A porta é bem baixa aqui. Cuidado com a cabeça!' },
    note: 'Watch your step = cuidado com o degrau.',
    topics: ['health', 'communication'],
  }),
  p('Meet me at the entrance', 'miːt mi ət ði ˈentrəns', 'miːt mi ət ði ˈentrəns', {
    definition: 'let’s see each other again at the gate where people go in',
    definitionPt: 'Você combina um ponto de encontro para o caso de o grupo se perder.',
    translationPt: 'Me encontre na entrada',
    example: { text: 'If we get lost, meet me at the ____ at six.', answer: 'entrance', wrong: ['entrances', 'entering', 'enter'], pt: 'Se a gente se perder, me encontre na entrada às seis.' },
    note: 'Entrance é a entrada; exit é a saída.',
    topics: ['places', 'communication'],
  }),
]

const rideLine: Sense = dialogue('orlando-ride-line', 'In line for a ride', {
  cefr: 'B1',
  summaryPt: 'Na fila da montanha-russa: o tempo de espera, a altura mínima, o cinto e a trava',
  topics: ['hobbies', 'places'],
  dialogue: {
    scene: 'You take your nephew to the fastest roller coaster in the park.',
    scenePt: 'Você leva o seu sobrinho à montanha-russa mais rápida do parque.',
    partner: { name: 'Kayla, a funcionária do brinquedo', icon: '👩🏼' },
    turns: [
      { speaker: 'them', text: 'Hi! Welcome to Space Rocket, the fastest ride in the park!', pt: 'Oi! Bem-vindos à Space Rocket, o brinquedo mais rápido do parque!' },
      { speaker: 'you', text: 'Hi! Excuse me, how long is the ____ for this ride?', answer: 'wait', wrong: ['waiting', 'line of', 'queue of'], pt: 'Oi! Com licença, quanto tempo de espera para este brinquedo?' },
      { speaker: 'them', text: 'About forty minutes. But first, the little one has to stand here, next to this sign.', pt: 'Uns quarenta minutos. Mas antes, o pequeno tem que ficar aqui, do lado desta placa.' },
      { speaker: 'you', text: 'You have to be 1.20 meters for this ride. Lucas, are you tall ____?', answer: 'enough', wrong: ['enought', 'so', 'too'], pt: 'Precisa ter 1,20 metro para este brinquedo. Lucas, você tem altura suficiente?' },
      { speaker: 'them', text: 'Yes, he is! OK, you can go in. Sit in the front car.', pt: 'Tem, sim! Tudo bem, podem entrar. Sentem no primeiro carrinho.' },
      { speaker: 'you', text: 'Lucas, please ____ your seatbelt before the ride starts.', answer: 'buckle', accepted: ['fasten'], wrong: ['buckles', 'bucket', 'buckled of'], pt: 'Lucas, por favor, aperte o cinto antes de o brinquedo começar.' },
      { speaker: 'them', text: 'Good. Now I’ll check the safety bar.', pt: 'Ótimo. Agora vou conferir a trava de segurança.' },
      { speaker: 'you', text: 'Look, Lucas. The ____ comes down over your shoulders before the ride starts.', answer: 'harness', wrong: ['harnesses', 'harmless', 'hardness'], pt: 'Olhe, Lucas. A trava de segurança desce por cima dos ombros antes de o brinquedo começar.' },
      { speaker: 'them', text: '... Welcome back! So, how was it?', pt: '... Bem-vindos de volta! E aí, como foi?' },
      { speaker: 'you', text: 'That was amazing! One more ____!', answer: 'time', wrong: ['times', 'turn of', 'hour'], pt: 'Foi incrível! Mais uma vez!' },
      { speaker: 'them', text: 'Ha! Then go back to the line. Forty more minutes!', pt: 'Ha! Então voltem para a fila. Mais quarenta minutos!' },
    ],
  },
})

const summerRain: Sense = dialogue('orlando-summer-rain', 'A summer storm', {
  cefr: 'B1',
  summaryPt: 'No temporal de verão: o toró, a capa de chuva, os raios e o sapato encharcado',
  topics: ['nature', 'places'],
  dialogue: {
    scene: 'A summer storm starts in the park, and you run to a shelter with another tourist.',
    scenePt: 'Começa um temporal de verão no parque, e você corre para um abrigo com outro turista.',
    partner: { name: 'Luis, o turista do abrigo', icon: '🧑🏽' },
    turns: [
      { speaker: 'them', text: 'Wow, look at the sky! It’s black!', pt: 'Nossa, olhe o céu! Está preto!' },
      { speaker: 'you', text: 'Run to the shelter! It’s ____!', answer: 'pouring', wrong: ['pour', 'poring', 'raining of'], pt: 'Corre para o abrigo! Está caindo um toró!' },
      { speaker: 'them', text: 'We are all wet! I don’t have an umbrella.', pt: 'A gente está encharcado! Eu não tenho guarda-chuva.' },
      { speaker: 'you', text: 'Me neither. We bought a plastic ____ when the rain started, but it’s too small.', answer: 'poncho', accepted: ['raincoat'], wrong: ['ponchos', 'pancho', 'pouch'], pt: 'Nem eu. A gente comprou uma capa de chuva de plástico quando a chuva começou, mas é pequena demais.' },
      { speaker: 'them', text: 'And why did they close the roller coaster?', pt: 'E por que fecharam a montanha-russa?' },
      { speaker: 'you', text: 'Because the rides close when there is ____ near the park.', answer: 'lightning', wrong: ['lighting', 'lightnings', 'lightening'], pt: 'Porque os brinquedos fecham quando tem raio perto do parque.' },
      { speaker: 'them', text: 'Oh, it’s stopping. Look, the sun!', pt: 'Ah, está parando. Olhe, o sol!' },
      { speaker: 'you', text: 'Wow! The rain stopped and the sun came out ____.', answer: 'instantly', accepted: ['immediately'], wrong: ['instant', 'constantly', 'instance'], pt: 'Uau! A chuva parou e o sol saiu na mesma hora.' },
      { speaker: 'them', text: 'That’s Florida! But how are your feet?', pt: 'Isso é a Flórida! Mas e os seus pés?' },
      { speaker: 'you', text: 'Terrible. After the water ride, our shoes were ____, and now they are worse!', answer: 'soggy', accepted: ['wet', 'soaked'], wrong: ['soggier', 'foggy', 'soggily'], pt: 'Horríveis. Depois do brinquedo de água, os nossos sapatos ficaram encharcados, e agora estão piores!' },
      { speaker: 'them', text: 'Ha! Mine too. Let’s buy new socks.', pt: 'Ha! Os meus também. Vamos comprar meias novas.' },
    ],
  },
})

const guestServices: Sense = dialogue('orlando-guest-services', 'At Guest Services', {
  cefr: 'B1',
  summaryPt: 'No balcão de informações: o celular perdido, o carrinho de bebê e o ponto de encontro',
  topics: ['places', 'communication'],
  dialogue: {
    scene: 'You lose your phone in the park and go to the Guest Services desk.',
    scenePt: 'Você perde o celular no parque e vai ao balcão de atendimento ao visitante.',
    partner: { name: 'Tom, o atendente do balcão', icon: '👨🏻' },
    turns: [
      { speaker: 'them', text: 'Hello, Guest Services. How can I help you?', pt: 'Olá, atendimento ao visitante. Como posso ajudar?' },
      { speaker: 'you', text: 'Hi. I lost my phone on the ride. Where’s the lost and ____?', answer: 'found', wrong: ['find', 'founded', 'losing'], pt: 'Oi. Perdi o celular no brinquedo. Onde ficam os achados e perdidos?' },
      { speaker: 'them', text: 'You’re in the right place! What does it look like?', pt: 'Você está no lugar certo! Como ele é?' },
      { speaker: 'you', text: 'It’s small, and it has a black case.', wrong: ['It’s small, and it have a black case.', 'It’s small, and it has a case black.', 'It’s small, and he has a black case.'], pt: 'É pequeno, e tem uma capinha preta.' },
      { speaker: 'them', text: 'Here it is! Somebody found it on the water ride.', pt: 'Aqui está! Alguém achou no brinquedo de água.' },
      { speaker: 'you', text: 'Thank you so much! My sister has a baby. Parents can rent a ____ at the park entrance, right?', answer: 'stroller', wrong: ['strollers', 'scroller', 'trolley of'], pt: 'Muito obrigado! A minha irmã tem um bebê. Os pais podem alugar um carrinho de bebê na entrada do parque, né?' },
      { speaker: 'them', text: 'Yes, next to the gift shop. Anything else?', pt: 'Sim, do lado da loja de presentes. Mais alguma coisa?' },
      { speaker: 'you', text: 'No, thanks. The lines are long, so we will split ____ and meet at noon.', answer: 'up', wrong: ['off', 'out', 'down of'], pt: 'Não, obrigado. As filas estão compridas, então a gente vai se separar e se encontrar ao meio-dia.' },
      { speaker: 'them', text: 'Good idea. But keep your phone in your pocket this time!', pt: 'Boa ideia. Mas desta vez guarde o celular no bolso!' },
      { speaker: 'you', text: 'I will! I always tell my friends: if we get lost, meet me at the ____ at six.', answer: 'entrance', wrong: ['entrances', 'entering', 'enter'], pt: 'Vou guardar! Eu sempre digo aos meus amigos: se a gente se perder, me encontre na entrada às seis.' },
      { speaker: 'them', text: 'Smart! Have a magical day!', pt: 'Esperto! Tenha um dia mágico!' },
    ],
  },
})

export const orlandoDialogues: Sense[] = [rideLine, summerRain, guestServices]

const gloria = { name: 'Gloria, a avó que ama montanha-russa', icon: '👵🏼' }

const coasterGrandma: Dialogue = {
  scene: 'In the line of a big roller coaster, you meet Gloria, a grandma who rides everything in the park.',
  scenePt: 'Na fila de uma montanha-russa enorme, você conhece a Gloria, uma avó que anda em todos os brinquedos do parque.',
  partner: gloria,
  turns: [
    { speaker: 'them', text: 'Hi, dear! I’m Gloria. I’m seventy-five, and I love roller coasters!', pt: 'Oi, querido! Sou a Gloria. Tenho setenta e cinco anos e adoro montanha-russa!' },
    { speaker: 'you', text: 'Wow! Yesterday we ____ for two hours to ride the new roller coaster.', answer: 'queued', accepted: ['waited'], wrong: ['queue', 'cued', 'queues'], pt: 'Uau! Ontem a gente ficou duas horas na fila para andar na montanha-russa nova.' },
    { speaker: 'them', text: 'Two hours? For the best rides, it’s worth it! Did you like it?', pt: 'Duas horas? Para os melhores brinquedos, vale a pena! Você gostou?' },
    { speaker: 'you', text: 'Yes! The rocket coaster ____ from zero to a hundred in three seconds.', answer: 'accelerated', accepted: ['went'], wrong: ['accelerate', 'celebrated', 'accelerating'], pt: 'Gostei! A montanha-russa foguete acelerou de zero a cem em três segundos.' },
    { speaker: 'them', text: 'My favorite! And the one in the dark?', pt: 'A minha favorita! E aquela no escuro?' },
    { speaker: 'you', text: 'Scary! The track ____ and turns through the dark.', answer: 'twists', wrong: ['twist', 'tweets', 'twisted of'], pt: 'Dá medo! O trilho serpenteia e faz curvas no escuro.' },
    { speaker: 'them', text: 'And everybody screams, right?', pt: 'E todo mundo grita, né?' },
    { speaker: 'you', text: 'Yes! Everybody ____ when the car dropped into the darkness.', answer: 'shrieked', accepted: ['screamed'], wrong: ['shriek', 'shrieking', 'shrinked'], pt: 'É! Todo mundo gritou quando o carrinho despencou na escuridão.' },
    { speaker: 'them', text: 'And your sister? She came with you, right?', pt: 'E a sua irmã? Ela veio com você, né?' },
    { speaker: 'you', text: 'Yes, but my sister was ____ on the drop tower.', answer: 'terrified', accepted: ['scared', 'afraid'], wrong: ['terrify', 'terrific', 'terrifying'], pt: 'Veio, mas a minha irmã ficou apavorada na torre de queda livre.' },
    { speaker: 'them', text: 'Poor girl! Now it’s our turn. Hold on! ... Whoa! What a ride! Did you like it?', pt: 'Coitada! Agora é a nossa vez. Segure firme! ... Uhu! Que brinquedo! Gostou?' },
    { speaker: 'you', text: 'That was amazing! One more ____!', answer: 'time', wrong: ['times', 'turn of', 'hour'], pt: 'Foi incrível! Mais uma vez!' },
    { speaker: 'them', text: 'That’s the spirit! You are like my grandson.', pt: 'Assim é que se fala! Você é igual ao meu neto.' },
    { speaker: 'you', text: 'And like my son! My son rode the same coaster ____ all afternoon.', answer: 'repeatedly', wrong: ['repeated', 'repeatly', 'reportedly'], pt: 'E igual ao meu filho! O meu filho andou na mesma montanha-russa várias vezes a tarde toda.' },
    { speaker: 'them', text: 'Ha! Now let’s take a break. The teacups are slow and easy.', pt: 'Ha! Agora vamos descansar. As xícaras são lentas e tranquilas.' },
    { speaker: 'you', text: 'Slow? No! The teacups are ____ so fast that I feel dizzy!', answer: 'spinning', wrong: ['spining', 'spin', 'spending'], pt: 'Lentas? Não! As xícaras estão girando tão rápido que estou tonto!' },
    { speaker: 'them', text: 'Ha! And the free fall? Do you want to try it again?', pt: 'Ha! E a queda livre? Quer tentar de novo?' },
    { speaker: 'you', text: 'No way! That ride was terrible. Never ____!', answer: 'again', wrong: ['more', 'ever', 'gain'], pt: 'De jeito nenhum! Aquele brinquedo foi horrível. Nunca mais!' },
    { speaker: 'them', text: 'Ha! You young people are so weak!', pt: 'Ha! Vocês, jovens, são muito fracos!' },
  ],
}

const magicParks: Dialogue = {
  scene: 'Gloria takes you to the magic parks: the castle, the characters, the shows and a whole street from a movie.',
  scenePt: 'A Gloria leva você aos parques mágicos: o castelo, os personagens, os espetáculos e uma rua inteira de filme.',
  partner: gloria,
  turns: [
    { speaker: 'them', text: 'Today, the magic park! Look, there it is.', pt: 'Hoje, o parque mágico! Olhe, lá está ele.' },
    { speaker: 'you', text: 'Beautiful! The princess ____ is in the middle of the park.', answer: 'castle', wrong: ['castles', 'cattle', 'casual'], pt: 'Lindo! O castelo da princesa fica no meio do parque.' },
    { speaker: 'them', text: 'And who is that, in the big costume?', pt: 'E quem é aquele, com a fantasia grandona?' },
    { speaker: 'you', text: 'Look! The park ____ waved at us from the parade!', answer: 'mascot', wrong: ['mascots', 'mascara', 'muscat'], pt: 'Olhe! O mascote do parque acenou para a gente do desfile!' },
    { speaker: 'them', text: 'The kids love him. Look, your son is in his line.', pt: 'As crianças adoram ele. Olhe, o seu filho está na fila dele.' },
    { speaker: 'you', text: 'Yes! My son got an ____ from his favorite character.', answer: 'autograph', accepted: ['signature'], wrong: ['autographs', 'photograph', 'autography'], pt: 'É! O meu filho ganhou um autógrafo do personagem favorito dele.' },
    { speaker: 'them', text: 'Lovely! Now, the show at the castle.', pt: 'Que graça! Agora, o espetáculo do castelo.' },
    { speaker: 'you', text: 'Look up! The little ____ flew over the castle in the show.', answer: 'fairy', wrong: ['ferry', 'fairies', 'fair'], pt: 'Olhe para cima! A fadinha voou por cima do castelo no espetáculo.' },
    { speaker: 'them', text: 'And wait for the end of the day...', pt: 'E espere o fim do dia...' },
    { speaker: 'you', text: 'I know! Every night, ____ light up the sky over the castle.', answer: 'fireworks', wrong: ['firework', 'firewords', 'fire works of'], pt: 'Eu sei! Toda noite, fogos de artifício iluminam o céu sobre o castelo.' },
    { speaker: 'them', text: 'Beautiful, no? I cry every time.', pt: 'Lindo, né? Eu choro toda vez.' },
    { speaker: 'you', text: 'Me too. The castle at night ____ every visitor.', answer: 'enchanted', accepted: ['amazed', 'charmed'], wrong: ['enchant', 'enhanced', 'enchanting'], pt: 'Eu também. O castelo à noite encantou todos os visitantes.' },
    { speaker: 'them', text: 'Tomorrow, the other park. There is a whole street from a famous movie about magic.', pt: 'Amanhã, o outro parque. Tem uma rua inteira de um filme famoso sobre magia.' },
    { speaker: 'you', text: 'The one about the boy? In the movie, the young ____ goes to a school of magic.', answer: 'wizard', wrong: ['wizards', 'lizard', 'wisdom'], pt: 'Aquele do menino? No filme, o jovem bruxo estuda numa escola de magia.' },
    { speaker: 'them', text: 'Yes! And you can buy a little magic stick there.', pt: 'Isso! E dá para comprar uma varinha mágica lá.' },
    { speaker: 'you', text: 'My niece bought a magic ____ at the souvenir shop!', answer: 'wand', wrong: ['want', 'wands', 'hand'], pt: 'A minha sobrinha comprou uma varinha mágica na lojinha de lembranças!' },
    { speaker: 'them', text: 'And look at the bank on that street. Something lives on the roof.', pt: 'E olhe o banco daquela rua. Tem alguma coisa morando no telhado.' },
    { speaker: 'you', text: 'I saw it! A huge ____ breathes fire on top of the bank building.', answer: 'dragon', wrong: ['dragons', 'wagon', 'drag on'], pt: 'Eu vi! Um dragão enorme cospe fogo no alto do prédio do banco.' },
    { speaker: 'them', text: 'You see? Magic is for grandmas too!', pt: 'Viu? Magia também é coisa de avó!' },
  ],
}

const realOrlando: Dialogue = {
  scene: 'On your last day, Gloria shows you the Orlando outside the parks: the lakes, the birds and the summer storms.',
  scenePt: 'No seu último dia, a Gloria mostra a Orlando fora dos parques: os lagos, os pássaros e as tempestades de verão.',
  partner: gloria,
  turns: [
    { speaker: 'them', text: 'Orlando is not only theme parks, dear. Do you know what was here before?', pt: 'Orlando não é só parque temático, querido. Sabe o que tinha aqui antes?' },
    { speaker: 'you', text: 'Yes! Before the parks, Orlando was full of orange ____.', answer: 'groves', wrong: ['grove', 'graves', 'gloves'], pt: 'Sei! Antes dos parques, Orlando era cheia de laranjais.' },
    { speaker: 'them', text: 'Right! My father worked with oranges. Today, let’s see nature.', pt: 'Isso! O meu pai trabalhava com laranja. Hoje, vamos ver a natureza.' },
    { speaker: 'you', text: 'Great! Last year, we saw alligators from an ____ on the lake.', answer: 'airboat', wrong: ['airboats', 'airplane', 'air bout'], pt: 'Ótimo! No ano passado, a gente viu jacarés de um aerobarco no lago.' },
    { speaker: 'them', text: 'Look over there, by the water. A big white bird!', pt: 'Olhe lá, perto da água. Um pássaro branco enorme!' },
    { speaker: 'you', text: 'Look! A white ____ stood on one leg near the lake!', answer: 'heron', wrong: ['herring', 'herons', 'hero'], pt: 'Olhe! Uma garça branca ficou parada numa perna só perto do lago!' },
    { speaker: 'them', text: 'Hmm. The sky is getting dark. It’s four o’clock.', pt: 'Hum. O céu está escurecendo. São quatro horas.' },
    { speaker: 'you', text: 'Of course. In summer, there is a ____ almost every afternoon.', answer: 'thunderstorm', accepted: ['storm'], wrong: ['thunderstorms', 'thunder storm of', 'thunderbird'], pt: 'Claro. No verão, tem tempestade quase toda tarde.' },
    { speaker: 'them', text: 'Quick, to the car!', pt: 'Rápido, para o carro!' },
    { speaker: 'you', text: 'Run, Gloria! It’s ____!', answer: 'pouring', wrong: ['pour', 'poring', 'raining of'], pt: 'Corre, Gloria! Está caindo um toró!' },
    { speaker: 'them', text: 'Look at those flashes over the lake!', pt: 'Olhe esses clarões em cima do lago!' },
    { speaker: 'you', text: 'Careful! The rides close when there is ____ near the park, and the lake is dangerous too.', answer: 'lightning', wrong: ['lighting', 'lightnings', 'lightening'], pt: 'Cuidado! Os brinquedos fecham quando tem raio perto do parque, e o lago também é perigoso.' },
    { speaker: 'them', text: '... Oh, look, it’s already over!', pt: '... Ah, olhe, já acabou!' },
    { speaker: 'you', text: 'Amazing. The rain stopped and the sun came out ____.', answer: 'instantly', accepted: ['immediately'], wrong: ['instant', 'constantly', 'instance'], pt: 'Incrível. A chuva parou e o sol saiu na mesma hora.' },
    { speaker: 'them', text: 'That’s Florida. Now I’m hot. Let’s drink something.', pt: 'Isso é a Flórida. Agora estou com calor. Vamos beber alguma coisa.' },
    { speaker: 'you', text: 'Good idea! On hot days, a cold ____ is the best thing in the park.', answer: 'lemonade', wrong: ['lemonades', 'lemon aid of', 'marmalade'], pt: 'Boa ideia! Nos dias quentes, uma limonada gelada é a melhor coisa do parque.' },
    { speaker: 'them', text: 'And something sweet?', pt: 'E um docinho?' },
    { speaker: 'you', text: 'Yesterday I ate a warm ____ with chocolate sauce. Let’s get two!', answer: 'churro', wrong: ['churros', 'chorus', 'cherry'], pt: 'Ontem comi um churro quentinho com calda de chocolate. Vamos pegar dois!' },
    { speaker: 'them', text: 'Perfect. Now go, dear. New adventures are waiting for you. Ride everything!', pt: 'Perfeito. Agora vá, querido. Novas aventuras esperam por você. Ande em tudo!' },
    { speaker: 'you', text: 'I will, Gloria. You are my hero!', wrong: ['I go, Gloria. You are my hero!', 'I will, Gloria. You is my hero!', 'I will, Gloria. You are mine hero!'], pt: 'Vou andar, Gloria. Você é a minha heroína!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const orlandoBosses: Dialogue[] = [coasterGrandma, magicParks, realOrlando]
