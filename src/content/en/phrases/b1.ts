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

export const costaRicaDialogue: Sense = dialogue('costa-rica', 'At the tour desk', {
  cefr: 'B1',
  summaryPt: 'No balcão de passeios: reservar a visita ao vulcão e a tirolesa',
  topics: ['communication', 'places'],
  dialogue: {
    scene: 'At the tour desk of a hostel in La Fortuna, you book your trip to the volcano.',
    scenePt: 'No balcão de passeios de um hostel em La Fortuna, você reserva a visita ao vulcão.',
    partner: { name: 'Daniela, da recepção', icon: '🧑🏽‍💼' },
    turns: [
      { speaker: 'them', text: 'Hi! Are you interested in any of our tours?', pt: 'Oi! Vocês têm interesse em algum dos nossos passeios?' },
      { speaker: 'you', text: 'Yes! We want to see the volcano. Is it still ____?', answer: 'active', accepted: ['erupting', 'dangerous'], wrong: ['activity', 'acting', 'actively'], pt: 'Sim! Queremos ver o vulcão. Ele ainda está ativo?' },
      { speaker: 'them', text: 'It is, but it’s quiet these days. You can walk on the old lava fields.', pt: 'Está, mas anda tranquilo. Dá para caminhar pelos campos de lava antiga.' },
      { speaker: 'you', text: 'Sounds great. Do we need to book in advance?', wrong: ['Sounds great. We need book before?', 'Sound great. Is need to reserve antecedence?', 'Sounds great. Do we need booking in the advance?'], pt: 'Parece ótimo. Precisamos reservar com antecedência?' },
      { speaker: 'them', text: 'Yes, the tours fill up fast. There’s also a zip line through the canopy.', pt: 'Sim, os passeios lotam rápido. Também tem uma tirolesa pela copa das árvores.' },
      { speaker: 'you', text: 'Count me ____! My friend is a bit scared, though.', answer: 'in', wrong: ['on', 'up', 'with'], pt: 'Tô dentro! Mas minha amiga está com um pouco de medo.' },
      { speaker: 'them', text: 'Don’t worry, it’s very safe. Bring a raincoat and keep an eye out for sloths!', pt: 'Não se preocupe, é bem seguro. Tragam capa de chuva e fiquem de olho nas preguiças!' },
      { speaker: 'you', text: 'Thanks for the tip. I can’t ____!', answer: 'wait', wrong: ['hope', 'expect', 'stay'], pt: 'Obrigado pela dica. Mal posso esperar!' },
    ],
  },
})

export const costaRicaBoss: Dialogue = {
  scene: 'A walk in Arenal Volcano National Park with Óscar, the park ranger.',
  scenePt: 'Uma caminhada pelo Parque Nacional Vulcão Arenal com Óscar, o guarda-parque.',
  partner: { name: 'Óscar, o guarda-parque', icon: '🧑🏽‍🌾' },
  turns: [
    { speaker: 'them', text: 'Welcome to Arenal Volcano National Park! I’m Óscar, your guide. Is this your first time in Costa Rica?', pt: 'Bem-vindo ao Parque Nacional Vulcão Arenal! Sou o Óscar, seu guia. É sua primeira vez na Costa Rica?' },
    { speaker: 'you', text: 'Yes, it’s my first time. I’ve wanted to come for years!', wrong: ['Yes, is my first time. I want to come since years!', 'Yes, it’s my first time. I am wanting to come for years!', 'Yes, it’s my first vez. I wanted come for years!'], pt: 'Sim, é minha primeira vez. Faz anos que eu queria vir!' },
    { speaker: 'them', text: 'Great! This volcano erupted almost every day for 42 years, until 2010.', pt: 'Que ótimo! Este vulcão entrou em erupção quase todos os dias por 42 anos, até 2010.' },
    { speaker: 'you', text: 'Wow! Is it an ____ volcano now?', answer: 'active', accepted: ['extinct'], wrong: ['activity', 'actived', 'action'], pt: 'Uau! Ele é um vulcão ativo agora?' },
    { speaker: 'them', text: 'It’s resting, but it isn’t extinct. Look, that black rock is old lava.', pt: 'Está descansando, mas não está extinto. Olha, aquela rocha preta é lava antiga.' },
    { speaker: 'you', text: 'Can we walk on the ____ fields?', answer: 'lava', wrong: ['larva', 'lave', 'ash'], pt: 'Dá para caminhar pelos campos de lava?' },
    { speaker: 'them', text: 'Yes, but stay on the trail. Many plants here are native and very rare.', pt: 'Dá, mas fiquem na trilha. Muitas plantas aqui são nativas e muito raras.' },
    { speaker: 'you', text: 'Don’t worry, we won’t ____ anything.', answer: 'damage', accepted: ['touch', 'destroy', 'break', 'hurt', 'harm', 'pick'], wrong: ['damaged', 'damages', 'damaging'], choiceOnly: true, pt: 'Não se preocupe, não vamos danificar nada.' },
    { speaker: 'them', text: 'Thank you! Fortunately, most visitors respect the park. Can you see that animal up in the tree?', pt: 'Obrigado! Por sorte, a maioria dos visitantes respeita o parque. Está vendo aquele animal lá no alto da árvore?' },
    { speaker: 'you', text: 'Yes! I can see it with my ____.', answer: 'binoculars', accepted: ['camera', 'glasses'], wrong: ['binocular', 'telescopes', 'lenses'], pt: 'Sim! Consigo ver com o meu binóculo.' },
    { speaker: 'them', text: 'It’s a sloth. They move so slowly that plants grow on their fur!', pt: 'É uma preguiça. Elas se movem tão devagar que crescem plantas no pelo delas!' },
    { speaker: 'you', text: 'That’s amazing! Are sloths endangered?', wrong: ['That’s amazing! Sloths are in danger of extinguish?', 'Is amazing! The sloths is endangered?', 'That’s amazing! Are sloths dangered?'], pt: 'Que incrível! As preguiças estão ameaçadas de extinção?' },
    { speaker: 'them', text: 'Some species are. Their habitat is getting smaller, so conservation is very important here.', pt: 'Algumas espécies estão. O habitat delas está diminuindo, então a conservação é muito importante aqui.' },
    { speaker: 'you', text: 'That’s why it’s so important to ____ the forest.', answer: 'preserve', accepted: ['protect', 'save', 'conserve'], wrong: ['preserved', 'preservation', 'preserving'], pt: 'Por isso é tão importante preservar a floresta.' },
    { speaker: 'them', text: 'Exactly. Now, the trail gets muddy after the rain, and it’s getting dark. Do you want to go on?', pt: 'Exatamente. Agora, a trilha fica enlameada depois da chuva, e está escurecendo. Vocês querem continuar?' },
    { speaker: 'you', text: 'Better safe than ____. Let’s head back.', answer: 'sorry', wrong: ['sad', 'sorrow', 'safe'], pt: 'Melhor prevenir do que remediar. Vamos voltar.' },
    { speaker: 'them', text: 'Good choice! Tomorrow you can try the zip line over the canopy.', pt: 'Boa escolha! Amanhã vocês podem experimentar a tirolesa por cima das árvores.' },
    { speaker: 'you', text: 'Count me in! What time should we meet?', wrong: ['Count with me! What hour we meet?', 'Count me on! At what hour we should meet?', 'Count me in! What time we should to meet?'], pt: 'Tô dentro! Que horas a gente se encontra?' },
    { speaker: 'them', text: 'At seven, at the park entrance. Pura vida, my friend!', pt: 'Às sete, na entrada do parque. Pura vida, meu amigo!' },
  ],
}
