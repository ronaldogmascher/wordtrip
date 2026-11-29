import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Cancún (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const cancunPhrases: Sense[] = [
  p('Is breakfast included?', 'ɪz ˈbrekfəst ɪnˈkluːdɪd', 'ɪz ˈbrekfəst ɪnˈkluːdɪd', {
    definition: 'a question to check if the morning meal is part of the hotel price',
    definitionPt: 'No check-in, você quer saber se o café da manhã já está pago.',
    translationPt: 'O café da manhã está incluído?',
    example: { text: 'Excuse me, is breakfast ____ in the price?', answer: 'included', wrong: ['include', 'inclusive', 'including'], pt: 'Com licença, o café da manhã está incluído no preço?' },
    note: 'Serve para tudo: Is the tip included? Are drinks included?',
    topics: ['money', 'food'],
  }),
  p('There must be a mistake', 'ðer mʌst bi ə mɪˈsteɪk', 'ðeə mʌst bi ə mɪˈsteɪk', {
    definition: 'a polite way to say that something is wrong with your bill or booking',
    definitionPt: 'A conta veio com um valor que você não consumiu.',
    translationPt: 'Deve haver algum engano',
    example: { text: 'I didn’t order this. There must be a ____.', answer: 'mistake', accepted: ['error'], wrong: ['fault', 'wrong', 'confusion'], pt: 'Eu não pedi isto. Deve haver algum engano.' },
    note: 'must aqui é dedução: "deve ser". É bem mais educado do que dizer "You are wrong".',
    topics: ['communication', 'money'],
  }),
  p('It’s not working', 'ɪts nɑːt ˈwɝːkɪŋ', 'ɪts nɒt ˈwɜːkɪŋ', {
    definition: 'what you say when a machine or a device is broken',
    definitionPt: 'O ar-condicionado do quarto não liga.',
    translationPt: 'Não está funcionando',
    example: { text: 'The air conditioning in my room is not ____.', answer: 'working', wrong: ['functioning', 'running on', 'going'], pt: 'O ar-condicionado do meu quarto não está funcionando.' },
    note: 'work também quer dizer funcionar: My phone doesn’t work. Does this machine work?',
    topics: ['home', 'communication'],
  }),
  p('Could I speak to the manager?', 'kʊd aɪ spiːk tə ðə ˈmænɪdʒɚ', 'kʊd aɪ spiːk tə ðə ˈmænɪdʒə', {
    definition: 'a polite question to ask for the person in charge of a hotel or a shop',
    definitionPt: 'O problema não foi resolvido na recepção e você quer falar com o responsável.',
    translationPt: 'Eu poderia falar com o gerente?',
    example: { text: 'I’m sorry, but could I speak to the ____?', answer: 'manager', wrong: ['chief', 'boss of here', 'director'], pt: 'Desculpe, mas eu poderia falar com o gerente?' },
    topics: ['communication', 'work'],
  }),
  p('I’m looking forward to it', 'aɪm ˈlʊkɪŋ ˈfɔːrwɚd tuː ɪt', 'aɪm ˈlʊkɪŋ ˈfɔːwəd tuː ɪt', {
    definition: 'what you say when you are happy and excited about something in the future',
    definitionPt: 'Amanhã é o passeio de mergulho e você está ansioso, no bom sentido.',
    translationPt: 'Estou ansioso por isso, mal posso esperar',
    example: { text: 'The snorkel tour is tomorrow. I’m looking ____ to it!', answer: 'forward', wrong: ['front', 'ahead', 'after'], pt: 'O passeio de snorkel é amanhã. Estou ansioso!' },
    note: 'Depois de look forward to, o verbo vai com -ing: I’m looking forward to seeing you.',
    topics: ['feelings', 'time'],
  }),
  p('We had a blast', 'wi hæd ə blæst', 'wi hæd ə blɑːst', {
    definition: 'an informal way to say that you had a lot of fun',
    definitionPt: 'Você conta como foi a festa na praia ontem à noite.',
    translationPt: 'A gente se divertiu muito, foi demais',
    example: { text: 'The beach party was amazing. We had a ____!', answer: 'blast', wrong: ['bomb', 'party', 'joy'], pt: 'A festa na praia foi incrível. A gente se divertiu muito!' },
    topics: ['feelings', 'hobbies'],
  }),
  p('Don’t miss it!', 'doʊnt mɪs ɪt', 'dəʊnt mɪs ɪt', {
    definition: 'a strong suggestion to see or do something before it is too late',
    definitionPt: 'Um amigo recomenda muito o museu subaquático.',
    translationPt: 'Não deixe de ir! Não perca!',
    example: { text: 'The underwater museum is incredible. Don’t ____ it!', answer: 'miss', wrong: ['lose', 'forget', 'leave'], pt: 'O museu subaquático é incrível. Não perca!' },
    note: 'lose é perder um objeto (I lost my keys); miss é perder uma chance, um voo ou um passeio.',
    topics: ['communication'],
  }),
  p('It’s on me', 'ɪts ɑːn miː', 'ɪts ɒn miː', {
    definition: 'what you say when you want to pay for everyone',
    definitionPt: 'Na hora da conta, você diz que vai pagar tudo.',
    translationPt: 'É por minha conta, eu pago',
    example: { text: 'Put your wallet away. Dinner is ____ me tonight.', answer: 'on', wrong: ['for', 'with', 'by'], pt: 'Guarde a carteira. O jantar hoje é por minha conta.' },
    note: 'Outro jeito: "My treat!"',
    topics: ['money', 'food'],
  }),
  p('It’s fully booked', 'ɪts ˈfʊli bʊkt', 'ɪts ˈfʊli bʊkt', {
    definition: 'what you hear when there are no free rooms, seats or tables left',
    definitionPt: 'Você tenta reservar o passeio, mas não tem mais vaga.',
    translationPt: 'Está lotado, não tem mais vaga',
    example: { text: 'Sorry, the boat trip is fully ____ today.', answer: 'booked', wrong: ['full', 'reserved of', 'complete'], pt: 'Desculpe, o passeio de barco está lotado hoje.' },
    note: 'Também se diz: We’re sold out (esgotado) ou No vacancy (sem vagas, na placa do hotel).',
    topics: ['places'],
  }),
  p('Go for it!', 'ɡoʊ fɔːr ɪt', 'ɡəʊ fɔːr ɪt', {
    definition: 'what you say to encourage someone to try something',
    definitionPt: 'Seu amigo está com medo de pular no cenote e você dá força.',
    translationPt: 'Vai fundo! Manda ver!',
    example: { text: '“Should I jump into the cenote?” “Yes, go ____ it!”', answer: 'for', wrong: ['to', 'at', 'on'], pt: '“Será que eu pulo no cenote?” “Sim, vai fundo!”' },
    topics: ['feelings', 'communication'],
  }),
]

const checkIn: Sense = dialogue('cancun-checkin', 'Checking in at the resort', {
  cefr: 'B1',
  summaryPt: 'No check-in do resort: a reserva, o café da manhã e um upgrade de quarto',
  topics: ['places', 'money'],
  dialogue: {
    scene: 'You arrive at a resort in the hotel zone of Cancún.',
    scenePt: 'Você chega a um resort na zona hoteleira de Cancún.',
    partner: { name: 'Diego, da recepção', icon: '🧑🏽‍💼' },
    turns: [
      { speaker: 'them', text: 'Welcome to Cancún! How can I help you?', pt: 'Bem-vindo a Cancún! Como posso ajudar?' },
      { speaker: 'you', text: 'Hi! I have a ____ for three nights.', answer: 'reservation', accepted: ['booking'], wrong: ['reserve', 'reservated', 'reserved'], pt: 'Oi! Tenho uma reserva para três noites.' },
      { speaker: 'them', text: 'Let me check... Yes, here it is. A standard room with a garden view.', pt: 'Deixa eu ver... Sim, aqui está. Um quarto padrão com vista para o jardim.' },
      { speaker: 'you', text: 'Great. Is breakfast included?', wrong: ['Great. Is breakfast include?', 'Great. Breakfast is including?', 'Great. Is included the breakfast?'], pt: 'Ótimo. O café da manhã está incluído?' },
      { speaker: 'them', text: 'Yes, breakfast and dinner. And today we have good news: we can upgrade you to an ocean view room for free.', pt: 'Sim, café e jantar. E hoje temos uma boa notícia: podemos trocar você para um quarto com vista para o mar, sem custo.' },
      { speaker: 'you', text: 'Really? Thank you so much! I bet the ocean view from the room is ____.', answer: 'gorgeous', accepted: ['amazing', 'beautiful', 'wonderful', 'fantastic', 'great', 'incredible', 'stunning'], wrong: ['gorgeously', 'gorge', 'georgic'], choiceOnly: true, pt: 'Sério? Muito obrigado! Aposto que a vista do mar do quarto é linda.' },
      { speaker: 'them', text: 'You’re welcome. The pool closes at ten, and there is live entertainment at night.', pt: 'De nada. A piscina fecha às dez, e tem atrações ao vivo à noite.' },
      { speaker: 'you', text: 'Perfect. I’m looking ____ to it!', answer: 'forward', wrong: ['front', 'ahead', 'after'], pt: 'Perfeito. Mal posso esperar!' },
    ],
  },
})

const diveShop: Sense = dialogue('cancun-dive-shop', 'Renting snorkel gear', {
  cefr: 'B1',
  summaryPt: 'Na loja de mergulho: alugar máscara e nadadeiras e saber onde nadar',
  topics: ['sports', 'money'],
  dialogue: {
    scene: 'At a small dive shop on the beach, you want to go snorkeling.',
    scenePt: 'Numa lojinha de mergulho na praia, você quer fazer snorkel.',
    partner: { name: 'Pablo, instrutor de mergulho', icon: '🤿' },
    turns: [
      { speaker: 'them', text: 'Hola! Do you want to go snorkeling today?', pt: 'Olá! Quer fazer snorkel hoje?' },
      { speaker: 'you', text: 'Yes! I’d like to ____ a mask and fins, please.', answer: 'rent', accepted: ['hire'], wrong: ['rental', 'rented', 'rents'], pt: 'Sim! Eu queria alugar uma máscara e nadadeiras, por favor.' },
      { speaker: 'them', text: 'Sure. It’s ten dollars for the whole day. The life jacket is included.', pt: 'Claro. São dez dólares pelo dia todo. O colete salva-vidas está incluído.' },
      { speaker: 'you', text: 'Is there a ____ for students?', answer: 'discount', wrong: ['discounted', 'descount', 'discounting'], pt: 'Tem desconto para estudantes?' },
      { speaker: 'them', text: 'Yes, two dollars off. Where are you planning to swim?', pt: 'Sim, dois dólares a menos. Onde você pretende nadar?' },
      { speaker: 'you', text: 'Near the reef. Is the water ____ there?', answer: 'deep', accepted: ['calm', 'safe', 'shallow', 'clear', 'cold'], wrong: ['depth', 'deeply', 'deepen'], choiceOnly: true, pt: 'Perto do recife. A água é funda lá?' },
      { speaker: 'them', text: 'Not really, about three meters. But stay close to the shore. The current is strong in the afternoon.', pt: 'Não muito, uns três metros. Mas fique perto da beira. A correnteza é forte à tarde.' },
      { speaker: 'you', text: 'Thanks for the tip. I’ll be careful.', wrong: ['Thanks for the tip. I’ll be carefully.', 'Thanks for the tip. I’m going be careful.', 'Thank for the tip. I’ll have care.'], pt: 'Obrigado pela dica. Vou tomar cuidado.' },
    ],
  },
})

const complaint: Sense = dialogue('cancun-complaint', 'A problem with the room', {
  cefr: 'B1',
  summaryPt: 'Reclamar na recepção: o ar-condicionado quebrado e um passeio cancelado',
  topics: ['communication', 'money'],
  dialogue: {
    scene: 'It is a very hot night, and you go down to the reception desk.',
    scenePt: 'É uma noite muito quente, e você desce até a recepção.',
    partner: { name: 'Sofía, da recepção', icon: '👩🏻‍💼' },
    turns: [
      { speaker: 'them', text: 'Good evening. Is everything OK?', pt: 'Boa noite. Está tudo bem?' },
      { speaker: 'you', text: 'Not really. I’d like to make a ____.', answer: 'complaint', wrong: ['complain', 'complaining', 'claim'], pt: 'Na verdade, não. Eu gostaria de fazer uma reclamação.' },
      { speaker: 'them', text: 'I’m sorry to hear that. What happened?', pt: 'Sinto muito. O que aconteceu?' },
      { speaker: 'you', text: 'The air conditioning in my room is not working.', wrong: ['The air conditioning of my room is not functioning.', 'The air conditioning in my room no works.', 'The air conditioning in my room is not work.'], pt: 'O ar-condicionado do meu quarto não está funcionando.' },
      { speaker: 'them', text: 'Oh no. I’ll send someone immediately.', pt: 'Ah, não. Vou mandar alguém agora mesmo.' },
      { speaker: 'you', text: 'Thank you. Also, my boat trip was cancelled because of the wind. Can you ____ my money?', answer: 'refund', accepted: ['return'], wrong: ['refunded', 'refunding', 'refound'], pt: 'Obrigado. E o meu passeio de barco foi cancelado por causa do vento. Vocês podem devolver o meu dinheiro?' },
      { speaker: 'them', text: 'Of course. Do you have the receipt?', pt: 'Claro. Você tem o recibo?' },
      { speaker: 'you', text: 'Yes, here you go. And the room was small and noisy, too. It was very ____.', answer: 'disappointing', accepted: ['frustrating', 'annoying'], wrong: ['disappointed', 'disappoint', 'disappointment'], choiceOnly: true, pt: 'Sim, aqui está. E o quarto era pequeno e barulhento também. Foi muito decepcionante.' },
      { speaker: 'them', text: 'I understand. We can book a cenote tour for you tomorrow instead.', pt: 'Entendo. Podemos reservar um passeio a um cenote para você amanhã, em vez disso.' },
      { speaker: 'you', text: 'That’s a great idea. Thank you for your help!', wrong: ['That’s a great idea. Thank you for your helping!', 'Is a great idea. Thank you by your help!', 'That’s a great idea. Thanks you for your help!'], pt: 'Ótima ideia. Obrigado pela ajuda!' },
    ],
  },
})

export const cancunDialogues: Sense[] = [checkIn, diveShop, complaint]

const biologist = { name: 'Marisol, a bióloga marinha', icon: '👩🏽‍🔬' }

const turtleNight: Dialogue = {
  scene: 'At night on a quiet beach, you help Marisol, a marine biologist, protect sea turtle nests.',
  scenePt: 'À noite numa praia tranquila, você ajuda Marisol, a bióloga marinha, a proteger ninhos de tartaruga.',
  partner: biologist,
  turns: [
    { speaker: 'them', text: 'Hi! I’m Marisol. Tonight we are looking for sea turtles. Please turn off your flashlight.', pt: 'Oi! Sou a Marisol. Hoje à noite estamos procurando tartarugas marinhas. Por favor, desligue a lanterna.' },
    { speaker: 'you', text: 'Sure. Why can’t we use lights?', wrong: ['Sure. Why we can’t use lights?', 'Sure. Why can’t we to use lights?', 'Sure. For what we can’t use lights?'], pt: 'Claro. Por que não podemos usar luz?' },
    { speaker: 'them', text: 'The light confuses the baby turtles. They need to find the sea.', pt: 'A luz confunde os filhotes. Eles precisam encontrar o mar.' },
    { speaker: 'you', text: 'Look! There’s a big ____ coming out of the water!', answer: 'turtle', wrong: ['tortle', 'turtles', 'turtling'], pt: 'Olha! Tem uma tartaruga grande saindo da água!' },
    { speaker: 'them', text: 'Yes! She is going to lay her eggs in the sand. We must not touch her.', pt: 'Sim! Ela vai botar os ovos na areia. Não podemos tocar nela.' },
    { speaker: 'you', text: 'How do you ____ the eggs?', answer: 'protect', accepted: ['save', 'guard'], wrong: ['protection', 'protected', 'protective'], pt: 'Como vocês protegem os ovos?' },
    { speaker: 'them', text: 'We put a small fence around the nest. Dogs and people can destroy it.', pt: 'Colocamos uma cerquinha em volta do ninho. Cachorros e pessoas podem destruí-lo.' },
    { speaker: 'you', text: 'When they hatch, do the baby turtles go to the sea ____?', answer: 'immediately', accepted: ['quickly', 'alone'], wrong: ['immediate', 'immediacy', 'imediately'], choiceOnly: true, pt: 'Quando nascem, os filhotes vão direto para o mar?' },
    { speaker: 'them', text: 'Yes, right after they leave the nest. Only one in a thousand becomes an adult.', pt: 'Sim, logo que saem do ninho. Só um em mil vira adulto.' },
    { speaker: 'you', text: 'That’s so sad. And plastic in the sea doesn’t help.', wrong: ['That’s so sad. And plastic in the sea don’t help.', 'Is so sad. And plastic in the sea doesn’t help.', 'That’s so sad. And the plastic on sea doesn’t helps.'], pt: 'Que triste. E o plástico no mar não ajuda.' },
    { speaker: 'them', text: 'Exactly. Some turtles eat plastic bags because they look like jellyfish.', pt: 'Exatamente. Algumas tartarugas comem sacolas plásticas porque parecem águas-vivas.' },
    { speaker: 'you', text: 'I didn’t know that. Watching the turtles on the beach at night is ____.', answer: 'unforgettable', accepted: ['amazing', 'incredible', 'special', 'beautiful', 'wonderful', 'magical'], wrong: ['unforgotten', 'forgettable', 'unforgetting'], choiceOnly: true, pt: 'Eu não sabia. Ver as tartarugas na praia à noite é inesquecível.' },
    { speaker: 'them', text: 'I’m glad you came. The eggs will hatch in about fifty days.', pt: 'Que bom que você veio. Os ovos vão eclodir em uns cinquenta dias.' },
    { speaker: 'you', text: 'I’d love to see that. I will ____ come back!', answer: 'definitely', accepted: ['surely', 'certainly'], wrong: ['definite', 'definitively', 'define'], choiceOnly: true, pt: 'Eu adoraria ver isso. Com certeza vou voltar!' },
    { speaker: 'them', text: 'Thanks for your help tonight. You deserve a good rest.', pt: 'Obrigada pela ajuda hoje à noite. Você merece um bom descanso.' },
    { speaker: 'you', text: 'Thank you. After a whole night on the beach, I’m ____, but very happy!', answer: 'exhausted', accepted: ['tired'], wrong: ['exhausting', 'exhaust', 'exhaustion'], choiceOnly: true, pt: 'Obrigado. Depois de uma noite inteira na praia, estou exausto, mas muito feliz!' },
  ],
}

const cenoteDive: Dialogue = {
  scene: 'Marisol, a marine biologist, takes you to a cenote in the jungle near Cancún.',
  scenePt: 'Marisol, a bióloga marinha, leva você a um cenote na selva perto de Cancún.',
  partner: biologist,
  turns: [
    { speaker: 'them', text: 'Here we are! This is a cenote, a natural pool inside a cave.', pt: 'Chegamos! Isto é um cenote, uma piscina natural dentro de uma caverna.' },
    { speaker: 'you', text: 'Wow, the water is so ____! I can see the bottom.', answer: 'transparent', accepted: ['clear', 'clean', 'blue'], wrong: ['transparency', 'transparently', 'transport'], choiceOnly: true, pt: 'Nossa, a água é tão transparente! Dá para ver o fundo.' },
    { speaker: 'them', text: 'It’s fresh water from rain. The Maya believed cenotes were doors to another world.', pt: 'É água doce da chuva. Os maias acreditavam que os cenotes eram portas para outro mundo.' },
    { speaker: 'you', text: 'What is the ____ of this cenote?', answer: 'depth', wrong: ['deep', 'deepness', 'deeply'], pt: 'Qual é a profundidade deste cenote?' },
    { speaker: 'them', text: 'About forty meters in the middle. Can you swim well?', pt: 'Uns quarenta metros no meio. Você nada bem?' },
    { speaker: 'you', text: 'Not very well, actually. I can’t swim well, so I prefer the ____ part.', answer: 'shallow', wrong: ['shadow', 'shallower', 'shell'], pt: 'Não muito bem, na verdade. Não nado bem, então prefiro a parte rasa.' },
    { speaker: 'them', text: 'No problem. Wear this life jacket. You will float easily.', pt: 'Sem problema. Use este colete. Você vai boiar fácil.' },
    { speaker: 'you', text: 'Great! And can I use my ____ to see the fish?', answer: 'mask', accepted: ['goggles'], wrong: ['mascara', 'mass', 'masks'], pt: 'Ótimo! E posso usar minha máscara para ver os peixes?' },
    { speaker: 'them', text: 'Sure. But please don’t use sunscreen today. The chemicals hurt the water.', pt: 'Claro. Mas, por favor, não use protetor solar hoje. A química prejudica a água.' },
    { speaker: 'you', text: 'I see. I want to help protect this place.', wrong: ['I see. I want help to protect this place.', 'I see. I want to help protecting this place.', 'I look. I want to help protect this place.'], pt: 'Entendi. Quero ajudar a proteger este lugar.' },
    { speaker: 'them', text: 'Thank you. Are you ready to jump in?', pt: 'Obrigada. Pronto para pular?' },
    { speaker: 'you', text: 'I’m a little scared... OK, I’ll go ____ it!', answer: 'for', wrong: ['to', 'at', 'on'], pt: 'Estou com um pouco de medo... Tá, vou nessa!' },
    { speaker: 'them', text: 'Well done! How is the water?', pt: 'Muito bem! Como está a água?' },
    { speaker: 'you', text: 'It’s cold, but it’s so ____ on a hot day!', answer: 'refreshing', accepted: ['nice', 'good', 'great'], wrong: ['refresh', 'refreshed', 'refreshment'], choiceOnly: true, pt: 'Está fria, mas é tão refrescante num dia quente!' },
    { speaker: 'them', text: 'Now let’s swim slowly to the cave. Stay close to me.', pt: 'Agora vamos nadar devagar até a caverna. Fique perto de mim.' },
    { speaker: 'you', text: 'OK! I want to ____ every corner of it.', answer: 'explore', accepted: ['see', 'visit'], wrong: ['explorer', 'exploring', 'exploration'], choiceOnly: true, pt: 'Tá! Quero explorar cada cantinho.' },
  ],
}

const reefTour: Dialogue = {
  scene: 'On a boat to the reef with Marisol, the marine biologist. The weather is changing.',
  scenePt: 'Num barco a caminho do recife com Marisol, a bióloga marinha. O tempo está mudando.',
  partner: biologist,
  turns: [
    { speaker: 'them', text: 'Good morning! Today we are going to a very special museum: it’s under the sea, with five hundred statues on the reef.', pt: 'Bom dia! Hoje vamos a um museu muito especial: fica embaixo do mar, com quinhentas estátuas no recife.' },
    { speaker: 'you', text: 'An ____ museum with statues near Cancún? That sounds amazing!', answer: 'underwater', wrong: ['undersea of', 'under-the-water', 'downwater'], pt: 'Um museu subaquático com estátuas perto de Cancún? Parece incrível!' },
    { speaker: 'them', text: 'It is! The statues help the coral grow, and fish live there.', pt: 'E é! As estátuas ajudam o coral a crescer, e os peixes moram lá.' },
    { speaker: 'you', text: 'Look at the sea! The water here is clear and ____!', answer: 'turquoise', accepted: ['blue', 'green'], wrong: ['turkey', 'turquoises', 'turquesa'], choiceOnly: true, pt: 'Olha o mar! A água aqui é transparente e azul-turquesa!' },
    { speaker: 'them', text: 'Yes, but look at those black clouds. The wind is getting stronger.', pt: 'Sim, mas olhe aquelas nuvens pretas. O vento está ficando mais forte.' },
    { speaker: 'you', text: 'Is it safe? Yesterday a lifeguard told me: don’t swim here, the ____ is very strong.', answer: 'current', accepted: ['wind'], wrong: ['currency', 'courant', 'corrent'], choiceOnly: true, pt: 'É seguro? Ontem um salva-vidas me disse: não nade aqui, a correnteza é muito forte.' },
    { speaker: 'them', text: 'Today it’s too dangerous. The captain says we have to go back.', pt: 'Hoje está perigoso demais. O capitão diz que temos que voltar.' },
    { speaker: 'you', text: 'Oh no! So the tour is ____?', answer: 'cancelled', accepted: ['canceled', 'over', 'finished'], wrong: ['cancel', 'cancelling', 'cancellation'], pt: 'Ah, não! Então o passeio foi cancelado?' },
    { speaker: 'them', text: 'I’m afraid so. But don’t worry, the company will refund your money.', pt: 'Infelizmente, sim. Mas não se preocupe, a empresa vai devolver seu dinheiro.' },
    { speaker: 'you', text: 'That’s fair. Better safe than sorry.', wrong: ['That’s fair. Better safe that sorry.', 'Is fair. Better safety than sorry.', 'That’s fair. More safe than sorry.'], pt: 'Justo. Melhor prevenir do que remediar.' },
    { speaker: 'them', text: 'Exactly. What do you want to do instead?', pt: 'Exatamente. O que você quer fazer em vez disso?' },
    { speaker: 'you', text: 'Could you ____ a quiet place near the hotel for the afternoon?', answer: 'suggest', accepted: ['recommend'], wrong: ['suggestion', 'suggests', 'suggesting'], pt: 'Você poderia sugerir um lugar tranquilo perto do hotel para a tarde?' },
    { speaker: 'them', text: 'You can paddle in the lagoon, among the mangroves. The water is calm there.', pt: 'Você pode remar na laguna, no meio do mangue. A água é calma lá.' },
    { speaker: 'you', text: 'Perfect. Is it more ____ than the tours in the hotel zone?', answer: 'affordable', accepted: ['cheaper'], wrong: ['afford', 'affording', 'affordably'], pt: 'Perfeito. É mais em conta que os passeios da zona hoteleira?' },
    { speaker: 'them', text: 'Yes, it’s only fifteen dollars, and the equipment is included.', pt: 'Sim, são só quinze dólares, e o equipamento está incluído.' },
    { speaker: 'you', text: 'Great! Thanks, Marisol. Lunch is ____ me today!', answer: 'on', wrong: ['for', 'with', 'by'], pt: 'Ótimo! Obrigado, Marisol. O almoço hoje é por minha conta!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const cancunBosses: Dialogue[] = [turtleNight, cenoteDive, reefTour]
