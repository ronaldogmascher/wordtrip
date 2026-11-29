import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Tulum (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const tulumPhrases: Sense[] = [
  p('Can I leave my luggage here?', 'kæn aɪ liːv maɪ ˈlʌɡɪdʒ hɪr', 'kæn aɪ liːv maɪ ˈlʌɡɪdʒ hɪə', {
    definition: 'a question to ask a hotel to keep your bags before check-in or after you leave the room',
    definitionPt: 'Você chegou cedo e o quarto ainda não está pronto.',
    translationPt: 'Posso deixar a minha bagagem aqui?',
    example: { text: 'Check-in is at three. Can I leave my ____ here until then?', answer: 'luggage', accepted: ['bags', 'baggage'], wrong: ['baggages', 'luggages', 'suitcase of'], pt: 'O check-in é às três. Posso deixar a minha bagagem aqui até lá?' },
    note: 'luggage não tem plural: diga my luggage ou my bags, nunca "luggages".',
    topics: ['places', 'transport'],
  }),
  p('I’m allergic to nuts', 'aɪm əˈlɝːdʒɪk tə nʌts', 'aɪm əˈlɜːdʒɪk tə nʌts', {
    definition: 'what you say when some food makes you sick and you can’t eat it',
    definitionPt: 'Antes de pedir, você avisa que não pode comer castanhas.',
    translationPt: 'Tenho alergia a castanhas',
    example: { text: 'Does this smoothie have peanuts? I’m ____ to nuts.', answer: 'allergic', wrong: ['allergy', 'allergical', 'alergic'], pt: 'Esta vitamina tem amendoim? Tenho alergia a castanhas.' },
    note: 'Em inglês é allergic TO: I’m allergic to cats, to shrimp, to dust.',
    topics: ['health', 'food'],
  }),
  p('What time is check-out?', 'wʌt taɪm ɪz ˈtʃek aʊt', 'wɒt taɪm ɪz ˈtʃek aʊt', {
    definition: 'a question to know when you have to leave your hotel room on the last day',
    definitionPt: 'Você quer saber até que horas pode ficar no quarto no último dia.',
    translationPt: 'A que horas é o check-out?',
    example: { text: 'Excuse me, what time is ____ tomorrow?', answer: 'check-out', accepted: ['checkout'], wrong: ['leaving', 'exit', 'out-check'], pt: 'Com licença, a que horas é o check-out amanhã?' },
    topics: ['places', 'time'],
  }),
  p('Could you keep an eye on my bag?', 'kʊd ju kiːp ən aɪ ɑːn maɪ bæɡ', 'kʊd ju kiːp ən aɪ ɒn maɪ bæɡ', {
    definition: 'a polite question to ask someone to watch your things for a short time',
    definitionPt: 'Você vai dar um mergulho e pede para alguém olhar a sua mochila.',
    translationPt: 'Você pode dar uma olhada na minha bolsa?',
    example: { text: 'I’m going to swim. Could you keep an ____ on my bag?', answer: 'eye', wrong: ['look', 'eyes', 'view'], pt: 'Vou nadar. Você pode dar uma olhada na minha bolsa?' },
    topics: ['communication'],
  }),
  p('It was worth every penny', 'ɪt wʌz wɝːθ ˈevri ˈpeni', 'ɪt wɒz wɜːθ ˈevri ˈpeni', {
    definition: 'what you say when something cost a lot of money, but it was very good',
    definitionPt: 'O passeio foi caro, mas você não se arrepende.',
    translationPt: 'Valeu cada centavo',
    example: { text: 'The retreat was expensive, but it was worth every ____.', answer: 'penny', wrong: ['cent of it', 'coin', 'money'], pt: 'O retiro foi caro, mas valeu cada centavo.' },
    note: 'penny é a moedinha de um centavo. Também se diz: It was totally worth it!',
    topics: ['money', 'feelings'],
  }),
  p('I’m feeling a bit off', 'aɪm ˈfiːlɪŋ ə bɪt ɑːf', 'aɪm ˈfiːlɪŋ ə bɪt ɒf', {
    definition: 'an informal way to say that you feel a little sick',
    definitionPt: 'Depois de um dia inteiro no sol, você não está muito bem.',
    translationPt: 'Não estou me sentindo muito bem',
    example: { text: 'I think I had too much sun. I’m feeling a bit ____ today.', answer: 'off', wrong: ['out', 'down of', 'of'], pt: 'Acho que tomei sol demais. Não estou me sentindo muito bem hoje.' },
    topics: ['health', 'feelings'],
  }),
  p('Do you have it in another size?', 'duː ju hæv ɪt ɪn əˈnʌðɚ saɪz', 'duː ju hæv ɪt ɪn əˈnʌðə saɪz', {
    definition: 'a question in a shop when the clothes or the shoes don’t fit you',
    definitionPt: 'Você gostou da sandália, mas ela ficou pequena.',
    translationPt: 'Vocês têm em outro tamanho?',
    example: { text: 'These sandals are too small. Do you have them in another ____?', answer: 'size', wrong: ['number', 'measure', 'tall'], pt: 'Estas sandálias estão pequenas. Vocês têm em outro número?' },
    note: 'Para sapato, em inglês também é size, nunca "number": What size are you? I’m a size 9.',
    topics: ['clothes', 'money'],
  }),
  p('I’ll take it', 'aɪl teɪk ɪt', 'aɪl teɪk ɪt', {
    definition: 'what you say in a shop when you decide to buy something',
    definitionPt: 'Você gostou do chapéu e resolve comprar.',
    translationPt: 'Vou levar',
    example: { text: 'The hat is only ten dollars? Great, I’ll ____ it!', answer: 'take', wrong: ['bring', 'carry', 'get to'], pt: 'O chapéu custa só dez dólares? Ótimo, vou levar!' },
    note: 'bring é trazer; take é levar. Na loja, quem leva é você: I’ll take it.',
    topics: ['money', 'clothes'],
  }),
  p('Is it within walking distance?', 'ɪz ɪt wɪˈðɪn ˈwɑːkɪŋ ˈdɪstəns', 'ɪz ɪt wɪˈðɪn ˈwɔːkɪŋ ˈdɪstəns', {
    definition: 'a question to know if you can go to a place on foot',
    definitionPt: 'No mapa a praia parece perto, e você quer saber se dá para ir a pé.',
    translationPt: 'Dá para ir a pé?',
    example: { text: 'The beach looks close on the map. Is it within walking ____?', answer: 'distance', wrong: ['distant', 'far', 'way'], pt: 'A praia parece perto no mapa. Dá para ir a pé?' },
    topics: ['places', 'transport'],
  }),
  p('Mind if I join you?', 'maɪnd ɪf aɪ dʒɔɪn ju', 'maɪnd ɪf aɪ dʒɔɪn ju', {
    definition: 'an informal question to ask if you can sit with other people or do something with them',
    definitionPt: 'Um grupo está fazendo ioga na praia e você quer participar.',
    translationPt: 'Se importam se eu me juntar a vocês?',
    example: { text: 'The yoga class looks fun. Mind if I ____ you?', answer: 'join', wrong: ['joint', 'participate', 'enter'], pt: 'A aula de ioga parece divertida. Se importam se eu participar?' },
    note: 'É a forma curta de "Do you mind if I join you?". A resposta educada para deixar é: Not at all! (de jeito nenhum).',
    topics: ['communication', 'people'],
  }),
]

const bikeRental: Sense = dialogue('tulum-bike-rental', 'Renting a bike at the hostel', {
  cefr: 'B1',
  summaryPt: 'No hostel: deixar a bagagem, alugar uma bicicleta e encher a garrafinha',
  topics: ['transport', 'places'],
  dialogue: {
    scene: 'It is your last morning at an eco-hostel in Tulum, and you want to see the ruins.',
    scenePt: 'É a sua última manhã num hostel ecológico em Tulum, e você quer ver as ruínas.',
    partner: { name: 'Mateo, do hostel', icon: '🧑🏽' },
    turns: [
      { speaker: 'them', text: 'Good morning! Did you sleep well in the hut?', pt: 'Bom dia! Dormiu bem na cabana?' },
      { speaker: 'you', text: 'Yes, thanks. Can I leave my ____ here until tonight?', answer: 'luggage', accepted: ['bags', 'baggage'], wrong: ['baggages', 'luggages', 'suitcase of'], pt: 'Sim, obrigado. Posso deixar a minha bagagem aqui até a noite?' },
      { speaker: 'them', text: 'Sure, you can use the locker under your bed. Anything else?', pt: 'Claro, você pode usar o armário embaixo da sua cama. Mais alguma coisa?' },
      { speaker: 'you', text: 'Yesterday my friends ____ from the hostel to the ruins in twenty minutes. I want to rent a bike too!', answer: 'cycled', accepted: ['rode'], wrong: ['cycleed', 'bicycled', 'cycling'], pt: 'Ontem meus amigos pedalaram do hostel até as ruínas em vinte minutos. Quero alugar uma bicicleta também!' },
      { speaker: 'them', text: 'Bikes are five dollars a day. And take water with you: it’s very hot.', pt: 'As bicicletas custam cinco dólares por dia. E leve água: está muito quente.' },
      { speaker: 'you', text: 'Great! So I can ____ my bottle with free water at the reception?', answer: 'refill', accepted: ['fill'], wrong: ['refil', 'refilling', 'fill again of'], pt: 'Ótimo! Então posso encher a minha garrafa com água grátis na recepção?' },
      { speaker: 'them', text: 'Yes, it’s free. And use repellent. The mosquitoes are hungry in the morning.', pt: 'Sim, é grátis. E passe repelente. Os mosquitos estão com fome de manhã.' },
      { speaker: 'you', text: 'Thanks! And the beach? Is it within walking ____?', answer: 'distance', wrong: ['distant', 'far', 'way'], pt: 'Valeu! E a praia? Dá para ir a pé?' },
      { speaker: 'them', text: 'Yes, about fifteen minutes on foot. By bike, only five.', pt: 'Dá, uns quinze minutos a pé. De bicicleta, só cinco.' },
      { speaker: 'you', text: 'Perfect. See you later!', wrong: ['Perfect. See you after!', 'Perfect. Look you later!', 'Perfect. See you more late!'], pt: 'Perfeito. Até mais tarde!' },
    ],
  },
})

const pharmacy: Sense = dialogue('tulum-pharmacy', 'At the pharmacy', {
  cefr: 'B1',
  summaryPt: 'Na farmácia: uma alergia na pele, picadas de mosquito e uma bolha no pé',
  topics: ['health', 'money'],
  dialogue: {
    scene: 'After two days in the sun and the jungle, you go to a small pharmacy in the center of Tulum.',
    scenePt: 'Depois de dois dias de sol e de selva, você vai a uma farmacinha no centro de Tulum.',
    partner: { name: 'Dona Lupita, a farmacêutica', icon: '👵🏽' },
    turns: [
      { speaker: 'them', text: 'Hello! What can I do for you?', pt: 'Olá! Em que posso ajudar?' },
      { speaker: 'you', text: 'Hi. I have a red ____ on my arm. Maybe it’s the new sunscreen.', answer: 'rash', wrong: ['rush', 'rashes', 'rasher'], pt: 'Oi. Estou com uma mancha vermelha no braço. Talvez seja o protetor solar novo.' },
      { speaker: 'them', text: 'Let me see... Yes, it’s an allergy. Use this cream twice a day.', pt: 'Deixa eu ver... Sim, é alergia. Use este creme duas vezes por dia.' },
      { speaker: 'you', text: 'Thank you. And my legs are ____ because of the mosquito bites.', answer: 'itching', wrong: ['itch', 'itched', 'itchy of'], pt: 'Obrigado. E as minhas pernas estão coçando por causa das picadas de mosquito.' },
      { speaker: 'them', text: 'You need a good repellent. This one is natural, made with herbs.', pt: 'Você precisa de um bom repelente. Este é natural, feito com ervas.' },
      { speaker: 'you', text: 'Great, I’ll ____ it!', answer: 'take', wrong: ['bring', 'carry', 'get to'], pt: 'Ótimo, vou levar!' },
      { speaker: 'them', text: 'Anything else?', pt: 'Mais alguma coisa?' },
      { speaker: 'you', text: 'Yes. My new sandals gave me a ____ on my foot.', answer: 'blister', wrong: ['blaster', 'bubble', 'blisters'], pt: 'Sim. Minhas sandálias novas me deram uma bolha no pé.' },
      { speaker: 'them', text: 'Put this bandage on it, and walk barefoot on the sand today.', pt: 'Coloque este curativo e ande descalço na areia hoje.' },
      { speaker: 'you', text: 'Thank you so much for your help.', wrong: ['Thank you so much for your helping.', 'Thanks you so much by your help.', 'Thank you very much to your help.'], pt: 'Muito obrigado pela ajuda.' },
    ],
  },
})

const massage: Sense = dialogue('tulum-massage', 'Booking a massage', {
  cefr: 'B1',
  summaryPt: 'No spa: marcar uma massagem, avisar da alergia e achar caro, mas valer a pena',
  topics: ['health', 'money'],
  dialogue: {
    scene: 'After a long day on a bike, you stop at a small spa on the beach.',
    scenePt: 'Depois de um dia inteiro de bicicleta, você para num pequeno spa na praia.',
    partner: { name: 'Ana, do spa', icon: '💆🏽‍♀️' },
    turns: [
      { speaker: 'them', text: 'Welcome to the spa. How can I help you?', pt: 'Bem-vindo ao spa. Como posso ajudar?' },
      { speaker: 'you', text: 'Hi! After cycling all day, I’d love a ____ on the beach.', answer: 'massage', wrong: ['message', 'massagem', 'massaging'], pt: 'Oi! Depois de pedalar o dia todo, eu adoraria uma massagem na praia.' },
      { speaker: 'them', text: 'Of course. We have one at five o’clock. Does your body hurt?', pt: 'Claro. Temos uma às cinco horas. O seu corpo está doendo?' },
      { speaker: 'you', text: 'Yes, my legs are ____ after riding a bike all day.', answer: 'sore', wrong: ['sour', 'sorry', 'soreness'], pt: 'Sim, minhas pernas estão doloridas depois de andar de bicicleta o dia todo.' },
      { speaker: 'them', text: 'I see. Do you have any allergies? Some of our oils have nuts.', pt: 'Entendi. Você tem alguma alergia? Alguns dos nossos óleos têm castanhas.' },
      { speaker: 'you', text: 'Yes, I’m ____ to nuts. Can you use a different oil?', answer: 'allergic', wrong: ['allergy', 'allergical', 'alergic'], pt: 'Sim, tenho alergia a castanhas. Você pode usar outro óleo?' },
      { speaker: 'them', text: 'No problem, we have coconut oil. It’s eighty dollars for one hour.', pt: 'Sem problema, temos óleo de coco. São oitenta dólares por uma hora.' },
      { speaker: 'you', text: 'It’s expensive, but I’m sure it will be worth every ____.', answer: 'penny', wrong: ['cent of it', 'coin', 'money'], pt: 'É caro, mas tenho certeza de que vai valer cada centavo.' },
      { speaker: 'them', text: 'You’ll love it. See you at five!', pt: 'Você vai adorar. Até as cinco!' },
    ],
  },
})

export const tulumDialogues: Sense[] = [bikeRental, pharmacy, massage]

const guide = { name: 'Itzel, a guia maia', icon: '🧭' }

const ruinsRide: Dialogue = {
  scene: 'At sunrise, Itzel, a Maya guide, takes you by bike to the ruins of Tulum before the crowds arrive.',
  scenePt: 'Ao nascer do sol, Itzel, uma guia maia, leva você de bicicleta às ruínas de Tulum antes de a multidão chegar.',
  partner: guide,
  turns: [
    { speaker: 'them', text: 'Good morning! I’m Itzel, your guide. Are you ready to ride to the ruins?', pt: 'Bom dia! Sou a Itzel, sua guia. Pronto para pedalar até as ruínas?' },
    { speaker: 'you', text: 'Yes! It’s very hot today, so we should ____ often, right?', answer: 'hydrate', accepted: ['drink'], wrong: ['hydrated', 'hydration', 'hydrating'], pt: 'Sim! Está muito quente hoje, então devemos nos hidratar sempre, né?' },
    { speaker: 'them', text: 'Exactly. Let’s go! ... Here we are. Welcome to the old city.', pt: 'Exatamente. Vamos lá! ... Chegamos. Bem-vindo à cidade antiga.' },
    { speaker: 'you', text: 'Wow! The ____ of Tulum are the only Maya city built next to the sea, right?', answer: 'ruins', wrong: ['ruin', 'rains', 'runes'], pt: 'Uau! As ruínas de Tulum são a única cidade maia construída na beira do mar, né?' },
    { speaker: 'them', text: 'Yes. And there was a big stone wall around the city. Do you know why?', pt: 'Sim. E havia um grande muro de pedra em volta da cidade. Você sabe por quê?' },
    { speaker: 'you', text: 'Because Tulum was a ____ with a wall on three sides and the sea on the other?', answer: 'fortress', wrong: ['fortune', 'fortresses', 'fort of'], pt: 'Porque Tulum era uma fortaleza com muro em três lados e o mar no outro?' },
    { speaker: 'them', text: 'Right! Now look at that temple on the cliff. We call it El Castillo.', pt: 'Isso! Agora olhe aquele templo no penhasco. Nós o chamamos de El Castillo.' },
    { speaker: 'you', text: 'The old Maya temple ____ the sea from the top of the cliff. It’s beautiful!', answer: 'overlooks', wrong: ['overlook', 'overlooking', 'overlooken'], pt: 'O antigo templo maia tem vista para o mar do alto do penhasco. É lindo!' },
    { speaker: 'them', text: 'Come closer to the edge, but be careful. What can you see from here?', pt: 'Chegue mais perto da beirada, mas com cuidado. O que você vê daqui?' },
    { speaker: 'you', text: 'From the cliff, you can see the whole ____ with its white beaches.', answer: 'coastline', accepted: ['coast'], wrong: ['coastal', 'coasting', 'coastlines'], pt: 'Do penhasco, dá para ver todo o litoral com as suas praias brancas.' },
    { speaker: 'them', text: 'And at night, the boats used a fire on the temple to find the way.', pt: 'E à noite os barcos usavam uma fogueira no templo para achar o caminho.' },
    { speaker: 'you', text: 'So the temple was like a ____ that shows the boats where the rocks are?', answer: 'lighthouse', wrong: ['lightroom', 'lamphouse', 'lighthouses'], pt: 'Então o templo era como um farol que mostra aos barcos onde estão as pedras?' },
    { speaker: 'them', text: 'Exactly! Did you come here before?', pt: 'Exatamente! Você já tinha vindo aqui?' },
    { speaker: 'you', text: 'Yes, yesterday afternoon. We ____ the view from the cliff for a long time.', answer: 'admired', accepted: ['enjoyed'], wrong: ['admire', 'admiring', 'admiration'], pt: 'Sim, ontem à tarde. Ficamos admirando a vista do penhasco por um bom tempo.' },
    { speaker: 'them', text: 'Look, an iguana on the rocks! They love the sun, like the tourists. It’s getting crowded now.', pt: 'Olhe, uma iguana nas pedras! Elas adoram sol, como os turistas. Agora está enchendo.' },
    { speaker: 'you', text: 'Let’s go before it gets too hot.', wrong: ['Let’s go before it get too hot.', 'Let’s going before it gets too hot.', 'Let’s go before that it gets too hot.'], pt: 'Vamos antes que fique quente demais.' },
    { speaker: 'them', text: 'Good idea. Do you want to swim after this?', pt: 'Boa ideia. Quer nadar depois daqui?' },
    { speaker: 'you', text: 'Yes! We found a quiet ____ where nobody else was swimming. Can we go there?', answer: 'cove', accepted: ['beach'], wrong: ['cave', 'cover', 'coves'], pt: 'Sim! A gente achou uma enseada tranquila onde ninguém mais estava nadando. Podemos ir lá?' },
    { speaker: 'them', text: 'Of course. The sea is calm today. You were a great cyclist!', pt: 'Claro. O mar está calmo hoje. Você pedalou muito bem!' },
    { speaker: 'you', text: 'Thank you, Itzel. This was the best tour of my trip!', wrong: ['Thank you, Itzel. This was the better tour of my trip!', 'Thank you, Itzel. This was the most good tour of my trip!', 'Thank you, Itzel. This was the best tour in the my trip!'], pt: 'Obrigado, Itzel. Foi o melhor passeio da minha viagem!' },
  ],
}

const yogaMorning: Dialogue = {
  scene: 'Itzel also teaches yoga. She invites you to a class on the beach and then to her favorite café.',
  scenePt: 'Itzel também dá aula de ioga. Ela convida você para uma aula na praia e depois para o café preferido dela.',
  partner: guide,
  turns: [
    { speaker: 'them', text: 'Welcome to my class! Have you done yoga before?', pt: 'Bem-vindo à minha aula! Você já fez ioga?' },
    { speaker: 'you', text: 'Only a little. The hostel has a free ____ class on the beach at sunrise, but I always sleep.', answer: 'yoga', wrong: ['yogue', 'ioga', 'yogas'], pt: 'Só um pouquinho. O hostel tem uma aula de ioga grátis na praia ao nascer do sol, mas eu sempre durmo.' },
    { speaker: 'them', text: 'Ha! But today you are here. First, sit down and close your eyes.', pt: 'Ha! Mas hoje você está aqui. Primeiro, sente e feche os olhos.' },
    { speaker: 'you', text: 'OK. Do I ____ slowly through my nose and count to four?', answer: 'inhale', accepted: ['breathe'], wrong: ['inhaling', 'inhales', 'inhalation'], pt: 'Tá. Eu inspiro devagar pelo nariz e conto até quatro?' },
    { speaker: 'them', text: 'Yes. Now stand up and lift your right foot.', pt: 'Isso. Agora fique de pé e levante o pé direito.' },
    { speaker: 'you', text: 'In this yoga position, I must ____ on one leg? That’s hard!', answer: 'balance', accepted: ['stand'], wrong: ['balancing', 'balanced', 'balances'], pt: 'Nesta posição de ioga eu tenho que me equilibrar numa perna só? Que difícil!' },
    { speaker: 'them', text: 'You are doing well. Now relax your neck.', pt: 'Você está indo bem. Agora relaxe o pescoço.' },
    { speaker: 'you', text: 'Like this? I turn my head ____ to the left and breathe?', answer: 'gently', accepted: ['slowly'], wrong: ['gentle', 'gentlely', 'gentleness'], pt: 'Assim? Viro a cabeça com cuidado para a esquerda e respiro?' },
    { speaker: 'them', text: 'Perfect. Tell me, what do you do every morning at home?', pt: 'Perfeito. Me conta, o que você faz toda manhã em casa?' },
    { speaker: 'you', text: 'On vacation, my morning ____ is yoga, a shower and a fruit breakfast!', answer: 'routine', wrong: ['rotine', 'route', 'routines'], pt: 'Nas férias, a minha rotina da manhã é ioga, banho e café com frutas!' },
    { speaker: 'them', text: 'Very good. Small healthy things can change your life.', pt: 'Muito bem. Pequenas coisas saudáveis podem mudar a sua vida.' },
    { speaker: 'you', text: 'I agree. Drinking water when I wake up is a good ____ too.', answer: 'habit', wrong: ['habitat', 'habits', 'abit'], pt: 'Concordo. Beber água quando acordo também é um bom hábito.' },
    { speaker: 'them', text: 'Why did you come to Tulum?', pt: 'Por que você veio a Tulum?' },
    { speaker: 'you', text: 'I was very ____ at work, so I took a week off in Tulum.', answer: 'stressed', accepted: ['tired', 'busy'], wrong: ['stressful', 'stress', 'stressing'], pt: 'Eu estava muito estressado no trabalho, então tirei uma semana de folga em Tulum.' },
    { speaker: 'them', text: 'Then you came to the right place. How do you like to relax?', pt: 'Então veio ao lugar certo. Como você gosta de relaxar?' },
    { speaker: 'you', text: 'After a busy week, I ____ with a book in a hammock. It’s the best!', answer: 'unwind', accepted: ['relax'], wrong: ['unwinding', 'unwinds', 'unwindness'], pt: 'Depois de uma semana corrida, eu relaxo com um livro numa rede. É o melhor!' },
    { speaker: 'them', text: 'And come to my class every day. Your body will thank you.', pt: 'E venha à minha aula todo dia. O seu corpo vai agradecer.' },
    { speaker: 'you', text: 'If you do yoga every day, your body gets more ____, right?', answer: 'flexible', wrong: ['flexibility', 'flexed', 'flexibly'], pt: 'Se a gente faz ioga todo dia, o corpo fica mais flexível, né?' },
    { speaker: 'them', text: 'Exactly. Now let’s go to my favorite café. What do you want?', pt: 'Exatamente. Agora vamos ao meu café preferido. O que você quer?' },
    { speaker: 'you', text: 'Can I have a mango ____ with no sugar, please?', answer: 'smoothie', accepted: ['juice'], wrong: ['smooth', 'smoothly', 'smoothies'], pt: 'Pode ser uma vitamina de manga sem açúcar, por favor?' },
  ],
}

const ecoHostel: Dialogue = {
  scene: 'Itzel shows you around the eco-hostel where she works and talks about how to travel without hurting nature.',
  scenePt: 'Itzel mostra o hostel ecológico onde trabalha e conta como viajar sem agredir a natureza.',
  partner: guide,
  turns: [
    { speaker: 'them', text: 'Welcome to our eco-hostel! Here we try to protect nature in every detail.', pt: 'Bem-vindo ao nosso hostel ecológico! Aqui tentamos proteger a natureza em cada detalhe.' },
    { speaker: 'you', text: 'That’s great. Our cabin gets all its electricity from ____ panels, right?', answer: 'solar', wrong: ['sun', 'solarly', 'sunny'], pt: 'Que ótimo. A nossa cabana recebe toda a energia de painéis solares, né?' },
    { speaker: 'them', text: 'Yes! And we don’t sell water in plastic bottles. Did you bring a bottle?', pt: 'Sim! E não vendemos água em garrafa plástica. Você trouxe garrafinha?' },
    { speaker: 'you', text: 'Yes, I brought a ____ bottle, because the hostel has free water.', answer: 'reusable', wrong: ['disposable', 'reusing', 'usable again'], pt: 'Sim, trouxe uma garrafa reutilizável, porque o hostel tem água grátis.' },
    { speaker: 'them', text: 'Perfect. And look at our café. No plastic there either.', pt: 'Perfeito. E olhe o nosso café. Lá também não tem plástico.' },
    { speaker: 'you', text: 'I know! This café gives you a ____ made of bamboo, not plastic.', answer: 'straw', wrong: ['strawberry', 'stray', 'straws'], pt: 'Eu sei! Este café dá um canudo de bambu, não de plástico.' },
    { speaker: 'them', text: 'Plastic is a big problem here. Even the beaches have new rules.', pt: 'O plástico é um grande problema aqui. Até as praias têm regras novas.' },
    { speaker: 'you', text: 'I read that many beaches in Mexico don’t allow ____ plastic cups.', answer: 'disposable', wrong: ['reusable', 'disposed', 'dispensable'], pt: 'Eu li que muitas praias no México não permitem copos plásticos descartáveis.' },
    { speaker: 'them', text: 'That’s right. And what sunscreen are you using?', pt: 'Isso mesmo. E que protetor solar você está usando?' },
    { speaker: 'you', text: 'A normal one. Is that a problem? I read that some sunscreens ____ the coral and the fish.', answer: 'harm', accepted: ['hurt', 'kill'], wrong: ['harmful', 'harms', 'harming'], pt: 'Um comum. É um problema? Li que alguns protetores solares fazem mal ao coral e aos peixes.' },
    { speaker: 'them', text: 'Yes, they do. Use this natural one. And for the mosquitoes?', pt: 'Fazem, sim. Use este natural. E para os mosquitos?' },
    { speaker: 'you', text: 'I always put on some ____ before I go into the jungle.', answer: 'repellent', wrong: ['repelling', 'repel', 'repulsion'], pt: 'Eu sempre passo repelente antes de entrar na selva.' },
    { speaker: 'them', text: 'Good. Tonight we have dinner with food from our garden.', pt: 'Ótimo. Hoje à noite tem jantar com comida da nossa horta.' },
    { speaker: 'you', text: 'Nice! Is it true that the menu changes every month because you only use ____ fruit?', answer: 'seasonal', wrong: ['season', 'seasoned', 'seasonally'], pt: 'Que legal! É verdade que o cardápio muda todo mês porque vocês só usam fruta da estação?' },
    { speaker: 'them', text: 'Yes. And the tacos have no meat: beans, avocado and herbs.', pt: 'Sim. E os tacos não têm carne: feijão, abacate e ervas.' },
    { speaker: 'you', text: 'Many restaurants in Tulum have ____ tacos with beans and avocado. I love them!', answer: 'vegan', accepted: ['vegetarian'], wrong: ['vegetal', 'vegans', 'vegetarianly'], pt: 'Muitos restaurantes de Tulum têm tacos veganos com feijão e abacate. Eu adoro!' },
    { speaker: 'them', text: 'And for dessert, honey from our Maya bees.', pt: 'E de sobremesa, mel das nossas abelhas maias.' },
    { speaker: 'you', text: 'I heard this small Maya ____ has no sting, so it is safe to watch.', answer: 'bee', wrong: ['bea', 'bees', 'beetle'], pt: 'Ouvi dizer que esta abelhinha maia não tem ferrão, então é seguro observar.' },
    { speaker: 'them', text: 'Exactly. Twenty years ago, there were almost no tourists here.', pt: 'Exatamente. Há vinte anos quase não havia turistas aqui.' },
    { speaker: 'you', text: 'Yes, Tulum was a small village, but it ____ became a famous place.', answer: 'recently', accepted: ['quickly'], wrong: ['recent', 'recenty', 'recentness'], pt: 'Pois é, Tulum era uma vila pequena, mas recentemente virou um lugar famoso.' },
    { speaker: 'them', text: 'That’s why we all must take care of it.', pt: 'Por isso todos nós precisamos cuidar dela.' },
    { speaker: 'you', text: 'You’re right. I’ll do my part.', wrong: ['You’re right. I’ll make my part.', 'You’re right. I’ll doing my part.', 'Your right. I’ll do my part.'], pt: 'Você tem razão. Vou fazer a minha parte.' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const tulumBosses: Dialogue[] = [ruinsRide, yogaMorning, ecoHostel]
