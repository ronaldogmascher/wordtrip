import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Houston (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const houstonPhrases: Sense[] = [
  p('How long does it take?', 'haʊ lɔːŋ dʌz ɪt teɪk', 'haʊ lɒŋ dʌz ɪt teɪk', {
    definition: 'a question to know how much time a trip or an activity needs',
    definitionPt: 'Você quer saber quanto tempo leva a visita ou a viagem.',
    translationPt: 'Quanto tempo leva?',
    example: { text: 'The trip to Mars? How long does it ____?', answer: 'take', wrong: ['last of', 'spend', 'need'], pt: 'A viagem para Marte? Quanto tempo leva?' },
    note: 'A resposta usa o mesmo verbo: It takes two hours. It took three days.',
    topics: ['time'],
  }),
  p('Is it far from here?', 'ɪz ɪt fɑːr frəm hɪr', 'ɪz ɪt fɑː frəm hɪə', {
    definition: 'a question to know the distance to a place',
    definitionPt: 'Você quer saber se o lugar fica longe de onde você está.',
    translationPt: 'É longe daqui?',
    example: { text: 'I want to visit Space Center Houston. Is it ____ from here?', answer: 'far', wrong: ['long', 'distant of', 'away'], pt: 'Quero visitar o Space Center Houston. É longe daqui?' },
    note: 'Em inglês é far para distância e long para tempo: It’s far. It takes a long time.',
    topics: ['places', 'transport'],
  }),
  p('I’d like it well done', 'aɪd laɪk ɪt wel dʌn', 'aɪd laɪk ɪt wel dʌn', {
    definition: 'what you say when you want your meat cooked a lot, with no red inside',
    definitionPt: 'O garçom pergunta o ponto da carne e você quer bem passada.',
    translationPt: 'Quero bem passado',
    example: { text: 'The steak? I’d like it well ____, please.', answer: 'done', wrong: ['made', 'cooked of', 'passed'], pt: 'O bife? Quero bem passado, por favor.' },
    note: 'Os pontos da carne: rare (mal passado), medium (ao ponto), well done (bem passado).',
    topics: ['food'],
  }),
  p('Can I get a refill?', 'kæn aɪ ɡet ə ˈriːfɪl', 'kæn aɪ ɡet ə ˈriːfɪl', {
    definition: 'a question in a restaurant when you want more of the same drink',
    definitionPt: 'O copo acabou e você quer mais da mesma bebida (nos EUA, muitas vezes é de graça).',
    translationPt: 'Pode encher de novo?',
    example: { text: 'This iced tea is great. Can I get a ____?', answer: 'refill', wrong: ['refilling', 'more of', 're-fill of'], pt: 'Este chá gelado está ótimo. Pode encher de novo?' },
    topics: ['food'],
  }),
  p('Where is the restroom?', 'wer ɪz ðə ˈrestruːm', 'weər ɪz ðə ˈrestruːm', {
    definition: 'a polite question to find the toilet in a public place',
    definitionPt: 'No restaurante ou no museu, você procura o banheiro.',
    translationPt: 'Onde fica o banheiro?',
    example: { text: 'Excuse me, where is the ____?', answer: 'restroom', accepted: ['bathroom'], wrong: ['toilet room', 'rest room of', 'bath'], pt: 'Com licença, onde fica o banheiro?' },
    note: 'Nos EUA se diz restroom ou bathroom; no Reino Unido, toilet ou loo.',
    topics: ['places'],
  }),
  p('It’s out of this world!', 'ɪts aʊt əv ðɪs wɝːld', 'ɪts aʊt əv ðɪs wɜːld', {
    definition: 'an informal way to say that something is extremely good',
    definitionPt: 'Você prova o churrasco e acha bom demais.',
    translationPt: 'É de outro mundo!',
    example: { text: 'This barbecue is amazing. It’s out of this ____!', answer: 'world', wrong: ['planet', 'earth', 'space'], pt: 'Este churrasco está incrível. É de outro mundo!' },
    topics: ['feelings', 'food'],
  }),
  p('Houston, we have a problem', 'ˈhjuːstən wi hæv ə ˈprɑːbləm', 'ˈhjuːstən wi hæv ə ˈprɒbləm', {
    definition: 'a funny way to say that something went wrong, from the famous words of the Apollo 13 crew',
    definitionPt: 'O carro não liga e você brinca com a frase famosa da Apollo 13.',
    translationPt: 'Houston, temos um problema',
    example: { text: 'My car won’t start. Houston, we have a ____!', answer: 'problem', wrong: ['trouble of', 'issue of', 'broken'], pt: 'O meu carro não pega. Houston, temos um problema!' },
    note: 'Em 1970, o astronauta Jack Swigert disse "Houston, we’ve had a problem". O filme Apollo 13 deixou a frase do jeito que todo mundo repete hoje.',
    topics: ['communication'],
  }),
  p('I can’t believe it!', 'aɪ kænt bɪˈliːv ɪt', 'aɪ kɑːnt bɪˈliːv ɪt', {
    definition: 'what you say when something is so surprising that it seems impossible',
    definitionPt: 'Você está tocando uma pedra de verdade da Lua!',
    translationPt: 'Não acredito!',
    example: { text: 'I’m touching a real Moon rock. I can’t ____ it!', answer: 'believe', wrong: ['belief', 'believing', 'trust of'], pt: 'Estou tocando uma pedra de verdade da Lua. Não acredito!' },
    topics: ['feelings'],
  }),
  p('Make yourself at home', 'meɪk jɚˈself ət hoʊm', 'meɪk jɔːˈself ət həʊm', {
    definition: 'what you say to a guest so they feel relaxed in your house',
    definitionPt: 'Um amigo texano recebe você na casa dele.',
    translationPt: 'Fique à vontade',
    example: { text: 'Come in! Make yourself at ____.', answer: 'home', wrong: ['house', 'your house', 'ease of'], pt: 'Entre! Fique à vontade.' },
    topics: ['home', 'greetings'],
  }),
  p('What do you do for a living?', 'wʌt duː ju duː fɚr ə ˈlɪvɪŋ', 'wɒt duː ju duː fər ə ˈlɪvɪŋ', {
    definition: 'a common question to know someone’s job',
    definitionPt: 'Você conhece alguém novo e quer saber em que a pessoa trabalha.',
    translationPt: 'Você trabalha com o quê?',
    example: { text: 'Nice to meet you! What do you do for a ____?', answer: 'living', wrong: ['life', 'work', 'live'], pt: 'Prazer! Você trabalha com o quê?' },
    note: 'Também se pergunta só: What do you do?',
    topics: ['work', 'greetings'],
  }),
]

const texasBarbecue: Sense = dialogue('houston-barbecue', 'At a Texas barbecue', {
  cefr: 'B1',
  summaryPt: 'Num churrasco texano: o brisket na fumaça, o feijão com pão de milho e o refil do chá gelado',
  topics: ['food'],
  dialogue: {
    scene: 'You go to a famous barbecue restaurant in Houston. There is a long line, and it smells great.',
    scenePt: 'Você vai a um churrasco famoso de Houston. Tem uma fila enorme e o cheiro é ótimo.',
    partner: { name: 'Hank, o churrasqueiro', icon: '🤠' },
    turns: [
      { speaker: 'them', text: 'Howdy! Welcome to the best barbecue in Houston. What can I get you?', pt: 'Olá! Bem-vindo ao melhor churrasco de Houston. O que vai ser?' },
      { speaker: 'you', text: 'Hi! I heard that in Texas, they cook ____ in smoke for twelve hours. Can I try it?', answer: 'brisket', wrong: ['biscuit', 'briskets', 'basket'], pt: 'Oi! Ouvi dizer que no Texas eles cozinham o peito bovino na fumaça por doze horas. Posso provar?' },
      { speaker: 'them', text: 'That’s right. Brisket, ribs and sausage. With beans and corn bread?', pt: 'Isso mesmo. Peito, costela e linguiça. Com feijão e pão de milho?' },
      { speaker: 'you', text: 'Yes, please. We ate Texas ____ with beans and corn bread last night, and I loved it!', answer: 'barbecue', accepted: ['BBQ'], wrong: ['barbecues', 'barbecuing', 'barbeque of'], pt: 'Sim, por favor. Comemos churrasco texano com feijão e pão de milho ontem à noite, e eu adorei!' },
      { speaker: 'them', text: 'And to drink? We have sweet iced tea.', pt: 'E para beber? Temos chá gelado adoçado.' },
      { speaker: 'you', text: 'Iced tea, please. And later... can I get a ____?', answer: 'refill', wrong: ['refilling', 'more of', 're-fill of'], pt: 'Chá gelado, por favor. E depois... posso encher de novo?' },
      { speaker: 'them', text: 'Sure, refills are free. Here you go! How is it?', pt: 'Claro, o refil é de graça. Aqui está! Que tal?' },
      { speaker: 'you', text: 'This barbecue is amazing. It’s out of this ____!', answer: 'world', wrong: ['planet', 'earth', 'space'], pt: 'Este churrasco está incrível. É de outro mundo!' },
      { speaker: 'them', text: 'Ha! In Houston, everything is about space.', pt: 'Ha! Em Houston, tudo tem a ver com o espaço.' },
    ],
  },
})

const hospitalVisit: Sense = dialogue('houston-hospital', 'Visiting a friend at the hospital', {
  cefr: 'B1',
  summaryPt: 'No hospital: visitar um amigo em tratamento e conversar com a cirurgiã',
  topics: ['health'],
  dialogue: {
    scene: 'A friend from Brazil is being treated in a big hospital in Houston. You go to visit him.',
    scenePt: 'Um amigo brasileiro está se tratando num grande hospital de Houston. Você vai visitá-lo.',
    partner: { name: 'Dra. Patel, a cirurgiã', icon: '👩🏾‍⚕️' },
    turns: [
      { speaker: 'them', text: 'Hello. Are you here to see Mr. Silva?', pt: 'Olá. Você veio ver o Sr. Silva?' },
      { speaker: 'you', text: 'Yes, he’s my friend. He came to Houston for cancer ____.', answer: 'treatment', wrong: ['treat', 'treating', 'treatement'], pt: 'Sim, ele é meu amigo. Ele veio a Houston para tratar um câncer.' },
      { speaker: 'them', text: 'Yes. Don’t worry, he is doing well.', pt: 'Sim. Não se preocupe, ele está bem.' },
      { speaker: 'you', text: 'I’m glad. Someone told me this hospital is one of the best in the world for ____.', answer: 'cancer', wrong: ['cancers of', 'canser', 'cancel'], pt: 'Que bom. Me disseram que este hospital é um dos melhores do mundo para câncer.' },
      { speaker: 'them', text: 'Thank you. We have great doctors and a lot of science here.', pt: 'Obrigada. Temos ótimos médicos e muita ciência aqui.' },
      { speaker: 'you', text: 'Is it true that doctors in Houston ____ new ways to treat cancer?', answer: 'research', accepted: ['study', 'find', 'discover'], wrong: ['researcher', 'researching', 'search of'], pt: 'É verdade que os médicos de Houston pesquisam novas formas de tratar o câncer?' },
      { speaker: 'them', text: 'Yes, every day. Your friend had a small operation this morning.', pt: 'Sim, todos os dias. O seu amigo fez uma pequena cirurgia hoje de manhã.' },
      { speaker: 'you', text: 'Oh! The nurse said the surgeons ____ on his heart for six hours. Is that true?', answer: 'operated', wrong: ['operation', 'operating', 'operate'], pt: 'Ah! A enfermeira disse que os cirurgiões operaram o coração dele por seis horas. É verdade?' },
      { speaker: 'them', text: 'No, no! Only one hour, and it wasn’t his heart. It was a small operation.', pt: 'Não, não! Só uma hora, e não foi o coração. Foi uma cirurgia pequena.' },
      { speaker: 'you', text: 'That’s a relief. Can I see him now?', wrong: ['That’s a relieve. Can I see him now?', 'Is a relief. Can I see him now?', 'That’s a relief. Can I to see him now?'], pt: 'Que alívio. Posso vê-lo agora?' },
      { speaker: 'them', text: 'Of course. Room 312.', pt: 'Claro. Quarto 312.' },
    ],
  },
})

const spaceCenter: Sense = dialogue('houston-space-center', 'Buying tickets at Space Center Houston', {
  cefr: 'B1',
  summaryPt: 'Na bilheteria do centro espacial: quanto tempo leva a visita, a pedra da Lua e o foguete gigante',
  topics: ['places', 'money'],
  dialogue: {
    scene: 'You arrive at Space Center Houston, the visitor center of NASA, and go to the ticket office.',
    scenePt: 'Você chega ao Space Center Houston, o centro de visitantes da NASA, e vai à bilheteria.',
    partner: { name: 'Jake, da bilheteria', icon: '🎟️' },
    turns: [
      { speaker: 'them', text: 'Hi! Welcome to Space Center Houston. How can I help?', pt: 'Oi! Bem-vindo ao Space Center Houston. Como posso ajudar?' },
      { speaker: 'you', text: 'Two tickets, please. How long does it ____ to see everything?', answer: 'take', wrong: ['last of', 'spend', 'need'], pt: 'Dois ingressos, por favor. Quanto tempo leva para ver tudo?' },
      { speaker: 'them', text: 'About five hours. And in the main hall, you can touch a real Moon rock.', pt: 'Umas cinco horas. E no salão principal você pode tocar numa pedra de verdade da Lua.' },
      { speaker: 'you', text: 'A real Moon rock? I can’t ____ it!', answer: 'believe', wrong: ['belief', 'believing', 'trust of'], pt: 'Uma pedra de verdade da Lua? Não acredito!' },
      { speaker: 'them', text: 'Yes! And you can see a real Saturn V, the rocket of the Apollo missions.', pt: 'Sim! E dá para ver um Saturn V de verdade, o foguete das missões Apollo.' },
      { speaker: 'you', text: 'Wow. Is it ____ from here?', answer: 'far', wrong: ['long', 'distant of', 'away'], pt: 'Uau. É longe daqui?' },
      { speaker: 'them', text: 'A little. You can take the tram. It’s the last stop.', pt: 'Um pouco. Você pode pegar o trenzinho. É a última parada.' },
      { speaker: 'you', text: 'The ____ that took people to the Moon was as tall as a building of thirty floors, right?', answer: 'rocket', wrong: ['racket', 'rockets', 'socket'], pt: 'O foguete que levou pessoas à Lua era alto como um prédio de trinta andares, né?' },
      { speaker: 'them', text: 'Exactly! Enjoy your visit.', pt: 'Exatamente! Aproveite a visita.' },
    ],
  },
})

export const houstonDialogues: Sense[] = [texasBarbecue, hospitalVisit, spaceCenter]

const astronaut = { name: 'Grace, a astronauta', icon: '👩🏽‍🚀' }

const missionControl: Dialogue = {
  scene: 'Grace, a NASA astronaut, shows you the historic Mission Control room in Houston.',
  scenePt: 'Grace, uma astronauta da NASA, mostra a você a histórica sala do Controle da Missão em Houston.',
  partner: astronaut,
  turns: [
    { speaker: 'them', text: 'Welcome to Mission Control! I’m Grace, an astronaut. From this room, we talked to Apollo 11.', pt: 'Bem-vindo ao Controle da Missão! Sou a Grace, astronauta. Desta sala, falamos com a Apollo 11.' },
    { speaker: 'you', text: 'Wow! The Apollo 11 ____ took the first people to the Moon.', answer: 'mission', wrong: ['missile', 'missions', 'commission'], pt: 'Uau! A missão Apollo 11 levou as primeiras pessoas à Lua.' },
    { speaker: 'them', text: 'Yes, in 1969. And millions of people watched it on TV.', pt: 'Sim, em 1969. E milhões de pessoas assistiram pela TV.' },
    { speaker: 'you', text: 'I know. The astronauts ____ live images from the Moon in 1969.', answer: 'transmitted', accepted: ['sent'], wrong: ['transmit', 'transmission', 'transmitting'], pt: 'Eu sei. Os astronautas transmitiram imagens ao vivo da Lua em 1969.' },
    { speaker: 'them', text: 'Right. How long do you think the trip took?', pt: 'Isso. Quanto tempo você acha que a viagem levou?' },
    { speaker: 'you', text: 'I think the trip to the Moon took ____ three days.', answer: 'approximately', accepted: ['about'], wrong: ['approximate', 'approximation', 'closely'], pt: 'Acho que a viagem até a Lua levou aproximadamente três dias.' },
    { speaker: 'them', text: 'Exactly. And it was very dangerous. Do you remember what Apollo 13 said?', pt: 'Exatamente. E era muito perigoso. Você lembra o que a Apollo 13 disse?' },
    { speaker: 'you', text: 'Yes! Houston, we have a ____!', answer: 'problem', wrong: ['trouble of', 'issue of', 'broken'], pt: 'Sim! Houston, temos um problema!' },
    { speaker: 'them', text: 'Ha! Right. An oxygen tank blew up in space.', pt: 'Ha! Isso. Um tanque de oxigênio estourou no espaço.' },
    { speaker: 'you', text: 'Fuel can ____ if it gets too hot, right?', answer: 'explode', wrong: ['explosion', 'exploded', 'explore'], pt: 'O combustível pode explodir se esquentar demais, né?' },
    { speaker: 'them', text: 'Exactly. But the team in this room found a solution.', pt: 'Exatamente. Mas a equipe desta sala achou uma solução.' },
    { speaker: 'you', text: 'And Apollo 13 came back ____ after a big problem.', answer: 'successfully', accepted: ['safely'], wrong: ['success', 'successful', 'succeeded'], pt: 'E a Apollo 13 voltou com sucesso depois de um grande problema.' },
    { speaker: 'them', text: 'Yes! Nobody was hurt.', pt: 'Sim! Ninguém se machucou.' },
    { speaker: 'you', text: 'All three astronauts came home ____. That’s amazing!', answer: 'safely', accepted: ['alive'], wrong: ['safe of', 'safety', 'savely'], pt: 'Os três astronautas voltaram para casa em segurança. Que incrível!' },
    { speaker: 'them', text: 'It was a great day for this room. But walking on the Moon was even bigger.', pt: 'Foi um grande dia para esta sala. Mas andar na Lua foi ainda maior.' },
    { speaker: 'you', text: 'Walking on the Moon was the biggest ____ of the twentieth century.', answer: 'achievement', accepted: ['success'], wrong: ['achieve', 'achieving', 'archievement'], pt: 'Andar na Lua foi a maior conquista do século vinte.' },
    { speaker: 'them', text: 'I agree. Thank you for visiting Mission Control!', pt: 'Concordo. Obrigada por visitar o Controle da Missão!' },
  ],
}

const training: Dialogue = {
  scene: 'Grace, the astronaut, shows you how astronauts train for space in Houston.',
  scenePt: 'Grace, a astronauta, mostra como os astronautas treinam para o espaço em Houston.',
  partner: astronaut,
  turns: [
    { speaker: 'them', text: 'Today I’ll show you how we train. Ready?', pt: 'Hoje vou mostrar como a gente treina. Pronto?' },
    { speaker: 'you', text: 'Ready! I read that an ____ trains for years before going to space.', answer: 'astronaut', wrong: ['astronomer', 'astronauts', 'astronaute'], pt: 'Pronto! Li que um astronauta treina por anos antes de ir para o espaço.' },
    { speaker: 'them', text: 'That’s right. First, look at the clothes we wear up there.', pt: 'Isso mesmo. Primeiro, olhe a roupa que usamos lá em cima.' },
    { speaker: 'you', text: 'Wow, a ____ weighs more than one hundred kilos on Earth?', answer: 'spacesuit', accepted: ['space suit'], wrong: ['space shoes', 'spacesuits', 'swimsuit'], pt: 'Nossa, um traje espacial pesa mais de cem quilos na Terra?' },
    { speaker: 'them', text: 'Yes. But in space, you don’t feel it.', pt: 'Pesa. Mas no espaço você não sente.' },
    { speaker: 'you', text: 'Because in space, astronauts are ____, so they float.', answer: 'weightless', wrong: ['weighty', 'weightlessly', 'heavy'], pt: 'Porque no espaço os astronautas não têm peso, então flutuam.' },
    { speaker: 'them', text: 'Exactly. We train in a huge pool. And this machine is special.', pt: 'Exatamente. Treinamos numa piscina enorme. E esta máquina é especial.' },
    { speaker: 'you', text: 'Is it true that this machine ____ how it feels to walk on the Moon?', answer: 'simulates', wrong: ['simulate', 'simulation', 'similar'], pt: 'É verdade que esta máquina simula como é andar na Lua?' },
    { speaker: 'them', text: 'Yes. On the Moon, you are much lighter.', pt: 'Sim. Na Lua você fica bem mais leve.' },
    { speaker: 'you', text: 'Because on the Moon, ____ is six times weaker than on Earth.', answer: 'gravity', wrong: ['gravitation of', 'grave', 'gravy'], pt: 'Porque na Lua a gravidade é seis vezes mais fraca do que na Terra.' },
    { speaker: 'them', text: 'Very good! Many astronauts flew planes in the air force first.', pt: 'Muito bem! Muitos astronautas pilotavam aviões na força aérea antes.' },
    { speaker: 'you', text: 'So many astronauts were military ____ before?', answer: 'pilots', wrong: ['pilot', 'pirates', 'pilotes'], pt: 'Então muitos astronautas eram pilotos militares antes?' },
    { speaker: 'them', text: 'Yes. I was one too. You need a lot of hard work.', pt: 'Sim. Eu também fui. É preciso muito esforço.' },
    { speaker: 'you', text: 'And you ____ your dream of becoming an astronaut at the age of forty?', answer: 'achieved', accepted: ['reached'], wrong: ['achieve', 'achievement', 'archived'], pt: 'E você realizou o sonho de virar astronauta aos quarenta anos?' },
    { speaker: 'them', text: 'Yes! It took me fifteen years.', pt: 'Sim! Levei quinze anos.' },
    { speaker: 'you', text: 'Your friend told me you are a ____ engineer who works at NASA, too.', answer: 'brilliant', accepted: ['great', 'smart', 'talented'], wrong: ['brillant', 'brilliance', 'brightly'], choiceOnly: true, pt: 'Seu amigo me contou que você também é uma engenheira brilhante que trabalha na NASA.' },
    { speaker: 'them', text: 'Ha! Thank you. Now, do you want to try the simulator?', pt: 'Ha! Obrigada. Agora, quer experimentar o simulador?' },
    { speaker: 'you', text: 'Yes, I’d love to! Count me in.', wrong: ['Yes, I’d love! Count me in.', 'Yes, I’d love to! Count me on.', 'Yes, I loved to! Count me in.'], pt: 'Sim, eu adoraria! Pode contar comigo.' },
  ],
}

const spaceFuture: Dialogue = {
  scene: 'Grace, the astronaut, talks with you about the space station and the future of space travel.',
  scenePt: 'Grace, a astronauta, conversa com você sobre a estação espacial e o futuro das viagens ao espaço.',
  partner: astronaut,
  turns: [
    { speaker: 'them', text: 'Let’s talk about the future. Look at this model of the International Space Station.', pt: 'Vamos falar do futuro. Olhe esta maquete da Estação Espacial Internacional.' },
    { speaker: 'you', text: 'Sixteen countries ____ to build the International Space Station, right?', answer: 'collaborated', accepted: ['worked'], wrong: ['collaborate', 'collaboration', 'corroborated'], pt: 'Dezesseis países colaboraram para construir a Estação Espacial Internacional, né?' },
    { speaker: 'them', text: 'Yes. And it goes around the Earth very fast.', pt: 'Sim. E ela dá a volta na Terra muito rápido.' },
    { speaker: 'you', text: 'The space station ____ the Earth every ninety minutes.', answer: 'orbits', accepted: ['circles'], wrong: ['orbit', 'orbiting', 'orbital'], pt: 'A estação espacial dá a volta na Terra a cada noventa minutos.' },
    { speaker: 'them', text: 'Exactly. Up there, astronauts do many tests.', pt: 'Exatamente. Lá em cima, os astronautas fazem muitos testes.' },
    { speaker: 'you', text: 'They do ____ experiments on the space station every day.', answer: 'scientific', wrong: ['science', 'scientist', 'scientifically'], pt: 'Eles fazem experimentos científicos na estação espacial todo dia.' },
    { speaker: 'them', text: 'Yes. For example, they grow plants.', pt: 'Sim. Por exemplo, eles cultivam plantas.' },
    { speaker: 'you', text: 'I read that astronauts ____ with plants to see how they grow in space.', answer: 'experiment', wrong: ['experience', 'experiments of', 'experimenting'], pt: 'Li que os astronautas fazem experiências com plantas para ver como elas crescem no espaço.' },
    { speaker: 'them', text: 'Right. And many things from space are now in our homes.', pt: 'Isso. E muitas coisas do espaço hoje estão nas nossas casas.' },
    { speaker: 'you', text: 'Like memory foam! Memory foam was a NASA ____, and now it’s in our beds.', answer: 'invention', wrong: ['invent', 'inventor', 'invasion'], pt: 'Como a espuma viscoelástica! A espuma viscoelástica foi uma invenção da NASA, e hoje está nas nossas camas.' },
    { speaker: 'them', text: 'Exactly. Now NASA wants to go back to the Moon, and then to Mars.', pt: 'Exatamente. Agora a NASA quer voltar à Lua, e depois ir a Marte.' },
    { speaker: 'you', text: 'Going back to the Moon is an ____ plan.', answer: 'ambitious', accepted: ['amazing', 'exciting', 'incredible'], wrong: ['ambition', 'ambitiously', 'ambiguous'], choiceOnly: true, pt: 'Voltar à Lua é um plano ambicioso.' },
    { speaker: 'them', text: 'It is. And on Mars, there is already a little car.', pt: 'É mesmo. E em Marte já tem um carrinho.' },
    { speaker: 'you', text: 'Yes! The ____ is sending pictures from Mars right now.', answer: 'rover', wrong: ['robber', 'rovers', 'driver'], pt: 'É! O jipe-robô está mandando fotos de Marte agora mesmo.' },
    { speaker: 'them', text: 'And companies are selling space trips to tourists.', pt: 'E empresas estão vendendo viagens ao espaço para turistas.' },
    { speaker: 'you', text: 'Now there are ____ flights for tourists to space.', answer: 'commercial', wrong: ['commerce', 'commercially', 'commission'], pt: 'Agora existem voos comerciais para turistas irem ao espaço.' },
    { speaker: 'them', text: 'Would you go?', pt: 'Você iria?' },
    { speaker: 'you', text: 'Maybe! But every machine on the rocket must be ____.', answer: 'reliable', accepted: ['safe', 'perfect'], wrong: ['reliance', 'reliably', 'relied'], pt: 'Talvez! Mas cada máquina do foguete tem que ser confiável.' },
    { speaker: 'them', text: 'Ha! Good answer. Thanks for coming, future astronaut!', pt: 'Ha! Boa resposta. Obrigada por vir, futuro astronauta!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const houstonBosses: Dialogue[] = [missionControl, training, spaceFuture]
