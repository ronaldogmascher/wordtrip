import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// The B1 format: every city has about 10 everyday phrases, one mini-dialogue and a boss that is a
// conversation. All of them use the city's words. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

// ——— Costa Rica ———

export const costaRicaPhrases: Sense[] = [
  p('Keep an eye out', 'kiːp ən aɪ aʊt', 'kiːp ən aɪ aʊt', {
    definition: 'to watch carefully so that you notice something that may appear',
    definitionPt: 'O guia avisa para vocês prestarem atenção nos animais da trilha.',
    translationPt: 'Fique de olho, fique atento',
    example: { text: 'Keep an ____ out for sloths in the trees.', answer: 'eye', wrong: ['look', 'eyes', 'view'], pt: 'Fiquem de olho nas preguiças nas árvores.' },
    note: 'keep an eye out for = ficar atento a algo que pode aparecer. Keep an eye on = vigiar, cuidar: "Can you keep an eye on my bag?".',
    topics: ['communication', 'nature'],
  }),
  p('It’s worth the trip', 'ɪts wɝːθ ðə trɪp', 'ɪts wɜːθ ðə trɪp', {
    definition: 'what you say when a place is good enough to justify the time and money to go there',
    definitionPt: 'Um amigo pergunta se vale a pena ir até o vulcão.',
    translationPt: 'Vale a viagem, vale a pena',
    example: { text: '“Is Arenal far?” “A bit, but it’s ____ the trip.”', answer: 'worth', wrong: ['value', 'worthy', 'cost'], pt: '“O Arenal é longe?” “Um pouco, mas vale a viagem.”' },
    note: 'be worth + substantivo ou verbo com -ing: It’s worth visiting. Nunca "It values the trip".',
    topics: ['places', 'communication'],
  }),
  p('I can’t wait!', 'aɪ kænt weɪt', 'aɪ kɑːnt weɪt', {
    definition: 'what you say when you are very excited about something that will happen soon',
    definitionPt: 'Amanhã é o passeio de tirolesa e você está ansioso.',
    translationPt: 'Mal posso esperar!',
    example: { text: 'The zip line tour is tomorrow. I can’t ____!', answer: 'wait', wrong: ['hope', 'expect', 'stay'], pt: 'O passeio de tirolesa é amanhã. Mal posso esperar!' },
    note: 'Não é reclamação: mostra empolgação. Com o que você espera: I can’t wait to see the volcano.',
    topics: ['feelings'],
  }),
  p('What a view!', 'wʌt ə vjuː', 'wɒt ə vjuː', {
    definition: 'what you say when the scenery in front of you is very beautiful',
    definitionPt: 'Do alto do mirante, você vê o vulcão e o lago.',
    translationPt: 'Que vista!',
    example: { text: 'Look at the lake and the volcano. What a ____!', answer: 'view', accepted: ['sight'], wrong: ['vision', 'look', 'see'], pt: 'Olha o lago e o vulcão. Que vista!' },
    note: 'What a + substantivo, para exclamar: What a day! What a beautiful place! Vision é a capacidade de enxergar, não a paisagem.',
    topics: ['descriptions', 'places'],
  }),
  p('Count me in!', 'kaʊnt mi ɪn', 'kaʊnt miː ɪn', {
    definition: 'what you say when you want to join a plan',
    definitionPt: 'Os amigos do hostel convidam você para o rafting.',
    translationPt: 'Tô dentro! Pode contar comigo!',
    example: { text: '“We’re going rafting tomorrow. Want to come?” “Count me ____!”', answer: 'in', wrong: ['on', 'up', 'with'], pt: '“Vamos fazer rafting amanhã. Quer vir?” “Tô dentro!”' },
    note: 'O contrário é Count me out (tô fora). "Count with me" é tradução literal e não se usa.',
    topics: ['communication'],
  }),
  p('Let’s head back', 'lets hed bæk', 'lets hed bæk', {
    definition: 'a suggestion to return to the place where you started',
    definitionPt: 'Está escurecendo na trilha e você sugere voltar.',
    translationPt: 'Vamos voltar',
    example: { text: 'It’s getting dark. Let’s ____ back to the hotel.', answer: 'head', accepted: ['go', 'get'], wrong: ['return', 'make', 'take'], pt: 'Está escurecendo. Vamos voltar para o hotel.' },
    note: 'head = ir em direção a: head home, head to the beach. "Return back" repete a ideia: diga só return ou go back.',
    topics: ['transport', 'communication'],
  }),
  p('Better safe than sorry', 'ˈbetɚ seɪf ðən ˈsɑːri', 'ˈbetə seɪf ðən ˈsɒri', {
    definition: 'said when it is wiser to be careful now than to have problems later',
    definitionPt: 'Faz sol, mas você decide levar a capa de chuva mesmo assim.',
    translationPt: 'É melhor prevenir do que remediar',
    example: { text: 'I’ll take my raincoat. Better ____ than sorry.', answer: 'safe', wrong: ['secure', 'careful', 'sure'], pt: 'Vou levar minha capa de chuva. Melhor prevenir do que remediar.' },
    topics: ['communication'],
  }),
  p('Do I need to book in advance?', 'du aɪ niːd tə bʊk ɪn ədˈvæns', 'duː aɪ niːd tə bʊk ɪn ədˈvɑːns', {
    definition: 'a question to find out if you must reserve something before the day',
    definitionPt: 'Você quer fazer o passeio noturno e pergunta se precisa reservar.',
    translationPt: 'Preciso reservar com antecedência?',
    example: { text: 'The night tour looks great. Do I need to book in ____?', answer: 'advance', wrong: ['before', 'antecedence', 'early'], pt: 'O passeio noturno parece ótimo. Preciso reservar com antecedência?' },
    note: 'in advance = com antecedência. "Antecedence" quase não se usa em inglês.',
    topics: ['communication', 'time'],
  }),
  p('I’m worn out', 'aɪm wɔːrn aʊt', 'aɪm wɔːn aʊt', {
    definition: 'an informal way to say that you are very tired',
    definitionPt: 'Depois de seis horas de trilha, você chega ao hotel.',
    translationPt: 'Estou exausto, estou acabado',
    example: { text: 'Six hours of hiking! I’m ____ out.', answer: 'worn', accepted: ['tired', 'wiped'], wrong: ['used', 'broken', 'finished'], pt: 'Seis horas de trilha! Estou acabado.' },
    note: 'worn-out também serve para coisas gastas: worn-out shoes (sapatos gastos).',
    topics: ['feelings', 'health'],
  }),
  p('Hang on a second', 'hæŋ ɑːn ə ˈsekənd', 'hæŋ ɒn ə ˈsekənd', {
    definition: 'an informal way to ask someone to wait for a short time',
    definitionPt: 'Você quer tirar uma foto do tucano antes de seguir.',
    translationPt: 'Espera um segundo',
    example: { text: '____ on a second! I want a photo of that toucan.', answer: 'Hang', accepted: ['Hold'], wrong: ['Stay', 'Keep', 'Wait'], pt: 'Espera um segundo! Quero uma foto daquele tucano.' },
    note: 'Hold on a second também serve. Ao telefone: "Hang on, I’ll check."',
    topics: ['communication', 'time'],
  }),
]

const tourDesk: Sense = dialogue('costa-rica', 'At the tour desk', {
  cefr: 'B1',
  summaryPt: 'No balcão de passeios: reservar a visita ao vulcão e a tirolesa',
  topics: ['communication', 'places'],
  dialogue: {
    scene: 'At the tour desk of a hostel in La Fortuna, you book your trip to the volcano.',
    scenePt: 'No balcão de passeios de um hostel em La Fortuna, você reserva a visita ao vulcão.',
    partner: { name: 'Daniela, da recepção', icon: '🧑🏽‍💼' },
    turns: [
      { speaker: 'them', text: 'Hi! Are you interested in any of our tours?', pt: 'Oi! Vocês têm interesse em algum dos nossos passeios?' },
      { speaker: 'you', text: 'Yes! We want to see the volcano. Is it still an ____ volcano?', answer: 'active', accepted: ['erupting', 'dangerous'], wrong: ['activity', 'acting', 'actively'], pt: 'Sim! Queremos ver o vulcão. Ele ainda é um vulcão ativo?' },
      { speaker: 'them', text: 'It is, but it’s quiet these days. You can walk on the old lava fields.', pt: 'Está, mas anda tranquilo. Dá para caminhar pelos campos de lava antiga.' },
      { speaker: 'you', text: 'Sounds great. Do we need to book in advance?', wrong: ['Sounds great. We need book before?', 'Sound great. Is need to reserve antecedence?', 'Sounds great. Do we need booking in the advance?'], pt: 'Parece ótimo. Precisamos reservar com antecedência?' },
      { speaker: 'them', text: 'Yes, the tours fill up fast. There’s also a zip line through the canopy.', pt: 'Sim, os passeios lotam rápido. Também tem uma tirolesa pela copa das árvores.' },
      { speaker: 'you', text: 'Count me ____! My friend is a bit scared, though.', answer: 'in', wrong: ['on', 'up', 'with'], pt: 'Tô dentro! Mas minha amiga está com um pouco de medo.' },
      { speaker: 'them', text: 'Don’t worry, it’s very safe. Bring a raincoat and keep an eye out for sloths!', pt: 'Não se preocupe, é bem seguro. Tragam capa de chuva e fiquem de olho nas preguiças!' },
      { speaker: 'you', text: 'Thanks for the tip. I can’t ____!', answer: 'wait', wrong: ['hope', 'expect', 'stay'], pt: 'Obrigado pela dica. Mal posso esperar!' },
    ],
  },
})

const parkWalk: Dialogue = {
  scene: 'A walk in Arenal Volcano National Park with Óscar, the park ranger.',
  scenePt: 'Uma caminhada pelo Parque Nacional Vulcão Arenal com Óscar, o guarda-parque.',
  partner: { name: 'Óscar, o guarda-parque', icon: '🧑🏽‍🌾' },
  turns: [
    { speaker: 'them', text: 'Welcome to Arenal Volcano National Park! I’m Óscar, your guide. Is this your first time in Costa Rica?', pt: 'Bem-vindo ao Parque Nacional Vulcão Arenal! Sou o Óscar, seu guia. É sua primeira vez na Costa Rica?' },
    { speaker: 'you', text: 'Yes, it’s my first time. I’ve wanted to come for years!', wrong: ['Yes, is my first time. I want to come since years!', 'Yes, it’s my first time. I am wanting to come for years!', 'Yes, it’s my first vez. I wanted come for years!'], pt: 'Sim, é minha primeira vez. Faz anos que eu queria vir!' },
    { speaker: 'them', text: 'Great! This volcano erupted almost every day for 42 years, until 2010.', pt: 'Que ótimo! Este vulcão entrou em erupção quase todos os dias por 42 anos, até 2010.' },
    { speaker: 'you', text: 'Wow! Is it still an ____ volcano?', answer: 'active', accepted: ['extinct'], wrong: ['activity', 'actived', 'action'], pt: 'Uau! Ele ainda é um vulcão ativo?' },
    { speaker: 'them', text: 'It’s resting, but it isn’t extinct. Look at the black rocks on the trail.', pt: 'Está descansando, mas não está extinto. Olhem as rochas pretas na trilha.' },
    { speaker: 'you', text: 'Are the black rocks on the trail old ____?', answer: 'lava', wrong: ['larva', 'lave', 'ash'], pt: 'As rochas pretas da trilha são lava antiga?' },
    { speaker: 'them', text: 'Yes, from old eruptions. Please stay on the trail: many plants here are native and very rare.', pt: 'São, de erupções antigas. Por favor, fiquem na trilha: muitas plantas aqui são nativas e muito raras.' },
    { speaker: 'you', text: 'Sure. We’ll stay on the trail so we don’t ____ the plants.', answer: 'damage', accepted: ['hurt', 'harm', 'destroy', 'touch'], wrong: ['damaged', 'damages', 'damaging'], choiceOnly: true, pt: 'Claro. Vamos ficar na trilha para não danificar as plantas.' },
    { speaker: 'them', text: 'Thank you! Fortunately, most visitors respect the park. Can you see that animal up in the tree?', pt: 'Obrigado! Por sorte, a maioria dos visitantes respeita o parque. Está vendo aquele animal lá no alto da árvore?' },
    { speaker: 'you', text: 'Yes! I brought my ____ to see the animals up close.', answer: 'binoculars', accepted: ['camera'], wrong: ['binocular', 'telescopes', 'lens'], choiceOnly: true, pt: 'Sim! Trouxe meu binóculo para ver os animais de perto.' },
    { speaker: 'them', text: 'It’s a sloth. They move so slowly that plants grow on their fur!', pt: 'É uma preguiça. Elas se movem tão devagar que crescem plantas no pelo delas!' },
    { speaker: 'you', text: 'That’s amazing! Are sloths endangered?', wrong: ['That’s amazing! Sloths are in danger of extinguish?', 'Is amazing! The sloths is endangered?', 'That’s amazing! Are sloths dangered?'], pt: 'Que incrível! As preguiças estão ameaçadas de extinção?' },
    { speaker: 'them', text: 'Some species are. Their habitat is getting smaller, so conservation is very important here.', pt: 'Algumas espécies estão. O habitat delas está diminuindo, então a conservação é muito importante aqui.' },
    { speaker: 'you', text: 'That’s why the park ____ a huge area of cloud forest.', answer: 'preserves', accepted: ['protects'], wrong: ['preserve', 'preservation', 'preserving'], pt: 'Por isso o parque preserva uma área enorme de floresta nublada.' },
    { speaker: 'them', text: 'Exactly. Now, the trail gets muddy after the rain, and it’s getting dark. Do you want to go on?', pt: 'Exatamente. Agora, a trilha fica enlameada depois da chuva, e está escurecendo. Vocês querem continuar?' },
    { speaker: 'you', text: 'Better safe than ____. Let’s head back.', answer: 'sorry', wrong: ['sad', 'sorrow', 'safe'], pt: 'Melhor prevenir do que remediar. Vamos voltar.' },
    { speaker: 'them', text: 'Good choice! Tomorrow you can try the zip line over the canopy.', pt: 'Boa escolha! Amanhã vocês podem experimentar a tirolesa por cima das árvores.' },
    { speaker: 'you', text: 'Count me in! What time should we meet?', wrong: ['Count with me! What hour we meet?', 'Count me on! At what hour we should meet?', 'Count me in! What time we should to meet?'], pt: 'Tô dentro! Que horas a gente se encontra?' },
    { speaker: 'them', text: 'At seven, at the park entrance. Pura vida, my friend!', pt: 'Às sete, na entrada do parque. Pura vida, meu amigo!' },
  ],
}

const coffeeFarm: Sense = dialogue('costa-rica-coffee', 'On a coffee farm', {
  cefr: 'B1',
  summaryPt: 'Numa fazenda de café: a colheita, a plantação orgânica e a prova do café',
  topics: ['food', 'work'],
  dialogue: {
    scene: 'You visit a small coffee farm in the mountains and talk to the farmer.',
    scenePt: 'Você visita uma pequena fazenda de café nas montanhas e conversa com o dono.',
    partner: { name: 'Don Rafael, o cafeicultor', icon: '👨🏽‍🌾' },
    turns: [
      { speaker: 'them', text: 'Welcome to our farm! Have you ever seen coffee plants up close?', pt: 'Bem-vindo à nossa fazenda! Você já viu pés de café de perto?' },
      { speaker: 'you', text: 'No, never. Do you ____ the coffee by hand?', answer: 'harvest', accepted: ['pick', 'collect'], wrong: ['harvests', 'harvesting', 'crop'], pt: 'Não, nunca. Vocês colhem o café à mão?' },
      { speaker: 'them', text: 'Yes, from November to March. We pick every bean by hand.', pt: 'Sim, de novembro a março. Colhemos cada grão à mão.' },
      { speaker: 'you', text: 'Every bean? That sounds like hard work!', wrong: ['Every bean? It sounds a hard work!', 'Every bean? Sounds like hard working!', 'Every bean? That sound like hard work!'], pt: 'Cada grão? Parece um trabalho pesado!' },
      { speaker: 'them', text: 'It is! And we don’t use chemicals here. Everything is organic.', pt: 'É mesmo! E aqui não usamos produtos químicos. Tudo é orgânico.' },
      { speaker: 'you', text: 'That’s great. Is coffee the most important ____ in these mountains?', answer: 'crop', accepted: ['product'], wrong: ['crops', 'cup', 'cropping'], pt: 'Que ótimo. O café é a cultura mais importante destas montanhas?' },
      { speaker: 'them', text: 'Yes, coffee and bananas. Here, taste our coffee. What do you think?', pt: 'Sim, café e banana. Tome, prove o nosso café. O que achou?' },
      { speaker: 'you', text: 'It’s delicious! It’s ____ the trip.', answer: 'worth', wrong: ['value', 'worthy', 'cost'], pt: 'Está delicioso! Vale a viagem.' },
    ],
  },
})

const afterRafting: Sense = dialogue('costa-rica-rafting', 'After the rafting', {
  cefr: 'B1',
  summaryPt: 'De volta ao hostel depois do rafting: cansaço e um convite para a fonte termal',
  topics: ['hobbies', 'communication'],
  dialogue: {
    scene: 'Back at the hostel after a day of rafting, another traveler invites you to the hot springs.',
    scenePt: 'De volta ao hostel depois de um dia de rafting, outro viajante convida você para a fonte termal.',
    partner: { name: 'Kenji, um viajante do hostel', icon: '🧔🏻' },
    turns: [
      { speaker: 'them', text: 'Hey! How was the rafting today?', pt: 'E aí! Como foi o rafting hoje?' },
      { speaker: 'you', text: 'It was the most ____ part of the trip! The rapids were huge.', answer: 'thrilling', accepted: ['exciting', 'amazing', 'fun', 'incredible'], wrong: ['thrilled', 'thrill', 'thrillingly'], choiceOnly: true, pt: 'Foi a parte mais emocionante da viagem! As corredeiras eram enormes.' },
      { speaker: 'them', text: 'Nice! You look tired, though.', pt: 'Que legal! Mas você parece cansado.' },
      { speaker: 'you', text: 'Yes, I’m ____ out. My arms hurt!', answer: 'worn', accepted: ['tired', 'wiped'], wrong: ['used', 'broken', 'finished'], pt: 'Sim, estou acabado. Meus braços doem!' },
      { speaker: 'them', text: 'You should try the hot springs. The water is warm, and it’s very peaceful at night.', pt: 'Você devia ir à fonte termal. A água é quente e é bem tranquilo à noite.' },
      { speaker: 'you', text: 'Good idea. Is there one nearby?', wrong: ['Good idea. Have one near here?', 'Good idea. Is there one close from here?', 'Good idea. There is one nearby?'], pt: 'Boa ideia. Tem alguma aqui perto?' },
      { speaker: 'them', text: 'Yes, just ten minutes away. Do you want to come with us tonight?', pt: 'Tem, a só dez minutos. Quer ir com a gente hoje à noite?' },
      { speaker: 'you', text: 'Sure, count me ____!', answer: 'in', wrong: ['on', 'up', 'with'], pt: 'Claro, tô dentro!' },
      { speaker: 'them', text: 'Great! Bring a towel. We’ll meet at the entrance at eight.', pt: 'Ótimo! Leve uma toalha. A gente se encontra na entrada às oito.' },
    ],
  },
})

export const costaRicaDialogues: Sense[] = [tourDesk, coffeeFarm, afterRafting]

const nightTour: Dialogue = {
  scene: 'A night tour in the rainforest with Óscar, the park ranger.',
  scenePt: 'Um passeio noturno pela floresta com Óscar, o guarda-parque.',
  partner: { name: 'Óscar, o guarda-parque', icon: '🧑🏽‍🌾' },
  turns: [
    { speaker: 'them', text: 'Good evening! Tonight we’re going to look for animals that only come out in the dark. Ready?', pt: 'Boa noite! Hoje vamos procurar animais que só aparecem no escuro. Prontos?' },
    { speaker: 'you', text: 'Ready! Should we bring a flashlight?', wrong: ['Ready! We must to bring a flashlight?', 'Ready! Is necessary bring a flashlight?', 'Ready! Should we to bring a flashlight?'], pt: 'Prontos! Devemos levar lanterna?' },
    { speaker: 'them', text: 'Yes, but point it at the ground. And please walk slowly.', pt: 'Sim, mas apontem para o chão. E, por favor, andem devagar.' },
    { speaker: 'you', text: 'OK. And we should walk ____, or the birds will fly away, right?', answer: 'quietly', accepted: ['silently', 'carefully', 'slowly'], wrong: ['quiet', 'quieter', 'quietness'], pt: 'Certo. E devemos andar em silêncio, senão as aves vão embora, né?' },
    { speaker: 'them', text: 'Exactly, and the frogs will hide too. Look! A little red-eyed frog on that leaf.', pt: 'Isso, e as pererecas também se escondem. Olhem! Uma perereca-de-olhos-vermelhos naquela folha.' },
    { speaker: 'you', text: 'Wow, it’s so colorful! Don’t touch that little frog. It’s ____, right?', answer: 'poisonous', accepted: ['dangerous', 'toxic', 'venomous'], wrong: ['poison', 'poisoned', 'poisoning'], choiceOnly: true, pt: 'Uau, ela é tão colorida! Não toquem nessa perereca. Ela é venenosa, né?' },
    { speaker: 'them', text: 'No, that one is harmless. But don’t touch the small blue frogs. Those are poisonous.', pt: 'Não, essa é inofensiva. Mas não toquem nos sapinhos azuis. Esses são venenosos.' },
    { speaker: 'you', text: 'Got it. Just like the monkeys: don’t ____ them or give them food.', answer: 'approach', accepted: ['touch'], wrong: ['approaching', 'approached', 'approaches'], choiceOnly: true, pt: 'Entendi. Igual aos macacos: não chegar perto nem dar comida.' },
    { speaker: 'them', text: 'Good. Now look up. Can you see that sloth up there?', pt: 'Ótimo. Agora olhem para cima. Estão vendo aquela preguiça lá em cima?' },
    { speaker: 'you', text: 'Yes! It’s sleeping on a high ____.', answer: 'branch', accepted: ['tree'], wrong: ['brunch', 'bench', 'branches'], pt: 'Sim! Está dormindo num galho alto.' },
    { speaker: 'them', text: 'Right. And next to it there’s a stick insect. It looks just like the tree, so birds can’t see it.', pt: 'Isso. E do lado dela tem um bicho-pau. Ele parece a própria árvore, então as aves não o enxergam.' },
    { speaker: 'you', text: 'Amazing! Like the sloths, it ____ to life in the trees a long time ago.', answer: 'adapted', accepted: ['adjusted'], wrong: ['adapt', 'adaptation', 'adapting'], pt: 'Incrível! Como as preguiças, ele se adaptou à vida nas árvores há muito tempo.' },
    { speaker: 'them', text: 'Exactly. Costa Rica has thousands of insect species. Oh, it’s starting to rain.', pt: 'Exatamente. A Costa Rica tem milhares de espécies de insetos. Ih, está começando a chover.' },
    { speaker: 'you', text: 'Hang on a second, I’ll get my raincoat.', wrong: ['Wait a second, I go take my raincoat.', 'Hang in a second, I’ll get my raincoat.', 'Hang on a second, I take my raincoat now.'], pt: 'Espera um segundo, vou pegar minha capa de chuva.' },
    { speaker: 'them', text: 'Good idea. It looks like a big storm.', pt: 'Boa ideia. Parece que vem uma tempestade forte.' },
    { speaker: 'you', text: 'When the storm started last night, we ran to a ____. Is there one near here?', answer: 'shelter', accepted: ['hut', 'cabin'], wrong: ['shell', 'shelf', 'shelters'], pt: 'Quando a tempestade começou ontem à noite, corremos para um abrigo. Tem um aqui perto?' },
    { speaker: 'them', text: 'Yes, right behind those trees. Here we are! You were a great team tonight. Pura vida!', pt: 'Tem, logo atrás daquelas árvores. Chegamos! Vocês foram uma ótima equipe hoje. Pura vida!' },
  ],
}

const hangingBridges: Dialogue = {
  scene: 'A walk across the hanging bridges over the rainforest with Óscar, the park ranger.',
  scenePt: 'Uma travessia pelas pontes suspensas sobre a floresta com Óscar, o guarda-parque.',
  partner: { name: 'Óscar, o guarda-parque', icon: '🧑🏽‍🌾' },
  turns: [
    { speaker: 'them', text: 'Welcome to the hanging bridges! From here you can walk through the canopy. Are you afraid of heights?', pt: 'Bem-vindos às pontes suspensas! Daqui dá para caminhar pela copa das árvores. Vocês têm medo de altura?' },
    { speaker: 'you', text: 'A little, but I’ll be fine. What a view!', wrong: ['A little, but I will stay fine. What a vision!', 'Some, but I’ll be fine. How a view!', 'A little, but I’m fine. Which view!'], pt: 'Um pouco, mas vou ficar bem. Que vista!' },
    { speaker: 'them', text: 'Beautiful, right? The trees are so close together that the sun hardly reaches the ground.', pt: 'Lindo, né? As árvores são tão juntas que o sol quase não chega ao chão.' },
    { speaker: 'you', text: 'Yes, the forest is so ____ that you can’t see the sky.', answer: 'dense', accepted: ['thick', 'dark'], wrong: ['density', 'densely', 'denseness'], choiceOnly: true, pt: 'Sim, a floresta é tão fechada que não dá para ver o céu.' },
    { speaker: 'them', text: 'More than 400 kinds of birds live in this reserve alone.', pt: 'Mais de 400 tipos de aves vivem só nesta reserva.' },
    { speaker: 'you', text: 'And Costa Rica has more than 900 ____ of birds, right?', answer: 'species', accepted: ['kinds', 'types'], wrong: ['specie', 'spices', 'especies'], pt: 'E a Costa Rica tem mais de 900 espécies de aves, né?' },
    { speaker: 'them', text: 'That’s right! Now stay very still and look at your hand.', pt: 'Isso mesmo! Agora fique bem parado e olhe para a sua mão.' },
    { speaker: 'you', text: 'Wow! A blue ____ landed on my hand!', answer: 'butterfly', wrong: ['butter', 'fly', 'butterflies'], choiceOnly: true, pt: 'Uau! Uma borboleta azul pousou na minha mão!' },
    { speaker: 'them', text: 'Yes, a blue morpho. Many painters come here and paint the forest from the top of the hill.', pt: 'É, uma morpho-azul. Muitos pintores vêm aqui e pintam a floresta do alto do morro.' },
    { speaker: 'you', text: 'I understand why. The view from the top ____ many painters.', answer: 'inspires', accepted: ['attracts'], wrong: ['inspire', 'inspiring', 'inspiration'], pt: 'Entendo por quê. A vista lá de cima inspira muitos pintores.' },
    { speaker: 'them', text: 'It’s true. Careful now, the bridge moves a little!', pt: 'É verdade. Cuidado agora, a ponte balança um pouco!' },
    { speaker: 'you', text: 'Better safe than sorry. I’ll hold on tight.', wrong: ['Better safe than sad. I’ll hold on tight.', 'Better safe that sorry. I’ll hold tight on.', 'Is better safe than sorry. I hold tight.'], pt: 'Melhor prevenir do que remediar. Vou me segurar firme.' },
    { speaker: 'them', text: 'Good idea. Now look at the volcano behind the trees.', pt: 'Boa ideia. Agora olhem o vulcão atrás das árvores.' },
    { speaker: 'you', text: 'Wow! The view of the volcano is ____!', answer: 'breathtaking', accepted: ['amazing', 'beautiful', 'incredible', 'stunning', 'wonderful'], wrong: ['breathtaken', 'breath', 'breathing'], choiceOnly: true, pt: 'Uau! A vista do vulcão é de tirar o fôlego!' },
    { speaker: 'them', text: 'It is! Do you want to see the waterfall too, or go back?', pt: 'É mesmo! Querem ver a cachoeira também, ou voltar?' },
    { speaker: 'you', text: 'I’m ____ out. Let’s head back.', answer: 'worn', accepted: ['tired', 'wiped'], wrong: ['used', 'broken', 'finished'], pt: 'Estou acabado. Vamos voltar.' },
    { speaker: 'them', text: 'No problem. It’s all downhill from here. Pura vida!', pt: 'Sem problema. Daqui é tudo descida. Pura vida!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const costaRicaBosses: Dialogue[] = [parkWalk, nightTour, hangingBridges]
