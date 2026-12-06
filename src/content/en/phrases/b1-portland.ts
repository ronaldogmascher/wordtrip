import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Portland (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const portlandPhrases: Sense[] = [
  p("I can’t put it down", "aɪ kænt pʊt ɪt daʊn", "aɪ kɑːnt pʊt ɪt daʊn", {
    definition: "this book is so good that I want to keep reading it all the time",
    definitionPt: "Este livro é tão bom que eu quero continuar lendo o tempo todo.",
    translationPt: "Não consigo parar de ler",
    example: { text: "This book is so good. I can’t put it ____!", answer: "down", wrong: ["dawn", "done", "town"], pt: "Este livro é bom demais. Não consigo largar!" },
    topics: ['hobbies', 'feelings'],
  }),
  p("Don’t judge a book by its cover", "doʊnt dʒʌdʒ ə bʊk baɪ ɪts ˈkʌvɚ", "dəʊnt dʒʌdʒ ə bʊk baɪ ɪts ˈkʌvə", {
    definition: "don’t decide what someone or something is like only from how it looks",
    definitionPt: "Não decida como alguém ou algo é só pela aparência.",
    translationPt: "Não julgue um livro pela capa",
    example: { text: "He looks scary, but he’s very kind. Don’t judge a book by its ____.", answer: "cover", wrong: ["covers", "color", "clever"], pt: "Ele parece assustador, mas é muito gentil. Não julgue um livro pela capa." },
    topics: ['people', 'descriptions'],
  }),
  p("It’s raining cats and dogs", "ɪts ˈreɪnɪŋ kæts ən dɑːɡz", "ɪts ˈreɪnɪŋ kæts ən dɒɡz", {
    definition: "it’s raining very, very hard",
    definitionPt: "Está chovendo muito, muito forte.",
    translationPt: "Está chovendo canivetes",
    example: { text: "Take an umbrella; it’s raining cats and ____!", answer: "dogs", wrong: ["dog", "ducks", "docks"], pt: "Leve um guarda-chuva; está chovendo canivetes!" },
    topics: ['nature'],
  }),
  p("I could use a coffee", "aɪ kʊd juːz ə ˈkɑːfi", "aɪ kʊd juːz ə ˈkɒfi", {
    definition: "I would really like a coffee now",
    definitionPt: "Eu queria muito um café agora.",
    translationPt: "Eu bem que tomaria um café",
    example: { text: "I’m so tired. I could ____ a coffee right now.", answer: "use", wrong: ["used", "lose", "us"], pt: "Estou tão cansado. Eu bem que tomaria um café agora." },
    topics: ['food', 'feelings'],
  }),
  p("Shop local", "ʃɑːp ˈloʊkəl", "ʃɒp ˈləʊkəl", {
    definition: "buy from small shops in your own town, not from big companies",
    definitionPt: "Compre das lojinhas da sua cidade, não das grandes empresas.",
    translationPt: "Compre do comércio local",
    example: { text: "Help the small bookstores. Shop ____!", answer: "local", wrong: ["locals", "lucky", "loyal"], pt: "Ajude as livrarias pequenas. Compre do comércio local!" },
    topics: ['money', 'places'],
  }),
  p("Every cloud has a silver lining", "ˈevri klaʊd hæz ə ˈsɪlvɚ ˈlaɪnɪŋ", "ˈevri klaʊd hæz ə ˈsɪlvə ˈlaɪnɪŋ", {
    definition: "something good can come from every bad situation",
    definitionPt: "Toda situação ruim pode trazer algo de bom.",
    translationPt: "Há males que vêm para o bem",
    example: { text: "We missed the bus, but we found a great café. Every cloud has a silver ____.", answer: "lining", wrong: ["line", "lighting", "living"], pt: "Perdemos o ônibus, mas achamos um café ótimo. Há males que vêm para o bem." },
    topics: ['feelings'],
  }),
  p("Reduce, reuse, recycle", "rɪˈduːs riːˈjuːz riːˈsaɪkəl", "rɪˈdjuːs riːˈjuːz riːˈsaɪkəl", {
    definition: "buy less, use things again and turn old things into new ones, to help the planet",
    definitionPt: "Compre menos, use as coisas de novo e transforme o velho em novo, para ajudar o planeta.",
    translationPt: "Reduza, reutilize, recicle",
    example: { text: "Remember the three R’s: reduce, ____, recycle!", answer: "reuse", wrong: ["refuse", "reused", "rescue"], pt: "Lembre os três R: reduza, reutilize, recicle!" },
    topics: ['nature', 'home'],
  }),
  p("Under the weather", "ˈʌndɚ ðə ˈweðɚ", "ˈʌndə ðə ˈweðə", {
    definition: "feeling a little sick",
    definitionPt: "Sentindo-se meio doente.",
    translationPt: "Meio indisposto",
    example: { text: "I’m feeling a bit under the ____ today, so I’ll stay home.", answer: "weather", wrong: ["whether", "feather", "leather"], pt: "Estou meio indisposto hoje, então vou ficar em casa." },
    topics: ['health'],
  }),
  p("Share the road", "ʃer ðə roʊd", "ʃeə ðə rəʊd", {
    definition: "cars, bikes and people on foot must respect each other on the street",
    definitionPt: "Carros, bicicletas e pedestres precisam se respeitar na rua.",
    translationPt: "Respeite o espaço de todos na via",
    example: { text: "Drive slowly near the bikes. Cars and bikes must share the ____.", answer: "road", wrong: ["roads", "rod", "ride"], pt: "Dirija devagar perto das bicicletas. Carros e bicicletas precisam dividir a rua." },
    topics: ['transport'],
  }),
  p("Treat yourself", "triːt jɚˈself", "triːt jɔːˈself", {
    definition: "buy or do something nice just for you, because you deserve it",
    definitionPt: "Compre ou faça algo gostoso só para você, porque você merece.",
    translationPt: "Dê um mimo a si mesmo",
    example: { text: "You worked hard this week. ____ yourself to a donut!", answer: "Treat", accepted: ["treat"], wrong: ["Threat", "Treats", "Trait"], pt: "Você trabalhou muito esta semana. Dê-se um donut de presente!" },
    topics: ['feelings', 'food'],
  }),
]

const dlg1: Sense = dialogue("portland-coffee", "A coffee in the rain", {
  cefr: 'B1',
  summaryPt: "Num café pequeno num dia de garoa: latte, caneca, donut e café demais",
  topics: ['food', 'places'],
  dialogue: {
    scene: "It’s a gray, rainy morning. You walk into a small coffee shop downtown.",
    scenePt: "É uma manhã cinza e chuvosa. Você entra num cafezinho no centro.",
    partner: { name: "Maya, the barista", icon: "☕" },
    turns: [
        { speaker: 'them', text: "Good morning! Wet day out there, huh? What can I get you?", pt: "Bom dia! Dia molhado lá fora, hein? O que vai ser?" },
        { speaker: 'you', text: "Good morning! I’m so tired. I could ____ a coffee right now.", answer: "use", wrong: ["used", "lose", "us"], pt: "Bom dia! Estou tão cansado. Eu bem que tomaria um café agora." },
        { speaker: 'them', text: "You came to the right place. What kind?", pt: "Veio ao lugar certo. De que tipo?" },
        { speaker: 'you', text: "Can I have a large ____ with oat milk, please?", answer: "latte", wrong: ["lattes", "later", "lately"], pt: "Pode me ver um latte grande com leite de aveia, por favor?" },
        { speaker: 'them', text: "Sure. Do you want it in a paper cup or in one of our mugs?", pt: "Claro. Quer no copo de papel ou numa das nossas canecas?" },
        { speaker: 'you', text: "In a mug, please. I drink my coffee from a big ____ every morning.", answer: "mug", accepted: ["cup"], wrong: ["mud", "mugs", "bug"], pt: "Na caneca, por favor. Eu tomo o meu café numa caneca grande toda manhã." },
        { speaker: 'them', text: "Here you go. I made a little drawing for you.", pt: "Aqui está. Fiz um desenhinho para você." },
        { speaker: 'you', text: "So cute! The ____ draws a heart in the milk of every coffee.", answer: "barista", wrong: ["baristas", "barber", "artist"], pt: "Que fofo! O barista desenha um coração no leite de cada café." },
        { speaker: 'them', text: "Ha! Anything to eat? Our donuts are famous.", pt: "Ha! Algo para comer? Os nossos donuts são famosos." },
        { speaker: 'you', text: "Yes! Wow, this shop sells ____ with bacon and maple syrup!", answer: "donuts", accepted: ["doughnuts"], wrong: ["donut", "dollars", "nuts"], pt: "Sim! Uau, esta loja vende donuts com bacon e xarope de bordo!" },
        { speaker: 'them', text: "Do you want a second coffee? It’s free today.", pt: "Quer um segundo café? Hoje é de graça." },
        { speaker: 'you', text: "No, thanks! After three espressos, I’m very ____!", answer: "caffeinated", wrong: ["fascinated", "decaf", "captivated"], pt: "Não, obrigado! Depois de três espressos, estou ligadíssimo!" },
    ],
  },
})

const dlg2: Sense = dialogue("portland-weird-street", "Keep it weird", {
  cefr: 'B1',
  summaryPt: "Numa rua esquisita de Portland: loja nerd, roupa usada, música indie e tatuagem",
  topics: ['clothes', 'places'],
  dialogue: {
    scene: "You walk down a colorful street full of strange little shops. The owner of one shop says hello.",
    scenePt: "Você passeia numa rua colorida cheia de lojinhas estranhas. A dona de uma loja dá oi.",
    partner: { name: "Zoe, the shop owner", icon: "🛹" },
    turns: [
        { speaker: 'them', text: "Hi there! Did you see the man on the unicycle playing the bagpipes?", pt: "Oi! Viu o homem no monociclo tocando gaita de foles?" },
        { speaker: 'you', text: "Yes! I love this city. Portland is proud to be a little ____.", answer: "weird", accepted: ["strange"], wrong: ["wired", "weirder", "weed"], pt: "Vi! Adoro esta cidade. Portland tem orgulho de ser meio esquisita." },
        { speaker: 'them', text: "That’s right: keep Portland weird! Come in, look around.", pt: "Isso aí: mantenha Portland esquisita! Entre, dê uma olhada." },
        { speaker: 'you', text: "Ha! This shop sells ____ T-shirts with science jokes.", answer: "nerdy", wrong: ["nervy", "nerds", "needy"], pt: "Ha! Esta loja vende camisetas nerd com piadas de ciência." },
        { speaker: 'them', text: "And everything here is used. We don’t sell new clothes.", pt: "E tudo aqui é usado. Não vendemos roupa nova." },
        { speaker: 'you', text: "Perfect for me. Most of my clothes are ____.", answer: "secondhand", accepted: ["used"], wrong: ["second", "handmade", "secondly"], pt: "Perfeito para mim. A maioria das minhas roupas é de segunda mão." },
        { speaker: 'them', text: "Do you like the music? It’s a band from our street.", pt: "Gosta da música? É uma banda da nossa rua." },
        { speaker: 'you', text: "I love it. The café next door also plays ____ music from local bands.", answer: "indie", wrong: ["Indian", "index", "indoor"], pt: "Adoro. O café do lado também toca música independente de bandas locais." },
        { speaker: 'them', text: "Upstairs we have a tattoo studio. The artist looks scary, ha!", pt: "No andar de cima tem um estúdio de tatuagem. O tatuador parece assustador, ha!" },
        { speaker: 'you', text: "Maybe he’s very kind. Don’t judge a book by its ____.", answer: "cover", wrong: ["covers", "color", "clever"], pt: "Talvez ele seja muito gentil. Não julgue um livro pela capa." },
        { speaker: 'them', text: "True! He’s a sweetheart. Look at his photos on the wall.", pt: "Verdade! Ele é um amor. Olhe as fotos dele na parede." },
        { speaker: 'you', text: "Beautiful! This artist ____ animals and flowers.", answer: "tattoos", wrong: ["tattoo", "tomatoes", "tattooed"], pt: "Lindas! Este tatuador tatua bichos e flores." },
    ],
  },
})

const dlg3: Sense = dialogue("portland-rose-garden", "In the rose garden", {
  cefr: 'B1',
  summaryPt: "No jardim de rosas com um jardineiro: rosas, estufa, compostagem e chuva",
  topics: ['nature', 'work'],
  dialogue: {
    scene: "You visit the famous rose garden on a hill above the city. An old gardener is working.",
    scenePt: "Você visita o famoso jardim de rosas num morro acima da cidade. Um jardineiro senhor está trabalhando.",
    partner: { name: "Hiro, the gardener", icon: "🌹" },
    turns: [
        { speaker: 'them', text: "Welcome! Have you ever seen so many flowers?", pt: "Bem-vindo! Já viu tantas flores?" },
        { speaker: 'you', text: "Never! The garden has more than 10,000 ____, right?", answer: "roses", wrong: ["rose", "noses", "rows"], pt: "Nunca! O jardim tem mais de 10 mil rosas, né?" },
        { speaker: 'them', text: "Yes, more than 600 kinds. That’s why the city has a nickname.", pt: "Sim, mais de 600 tipos. É por isso que a cidade tem um apelido." },
        { speaker: 'you', text: "I know! Portland is called the City of ____.", answer: "Roses", accepted: ["roses"], wrong: ["Rose", "Rains", "Rocks"], pt: "Eu sei! Portland é chamada de Cidade das Rosas." },
        { speaker: 'them', text: "I start very early, before the visitors arrive.", pt: "Eu começo bem cedo, antes de os visitantes chegarem." },
        { speaker: 'you', text: "Of course. The ____ cuts the roses every morning.", answer: "gardener", wrong: ["gardeners", "garden", "guardian"], pt: "Claro. O jardineiro poda as rosas toda manhã." },
        { speaker: 'them', text: "And what do I feed them? Old banana peels and coffee!", pt: "E o que eu dou de comer a elas? Casca de banana velha e café!" },
        { speaker: 'you', text: "Like at home! In Portland, many families ____ their food waste.", answer: "compost", wrong: ["composed", "compose", "compass"], pt: "Igual em casa! Em Portland, muitas famílias fazem compostagem dos restos de comida." },
        { speaker: 'them', text: "Oh no, here comes the rain again. Sorry about that.", pt: "Ah não, lá vem a chuva de novo. Desculpe por isso." },
        { speaker: 'you', text: "It was raining, so we went inside the ____. It’s full of baby plants!", answer: "greenhouse", wrong: ["greenhouses", "green", "warehouse"], pt: "Estava chovendo, então entramos na estufa. Está cheia de mudinhas!" },
        { speaker: 'them', text: "Ha! The rain is bad for visitors, but great for my roses.", pt: "Ha! A chuva é ruim para os visitantes, mas ótima para as minhas rosas." },
        { speaker: 'you', text: "You see? Every cloud has a silver ____.", answer: "lining", wrong: ["line", "lighting", "living"], pt: "Viu só? Há males que vêm para o bem." },
    ],
  },
})

export const portlandDialogues: Sense[] = [dlg1, dlg2, dlg3]

const june = { name: "June, a dona da livraria", icon: "📚" }

const boss1: Dialogue = {
  scene: "June meets you at the door of the giant bookstore that fills a whole city block.",
  scenePt: "A June recebe você na porta da livraria gigante que ocupa um quarteirão inteiro.",
  partner: june,
  turns: [
    { speaker: 'them', text: "Welcome to my favorite place on Earth! Do you know how big it is?", pt: "Bem-vindo ao meu lugar favorito na Terra! Sabe o tamanho dela?" },
    { speaker: 'you', text: "I read about it. Portland has one of the biggest ____ in the world.", answer: "bookstores", accepted: ["bookshops"], wrong: ["bookstore", "bookshelves", "drugstores"], pt: "Li sobre ela. Portland tem uma das maiores livrarias do mundo." },
    { speaker: 'them', text: "Right. And what do you like to do in a bookstore?", pt: "Isso. E o que você gosta de fazer numa livraria?" },
    { speaker: 'you', text: "I love to ____ old books on a rainy afternoon.", answer: "browse", wrong: ["browsed", "brows", "bruise"], pt: "Eu adoro folhear livros antigos numa tarde de chuva." },
    { speaker: 'them', text: "Me too. Look at this room. Isn’t it amazing?", pt: "Eu também. Olhe esta sala. Não é incrível?" },
    { speaker: 'you', text: "Yes! Every ____ in this room goes up to the ceiling.", answer: "bookshelf", wrong: ["bookshelves", "bookshop", "shelter"], pt: "Sim! As estantes desta sala vão até o teto." },
    { speaker: 'them', text: "And where do you think the old, expensive books are?", pt: "E onde você acha que ficam os livros antigos e caros?" },
    { speaker: 'you', text: "I know! The rare books are ____, in the gold room.", answer: "upstairs", wrong: ["upstair", "outstairs", "upset"], pt: "Eu sei! Os livros raros ficam no andar de cima, na sala dourada." },
    { speaker: 'them', text: "Very good. How do you choose a book to buy?", pt: "Muito bem. Como você escolhe um livro para comprar?" },
    { speaker: 'you', text: "I always ____ the first pages before I buy a book.", answer: "skim", accepted: ["read"], wrong: ["skin", "skims", "swim"], pt: "Eu sempre leio por cima as primeiras páginas antes de comprar um livro." },
    { speaker: 'them', text: "Smart. And the books that everybody wants?", pt: "Esperto. E os livros que todo mundo quer?" },
    { speaker: 'you', text: "The ____ are on the table near the door.", answer: "bestsellers", wrong: ["bestseller", "best", "sellers"], pt: "Os mais vendidos ficam na mesa perto da porta." },
    { speaker: 'them', text: "Did you read the mystery novel I gave you yesterday?", pt: "Você leu o romance policial que eu te dei ontem?" },
    { speaker: 'you', text: "Yes! I ____ the whole book in one night.", answer: "devoured", accepted: ["read"], wrong: ["devour", "divorced", "delivered"], pt: "Li! Devorei o livro inteiro numa noite." },
    { speaker: 'them', text: "Ha! So you liked it?", pt: "Ha! Então você gostou?" },
    { speaker: 'you', text: "Very much. This book is so good. I can’t put it ____!", answer: "down", wrong: ["dawn", "done", "town"], pt: "Muito. Este livro é bom demais. Não consigo largar!" },
    { speaker: 'them', text: "You and your family love books, don’t you?", pt: "Você e a sua família adoram livros, né?" },
    { speaker: 'you', text: "Yes. My daughter is a real ____; she reads two books a week.", answer: "bookworm", wrong: ["bookworms", "earthworm", "bookmark"], pt: "Sim. A minha filha é um verdadeiro rato de biblioteca; lê dois livros por semana." },
  ],
}

const boss2: Dialogue = {
  scene: "June takes you to her favorite lunch spot: a parking lot full of food trucks.",
  scenePt: "A June leva você ao lugar favorito dela para almoçar: um estacionamento cheio de food trucks.",
  partner: june,
  turns: [
    { speaker: 'them', text: "Lunch time! What do you see here?", pt: "Hora do almoço! O que você vê aqui?" },
    { speaker: 'you', text: "Wow! There are ____ from every country in this parking lot.", answer: "food trucks", wrong: ["food truck", "fruit trucks", "food tracks"], pt: "Uau! Há food trucks de todos os países neste estacionamento." },
    { speaker: 'them', text: "What did you eat here yesterday?", pt: "O que você comeu aqui ontem?" },
    { speaker: 'you', text: "We ate Thai noodles from a ____.", answer: "food truck", wrong: ["food trucks", "fruit truck", "food track"], pt: "Comemos macarrão tailandês de um food truck." },
    { speaker: 'them', text: "Today I recommend the Italian one. The grandmother cooks everything.", pt: "Hoje eu recomendo o italiano. A avó cozinha tudo." },
    { speaker: 'you', text: "Great! This food truck sells ____ pasta.", answer: "homemade", wrong: ["handmade", "homework", "homesick"], pt: "Ótimo! Este food truck vende massa caseira." },
    { speaker: 'them', text: "Now, coffee. There’s a tiny café across the street.", pt: "Agora, café. Tem um cafezinho do outro lado da rua." },
    { speaker: 'you', text: "I know it! This little café ____ the best coffee in town.", answer: "brews", accepted: ["makes"], wrong: ["brew", "brows", "blows"], pt: "Conheço! Este cafezinho prepara o melhor café da cidade." },
    { speaker: 'them', text: "And who are the customers? Describe them.", pt: "E quem são os clientes? Descreva." },
    { speaker: 'you', text: "Ha! The ____ in this café all have beards and glasses.", answer: "hipsters", wrong: ["hipster", "hamsters", "hips"], pt: "Ha! Os hipsters deste café têm todos barba e óculos." },
    { speaker: 'them', text: "And what are they wearing?", pt: "E o que eles estão vestindo?" },
    { speaker: 'you', text: "Half the people in this café are wearing ____ shirts.", answer: "flannel", wrong: ["flannels", "funnel", "channel"], pt: "Metade das pessoas neste café está de camisa de flanela." },
    { speaker: 'them', text: "Ha! It’s Portland. Do you want something sweet?", pt: "Ha! É Portland. Quer um doce?" },
    { speaker: 'you', text: "Always. On rainy days, I ____ hot coffee and a donut.", answer: "crave", accepted: ["want"], wrong: ["craves", "grave", "carve"], pt: "Sempre. Nos dias de chuva, eu fico morrendo de vontade de café quente e um donut." },
    { speaker: 'them', text: "Then get one! You walked all morning.", pt: "Então pegue um! Você andou a manhã toda." },
    { speaker: 'you', text: "You’re right. You worked hard this week. ____ yourself to a donut!", answer: "Treat", accepted: ["treat"], wrong: ["Threat", "Treats", "Trait"], pt: "Você tem razão. Você trabalhou muito esta semana. Dê-se um donut de presente!" },
    { speaker: 'them', text: "One more thing: where does their coffee come from?", pt: "Mais uma coisa: de onde vem o café deles?" },
    { speaker: 'you', text: "From Oregon. This café only uses coffee roasted ____.", answer: "locally", wrong: ["lonely", "lovely", "loudly"], pt: "Do Oregon. Este café só usa grãos torrados na região." },
  ],
}

const boss3: Dialogue = {
  scene: "June lends you a bike, and you ride across the city with her in the light rain.",
  scenePt: "A June empresta uma bicicleta, e vocês atravessam a cidade pedalando na chuvinha.",
  partner: june,
  turns: [
    { speaker: 'them', text: "Ready? In Portland, everybody rides a bike. Even in winter!", pt: "Pronto? Em Portland, todo mundo anda de bicicleta. Até no inverno!" },
    { speaker: 'you', text: "I see. Thousands of people ____ to work every day, even in the rain.", answer: "pedal", accepted: ["bike", "cycle", "ride"], wrong: ["pedals", "petal", "paddle"], pt: "Estou vendo. Milhares de pessoas pedalam para o trabalho todo dia, até na chuva." },
    { speaker: 'them', text: "Is it safe? What do you think?", pt: "É seguro? O que você acha?" },
    { speaker: 'you', text: "Yes. Almost every street here has a ____.", answer: "bike lane", wrong: ["bike line", "bike lanes", "bike lake"], pt: "Sim. Quase toda rua aqui tem ciclofaixa." },
    { speaker: 'them', text: "And the cars are very polite.", pt: "E os carros são muito educados." },
    { speaker: 'you', text: "True. Drivers in Portland always stop for ____.", answer: "cyclists", wrong: ["cyclist", "circles", "cycles"], pt: "Verdade. Os motoristas em Portland sempre param para os ciclistas." },
    { speaker: 'them', text: "That’s the rule here. What does the sign say?", pt: "É a regra aqui. O que diz a placa?" },
    { speaker: 'you', text: "It says: cars and bikes must share the ____.", answer: "road", wrong: ["roads", "rod", "ride"], pt: "Diz: carros e bicicletas precisam dividir a rua." },
    { speaker: 'them', text: "Do you want my umbrella?", pt: "Quer o meu guarda-chuva?" },
    { speaker: 'you', text: "No, thanks. It’s only ____; we don’t need an umbrella.", answer: "drizzling", accepted: ["spitting"], wrong: ["drizzle", "dazzling", "drilling"], pt: "Não, obrigado. Está só chuviscando; não precisamos de guarda-chuva." },
    { speaker: 'them', text: "Oh, now it’s much worse! Look at the sky!", pt: "Ih, agora piorou muito! Olhe o céu!" },
    { speaker: 'you', text: "Oh no! Take an umbrella; it’s raining cats and ____!", answer: "dogs", wrong: ["dog", "ducks", "docks"], pt: "Ah não! Leve um guarda-chuva; está chovendo canivetes!" },
    { speaker: 'them', text: "Ha! Let’s stop at the market. Leave the bikes here.", pt: "Ha! Vamos parar na feira. Deixe as bicicletas aqui." },
    { speaker: 'you', text: "OK. Lock your bike; ____, someone will take it.", answer: "otherwise", accepted: ["or"], wrong: ["other", "anyway", "likewise"], pt: "Tá. Tranque a sua bicicleta; senão, alguém vai levar." },
    { speaker: 'them', text: "Here nobody pays with money. What do people do?", pt: "Aqui ninguém paga com dinheiro. O que as pessoas fazem?" },
    { speaker: 'you', text: "At this market, people ____ books, plants and old clothes.", answer: "barter", accepted: ["trade", "swap", "exchange"], wrong: ["butter", "barber", "batter"], pt: "Nesta feira, as pessoas trocam livros, plantas e roupas velhas." },
    { speaker: 'them', text: "And my friend’s shop over there makes new things from old things.", pt: "E a loja do meu amigo ali faz coisas novas com coisas velhas." },
    { speaker: 'you', text: "I like it! This shop ____ old jeans into bags.", answer: "upcycles", wrong: ["upcycle", "recycled", "bicycles"], pt: "Gostei! Esta loja transforma calças jeans velhas em bolsas." },
    { speaker: 'them', text: "Last question: why do you think people here love bikes?", pt: "Última pergunta: por que você acha que o pessoal daqui adora bicicleta?" },
    { speaker: 'you', text: "Because bikes are an ____ way to travel.", answer: "eco-friendly", accepted: ["green"], wrong: ["eco-friend", "economic", "friendly"], pt: "Porque a bicicleta é um jeito ecológico de se locomover." },
  ],
}

export const portlandBosses: Dialogue[] = [boss1, boss2, boss3]
