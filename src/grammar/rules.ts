// "Regrinhas": small grammar choices that Brazilians often mix up (in/on/at, a/an, the with
// countries…), plus the classic traps: embarrassing pronunciations and false friends.
// Hand-written sentences with translations, answered by choosing.

export type RuleTopic = 'prep-time' | 'prep-place' | 'a-an' | 'plural' | 'the-places' | 'much-many' | 'for-since' | 'make-do' | 'say-tell'
  | 'pronunciation' | 'false-friends' | 'polite'
  | 'link-basic' | 'link-sequence' | 'link-contrast' | 'link-talk' | 'link-formal'

/** Shown instead of a word when the right answer is "no word at all". */
export const NOTHING = '(nada)'

export interface RuleInfo {
  id: RuleTopic
  label: string
  icon: string
  rule: string
  /** Choices shared by every sentence; topics whose sentences bring their own leave it empty. */
  options: string[]
}

export const RULE_TOPICS: RuleInfo[] = [
  {
    id: 'prep-time', label: 'in / on / at (tempo)', icon: '⏰', options: ['in', 'on', 'at'],
    rule: 'at para horas e momentos (at 7, at night); on para dias e datas (on Monday, on May 5th); in para meses, anos, estações e partes do dia (in July, in 2026, in the morning).',
  },
  {
    id: 'prep-place', label: 'in / on / at (lugar)', icon: '📍', options: ['in', 'on', 'at'],
    rule: 'in para dentro de algo ou cidades e países (in the car, in Rio); on para superfícies, ruas e transportes grandes (on the table, on the bus); at para pontos e endereços (at the airport, at 10 Main Street).',
  },
  {
    id: 'a-an', label: 'a / an', icon: '🔤', options: ['a', 'an'],
    rule: 'Depende do SOM, não da letra: an antes de som de vogal (an hour, an apple), a antes de som de consoante (a university, a car).',
  },
  {
    id: 'plural', label: 'Singular e plural', icon: '👥', options: [],
    rule: 'Mais de um ganha -s (cars), -es depois de s, x, ch, sh (buses, boxes) e -ies no lugar de consoante + y (cities). Alguns são irregulares: child → children, person → people, man → men. Com a, an, one, this, each, fica no singular.',
  },
  {
    id: 'the-places', label: 'the com países e lugares', icon: '🌎', options: ['the', NOTHING],
    rule: 'Países e cidades normalmente não levam the (Brazil, Paris). Levam the: nomes com republic, kingdom, states (the United States, the UK), plurais (the Philippines), oceanos, rios e cadeias de montanhas (the Amazon, the Andes).',
  },
  {
    id: 'much-many', label: 'much / many', icon: '🔢', options: ['much', 'many'],
    rule: 'many com coisas contáveis no plural (many friends); much com incontáveis (much water, much money). Em frases afirmativas, a lot of serve para os dois.',
  },
  {
    id: 'for-since', label: 'for / since', icon: '⏳', options: ['for', 'since'],
    rule: 'for + período de tempo (for two years, for a week); since + ponto de início (since 2020, since Monday).',
  },
  {
    id: 'make-do', label: 'make / do', icon: '🛠️', options: ['make', 'do'],
    rule: 'make para criar ou produzir algo (make a cake, make a plan, make a mistake); do para tarefas e atividades (do homework, do the dishes, do exercise).',
  },
  {
    id: 'say-tell', label: 'say / tell', icon: '💬', options: ['say', 'tell'],
    rule: 'tell pede a pessoa logo depois (tell me, tell her the truth); say não (say hello, say something to her).',
  },
  {
    id: 'pronunciation', label: 'Pronúncias que constrangem', icon: '😳', options: [],
    rule: 'Um detalhe do som muda a palavra, às vezes para um palavrão. O campeão entre brasileiros é o i: o i longo /iː/ (beach, sheet, piece) é esticado, como num "iiii" sorrindo; o i curto /ɪ/ (bitch, shit, piss) é rápido e mais aberto, quase um "ê". Ouça os dois lados e escolha o que você quer dizer.',
  },
  {
    id: 'false-friends', label: 'Falsos cognatos', icon: '🎭', options: [],
    rule: 'Palavras parecidas com o português que querem dizer outra coisa. Guarde o par: o que a palavra em inglês quer dizer e qual é a armadilha.',
  },
  {
    id: 'polite', label: 'Frases proibidas (soam grosseiras)', icon: '🙊', options: [],
    rule: 'Frases que estão certas na gramática, mas soam mal-educadas para um nativo. O caso clássico é pedir com I want ("eu quero"): com quem você não tem intimidade, peça com Can I have…? ou Could I have…, please?. Escolha a forma educada.',
  },
  {
    id: 'link-basic', label: 'Conectivos 1: and, but, or, because, so', icon: '🔗', options: [],
    rule: 'Os conectivos (linking words) ligam ideias. and soma (e), but contrasta (mas), or dá opções (ou), because explica o motivo (porque) e so mostra a consequência (então, por isso).',
  },
  {
    id: 'link-sequence', label: 'Conectivos 2: first, then, after that, finally, also', icon: '🪜', options: [],
    rule: 'Para contar uma história em ordem: first (primeiro), then (depois, aí), after that (depois disso), finally (por fim). also (também) acrescenta uma ideia e vem antes do verbo principal: We also visited the museum.',
  },
  {
    id: 'link-contrast', label: 'Conectivos 3: however, although, even though, instead', icon: '⚖️', options: [],
    rule: 'however (porém, no entanto) começa uma frase nova e vem com vírgula. although e even though (embora, mesmo que) ligam duas partes da mesma frase, sem but. instead (em vez disso) troca uma coisa por outra.',
  },
  {
    id: 'link-talk', label: 'Conectivos 4: besides, by the way, anyway, actually, therefore', icon: '💬', options: [],
    rule: 'Para a conversa fluir: besides (além disso), by the way (por falar nisso, aliás), anyway (enfim, de qualquer forma), actually (na verdade) e therefore (portanto), este mais formal.',
  },
  {
    id: 'link-formal', label: 'Conectivos 5: nevertheless, furthermore, moreover, whereas', icon: '🎓', options: [],
    rule: 'Mais formais, para textos e e-mails: nevertheless (contudo, todavia), furthermore e moreover (além disso, ademais), whereas (enquanto, ao passo que) e as a result (como resultado).',
  },
]

export interface RuleSentence {
  /** Sentence with one blank (____), or a whole sentence when the question is about one word in it. */
  text: string
  answer: string
  pt: string
  /** This sentence's own choices (pronunciation and false friends). */
  options?: string[]
  /** Shown above the choices, e.g. "O que quer dizer actually aqui?". */
  hint?: string
  /** Shown after answering: why, and what the trap means. */
  note?: string
}

const s = (text: string, answer: string, pt: string): RuleSentence => ({ text, answer, pt })

/** "Quero ir à praia." → which one do you mean: beach /biːtʃ/ or bitch /bɪtʃ/? */
const pair = (text: string, pt: string, right: string, wrong: string, note: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, wrong], hint: `Você quer dizer: ${pt}`, note })

/** "Actually, I'm from Santos." → what does actually mean here? */
const friend = (text: string, word: string, pt: string, right: string, trap: string, note: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, trap], hint: `O que quer dizer "${word}" nesta frase?`, note })

/** A linking-word sentence with its own three choices (the right one and two that don't fit). */
/** A request or reply: the polite way and the one that sounds rude, with why. */
const polite = (text: string, right: string, rude: string, pt: string, note: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, rude], hint: 'Qual soa educado?', note })

/** Singular or plural: the right form and the other one. */
const number = (text: string, right: string, wrong: string, pt: string, note?: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, wrong], note })

const link = (text: string, answer: string, wrong: [string, string], pt: string, note?: string): RuleSentence =>
  ({ text, answer, pt, options: [answer, ...wrong], note })

export const RULE_SENTENCES: Record<RuleTopic, RuleSentence[]> = {
  'prep-time': [
    s('The bus leaves ____ 7 o’clock.', 'at', 'O ônibus sai às 7 horas.'),
    s('We arrive in Salvador ____ Monday.', 'on', 'Chegamos a Salvador na segunda-feira.'),
    s('It is very hot in Manaus ____ December.', 'in', 'Faz muito calor em Manaus em dezembro.'),
    s('The museum is closed ____ night.', 'at', 'O museu fica fechado à noite.'),
    s('I was born ____ 1990.', 'in', 'Eu nasci em 1990.'),
    s('The party is ____ May 5th.', 'on', 'A festa é no dia 5 de maio.'),
    s('We always go to the beach ____ the morning.', 'in', 'Sempre vamos à praia de manhã.'),
    s('The shops open late ____ Sundays.', 'on', 'As lojas abrem tarde aos domingos.'),
    s('Let’s meet ____ noon.', 'at', 'Vamos nos encontrar ao meio-dia.'),
    s('Many tourists visit Bonito ____ the summer.', 'in', 'Muitos turistas visitam Bonito no verão.'),
    s('What do you do ____ the weekend?', 'on', 'O que você faz no fim de semana? (no inglês britânico também se diz at the weekend)'),
    s('The flight lands ____ 10:30.', 'at', 'O voo pousa às 10:30.'),
  ],
  'prep-place': [
    s('My passport is ____ my bag.', 'in', 'Meu passaporte está na minha bolsa.'),
    s('The keys are ____ the table.', 'on', 'As chaves estão na mesa.'),
    s('I will wait for you ____ the airport.', 'at', 'Vou te esperar no aeroporto.'),
    s('We live ____ Santo André.', 'in', 'Moramos em Santo André.'),
    s('There is a nice café ____ Paulista Avenue.', 'on', 'Tem um café legal na Avenida Paulista.'),
    s('She is ____ the bus now.', 'on', 'Ela está no ônibus agora.'),
    s('He is sitting ____ the car.', 'in', 'Ele está sentado no carro.'),
    s('Turn left ____ the traffic lights.', 'at', 'Vire à esquerda no semáforo.'),
    s('There is a picture ____ the wall.', 'on', 'Tem um quadro na parede.'),
    s('The kids are ____ school.', 'at', 'As crianças estão na escola.'),
    s('Iguazu Falls is ____ Brazil and Argentina.', 'in', 'As Cataratas do Iguaçu ficam no Brasil e na Argentina.'),
    s('We stopped ____ a gas station.', 'at', 'Paramos num posto de gasolina.'),
  ],
  'a-an': [
    s('I need ____ umbrella.', 'an', 'Preciso de um guarda-chuva.'),
    s('We waited for ____ hour.', 'an', 'Esperamos uma hora. (o h de hour não tem som)'),
    s('She studies at ____ university in Rio.', 'a', 'Ela estuda numa universidade no Rio. (university começa com som de "iu")'),
    s('It was ____ amazing trip.', 'an', 'Foi uma viagem incrível.'),
    s('He is ____ honest man.', 'an', 'Ele é um homem honesto. (o h de honest não tem som)'),
    s('I want ____ cold drink.', 'a', 'Quero uma bebida gelada.'),
    s('There is ____ old church in Ouro Preto.', 'an', 'Tem uma igreja antiga em Ouro Preto.'),
    s('We saw ____ European couple on the boat.', 'a', 'Vimos um casal europeu no barco. (European começa com som de "iu")'),
    s('Can I have ____ orange juice?', 'an', 'Pode me ver um suco de laranja?'),
    s('This is ____ one-way street.', 'a', 'Esta é uma rua de mão única. (one começa com som de "uã")'),
    s('She found ____ hotel near the beach.', 'a', 'Ela achou um hotel perto da praia.'),
    s('I have ____ idea!', 'an', 'Tenho uma ideia!'),
  ],
  'the-places': [
    s('We are driving to ____ Argentina.', NOTHING, 'Estamos dirigindo para a Argentina.'),
    s('Our trip ends in ____ United States.', 'the', 'Nossa viagem termina nos Estados Unidos.'),
    s('____ Amazon is the largest rainforest in the world.', 'the', 'A Amazônia é a maior floresta tropical do mundo.'),
    s('I would love to visit ____ Japan.', NOTHING, 'Eu adoraria visitar o Japão.'),
    s('She lives in ____ UK.', 'the', 'Ela mora no Reino Unido.'),
    s('We crossed ____ Andes by bus.', 'the', 'Atravessamos os Andes de ônibus.'),
    s('____ Brazil is the biggest country in South America.', NOTHING, 'O Brasil é o maior país da América do Sul.'),
    s('They went on vacation to ____ Philippines.', 'the', 'Eles foram de férias para as Filipinas.'),
    s('____ New York is called the Big Apple.', NOTHING, 'Nova York é chamada de Big Apple.'),
    s('Many ships cross ____ Atlantic Ocean.', 'the', 'Muitos navios atravessam o Oceano Atlântico.'),
    s('My cousin moved to ____ Mexico.', NOTHING, 'Meu primo se mudou para o México.'),
    s('We swam in ____ Paraná River.', 'the', 'Nadamos no Rio Paraná.'),
  ],
  'much-many': [
    s('How ____ money do you have?', 'much', 'Quanto dinheiro você tem?'),
    s('How ____ people are on the bus?', 'many', 'Quantas pessoas estão no ônibus?'),
    s('There aren’t ____ tourists in May.', 'many', 'Não tem muitos turistas em maio.'),
    s('I don’t drink ____ coffee.', 'much', 'Não bebo muito café.'),
    s('We don’t have ____ time.', 'much', 'Não temos muito tempo.'),
    s('How ____ days will you stay?', 'many', 'Quantos dias você vai ficar?'),
    s('There isn’t ____ water in the river now.', 'much', 'Não tem muita água no rio agora.'),
    s('She has ____ friends in Rio.', 'many', 'Ela tem muitos amigos no Rio.'),
    s('How ____ is this hat?', 'much', 'Quanto custa este chapéu?'),
    s('I didn’t take ____ photos.', 'many', 'Não tirei muitas fotos.'),
    s('Is there ____ traffic today?', 'much', 'Tem muito trânsito hoje?'),
    s('How ____ bags do you have?', 'many', 'Quantas malas você tem?'),
  ],
  'for-since': [
    s('I have lived here ____ ten years.', 'for', 'Moro aqui há dez anos.'),
    s('She has worked at the bank ____ 2019.', 'since', 'Ela trabalha no banco desde 2019.'),
    s('We have been on the road ____ two weeks.', 'for', 'Estamos na estrada há duas semanas.'),
    s('It has rained ____ Monday.', 'since', 'Chove desde segunda-feira.'),
    s('I have known him ____ we were kids.', 'since', 'Eu o conheço desde que éramos crianças.'),
    s('They waited ____ an hour.', 'for', 'Eles esperaram por uma hora.'),
    s('He has studied English ____ January.', 'since', 'Ele estuda inglês desde janeiro.'),
    s('We stayed in Bonito ____ three days.', 'for', 'Ficamos em Bonito por três dias.'),
    s('I haven’t seen her ____ last summer.', 'since', 'Não a vejo desde o verão passado.'),
    s('The store has been closed ____ a month.', 'for', 'A loja está fechada há um mês.'),
  ],
  'make-do': [
    s('Can you ____ me a favor?', 'do', 'Você pode me fazer um favor?'),
    s('Let’s ____ a plan for the trip.', 'make', 'Vamos fazer um plano para a viagem.'),
    s('I need to ____ my homework.', 'do', 'Preciso fazer minha lição de casa.'),
    s('Don’t worry, everybody can ____ a mistake.', 'make', 'Não se preocupe, todo mundo pode cometer um erro.'),
    s('Who will ____ the dishes tonight?', 'do', 'Quem vai lavar a louça hoje à noite?'),
    s('She wants to ____ a cake for the party.', 'make', 'Ela quer fazer um bolo para a festa.'),
    s('I ____ exercise every morning.', 'do', 'Faço exercício toda manhã.'),
    s('Please don’t ____ noise. The baby is sleeping.', 'make', 'Por favor, não faça barulho. O bebê está dormindo.'),
    s('We have to ____ a decision today.', 'make', 'Temos que tomar uma decisão hoje.'),
    s('He wants to ____ business in Manaus.', 'do', 'Ele quer fazer negócios em Manaus.'),
    s('Can I ____ a phone call?', 'make', 'Posso fazer uma ligação?'),
    s('Just ____ your best.', 'do', 'Apenas faça o seu melhor.'),
  ],
  'say-tell': [
    s('Can you ____ me the way to the beach?', 'tell', 'Você pode me dizer o caminho para a praia?'),
    s('____ hello to your family!', 'say', 'Mande um oi para sua família!'),
    s('She didn’t ____ anything.', 'say', 'Ela não disse nada.'),
    s('Please ____ me the truth.', 'tell', 'Por favor, me diga a verdade.'),
    s('What did he ____ to you?', 'say', 'O que ele disse para você?'),
    s('Our guide likes to ____ stories about the city.', 'tell', 'Nosso guia gosta de contar histórias sobre a cidade.'),
    s('How do you ____ "obrigado" in English?', 'say', 'Como se diz "obrigado" em inglês?'),
    s('Can you ____ her I’m late?', 'tell', 'Você pode avisar a ela que estou atrasado?'),
    s('I want to ____ thank you.', 'say', 'Quero dizer obrigado.'),
    s('Don’t ____ anyone about the surprise!', 'tell', 'Não conte para ninguém sobre a surpresa!'),
    s('He always ____s a joke at dinner.', 'tell', 'Ele sempre conta uma piada no jantar.'),
    s('They ____ the museum is beautiful.', 'say', 'Dizem que o museu é lindo.'),
  ],
  pronunciation: [
    pair('Let’s go to the ____ tomorrow.', 'Vamos à praia amanhã.', 'beach /biːtʃ/', 'bitch /bɪtʃ/',
      'beach tem o i longo /iː/: estique o som. Com o i curto /ɪ/ vira bitch, um palavrão (vadia).'),
    pair('I need a clean ____, please.', 'Preciso de um lençol limpo, por favor.', 'sheet /ʃiːt/', 'shit /ʃɪt/',
      'sheet (lençol, folha de papel) tem o i longo /iː/. Com o i curto /ɪ/ vira shit (merda).'),
    pair('Can I have a ____ of cake?', 'Posso comer um pedaço de bolo?', 'piece /piːs/', 'piss /pɪs/',
      'piece (pedaço) tem o i longo /iː/. Com o i curto /ɪ/ vira piss (mijo).'),
    pair('A ____, please. No ice.', 'Uma Coca, por favor. Sem gelo.', 'Coke /koʊk/', 'cock /kɑːk/',
      'Coke tem o som "ou", como em "kouk". Com o "ó" aberto do português, soa como cock (pênis, ou galo).'),
    pair('Can I have a ____? I dropped mine.', 'Pode me dar um garfo? Deixei o meu cair.', 'fork /fɔːrk/', 'fuck /fʌk/',
      'fork tem o "ó" seguido do r. Engolindo o r e fechando a vogal, ele se aproxima do palavrão fuck.'),
    pair('We saw a ____ in the lake.', 'Vimos um pato no lago.', 'duck /dʌk/', 'dick /dɪk/',
      'duck (pato) tem o som /ʌ/, um "a" curto e fechado. Com o i curto /ɪ/ vira dick (pênis).'),
    pair('I have to ____ on my work.', 'Preciso me concentrar no meu trabalho.', 'focus /ˈfoʊkəs/', 'fuck us /fʌk ʌs/',
      'focus começa com "fou" e termina com um "kâs" fraquinho. Falado "fâkâs", soa como fuck us.'),
    pair('We are ____ people at the table.', 'Somos seis pessoas na mesa.', 'six /sɪks/', 'sex /sɛks/',
      'six tem o i curto /ɪ/. Abrindo demais a vogal, como um "é", vira sex (sexo).'),
    pair('I’m ____ years old.', 'Tenho trinta anos.', 'thirty /ˈθɝːti/', 'dirty /ˈdɝːti/',
      'thirty começa com o th /θ/: a ponta da língua entre os dentes, soprando. Com "d" vira dirty (sujo).'),
    pair('I’m so ____. Let’s eat!', 'Estou com tanta fome. Vamos comer!', 'hungry /ˈhʌŋɡri/', 'angry /ˈæŋɡri/',
      'hungry (com fome) tem o h soprado e o /ʌ/. Sem o h, vira angry (bravo).'),
    pair('A cold ____, please.', 'Uma cerveja gelada, por favor.', 'beer /bɪr/', 'bear /ber/',
      'beer (cerveja) soa "bír". Com "é", vira bear (urso).'),
    pair('For ____, I want ice cream.', 'De sobremesa, quero sorvete.', 'dessert /dɪˈzɝːt/', 'desert /ˈdezərt/',
      'dessert (sobremesa) tem a força no fim: di-ZÂRT. Com a força no começo, DÉ-zert, é desert (deserto).'),
  ],
  polite: [
    polite('____ a glass of water, please?', 'Could I have', 'I want', 'Pode me dar um copo de água, por favor?',
      'I want a glass of water soa como uma ordem ("eu quero!"). Para pedir, use Could I have…? ou Can I have…?. I want fica para quem é muito próximo, ou para falar de desejos: I want to visit New York.'),
    polite('____ the menu, please?', 'Can I see', 'Give me', 'Posso ver o cardápio, por favor?',
      'Give me soa como uma ordem. Com Can I see…? ou Could I see…? o pedido fica educado.'),
    polite('____ a coffee, please.', 'I’d like', 'I want', 'Eu gostaria de um café, por favor.',
      'I’d like (I would like) é o jeito educado de pedir em restaurante e lojas. I want parece criança pedindo.'),
    polite('Sorry, ____ say that again?', 'could you', 'you must', 'Desculpe, você poderia repetir?',
      'Could you…? é um pedido gentil. You must… é uma ordem: "você tem que".'),
    polite('____, where is the station?', 'Excuse me', 'Hey you', 'Com licença, onde fica a estação?',
      'Para chamar a atenção de um desconhecido, comece com Excuse me. Hey you soa agressivo.'),
    polite('“Thank you!” “____!”', 'You’re welcome', 'Okay', '"Obrigado!" "De nada!"',
      'Responder um obrigado só com Okay soa frio. Diga You’re welcome, No problem ou My pleasure.'),
    polite('“Do you want more cake?” “____.”', 'No, thank you', 'No', '"Quer mais bolo?" "Não, obrigado."',
      'Um No seco soa rude. Junte o thank you (ou thanks).'),
    polite('____ open the window?', 'Would you mind if I', 'I will', 'Você se importa se eu abrir a janela?',
      'Would you mind if I…? pede permissão. I will open the window anuncia, sem perguntar.'),
    polite('“What?” sounds rude. Say “____?”', 'Sorry', 'Repeat', '"O quê?" soa rude. Diga "Desculpe?"',
      'Quando não entender, diga Sorry? ou Pardon?. Um What? seco soa grosseiro.'),
    polite('____ help me with my bag?', 'Could you', 'You need to', 'Você poderia me ajudar com a mala?',
      'You need to help me soa como cobrança. Could you help me…? é um pedido.'),
  ],
  'false-friends': [
    friend('Actually, I’m from Santos.', 'actually', 'Na verdade, eu sou de Santos.', 'na verdade', 'atualmente',
      'actually = na verdade. "Atualmente" em inglês é currently ou nowadays.'),
    friend('The kids pretend to be pirates.', 'pretend', 'As crianças fingem ser piratas.', 'fingir', 'pretender',
      'pretend = fingir. "Pretender" em inglês é to intend ou to plan.'),
    friend('Push the door to open it.', 'push', 'Empurre a porta para abrir.', 'empurrar', 'puxar',
      'push = empurrar. "Puxar" é pull, a palavra que parece push!'),
    friend('I study at the library every day.', 'library', 'Eu estudo na biblioteca todo dia.', 'biblioteca', 'livraria',
      'library = biblioteca. "Livraria" é bookstore (ou bookshop).'),
    friend('My parents live in Recife.', 'parents', 'Meus pais moram em Recife.', 'pais (pai e mãe)', 'parentes',
      'parents = pai e mãe. "Parentes" é relatives.'),
    friend('She goes to college in Boston.', 'college', 'Ela faz faculdade em Boston.', 'faculdade', 'colégio',
      'college = faculdade. "Colégio" é high school (ou school).'),
    friend('This fabric is very soft.', 'fabric', 'Este tecido é muito macio.', 'tecido', 'fábrica',
      'fabric = tecido. "Fábrica" é factory.'),
    friend('Eventually, we found the hotel.', 'eventually', 'No fim, encontramos o hotel.', 'no fim, finalmente', 'de vez em quando',
      'eventually = no fim, com o tempo. "Eventualmente" (de vez em quando) é occasionally.'),
    friend('The food was exquisite.', 'exquisite', 'A comida estava requintada.', 'requintado, delicioso', 'esquisito',
      'exquisite = requintado, refinado. "Esquisito" é weird ou strange.'),
    friend('Let’s have lunch at noon.', 'lunch', 'Vamos almoçar ao meio-dia.', 'almoço', 'lanche',
      'lunch = almoço. "Lanche" é snack.'),
    friend('Can I assist you?', 'assist', 'Posso ajudar você?', 'ajudar', 'assistir',
      'assist = ajudar. "Assistir" (TV, um filme) é watch.'),
    friend('I didn’t realize it was so late.', 'realize', 'Não percebi que era tão tarde.', 'perceber', 'realizar',
      'realize = perceber, se dar conta. "Realizar" (um sonho, uma tarefa) é achieve ou carry out.'),
    friend('He wore a pirate costume to the party.', 'costume', 'Ele usou uma fantasia de pirata na festa.', 'fantasia', 'costume',
      'costume = fantasia (roupa). "Costume" (hábito) é habit ou custom.'),
    friend('I attend English classes on Mondays.', 'attend', 'Frequento aulas de inglês às segundas.', 'frequentar, ir a', 'atender',
      'attend = frequentar, comparecer. "Atender" (o telefone, um cliente) é answer ou serve.'),
    friend('That’s a sensible decision.', 'sensible', 'Essa é uma decisão sensata.', 'sensato', 'sensível',
      'sensible = sensato. "Sensível" é sensitive.'),
    friend('I’m reading a great novel.', 'novel', 'Estou lendo um ótimo romance.', 'romance (livro)', 'novela',
      'novel = romance (livro). "Novela" de TV é soap opera.'),
    friend('We must fight prejudice.', 'prejudice', 'Precisamos combater o preconceito.', 'preconceito', 'prejuízo',
      'prejudice = preconceito. "Prejuízo" é loss ou damage.'),
  ],
  'link-basic': [
    link('I like coffee ____ tea.', 'and', ['but', 'because'], 'Eu gosto de café e chá.'),
    link('The hotel is small, ____ it is very clean.', 'but', ['so', 'or'], 'O hotel é pequeno, mas é muito limpo.'),
    link('Do you want water ____ juice?', 'or', ['so', 'because'], 'Você quer água ou suco?'),
    link('We stayed home ____ it was raining.', 'because', ['but', 'or'], 'Ficamos em casa porque estava chovendo.'),
    link('It was raining, ____ we stayed home.', 'so', ['because', 'or'], 'Estava chovendo, então ficamos em casa.', 'because vem antes do motivo; so vem antes da consequência.'),
    link('I am tired ____ hungry.', 'and', ['or', 'so'], 'Estou cansado e com fome.'),
    link('She speaks English, ____ she doesn’t speak Spanish.', 'but', ['and', 'because'], 'Ela fala inglês, mas não fala espanhol.'),
    link('The museum was closed, ____ we went to the park.', 'so', ['because', 'or'], 'O museu estava fechado, então fomos ao parque.'),
    link('I love Rio ____ the beaches are beautiful.', 'because', ['so', 'or'], 'Eu amo o Rio porque as praias são lindas.'),
    link('We can take the bus ____ a taxi.', 'or', ['because', 'so'], 'Podemos pegar o ônibus ou um táxi.'),
  ],
  'link-sequence': [
    link('____, we packed the motorhome. Then we left.', 'First', ['Finally', 'Also'], 'Primeiro, arrumamos o motorhome. Depois saímos.'),
    link('We had breakfast, and ____ we went to the beach.', 'then', ['first', 'also'], 'Tomamos café, e depois fomos à praia.'),
    link('We visited the old church. ____, we had lunch in the square.', 'After that', ['First', 'Although'], 'Visitamos a igreja antiga. Depois disso, almoçamos na praça.'),
    link('After ten hours on the road, we ____ arrived in Foz.', 'finally', ['first', 'also'], 'Depois de dez horas na estrada, finalmente chegamos a Foz.'),
    link('We saw the falls. We ____ visited the bird park.', 'also', ['first', 'finally'], 'Vimos as cataratas. Também visitamos o parque das aves.'),
    link('____, buy your ticket. Then wait on the platform.', 'First', ['Finally', 'Also'], 'Primeiro, compre a passagem. Depois espere na plataforma.'),
    link('I took a shower, and ____ I went to bed.', 'then', ['also', 'first'], 'Tomei banho, e aí fui dormir.'),
    link('The trip was long. ____, it was worth it.', 'Finally', ['First', 'Because'], 'A viagem foi longa. Por fim, valeu a pena.', 'finally também serve para fechar uma lista de ideias: por fim, para terminar.'),
    link('She speaks Spanish. She ____ speaks a little French.', 'also', ['then', 'first'], 'Ela fala espanhol. Também fala um pouco de francês.'),
    link('We climbed the hill. ____, we watched the sunset.', 'After that', ['First', 'Because'], 'Subimos o morro. Depois disso, vimos o pôr do sol.'),
  ],
  'link-contrast': [
    link('The hotel was cheap. ____, the room was very nice.', 'However', ['Although', 'Because'], 'O hotel era barato. No entanto, o quarto era muito bom.'),
    link('____ it was cold, we swam in the lake.', 'Although', ['However', 'So'], 'Embora estivesse frio, nadamos no lago.', 'Com although não se usa but na mesma frase: Although it was cold, we swam (nunca "Although it was cold, but…").'),
    link('We went out ____ it was raining.', 'even though', ['however', 'so'], 'Saímos mesmo que estivesse chovendo.'),
    link('There were no buses, so we walked ____.', 'instead', ['however', 'although'], 'Não tinha ônibus, então fomos a pé em vez disso.'),
    link('I wanted to go to the beach. ____, it started to rain.', 'However', ['Although', 'Instead'], 'Eu queria ir à praia. Porém, começou a chover.'),
    link('____ he is from Brazil, he doesn’t like soccer.', 'Although', ['However', 'Instead'], 'Embora ele seja do Brasil, não gosta de futebol.'),
    link('Let’s have pizza ____ of pasta.', 'instead', ['however', 'although'], 'Vamos comer pizza em vez de macarrão.', 'instead of + substantivo: instead of pasta, instead of the bus.'),
    link('She passed the test ____ she didn’t study much.', 'even though', ['however', 'instead'], 'Ela passou na prova mesmo sem ter estudado muito.'),
    link('The food was great. ____, the service was slow.', 'However', ['Although', 'Instead'], 'A comida estava ótima. No entanto, o serviço foi lento.'),
    link('____ the road was bad, we arrived on time.', 'Although', ['However', 'Instead'], 'Embora a estrada estivesse ruim, chegamos na hora.'),
  ],
  'link-talk': [
    link('I don’t want to go. ____, it’s too late.', 'Besides', ['By the way', 'Therefore'], 'Não quero ir. Além disso, está tarde demais.'),
    link('Nice to see you! ____, did you get my message?', 'By the way', ['Therefore', 'Besides'], 'Que bom te ver! Por falar nisso, você recebeu minha mensagem?'),
    link('The movie was a bit long. ____, let’s talk about dinner.', 'Anyway', ['Therefore', 'Besides'], 'O filme foi meio longo. Enfim, vamos falar do jantar.'),
    link('“Are you Argentinian?” “No, ____ I’m from Brazil.”', 'actually', ['therefore', 'besides'], '“Você é argentino?” “Não, na verdade sou do Brasil.”', 'actually = na verdade (e não "atualmente").'),
    link('The road is closed. ____, we need to take another route.', 'Therefore', ['By the way', 'Actually'], 'A estrada está fechada. Portanto, precisamos pegar outro caminho.'),
    link('This hotel is cheap. ____, it’s close to the beach.', 'Besides', ['Anyway', 'Therefore'], 'Este hotel é barato. Além disso, fica perto da praia.'),
    link('I think it’s going to rain. ____, let’s go!', 'Anyway', ['Therefore', 'Besides'], 'Acho que vai chover. De qualquer forma, vamos!'),
    link('We loved Cancún. ____, have you ever been there?', 'By the way', ['Therefore', 'Besides'], 'Adoramos Cancún. Aliás, você já foi lá?'),
    link('I thought it was expensive, but ____ it was cheap.', 'actually', ['therefore', 'by the way'], 'Achei que era caro, mas na verdade era barato.'),
    link('He missed the bus and, ____, he was late for work.', 'therefore', ['besides', 'by the way'], 'Ele perdeu o ônibus e, portanto, chegou atrasado ao trabalho.'),
  ],
  plural: [
    number('There are three ____ in the parking lot.', 'buses', 'bus', 'Há três ônibus no estacionamento.', 'Depois de s, x, ch, sh: + es.'),
    number('We visited five ____ in Brazil.', 'cities', 'citys', 'Visitamos cinco cidades no Brasil.', 'Consoante + y vira -ies.'),
    number('The ____ are playing on the beach.', 'children', 'childs', 'As crianças estão brincando na praia.', 'child → children é irregular.'),
    number('Many ____ visit Rio every year.', 'people', 'persons', 'Muitas pessoas visitam o Rio todo ano.', 'person → people no dia a dia.'),
    number('I have one ____ and two sisters.', 'brother', 'brothers', 'Eu tenho um irmão e duas irmãs.', 'Com one, fica no singular.'),
    number('Each ____ has a small kitchen.', 'room', 'rooms', 'Cada quarto tem uma pequena cozinha.', 'Com each e every, singular.'),
    number('She bought two ____ of water.', 'bottles', 'bottle', 'Ela comprou duas garrafas de água.'),
    number('My ____ hurt after the long walk.', 'feet', 'foots', 'Meus pés doem depois da longa caminhada.', 'foot → feet é irregular.'),
    number('Put the ____ on the table, please.', 'knives', 'knifes', 'Ponha as facas na mesa, por favor.', 'knife → knives: -f/-fe vira -ves.'),
    number('This ____ is very comfortable.', 'chair', 'chairs', 'Esta cadeira é muito confortável.', 'Com this e that, singular; com these e those, plural.'),
    number('Those ____ are from Argentina.', 'tourists', 'tourist', 'Aqueles turistas são da Argentina.'),
    number('We need two ____ for the trip.', 'boxes', 'boxs', 'Precisamos de duas caixas para a viagem.', 'Depois de x: + es.'),
    number('There is a ____ near the hotel.', 'pharmacy', 'pharmacies', 'Tem uma farmácia perto do hotel.', 'Com a e an, singular.'),
    number('The ____ were very kind to us.', 'women', 'womans', 'As mulheres foram muito gentis com a gente.', 'woman → women é irregular.'),
    number('I saw some ____ in the river.', 'fish', 'fishes', 'Eu vi alguns peixes no rio.', 'fish quase sempre fica igual no plural.'),
    number('He goes to the gym three ____ a week.', 'days', 'daies', 'Ele vai à academia três dias por semana.', 'Vogal + y: só + s.'),
  ],
  'link-formal': [
    link('The trip was difficult. ____, we enjoyed every moment.', 'Nevertheless', ['Furthermore', 'Whereas'], 'A viagem foi difícil. Contudo, aproveitamos cada momento.'),
    link('The city is safe. ____, it has excellent public transport.', 'Furthermore', ['Nevertheless', 'Whereas'], 'A cidade é segura. Além disso, tem um ótimo transporte público.'),
    link('My brother loves the beach, ____ I prefer the mountains.', 'whereas', ['moreover', 'nevertheless'], 'Meu irmão adora praia, enquanto eu prefiro a montanha.'),
    link('The hotel offers free parking. ____, breakfast is included.', 'Moreover', ['Whereas', 'Nevertheless'], 'O hotel oferece estacionamento grátis. Além disso, o café está incluído.'),
    link('The flight was cancelled. ____, we missed the meeting.', 'As a result', ['Whereas', 'Nevertheless'], 'O voo foi cancelado. Como resultado, perdemos a reunião.'),
    link('The weather was terrible. ____, the show went on.', 'Nevertheless', ['Moreover', 'As a result'], 'O tempo estava péssimo. Todavia, o show continuou.'),
    link('Some people work at night, ____ others work during the day.', 'whereas', ['furthermore', 'as a result'], 'Algumas pessoas trabalham à noite, ao passo que outras trabalham de dia.'),
    link('The course is free. ____, you get a certificate at the end.', 'Furthermore', ['Nevertheless', 'Whereas'], 'O curso é gratuito. Além disso, você recebe um certificado no final.'),
    link('It rained for a week. ____, the river flooded the road.', 'As a result', ['Moreover', 'Whereas'], 'Choveu uma semana. Como resultado, o rio inundou a estrada.'),
    link('The app works offline. ____, it never shows ads.', 'Moreover', ['Nevertheless', 'Whereas'], 'O app funciona offline. Ademais, nunca mostra anúncios.'),
  ],
}
