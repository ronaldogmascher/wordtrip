import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// San Francisco (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const sanFranciscoPhrases: Sense[] = [
  p("Hop on!", "hɑːp ɑːn", "hɒp ɒn", {
    definition: "get on quickly (a bus, a cable car, a bike)",
    definitionPt: "Suba rápido (no ônibus, no bondinho, na bicicleta).",
    translationPt: "Sobe aí!",
    example: { text: "Quick, ____ on! The cable car is leaving.", answer: "hop", wrong: ["hope", "hip", "hopped"], pt: "Rápido, sobe aí! O bondinho está saindo." },
    topics: ['transport'],
  }),
  p("It costs an arm and a leg", "ɪt kɔːsts ən ɑːrm ən ə leɡ", "ɪt kɒsts ən ɑːm ən ə leɡ", {
    definition: "it is very expensive",
    definitionPt: "É caríssimo.",
    translationPt: "Custa os olhos da cara",
    example: { text: "A house in this city costs an ____ and a leg.", answer: "arm", wrong: ["army", "arms", "harm"], pt: "Uma casa nesta cidade custa os olhos da cara." },
    topics: ['money'],
  }),
  p("Think outside the box", "θɪŋk ˌaʊtˈsaɪd ðə bɑːks", "θɪŋk ˌaʊtˈsaɪd ðə bɒks", {
    definition: "have new and unusual ideas",
    definitionPt: "Tenha ideias novas e diferentes.",
    translationPt: "Pensar fora da caixa",
    example: { text: "Don’t copy the others; think outside the ____.", answer: "box", wrong: ["books", "boxes", "bags"], pt: "Não copie os outros; pense fora da caixa." },
    topics: ['work', 'communication'],
  }),
  p("Back to square one", "bæk tə skwer wʌn", "bæk tə skweə wʌn", {
    definition: "we must start again from the beginning",
    definitionPt: "Temos que começar tudo de novo.",
    translationPt: "De volta à estaca zero",
    example: { text: "The app didn’t work. Back to square ____.", answer: "one", wrong: ["won", "once", "first"], pt: "O aplicativo não funcionou. De volta à estaca zero." },
    topics: ['work', 'communication'],
  }),
  p("You can’t miss it", "ju kænt mɪs ɪt", "ju kɑːnt mɪs ɪt", {
    definition: "it is very easy to see or find",
    definitionPt: "É muito fácil de ver ou de achar.",
    translationPt: "Não tem erro",
    example: { text: "The bridge is red and huge. You can’t ____ it!", answer: "miss", wrong: ["mess", "missed", "kiss"], pt: "A ponte é vermelha e enorme. Não tem erro!" },
    topics: ['places', 'communication'],
  }),
  p("Dress in layers", "dres ɪn ˈleɪɚz", "dres ɪn ˈleɪəz", {
    definition: "wear many thin clothes, one on top of the other",
    definitionPt: "Use várias roupas finas, uma por cima da outra.",
    translationPt: "Vista-se em camadas",
    example: { text: "San Francisco weather changes all the time, so dress in ____.", answer: "layers", wrong: ["lawyers", "players", "layer"], pt: "O tempo em San Francisco muda o tempo todo, então vista-se em camadas." },
    topics: ['clothes', 'nature'],
  }),
  p("No way out", "noʊ weɪ aʊt", "nəʊ weɪ aʊt", {
    definition: "it is impossible to escape",
    definitionPt: "É impossível fugir.",
    translationPt: "Sem saída",
    example: { text: "The prison is on an island: there’s no ____ out.", answer: "way", wrong: ["weigh", "away", "ways"], pt: "A prisão fica numa ilha: não tem saída." },
    topics: ['places'],
  }),
  p("Time is money", "taɪm ɪz ˈmʌni", "taɪm ɪz ˈmʌni", {
    definition: "don’t waste time, because it has value too",
    definitionPt: "Não perca tempo, porque ele também vale muito.",
    translationPt: "Tempo é dinheiro",
    example: { text: "Hurry up! Time is ____.", answer: "money", wrong: ["many", "monkey", "honey"], pt: "Anda logo! Tempo é dinheiro." },
    topics: ['money', 'time'],
  }),
  p("Prices are through the roof", "ˈpraɪsɪz ɑːr θruː ðə ruːf", "ˈpraɪsɪz ɑː θruː ðə ruːf", {
    definition: "costs are much higher than normal",
    definitionPt: "Os preços estão muito mais altos que o normal.",
    translationPt: "Os preços estão nas alturas",
    example: { text: "Don’t rent here; prices are through the ____.", answer: "roof", wrong: ["roots", "proof", "roofs"], pt: "Não alugue aqui; os preços estão nas alturas." },
    topics: ['money'],
  }),
  p("Hang in there", "hæŋ ɪn ðer", "hæŋ ɪn ðeə", {
    definition: "don’t give up; things will get better",
    definitionPt: "Não desista; as coisas vão melhorar.",
    translationPt: "Aguenta firme",
    example: { text: "Your first week at the new job is hard, but hang in ____.", answer: "there", wrong: ["their", "here", "they’re"], pt: "A primeira semana no emprego novo é difícil, mas aguenta firme." },
    topics: ['feelings', 'communication'],
  }),
]

const dlg1: Sense = dialogue("san-francisco-bakery", "At the sourdough bakery", {
  cefr: 'B1',
  summaryPt: "Na padaria: pão de fermentação natural, massa sovada à mão e casca crocante",
  topics: ['food'],
  dialogue: {
    scene: "Early in the morning, you smell fresh bread and walk into an old bakery near the water.",
    scenePt: "De manhã cedo, você sente cheiro de pão fresco e entra numa padaria antiga perto da água.",
    partner: { name: "Lucia, the baker", icon: "🥖" },
    turns: [
        { speaker: 'them', text: "Good morning! Come in, the bread is still warm.", pt: "Bom dia! Entre, o pão ainda está quentinho." },
        { speaker: 'you', text: "Mmm! San Francisco is famous for its ____ bread, right?", answer: "sourdough", wrong: ["sour", "dough", "sourdoughs"], pt: "Hum! San Francisco é famosa pelo pão de fermentação natural, né?" },
        { speaker: 'them', text: "Yes! Our recipe is 150 years old. Do you want to see how we make it?", pt: "Sim! A nossa receita tem 150 anos. Quer ver como fazemos?" },
        { speaker: 'you', text: "Yes, please! So the baker ____ the dough for ten minutes every morning?", answer: "kneads", wrong: ["knead", "needs", "kneels"], pt: "Quero, por favor! Então o padeiro sova a massa por dez minutos toda manhã?" },
        { speaker: 'them', text: "Yes, by hand. Then it rests all night. Look at this one from yesterday.", pt: "Sim, à mão. Depois ela descansa a noite toda. Olhe esta aqui de ontem." },
        { speaker: 'you', text: "Wow! The ____ grew to twice its size overnight!", answer: "dough", wrong: ["though", "dose", "doughs"], pt: "Uau! A massa dobrou de tamanho durante a noite!" },
        { speaker: 'them', text: "Exactly. Now, taste this one.", pt: "Exatamente. Agora, prove este aqui." },
        { speaker: 'you', text: "Delicious! Good sourdough has a hard ____ and a soft inside.", answer: "crust", wrong: ["crush", "crest", "trust"], pt: "Delicioso! Um bom pão de fermentação natural tem casca dura e miolo macio." },
        { speaker: 'them', text: "Thank you! This new bread must cool first. Do you want a coffee?", pt: "Obrigada! Este pão novo tem que esfriar primeiro. Quer um café?" },
        { speaker: 'you', text: "OK! The bread needs two hours. ____, let’s have a coffee!", answer: "Meanwhile", accepted: ["meanwhile"], wrong: ["Meantime", "Mainly", "Worthwhile"], pt: "Tá! O pão precisa de duas horas. Enquanto isso, vamos tomar um café!" },
        { speaker: 'them', text: "Ha! Only ten minutes, not two hours. What’s next on your trip?", pt: "Ha! Só dez minutos, não duas horas. Qual é o próximo passeio?" },
        { speaker: 'you', text: "Chinatown! We want to eat pork ____ in a tiny restaurant.", answer: "dumplings", wrong: ["dumping", "dumpling", "puddings"], pt: "Chinatown! Queremos comer guiozas de porco num restaurante minúsculo." },
    ],
  },
})

const dlg2: Sense = dialogue("san-francisco-haight-street", "Peace and love on Haight Street", {
  cefr: 'B1',
  summaryPt: "Num brechó da Haight Street: hippies, diversidade e uma cidade de mente aberta",
  topics: ['people', 'clothes'],
  dialogue: {
    scene: "On Haight Street, you go into a colorful shop full of old clothes and records.",
    scenePt: "Na Haight Street, você entra numa loja colorida cheia de roupas e discos antigos.",
    partner: { name: "Sky, the shop owner", icon: "🌼" },
    turns: [
        { speaker: 'them', text: "Hey, welcome to my shop! Everything here is from the 60s and 70s.", pt: "Ei, bem-vindo à minha loja! Tudo aqui é dos anos 60 e 70." },
        { speaker: 'you', text: "Cool! This shop sells ____ clothes and old records.", answer: "vintage", accepted: ["retro"], wrong: ["village", "vantage", "vintages"], pt: "Legal! Esta loja vende roupas vintage e discos antigos." },
        { speaker: 'them', text: "Yes! This street was the center of the peace and love movement.", pt: "Sim! Esta rua era o centro do movimento paz e amor." },
        { speaker: 'you', text: "I know. In 1967, thousands of ____ came to San Francisco.", answer: "hippies", wrong: ["hippie", "happies", "hippos"], pt: "Eu sei. Em 1967, milhares de hippies vieram para San Francisco." },
        { speaker: 'them', text: "And the city is still like that: everybody is welcome.", pt: "E a cidade ainda é assim: todo mundo é bem-vindo." },
        { speaker: 'you', text: "Yes. People here are very ____; nobody cares how you dress.", answer: "tolerant", accepted: ["open-minded"], wrong: ["tolerance", "tolerate", "talented"], pt: "Pois é. As pessoas aqui são muito tolerantes; ninguém liga para como você se veste." },
        { speaker: 'them', text: "Right. My neighbors come from Mexico, China, the Philippines...", pt: "Isso. Os meus vizinhos vêm do México, da China, das Filipinas..." },
        { speaker: 'you', text: "San Francisco is one of the most ____ cities in the world.", answer: "diverse", wrong: ["diversity", "divorced", "divers"], pt: "San Francisco é uma das cidades mais diversas do mundo." },
        { speaker: 'them', text: "My parents came from Ireland to find work, a long time ago.", pt: "Os meus pais vieram da Irlanda atrás de trabalho, faz muito tempo." },
        { speaker: 'you', text: "Like in Brazil: every year, many young people ____ to find better jobs.", answer: "emigrate", wrong: ["emigrant", "emigrates", "imitate"], pt: "Igual no Brasil: todo ano, muitos jovens emigram para achar empregos melhores." },
        { speaker: 'them', text: "It’s the same everywhere. But meeting new people opens your mind, right?", pt: "É igual em todo lugar. Mas conhecer gente nova abre a cabeça, né?" },
        { speaker: 'you', text: "Exactly! Travel makes you more ____.", answer: "open-minded", accepted: ["tolerant"], wrong: ["open-mouthed", "absent-minded", "opened"], pt: "Exatamente! Viajar deixa você com a mente mais aberta." },
    ],
  },
})

const dlg3: Sense = dialogue("san-francisco-rent", "The price of a room", {
  cefr: 'B1',
  summaryPt: "Conversa com um vizinho engenheiro: aluguel caríssimo, apartamento apertado e trabalho remoto",
  topics: ['home', 'money'],
  dialogue: {
    scene: "Next to the motorhome, a young engineer comes out of a small apartment building and says hello.",
    scenePt: "Do lado do motorhome, um engenheiro jovem sai de um prediozinho e dá oi.",
    partner: { name: "Ben, a young engineer", icon: "💻" },
    turns: [
        { speaker: 'them', text: "Hi! Nice motorhome. You’re lucky: you don’t pay rent!", pt: "Oi! Motorhome bonito. Vocês têm sorte: não pagam aluguel!" },
        { speaker: 'you', text: "Ha! Is it true? Houses in San Francisco are ____ for most families.", answer: "unaffordable", wrong: ["affordable", "unavoidable", "unaffected"], pt: "Ha! É verdade? As casas de San Francisco são caras demais para a maioria das famílias." },
        { speaker: 'them', text: "Totally. I pay 3,000 dollars a month.", pt: "Totalmente. Eu pago 3 mil dólares por mês." },
        { speaker: 'you', text: "Wow. And is the apartment big? ... Oh no. The apartment is expensive and very ____?", answer: "cramped", wrong: ["camped", "cramp", "crammed"], pt: "Nossa. E o apartamento é grande? ... Ah, não. O apartamento é caro e muito apertado?" },
        { speaker: 'them', text: "Yes! And I share it with other people.", pt: "Sim! E eu divido com outras pessoas." },
        { speaker: 'you', text: "Rent is so high that most young people have three ____, right?", answer: "roommates", accepted: ["flatmates"], wrong: ["roommate", "bedrooms", "classmates"], pt: "O aluguel é tão alto que a maioria dos jovens divide o apartamento com três pessoas, né?" },
        { speaker: 'them', text: "Right. And the owner wants more money every year.", pt: "Isso. E o dono quer mais dinheiro todo ano." },
        { speaker: 'you', text: "Ha! My nephew says the same: “Our ____ raised the rent again!”", answer: "landlord", wrong: ["landlords", "landmark", "lord"], pt: "Ha! O meu sobrinho diz a mesma coisa: “O dono do apartamento aumentou o aluguel de novo!”" },
        { speaker: 'them', text: "Ha! But I can work from anywhere. Maybe I’ll leave the city.", pt: "Ha! Mas eu posso trabalhar de qualquer lugar. Talvez eu saia da cidade." },
        { speaker: 'you', text: "Good idea. Many engineers work ____ from the mountains or the beach.", answer: "remotely", wrong: ["remote", "remotes", "rarely"], pt: "Boa ideia. Muitos engenheiros trabalham remotamente das montanhas ou da praia." },
        { speaker: 'them', text: "Or from a motorhome, like you! But first I must finish my big project.", pt: "Ou de um motorhome, como vocês! Mas antes tenho que terminar o meu projeto grande." },
        { speaker: 'you', text: "Ha! Projects are hard at the start, but hang in ____!", answer: "there", wrong: ["their", "here", "they’re"], pt: "Ha! Projeto é difícil no começo, mas aguenta firme!" },
    ],
  },
})

export const sanFranciscoDialogues: Sense[] = [dlg1, dlg2, dlg3]

const frankie = { name: "Frankie, o condutor do bondinho", icon: "🚋" }

const boss1: Dialogue = {
  scene: "Frankie drives the oldest cable car in the city. He invites you to ride up and down the hills with him.",
  scenePt: "O Frankie conduz o bondinho mais antigo da cidade. Ele convida você para subir e descer as ladeiras com ele.",
  partner: frankie,
  turns: [
    { speaker: 'them', text: "Ding ding! This is the oldest cable car line in the city. Come on, folks!", pt: "Dlim dlim! Esta é a linha de bondinho mais antiga da cidade. Venham, pessoal!" },
    { speaker: 'you', text: "Kids, quick, ____ on! The cable car is leaving.", answer: "hop", wrong: ["hope", "hip", "hopped"], pt: "Crianças, rápido, sobe aí! O bondinho está saindo." },
    { speaker: 'them', text: "Hold on! This is the steepest hill in town.", pt: "Segurem firme! Esta é a ladeira mais íngreme da cidade." },
    { speaker: 'you', text: "Wow! The street goes up so ____ that it has steps on the sidewalk.", answer: "steeply", wrong: ["steep", "sleepily", "deeply"], pt: "Uau! A rua sobe de forma tão íngreme que tem degraus na calçada." },
    { speaker: 'them', text: "Don’t worry. Something under the street pulls us up.", pt: "Não se preocupem. Uma coisa debaixo da rua puxa a gente para cima." },
    { speaker: 'you', text: "I read about it. A ____ under the street pulls the cable cars up the hill.", answer: "cable", wrong: ["table", "cables", "candle"], pt: "Eu li sobre isso. Um cabo debaixo da rua puxa os bondinhos morro acima." },
    { speaker: 'them', text: "Right! And now we go down. Hold on tight!", pt: "Isso! E agora a gente desce. Segurem firme!" },
    { speaker: 'you', text: "Ha! Look! Tourists ____ to the pole on the cable car going downhill!", answer: "cling", accepted: ["hold"], wrong: ["clung", "clink", "climb"], pt: "Ha! Olha! Os turistas se agarram ao poste no bondinho na descida!" },
    { speaker: 'them', text: "Ha! And your son? Is he OK?", pt: "Ha! E o seu filho? Está bem?" },
    { speaker: 'you', text: "He was scared! My son ____ to my arm during the whole ride.", answer: "clung", wrong: ["cling", "clang", "clinged"], pt: "Ele ficou com medo! O meu filho se agarrou no meu braço a viagem toda." },
    { speaker: 'them', text: "Ha! Now look down there, on Market Street. Old streetcars!", pt: "Ha! Agora olhe lá embaixo, na Market Street. Bondes antigos!" },
    { speaker: 'you', text: "Yes! Old ____ from all over the world run on Market Street.", answer: "trams", accepted: ["streetcars"], wrong: ["tram", "trains", "drums"], pt: "Sim! Bondes antigos do mundo todo circulam na Market Street." },
    { speaker: 'them', text: "Last stop: the water. Sea lions, crab and boats!", pt: "Última parada: a beira da água. Leões-marinhos, caranguejo e barcos!" },
    { speaker: 'you', text: "And the boats to Alcatraz leave from the ____, right?", answer: "wharf", accepted: ["pier"], wrong: ["warp", "dwarf", "wharfs"], pt: "E os barcos para Alcatraz saem do cais, né?" },
    { speaker: 'them', text: "Right! And can you see the big bridge from here?", pt: "Isso! E dá para ver a ponte grande daqui?" },
    { speaker: 'you', text: "Of course! The bridge is red and huge. You can’t ____ it!", answer: "miss", wrong: ["mess", "missed", "kiss"], pt: "Claro! A ponte é vermelha e enorme. Não tem erro!" },
    { speaker: 'them', text: "Ha! And do you know how it stays up?", pt: "Ha! E você sabe como ela fica de pé?" },
    { speaker: 'you', text: "Yes. Huge cables ____ the bridge from two tall towers.", answer: "suspend", accepted: ["hold"], wrong: ["suspense", "suspends", "spend"], pt: "Sei. Cabos enormes sustentam a ponte em duas torres altas." },
    { speaker: 'them', text: "Good! But brr, it’s cold today, no?", pt: "Muito bem! Mas brr, está frio hoje, né?" },
    { speaker: 'you', text: "Very! I’m ____ with cold; this city is freezing in July!", answer: "trembling", accepted: ["shaking", "shivering"], wrong: ["tremble", "trembled", "tumbling"], pt: "Muito! Estou tremendo de frio; esta cidade é gelada em julho!" },
    { speaker: 'them', text: "Ha! Tourists always come in shorts. What’s my advice?", pt: "Ha! Turista sempre vem de bermuda. Qual é o meu conselho?" },
    { speaker: 'you', text: "I know! San Francisco weather changes all the time, so dress in ____.", answer: "layers", wrong: ["lawyers", "players", "layer"], pt: "Eu sei! O tempo em San Francisco muda o tempo todo, então vista-se em camadas." },
  ],
}

const boss2: Dialogue = {
  scene: "Frankie was a guide on Alcatraz for twenty years. He takes you on the boat to the old prison.",
  scenePt: "O Frankie foi guia em Alcatraz por vinte anos. Ele leva você de barco até a velha prisão.",
  partner: frankie,
  turns: [
    { speaker: 'them', text: "Welcome to the Rock! Before the cable cars, I worked here as a guide.", pt: "Bem-vindo à Rocha! Antes dos bondinhos, eu trabalhava aqui como guia." },
    { speaker: 'you', text: "Wow. Alcatraz is an old ____ on an island in the bay.", answer: "prison", accepted: ["jail"], wrong: ["prism", "poison", "prisons"], pt: "Nossa. Alcatraz é uma prisão antiga numa ilha da baía." },
    { speaker: 'them', text: "Right. The most dangerous men in America lived here.", pt: "Isso. Os homens mais perigosos dos Estados Unidos moraram aqui." },
    { speaker: 'you', text: "I know. They ____ the most dangerous criminals on Alcatraz.", answer: "imprisoned", accepted: ["jailed"], wrong: ["imprison", "improved", "impressed"], pt: "Eu sei. Aprisionavam os criminosos mais perigosos em Alcatraz." },
    { speaker: 'them', text: "Come, look inside this little room.", pt: "Venha, olhe dentro deste quartinho." },
    { speaker: 'you', text: "So small! Each ____ on Alcatraz is about three meters long.", answer: "cell", wrong: ["sell", "shell", "cells"], pt: "Que pequeno! Cada cela de Alcatraz tem uns três metros de comprimento." },
    { speaker: 'them', text: "Yes. A bed, a toilet and nothing else.", pt: "Sim. Uma cama, uma privada e mais nada." },
    { speaker: 'you', text: "The cells on Alcatraz were dark and ____.", answer: "cramped", accepted: ["small", "tiny"], wrong: ["camped", "cramp", "crammed"], pt: "As celas de Alcatraz eram escuras e apertadas." },
    { speaker: 'them', text: "And look out of the window. What can you see?", pt: "E olhe pela janela. O que você vê?" },
    { speaker: 'you', text: "The city! The ____ could see the city lights from their windows.", answer: "prisoners", accepted: ["inmates"], wrong: ["prisoner", "prisons", "poisoners"], pt: "A cidade! Os presos conseguiam ver as luzes da cidade das janelas." },
    { speaker: 'them', text: "Yes, that was the worst part. And who watched them?", pt: "Sim, essa era a pior parte. E quem vigiava eles?" },
    { speaker: 'you', text: "The ____ counted the prisoners twelve times a day.", answer: "guards", wrong: ["guard", "cards", "gods"], pt: "Os guardas contavam os presos doze vezes por dia." },
    { speaker: 'them', text: "Right. And did anybody ever escape?", pt: "Isso. E alguém conseguiu fugir?" },
    { speaker: 'you', text: "Yes! Three prisoners ____ from Alcatraz in 1962 and were never found.", answer: "fled", accepted: ["escaped"], wrong: ["flee", "fed", "flew"], pt: "Sim! Três presos fugiram de Alcatraz em 1962 e nunca foram encontrados." },
    { speaker: 'them', text: "But most people think they died in the cold water. The current is very strong.", pt: "Mas a maioria acha que eles morreram na água gelada. A correnteza é muito forte." },
    { speaker: 'you', text: "I see. The prison is on an island: there’s no ____ out.", answer: "way", wrong: ["weigh", "away", "ways"], pt: "Entendi. A prisão fica numa ilha: não tem saída." },
    { speaker: 'them', text: "Exactly. And the old man at the gift shop? He lived here as a prisoner!", pt: "Exatamente. E aquele senhor na lojinha? Ele morou aqui como preso!" },
    { speaker: 'you', text: "Really? A former ____ sells his book at the gift shop?", answer: "inmate", accepted: ["prisoner"], wrong: ["inmates", "intimate", "immature"], pt: "Sério? Um ex-detento vende o livro dele na lojinha?" },
  ],
}

const boss3: Dialogue = {
  scene: "On your last day, Frankie takes you to visit his nephew’s little tech company.",
  scenePt: "No seu último dia, o Frankie leva você para conhecer a pequena empresa de tecnologia do sobrinho dele.",
  partner: frankie,
  turns: [
    { speaker: 'them', text: "Today, the new San Francisco. My nephew works in technology.", pt: "Hoje, a San Francisco nova. O meu sobrinho trabalha com tecnologia." },
    { speaker: 'you', text: "Of course! There are thousands of tech ____ in San Francisco.", answer: "startups", wrong: ["startup", "starters", "stairs"], pt: "Claro! Há milhares de startups de tecnologia em San Francisco." },
    { speaker: 'them', text: "Yes. He’s only 24, but he has his own company.", pt: "Sim. Ele só tem 24 anos, mas tem a própria empresa." },
    { speaker: 'you', text: "Wow! The young ____ has big plans for his company, I’m sure.", answer: "entrepreneur", wrong: ["entrepreneurs", "enterprise", "engineer"], pt: "Uau! O jovem empreendedor tem grandes planos para a empresa, tenho certeza." },
    { speaker: 'them', text: "Big plans! And last year, a rich woman gave him money.", pt: "Grandes planos! E no ano passado, uma mulher rica deu dinheiro para ele." },
    { speaker: 'you', text: "Really? An ____ gave them a million dollars for their idea?", answer: "investor", wrong: ["inventor", "investors", "invader"], pt: "Sério? Um investidor deu a eles um milhão de dólares pela ideia?" },
    { speaker: 'them', text: "Yes! It’s a program for phones, for travelers.", pt: "Sim! É um programa de celular, para viajantes." },
    { speaker: 'you', text: "I love those! I use an ____ to find cheap campsites.", answer: "app", wrong: ["apps", "ape", "apt"], pt: "Adoro esses! Eu uso um aplicativo para achar campings baratos." },
    { speaker: 'them', text: "Look, the team is in a meeting. They do this every week.", pt: "Olhe, a equipe está em reunião. Eles fazem isso toda semana." },
    { speaker: 'you', text: "Oh! Every Monday, the team ____ new ideas for the app.", answer: "brainstorms", wrong: ["brainstorm", "brainwashes", "barnstorms"], pt: "Ah! Toda segunda, a equipe faz um brainstorm de ideias novas para o aplicativo." },
    { speaker: 'them', text: "And those two? They sleep here sometimes!", pt: "E aqueles dois? Às vezes eles dormem aqui!" },
    { speaker: 'you', text: "Ha! The engineers are ____ all night to finish the app.", answer: "coding", wrong: ["code", "coating", "cooking"], pt: "Ha! Os engenheiros estão programando a noite toda para terminar o aplicativo." },
    { speaker: 'them', text: "Their idea is really new. Nobody did it before.", pt: "A ideia deles é bem nova. Ninguém fez isso antes." },
    { speaker: 'you', text: "Yes. This startup has an ____ idea: an app for motorhome travelers.", answer: "innovative", accepted: ["original"], wrong: ["innovation", "innocent", "invasive"], pt: "É. Esta startup tem uma ideia inovadora: um aplicativo para quem viaja de motorhome." },
    { speaker: 'them', text: "Ha! Exactly that! Do you want to try it?", pt: "Ha! Exatamente isso! Quer experimentar?" },
    { speaker: 'you', text: "Yes! But wait, my phone is ____ the new update.", answer: "installing", accepted: ["downloading"], wrong: ["install", "insulting", "installed"], pt: "Quero! Mas espere, o meu celular está instalando a atualização nova." },
    { speaker: 'them', text: "Ha! Everybody here knows a lot about phones.", pt: "Ha! Todo mundo aqui entende muito de celular." },
    { speaker: 'you', text: "I know. Almost everybody in this city is ____.", answer: "tech-savvy", wrong: ["tech-heavy", "savvy-tech", "technical"], pt: "Eu sei. Quase todo mundo nesta cidade é craque em tecnologia." },
    { speaker: 'them', text: "And people from every country use their apps.", pt: "E gente de todos os países usa os aplicativos deles." },
    { speaker: 'you', text: "Yes. Millions of people ____ use apps made in this city.", answer: "worldwide", wrong: ["worldly", "wide", "worthwhile"], pt: "Sim. Milhões de pessoas no mundo todo usam aplicativos feitos nesta cidade." },
    { speaker: 'them', text: "Ha! OK, let’s go. My nephew is very busy.", pt: "Ha! Tá, vamos. O meu sobrinho está muito ocupado." },
    { speaker: 'you', text: "Of course. Hurry up! Time is ____.", answer: "money", wrong: ["many", "monkey", "honey"], pt: "Claro. Anda logo! Tempo é dinheiro." },
  ],
}

export const sanFranciscoBosses: Dialogue[] = [boss1, boss2, boss3]
