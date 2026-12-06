import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Big Sur (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const bigSurPhrases: Sense[] = [
  p("In the middle of nowhere", "ɪn ðə ˈmɪdəl əv ˈnoʊwer", "ɪn ðə ˈmɪdəl əv ˈnəʊweə", {
    definition: "very far from towns and people",
    definitionPt: "Muito longe de cidades e de gente.",
    translationPt: "No meio do nada",
    example: { text: "Our campsite is in the middle of ____.", answer: "nowhere", wrong: ["anywhere", "somewhere", "everywhere"], pt: "O nosso camping fica no meio do nada." },
    topics: ['places'],
  }),
  p("I have no signal", "aɪ hæv noʊ ˈsɪɡnəl", "aɪ hæv nəʊ ˈsɪɡnəl", {
    definition: "my phone can’t connect here",
    definitionPt: "O celular não pega aqui.",
    translationPt: "Estou sem sinal",
    example: { text: "I can’t call my mom. I have no ____ here.", answer: "signal", wrong: ["single", "sign", "signals"], pt: "Não consigo ligar para a minha mãe. Estou sem sinal aqui." },
    topics: ['communication'],
  }),
  p("Off the grid", "ɔːf ðə ɡrɪd", "ɒf ðə ɡrɪd", {
    definition: "living without electricity, water or internet from the city",
    definitionPt: "Vivendo sem a luz, a água e a internet da cidade.",
    translationPt: "Fora da rede, desconectado",
    example: { text: "They live off the ____, with solar panels and no internet.", answer: "grid", wrong: ["greed", "grit", "grids"], pt: "Eles vivem desconectados, com painéis solares e sem internet." },
    topics: ['home', 'places'],
  }),
  p("Pull over", "pʊl ˈoʊvɚ", "pʊl ˈəʊvə", {
    definition: "stop the car at the side of the road",
    definitionPt: "Pare o carro no acostamento.",
    translationPt: "Encostar o carro",
    example: { text: "Can you ____ over? I want to take a photo.", answer: "pull", wrong: ["push", "pulled", "pool"], pt: "Você pode encostar? Quero tirar uma foto." },
    topics: ['transport'],
  }),
  p("Slow down!", "sloʊ daʊn", "sləʊ daʊn", {
    definition: "go less fast",
    definitionPt: "Vá mais devagar.",
    translationPt: "Mais devagar!",
    example: { text: "Please ____ down! The road is wet.", answer: "slow", wrong: ["slowly", "slower", "snow"], pt: "Por favor, mais devagar! A estrada está molhada." },
    topics: ['transport'],
  }),
  p("Watch out for falling rocks", "wɑːtʃ aʊt fɔːr ˈfɔːlɪŋ rɑːks", "wɒtʃ aʊt fə ˈfɔːlɪŋ rɒks", {
    definition: "be careful: stones may drop from the hill onto the road",
    definitionPt: "Cuidado: podem cair pedras do morro na estrada.",
    translationPt: "Cuidado com a queda de pedras",
    example: { text: "The sign says: watch out for falling ____.", answer: "rocks", wrong: ["rock", "rockets", "locks"], pt: "A placa diz: cuidado com a queda de pedras." },
    topics: ['transport', 'nature'],
  }),
  p("It takes my breath away", "ɪt teɪks maɪ breθ əˈweɪ", "ɪt teɪks maɪ breθ əˈweɪ", {
    definition: "it is so beautiful that you can’t speak",
    definitionPt: "É tão bonito que você fica sem palavras.",
    translationPt: "É de tirar o fôlego",
    example: { text: "This view takes my ____ away.", answer: "breath", wrong: ["breathe", "breadth", "bread"], pt: "Esta vista é de tirar o fôlego." },
    topics: ['feelings', 'nature'],
  }),
  p("Take it all in", "teɪk ɪt ɔːl ɪn", "teɪk ɪt ɔːl ɪn", {
    definition: "look slowly and enjoy everything around you",
    definitionPt: "Olhe com calma e aproveite tudo à sua volta.",
    translationPt: "Absorver tudo, curtir o momento",
    example: { text: "Don’t talk; just sit here and take it all ____.", answer: "in", wrong: ["on", "at", "out"], pt: "Não fale; só sente aqui e curta o momento." },
    topics: ['feelings'],
  }),
  p("Peace and quiet", "piːs ən ˈkwaɪət", "piːs ən ˈkwaɪət", {
    definition: "a calm time or place with no noise",
    definitionPt: "Um momento ou lugar calmo, sem barulho.",
    translationPt: "Paz e sossego",
    example: { text: "I came to Big Sur for some peace and ____.", answer: "quiet", wrong: ["quite", "quit", "quietly"], pt: "Vim a Big Sur atrás de paz e sossego." },
    topics: ['feelings', 'places'],
  }),
  p("Make a wish", "meɪk ə wɪʃ", "meɪk ə wɪʃ", {
    definition: "ask in silence for something you want, hoping it comes true",
    definitionPt: "Peça em silêncio algo que você quer, torcendo para acontecer.",
    translationPt: "Faça um pedido",
    example: { text: "Look, a shooting star! Make a ____!", answer: "wish", wrong: ["wash", "wishes", "which"], pt: "Olha, uma estrela cadente! Faça um pedido!" },
    topics: ['feelings', 'nature'],
  }),
]

const dlg1: Sense = dialogue("big-sur-general-store", "No signal at the store", {
  cefr: 'B1',
  summaryPt: "Na vendinha da estrada: sem sinal, sem posto e um camping lotado",
  topics: ['communication', 'places'],
  dialogue: {
    scene: "You stop at the only little store on the road for many miles.",
    scenePt: "Você para na única vendinha da estrada em muitos quilômetros.",
    partner: { name: "Rose, the store owner", icon: "🏪" },
    turns: [
        { speaker: 'them', text: "Hi there! Can I help you?", pt: "Olá! Posso ajudar?" },
        { speaker: 'you', text: "Yes, please. Is there Wi-Fi? There is no cell phone ____ in most of Big Sur.", answer: "reception", accepted: ["signal"], wrong: ["receipt", "recession", "receptions"], pt: "Sim, por favor. Tem Wi-Fi? Não tem sinal de celular na maior parte de Big Sur." },
        { speaker: 'them', text: "Sorry, no Wi-Fi. That’s Big Sur, honey.", pt: "Desculpe, nada de Wi-Fi. Isso é Big Sur, querido." },
        { speaker: 'you', text: "Oh no. I can’t call my mom. I have no ____ here.", answer: "signal", wrong: ["single", "sign", "signals"], pt: "Ah, não. Não consigo ligar para a minha mãe. Estou sem sinal aqui." },
        { speaker: 'them', text: "Relax! Most people come here to forget their phones.", pt: "Relaxe! A maioria vem aqui para esquecer o celular." },
        { speaker: 'you', text: "I know. People come to Big Sur to ____ from the world.", answer: "unplug", accepted: ["disconnect"], wrong: ["unpack", "unplugged", "plug"], pt: "Eu sei. As pessoas vêm a Big Sur para se desligar do mundo." },
        { speaker: 'them', text: "Exactly. Where are you staying tonight?", pt: "Exatamente. Onde vocês vão dormir hoje?" },
        { speaker: 'you', text: "We wanted the river campsite, but this campsite is full; we must look ____.", answer: "elsewhere", wrong: ["everywhere", "otherwise", "nowhere"], pt: "Queríamos o camping do rio, mas este camping está lotado; temos que procurar em outro lugar." },
        { speaker: 'them', text: "Try the one up the hill. Do you need gas? There’s no gas station here.", pt: "Tentem o do alto do morro. Precisam de gasolina? Aqui não tem posto." },
        { speaker: 'you', text: "No, thanks. Yesterday we drove a few miles ____ to find a gas station.", answer: "inland", wrong: ["island", "inlet", "indoors"], pt: "Não, obrigado. Ontem dirigimos alguns quilômetros para o interior para achar um posto." },
        { speaker: 'them', text: "Smart! Anything else?", pt: "Espertos! Mais alguma coisa?" },
        { speaker: 'you', text: "Do you have wood for tonight? The campsite sells ____ for eight dollars a bag.", answer: "firewood", accepted: ["wood"], wrong: ["fireworks", "firework", "fireplace"], pt: "Tem lenha para hoje à noite? O camping vende lenha a oito dólares o saco." },
    ],
  },
})

const dlg2: Sense = dialogue("big-sur-campsite", "At the campsite", {
  cefr: 'B1',
  summaryPt: "No camping com o guarda-florestal: lampião, bolotas no teto e a trilha do riacho",
  topics: ['nature', 'hobbies'],
  dialogue: {
    scene: "You arrive at a campsite in the forest, and a park ranger comes to say hello.",
    scenePt: "Você chega a um camping na floresta, e um guarda-florestal vem dar oi.",
    partner: { name: "Joe, the park ranger", icon: "🌲" },
    turns: [
        { speaker: 'them', text: "Welcome! You’re in spot 12, by the river.", pt: "Bem-vindos! Vocês estão no lugar 12, perto do rio." },
        { speaker: 'you', text: "Great! Our ____ is right next to the river!", answer: "campsite", wrong: ["campsites", "camper", "campus"], pt: "Ótimo! A nossa área de camping fica bem do lado do rio!" },
        { speaker: 'them', text: "Yes. Two rules: keep your food in the box, and no fire after ten.", pt: "Sim. Duas regras: guardem a comida na caixa, e nada de fogo depois das dez." },
        { speaker: 'you', text: "OK. At night, we hang a ____ on the tree. Is that OK?", answer: "lantern", wrong: ["lanterns", "lectern", "latter"], pt: "Tá. À noite, a gente pendura um lampião na árvore. Pode?" },
        { speaker: 'them', text: "Sure. And at night you’ll hear noises from the big oak trees.", pt: "Pode. E à noite vocês vão ouvir barulhos dos carvalhos grandes." },
        { speaker: 'you', text: "Ha! Yes, an ____ fell on the roof of the motorhome. Bang!", answer: "acorn", wrong: ["acorns", "apron", "unicorn"], pt: "Ha! Sim, uma bolota caiu no teto do motorhome. Pá!" },
        { speaker: 'them', text: "Ha! That happens a lot. Are you going hiking tomorrow?", pt: "Ha! Isso acontece muito. Vão fazer trilha amanhã?" },
        { speaker: 'you', text: "Yes! The trail follows the ____ all the way to the waterfall, right?", answer: "creek", accepted: ["stream"], wrong: ["creak", "crack", "creeks"], pt: "Vamos! A trilha segue o riacho até a cachoeira, né?" },
        { speaker: 'them', text: "Right. It’s beautiful, but be careful near the water.", pt: "Isso. É lindo, mas cuidado perto da água." },
        { speaker: 'you', text: "I know. Be careful: the ____ rocks are slippery.", answer: "mossy", wrong: ["moss", "messy", "bossy"], pt: "Eu sei. Cuidado: as pedras com musgo escorregam." },
        { speaker: 'them', text: "Exactly. And the trail goes far into the hills.", pt: "Exatamente. E a trilha vai longe morro adentro." },
        { speaker: 'you', text: "Behind the coast, there is a huge ____ with no roads, right?", answer: "wilderness", wrong: ["wildness", "wildlife", "willingness"], pt: "Atrás da costa, tem uma região selvagem enorme, sem estradas, né?" },
    ],
  },
})

const dlg3: Sense = dialogue("big-sur-secret-beach", "The secret beach", {
  cefr: 'B1',
  summaryPt: "Numa praia escondida: uma cachoeira na areia, ondas e o pôr do sol",
  topics: ['nature', 'feelings'],
  dialogue: {
    scene: "At the end of a long trail, you find a small beach. A photographer is there with her camera.",
    scenePt: "No fim de uma trilha comprida, você acha uma prainha. Uma fotógrafa está lá com a câmera.",
    partner: { name: "Ana, a photographer", icon: "📷" },
    turns: [
        { speaker: 'them', text: "Hi! Wow, how did you find this place? Nobody knows it.", pt: "Oi! Nossa, como vocês acharam este lugar? Ninguém conhece." },
        { speaker: 'you', text: "We found a ____ beach at the end of a long trail!", answer: "secluded", accepted: ["isolated", "hidden"], wrong: ["secured", "excluded", "concluded"], pt: "Achamos uma praia escondida no fim de uma trilha comprida!" },
        { speaker: 'them', text: "It’s my favorite. Look at that waterfall!", pt: "É a minha favorita. Olhem aquela cachoeira!" },
        { speaker: 'you', text: "Amazing! The waterfall ____ from the cliff onto the beach.", answer: "tumbles", accepted: ["falls"], wrong: ["tumble", "trembles", "tunnels"], pt: "Incrível! A cachoeira despenca do penhasco direto na praia." },
        { speaker: 'them', text: "And close your eyes. Listen to the ocean.", pt: "E fechem os olhos. Escutem o mar." },
        { speaker: 'you', text: "Mmm. The sound of the waves is very ____.", answer: "soothing", accepted: ["relaxing", "calming"], wrong: ["soothe", "smoothing", "seething"], pt: "Hum. O barulho das ondas é muito relaxante." },
        { speaker: 'them', text: "I come here every week to take photos. No people, no trash.", pt: "Venho aqui toda semana tirar fotos. Sem gente, sem lixo." },
        { speaker: 'you', text: "Yes. Much of this coast is still wild and ____.", answer: "untouched", wrong: ["touched", "untouchable", "unattached"], pt: "Pois é. Boa parte desta costa ainda é selvagem e intocada." },
        { speaker: 'them', text: "Now look at the rocks near the old bridge over there.", pt: "Agora olhem as pedras perto da ponte velha ali." },
        { speaker: 'you', text: "Wow! The waves ____ against the rocks below the bridge.", answer: "crash", wrong: ["crush", "crashes", "cash"], pt: "Uau! As ondas arrebentam nas pedras debaixo da ponte." },
        { speaker: 'them', text: "Beautiful, no? Do you want to stay and watch the sunset?", pt: "Lindo, né? Querem ficar para ver o pôr do sol?" },
        { speaker: 'you', text: "Yes! Don’t talk; just sit here and take it all ____.", answer: "in", wrong: ["on", "at", "out"], pt: "Queremos! Não fale; só sente aqui e curta o momento." },
    ],
  },
})

export const bigSurDialogues: Sense[] = [dlg1, dlg2, dlg3]

const walt = { name: "Walt, o poeta eremita", icon: "📜" }

const boss1: Dialogue = {
  scene: "Walt’s old truck broke down on Highway 1, and you give him a ride in the motorhome.",
  scenePt: "A caminhonete velha do Walt quebrou na Highway 1, e você dá carona a ele no motorhome.",
  partner: walt,
  turns: [
    { speaker: 'them', text: "Thanks for the ride, friend. So, do you like this road?", pt: "Obrigado pela carona, amigo. E então, gosta desta estrada?" },
    { speaker: 'you', text: "I love it, but the road is narrow and ____, so I drive slowly.", answer: "winding", wrong: ["wind", "windy", "wounding"], pt: "Adoro, mas a estrada é estreita e cheia de curvas, então dirijo devagar." },
    { speaker: 'them', text: "Good. Highway 1 isn’t a race track.", pt: "Muito bem. A Highway 1 não é pista de corrida." },
    { speaker: 'you', text: "Right! Highway 1 has a ____ every few hundred meters.", answer: "curve", accepted: ["bend"], wrong: ["curb", "carve", "curves"], pt: "Isso! A Highway 1 tem uma curva a cada poucas centenas de metros." },
    { speaker: 'them', text: "Careful! A deer!", pt: "Cuidado! Um cervo!" },
    { speaker: 'you', text: "Phew! I ____ to avoid a deer on the road!", answer: "swerved", wrong: ["swerve", "served", "swore"], pt: "Ufa! Dei uma guinada para não atropelar um cervo na estrada!" },
    { speaker: 'them', text: "Good reflexes. But the road is still wet from the rain.", pt: "Bons reflexos. Mas a estrada ainda está molhada da chuva." },
    { speaker: 'you', text: "Yes, I felt it. The motorhome ____ a little on the wet curve.", answer: "skidded", wrong: ["skid", "skied", "kidded"], pt: "Sim, eu senti. O motorhome derrapou um pouco na curva molhada." },
    { speaker: 'them', text: "And look on your right. It’s a long way down!", pt: "E olhe à direita. A queda é grande!" },
    { speaker: 'you', text: "Wow. Only a small ____ separates the road from the cliff.", answer: "guardrail", wrong: ["guard", "railroad", "guardian"], pt: "Nossa. Só um guard-rail pequeno separa a estrada do penhasco." },
    { speaker: 'them', text: "That’s Big Sur. The mountains go straight into the sea.", pt: "Isso é Big Sur. As montanhas entram direto no mar." },
    { speaker: 'you', text: "Yes. Here, the cliffs ____ straight down into the ocean.", answer: "plummet", accepted: ["drop"], wrong: ["plumber", "plummets", "summit"], pt: "Sim. Aqui, os penhascos despencam direto no mar." },
    { speaker: 'them', text: "And see those rocks on the road? Sometimes the whole hill comes down.", pt: "E está vendo aquelas pedras na estrada? Às vezes o morro inteiro desce." },
    { speaker: 'you', text: "I know. A ____ closed the road for months after the heavy rain.", answer: "landslide", wrong: ["landslides", "landscape", "lands"], pt: "Eu sei. Um deslizamento fechou a estrada por meses depois da chuva forte." },
    { speaker: 'them', text: "And what does that yellow sign say?", pt: "E o que diz aquela placa amarela?" },
    { speaker: 'you', text: "The sign says: watch out for falling ____.", answer: "rocks", wrong: ["rock", "rockets", "locks"], pt: "A placa diz: cuidado com a queda de pedras." },
    { speaker: 'them', text: "Good. Now, see that high place on the left? The view is famous.", pt: "Ótimo. Agora, está vendo aquele lugar alto à esquerda? A vista é famosa." },
    { speaker: 'you', text: "Kids, I’m going to ____ over here so we can take a photo.", answer: "pull", wrong: ["push", "pulled", "pool"], pt: "Crianças, vou encostar aqui para a gente tirar uma foto." },
    { speaker: 'them', text: "(Outside) Beautiful, no? Sometimes you can see whales from here.", pt: "(Lá fora) Lindo, né? Às vezes dá para ver baleias daqui." },
    { speaker: 'you', text: "Yes! From this ____, you can see whales in winter.", answer: "lookout", accepted: ["viewpoint"], wrong: ["lockout", "outlook", "lookouts"], pt: "Sim! Deste mirante, dá para ver baleias no inverno." },
    { speaker: 'them', text: "Ha! You know a lot. Now, let’s go to my cabin. Which way?", pt: "Ha! Você sabe muito. Agora, vamos para a minha cabana. Para que lado?" },
    { speaker: 'you', text: "North! We are driving ____ along the coast to San Francisco, so your cabin is on the way.", answer: "northward", accepted: ["north"], wrong: ["northern", "westward", "forward"], pt: "Norte! Estamos dirigindo rumo ao norte pela costa até San Francisco, então a sua cabana fica no caminho." },
  ],
}

const boss2: Dialogue = {
  scene: "Walt takes you for a walk in the redwood forest near his cabin.",
  scenePt: "O Walt leva você para caminhar na floresta de sequoias perto da cabana dele.",
  partner: walt,
  turns: [
    { speaker: 'them', text: "Welcome to my forest. Now, look up!", pt: "Bem-vindo à minha floresta. Agora, olhe para cima!" },
    { speaker: 'you', text: "Wow! Look up! The ____ are touching the clouds!", answer: "redwoods", wrong: ["redwood", "rosewood", "woods"], pt: "Uau! Olhe para cima! As sequoias estão tocando as nuvens!" },
    { speaker: 'them', text: "Some of these trees are older than any city in America.", pt: "Algumas destas árvores são mais velhas que qualquer cidade da América." },
    { speaker: 'you', text: "I read that some ____ are more than 1,000 years old.", answer: "redwoods", wrong: ["redwood", "rosewood", "woods"], pt: "Eu li que algumas sequoias têm mais de mil anos." },
    { speaker: 'them', text: "Right. Come, let’s hug this one together.", pt: "Isso. Venha, vamos abraçar esta juntos." },
    { speaker: 'you', text: "Ha! This tree has a ____ so wide that six people can’t hug it!", answer: "trunk", wrong: ["truck", "trunks", "drunk"], pt: "Ha! Esta árvore tem um tronco tão largo que seis pessoas não conseguem abraçar!" },
    { speaker: 'them', text: "Ha! Now, quiet. This forest is like a church.", pt: "Ha! Agora, silêncio. Esta floresta é como uma igreja." },
    { speaker: 'you', text: "I know. In the old forest, people ____ like in a church.", answer: "whisper", wrong: ["whispers", "whistle", "wisher"], pt: "Eu sei. Na floresta antiga, as pessoas cochicham como numa igreja." },
    { speaker: 'them', text: "Listen. What do you hear?", pt: "Escute. O que você ouve?" },
    { speaker: 'you', text: "Nothing! The forest is so ____ that you can hear every bird.", answer: "tranquil", accepted: ["quiet", "peaceful", "calm"], wrong: ["tranquility", "tranquilizer", "tropical"], pt: "Nada! A floresta é tão tranquila que dá para ouvir cada passarinho." },
    { speaker: 'them', text: "Now look down. Everything is so green.", pt: "Agora olhe para baixo. Tudo é tão verde." },
    { speaker: 'you', text: "Yes! Big ____ grow under the redwoods.", answer: "ferns", wrong: ["fern", "farms", "firms"], pt: "Sim! Samambaias grandes crescem debaixo das sequoias." },
    { speaker: 'them', text: "And what is that soft green carpet on the stones?", pt: "E o que é aquele tapete verde e macio nas pedras?" },
    { speaker: 'you', text: "It’s moss! Soft green ____ covers the rocks near the creek.", answer: "moss", wrong: ["mass", "mossy", "moose"], pt: "É musgo! Um musgo verde e macio cobre as pedras perto do riacho." },
    { speaker: 'them', text: "Yes. The sun almost never gets in here.", pt: "Isso. O sol quase nunca entra aqui." },
    { speaker: 'you', text: "That’s why the forest is cool and ____ even in summer.", answer: "damp", accepted: ["wet"], wrong: ["dump", "dam", "dampen"], pt: "Por isso a floresta é fresca e úmida mesmo no verão." },
    { speaker: 'them', text: "Shh! Look up again. What’s that big bird?", pt: "Psiu! Olhe para cima de novo. Que pássaro grande é aquele?" },
    { speaker: 'you', text: "Look! An eagle is flying ____.", answer: "overhead", wrong: ["overheard", "ahead", "overheat"], pt: "Olha! Uma águia está voando bem acima da gente." },
    { speaker: 'them', text: "Beautiful. You know, I live here alone. Many people think that is strange.", pt: "Lindo. Sabe, eu moro aqui sozinho. Muita gente acha isso estranho." },
    { speaker: 'you', text: "It isn’t strange. Writers come here for ____ and inspiration.", answer: "solitude", wrong: ["solution", "altitude", "solidarity"], pt: "Não é estranho. Os escritores vêm aqui atrás de solidão e inspiração." },
  ],
}

const boss3: Dialogue = {
  scene: "At night, you visit Walt’s little cabin in the hills. There is no electricity, only a fire.",
  scenePt: "À noite, você visita a cabaninha do Walt nos morros. Não tem luz elétrica, só uma fogueira.",
  partner: walt,
  turns: [
    { speaker: 'them', text: "This is my home. No electricity, no phone. Just me and my poems.", pt: "Esta é a minha casa. Sem luz, sem telefone. Só eu e os meus poemas." },
    { speaker: 'you', text: "Ha! An old ____ lives alone in a cabin in the hills: that’s you!", answer: "hermit", wrong: ["helmet", "hermits", "permit"], pt: "Ha! Um velho eremita mora sozinho numa cabana nos morros: é você!" },
    { speaker: 'them', text: "Ha! Yes. But I’m not the first. Many artists came before me.", pt: "Ha! Sim. Mas não sou o primeiro. Muitos artistas vieram antes de mim." },
    { speaker: 'you', text: "I know. Many writers and ____ lived in Big Sur to find silence.", answer: "poets", wrong: ["poet", "poems", "pets"], pt: "Eu sei. Muitos escritores e poetas moraram em Big Sur em busca de silêncio." },
    { speaker: 'them', text: "Look, this is my new poem. I write everything by hand.", pt: "Olhe, este é o meu poema novo. Escrevo tudo à mão." },
    { speaker: 'you', text: "Me too! I always carry a ____ to write about the trip.", answer: "notebook", wrong: ["notebooks", "textbook", "laptop"], pt: "Eu também! Eu sempre levo um caderno para escrever sobre a viagem." },
    { speaker: 'them', text: "Show me! ... Hmm. Your handwriting is terrible!", pt: "Mostre! ... Hum. A sua letra é horrível!" },
    { speaker: 'you', text: "Ha! Sorry! Look at my wife: she is ____ notes in her diary by the fire. Her writing is better!", answer: "scribbling", wrong: ["scribble", "scrubbing", "scrambling"], pt: "Ha! Desculpe! Olhe a minha esposa: ela está rabiscando anotações no diário perto da fogueira. A letra dela é melhor!" },
    { speaker: 'them', text: "Ha! So, how do you feel here, without your phone?", pt: "Ha! E então, como você se sente aqui, sem o celular?" },
    { speaker: 'you', text: "Great! A week in nature helps me ____ my batteries.", answer: "recharge", wrong: ["recharged", "discharge", "research"], pt: "Ótimo! Uma semana na natureza me ajuda a recarregar as baterias." },
    { speaker: 'them', text: "Good. Now close your eyes. Breathe in...", pt: "Ótimo. Agora feche os olhos. Respire fundo..." },
    { speaker: 'you', text: "OK. Breathe in slowly, and ____ through your mouth.", answer: "exhale", wrong: ["exhaust", "inhale", "exhaled"], pt: "Tá. Respire fundo devagar e solte o ar pela boca." },
    { speaker: 'them', text: "Yes. Feel it? Now, it’s dark. Let’s go outside.", pt: "Isso. Sentiu? Agora está escuro. Vamos lá para fora." },
    { speaker: 'you', text: "Wow! With no city lights, Big Sur is perfect to ____.", answer: "stargaze", wrong: ["stargazer", "stagger", "starve"], pt: "Uau! Sem as luzes da cidade, Big Sur é perfeito para observar as estrelas." },
    { speaker: 'them', text: "There! Did you see that?", pt: "Ali! Você viu aquilo?" },
    { speaker: 'you', text: "Look, a shooting star! Make a ____!", answer: "wish", wrong: ["wash", "wishes", "which"], pt: "Olha, uma estrela cadente! Faça um pedido!" },
    { speaker: 'them', text: "Ha! It’s late. You don’t want to leave, do you?", pt: "Ha! Está tarde. Você não quer ir embora, né?" },
    { speaker: 'you', text: "No! Yesterday we ____ at the lookout until the sun went down. Tonight, we stay here!", answer: "lingered", accepted: ["stayed"], wrong: ["linger", "longed", "lingerie"], pt: "Não! Ontem ficamos no mirante até o sol se pôr. Hoje, ficamos aqui!" },
    { speaker: 'them', text: "Then stay. Tomorrow you go back to the noisy world.", pt: "Então fique. Amanhã você volta para o mundo barulhento." },
    { speaker: 'you', text: "I know. I came to Big Sur for some peace and ____, and I found it.", answer: "quiet", wrong: ["quite", "quit", "quietly"], pt: "Eu sei. Vim a Big Sur atrás de paz e sossego, e encontrei." },
  ],
}

export const bigSurBosses: Dialogue[] = [boss1, boss2, boss3]
