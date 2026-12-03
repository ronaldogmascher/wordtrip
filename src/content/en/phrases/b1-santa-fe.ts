import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Santa Fe (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const santaFePhrases: Sense[] = [
  p("Red or green?", "rɛd ɔːr ɡriːn", "red ɔː ɡriːn", {
    definition: "the question waiters in New Mexico ask about the color of the chile you want",
    definitionPt: "O garçom do Novo México quer saber a cor da pimenta no seu prato.",
    translationPt: "Pimenta vermelha ou verde?",
    example: { text: "The waiter smiles and asks: “Red or ____?”", answer: "green", wrong: ["grey", "greed", "greens"], pt: "O garçom sorri e pergunta: “Vermelha ou verde?”" },
    note: "Quem quer as duas responde “Christmas”, porque o prato fica vermelho e verde, como o Natal.",
    topics: ['food'],
  }),
  p("Fill it up, please", "fɪl ɪt ʌp pliːz", "fɪl ɪt ʌp pliːz", {
    definition: "what you ask at a gas station when you want a full tank",
    definitionPt: "No posto, você quer o tanque cheio.",
    translationPt: "Pode completar, por favor",
    example: { text: "Pump number four. Fill it ____, please.", answer: "up", wrong: ["on", "in", "full"], pt: "Bomba número quatro. Pode completar, por favor." },
    topics: ['transport', 'money'],
  }),
  p("Are we there yet?", "ɑːr wi ðer jet", "ɑː wi ðeə jet", {
    definition: "what kids ask again and again on a long trip",
    definitionPt: "Numa viagem longa, a criança no banco de trás quer saber se já chegou.",
    translationPt: "Já chegamos?",
    example: { text: "Mom, are we there ____?", answer: "yet", wrong: ["already", "still", "now"], pt: "Mãe, já chegamos?" },
    topics: ['transport', 'family'],
  }),
  p("Let’s hit the road", "lets hɪt ðə roʊd", "lets hɪt ðə rəʊd", {
    definition: "let’s start our trip now",
    definitionPt: "As malas estão no carro e você quer partir já.",
    translationPt: "Vamos pegar a estrada",
    example: { text: "The bags are in the car. Let’s hit the ____!", answer: "road", wrong: ["street", "way", "route"], pt: "As malas estão no carro. Vamos pegar a estrada!" },
    topics: ['transport'],
  }),
  p("It’s worth the drive", "ɪts wɝːθ ðə draɪv", "ɪts wɜːθ ðə draɪv", {
    definition: "the place is so good that the long trip there is a good idea",
    definitionPt: "O lugar é longe, mas é tão bonito que a viagem compensa.",
    translationPt: "Vale a viagem",
    example: { text: "The view from the mesa is amazing. It’s worth the ____.", answer: "drive", wrong: ["driver", "drove", "ride of"], pt: "A vista da chapada é incrível. Vale a viagem." },
    topics: ['transport', 'places'],
  }),
  p("How much is this one?", "haʊ mʌtʃ ɪz ðɪs wʌn", "haʊ mʌtʃ ɪz ðɪs wʌn", {
    definition: "a question to ask the price of a single thing among many",
    definitionPt: "Na barraca da feira, você aponta para um anel e quer saber o preço.",
    translationPt: "Quanto custa este aqui?",
    example: { text: "I love these rings. How much is this ____?", answer: "one", wrong: ["once", "won", "ones"], pt: "Adorei estes anéis. Quanto custa este aqui?" },
    topics: ['money', 'communication'],
  }),
  p("Can you do better?", "kæn ju du ˈbetɚ", "kæn ju du ˈbetə", {
    definition: "a polite way to ask for a lower price",
    definitionPt: "Você quer pechinchar com educação.",
    translationPt: "Faz um preço melhor?",
    example: { text: "Forty dollars? Hmm, can you do ____?", answer: "better", wrong: ["good", "best", "well"], pt: "Quarenta dólares? Hmm, faz um preço melhor?" },
    topics: ['money', 'communication'],
  }),
  p("It’s one of a kind", "ɪts wʌn əv ə kaɪnd", "ɪts wʌn əv ə kaɪnd", {
    definition: "there is nothing else exactly like it",
    definitionPt: "A artista fez a peça à mão e não existe outra igual.",
    translationPt: "É peça única",
    example: { text: "I made this pot by hand. It’s one of a ____.", answer: "kind", wrong: ["kinds", "kid", "king"], pt: "Fiz este pote à mão. É peça única." },
    topics: ['hobbies', 'descriptions'],
  }),
  p("My mouth is on fire!", "maɪ maʊθ ɪz ɑːn faɪɚ", "maɪ maʊθ ɪz ɒn faɪə", {
    definition: "what you say after eating something very hot and spicy",
    definitionPt: "Você comeu pimenta demais e a boca está ardendo.",
    translationPt: "Minha boca está pegando fogo!",
    example: { text: "Water, please! My mouth is on ____!", answer: "fire", wrong: ["fires", "fair", "flame of"], pt: "Água, por favor! Minha boca está pegando fogo!" },
    topics: ['food', 'feelings'],
  }),
  p("We’re running low on gas", "wɪr ˈrʌnɪŋ loʊ ɑːn ɡæs", "wɪə ˈrʌnɪŋ ləʊ ɒn ɡæs", {
    definition: "there is not much gas left in the tank",
    definitionPt: "O ponteiro do combustível está quase no fim.",
    translationPt: "Estamos ficando sem gasolina",
    example: { text: "Look at the light! We’re running ____ on gas.", answer: "low", wrong: ["slow", "lower", "down"], pt: "Olhe a luz! Estamos ficando sem gasolina." },
    topics: ['transport'],
  }),
]

const dlg1: Sense = dialogue("santa-fe-diner", "At the Route 66 diner", {
  cefr: 'B1',
  summaryPt: "Na lanchonete da Rota 66: pimenta vermelha ou verde, um café reforçado e o tanque para encher",
  topics: ['food', 'transport'],
  dialogue: {
    scene: "You stop at an old diner on Route 66 for breakfast. The waitress comes to your table.",
    scenePt: "Você para numa lanchonete antiga da Rota 66 para o café da manhã. A garçonete vem até a mesa.",
    partner: { name: "Peggy, a garçonete", icon: "👩🏼‍🍳" },
    turns: [
        { speaker: 'them', text: "Morning, hon! Welcome to the Route 66 Diner. Coffee?", pt: "Bom dia, querido! Bem-vindo à Route 66 Diner. Café?" },
        { speaker: 'you', text: "Yes, please. I love this place! We had pancakes at an old ____ on Route 66 yesterday, but this one is better.", answer: "diner", accepted: ["restaurant", "café"], wrong: ["dinner", "diners", "driver"], pt: "Sim, por favor. Adoro este lugar! Comemos panquecas numa lanchonete antiga na Rota 66 ontem, mas esta é melhor." },
        { speaker: 'them', text: "Thank you! What can I get you?", pt: "Obrigada! O que vai querer?" },
        { speaker: 'you', text: "Something big. Can I have a ____ breakfast of eggs, beans and green chile?", answer: "hearty", accepted: ["big"], wrong: ["heart", "hard", "healthy"], pt: "Algo grande. Pode ser um café da manhã reforçado de ovos, feijão e pimenta verde?" },
        { speaker: 'them', text: "Sure. And the chile on top... red or green?", pt: "Claro. E a pimenta por cima... vermelha ou verde?" },
        { speaker: 'you', text: "Hmm, I don’t know. Yesterday the red ____ was too hot for me.", answer: "chile", accepted: ["pepper"], wrong: ["chili of", "chilly", "child"], pt: "Hmm, não sei. Ontem a pimenta vermelha estava ardida demais para mim." },
        { speaker: 'them', text: "Today, yes! Try green. It’s milder.", pt: "Hoje, sim! Experimente a verde. É mais suave." },
        { speaker: 'you', text: "Green, please. And then we need gas. We must ____ before the desert: there are no gas stations for 100 miles.", answer: "refuel", accepted: ["fill up"], wrong: ["refill", "refuels", "fuel of"], pt: "Verde, por favor. E depois precisamos de gasolina. Precisamos abastecer antes do deserto: não há postos por 160 quilômetros." },
        { speaker: 'them', text: "There’s a station next door. Here’s your food!", pt: "Tem um posto aqui do lado. Aqui está a sua comida!" },
        { speaker: 'you', text: "Water, please! My mouth is on ____!", answer: "fire", wrong: ["fires", "fair", "flame of"], pt: "Água, por favor! Minha boca está pegando fogo!" },
        { speaker: 'them', text: "Ha! That’s the green chile, hon. Welcome to New Mexico!", pt: "Ha! É a pimenta verde, querido. Bem-vindo ao Novo México!" },
        { speaker: 'you', text: "Thank you, Peggy. The bags are in the car. After breakfast, let’s hit the ____!", answer: "road", wrong: ["street", "way", "route"], pt: "Obrigado, Peggy. As malas estão no carro. Depois do café, vamos pegar a estrada!" },
    ],
  },
})

const dlg2: Sense = dialogue("santa-fe-market", "On the plaza market", {
  cefr: 'B1',
  summaryPt: "Na feira da praça: joias de prata, cerâmica feita à mão e um pouco de pechincha",
  topics: ['money', 'hobbies'],
  dialogue: {
    scene: "On the plaza of Santa Fe, Native artists sell jewelry and pottery on blankets. You stop at one of them.",
    scenePt: "Na praça de Santa Fe, artistas nativos vendem joias e cerâmica sobre mantas. Você para numa delas.",
    partner: { name: "Joe, o artesão de prata", icon: "👨🏽‍🎨" },
    turns: [
        { speaker: 'them', text: "Good morning! All the pieces here are made by my family.", pt: "Bom dia! Todas as peças aqui são feitas pela minha família." },
        { speaker: 'you', text: "They are beautiful! I know the Native artists sell silver ____ on the plaza every day.", answer: "jewelry", accepted: ["jewellery"], wrong: ["jewel", "jewelries", "jury"], pt: "São lindas! Eu sei que os artistas nativos vendem joias de prata na praça todo dia." },
        { speaker: 'them', text: "Yes, every day for many years. Do you like turquoise?", pt: "Sim, todo dia há muitos anos. Você gosta de turquesa?" },
        { speaker: 'you', text: "I love these rings. How much is this ____?", answer: "one", wrong: ["once", "won", "ones"], pt: "Adorei estes anéis. Quanto custa este aqui?" },
        { speaker: 'them', text: "That one is forty dollars.", pt: "Esse é quarenta dólares." },
        { speaker: 'you', text: "Forty dollars? Hmm, can you do ____?", answer: "better", wrong: ["good", "best", "well"], pt: "Quarenta dólares? Hmm, faz um preço melhor?" },
        { speaker: 'them', text: "Thirty-five. I made it by hand, and it took two days.", pt: "Trinta e cinco. Fiz à mão, e levou dois dias." },
        { speaker: 'you', text: "OK, thirty-five. My mother says: don’t ____ too much: the artist made it by hand.", answer: "haggle", accepted: ["bargain"], wrong: ["haggles", "huggle", "higgle"], pt: "Tá bom, trinta e cinco. A minha mãe diz: não pechinche demais: o artista fez à mão." },
        { speaker: 'them', text: "Your mother is a wise woman! And look at this black pot.", pt: "A sua mãe é sábia! E olhe este pote preto." },
        { speaker: 'you', text: "Wow. The Pueblo women make beautiful black ____.", answer: "pottery", accepted: ["ceramics"], wrong: ["pot", "potter", "poetry"], pt: "Uau. As mulheres pueblo fazem uma cerâmica preta lindíssima." },
        { speaker: 'them', text: "My wife made it. There is no other pot like it.", pt: "A minha esposa fez. Não existe outro pote igual." },
        { speaker: 'you', text: "I can see that. It’s one of a ____!", answer: "kind", wrong: ["kinds", "kid", "king"], pt: "Dá para ver. É peça única!" },
    ],
  },
})

const dlg3: Sense = dialogue("santa-fe-breakdown", "The motorhome breaks down", {
  cefr: 'B1',
  summaryPt: "O motorhome quebra na estrada: o guincho, um caroneiro e o desvio até a cidade",
  topics: ['transport'],
  dialogue: {
    scene: "Your motorhome stops on an empty road near Santa Fe. A tow truck driver arrives.",
    scenePt: "O seu motorhome para numa estrada vazia perto de Santa Fe. Chega um motorista de guincho.",
    partner: { name: "Hank, o motorista do guincho", icon: "👨🏼‍🔧" },
    turns: [
        { speaker: 'them', text: "Howdy! You called for help? What happened?", pt: "E aí! Vocês chamaram ajuda? O que aconteceu?" },
        { speaker: 'you', text: "I don’t know. I ____ hard when a coyote ran across the road, and then the engine stopped.", answer: "braked", accepted: ["stopped"], wrong: ["break", "braking", "broke"], pt: "Não sei. Freei com força quando um coiote atravessou a estrada, e aí o motor parou." },
        { speaker: 'them', text: "Let me see. How old is this motorhome?", pt: "Deixa eu ver. Quantos anos tem este motorhome?" },
        { speaker: 'you', text: "It’s old. The ____ says we drove 600 miles today.", answer: "odometer", wrong: ["odometers", "speedometer", "meter of"], pt: "É velho. O hodômetro diz que dirigimos 960 quilômetros hoje." },
        { speaker: 'them', text: "Well, it needs a mechanic. I can take you to town.", pt: "Bom, precisa de um mecânico. Posso levar vocês até a cidade." },
        { speaker: 'you', text: "Thank you! So your truck ____ our motorhome to the nearest town?", answer: "tows", accepted: ["pulls"], wrong: ["towed of", "toes", "towing"], pt: "Obrigado! Então o seu caminhão guincha o nosso motorhome até a cidade mais próxima?" },
        { speaker: 'them', text: "Yes. Get in. The main road is closed today, though.", pt: "Sim. Entrem. Mas a estrada principal está fechada hoje." },
        { speaker: 'you', text: "Oh no. Last summer the road was closed, so we took a long ____ too.", answer: "detour", accepted: ["route"], wrong: ["detours", "tour", "deter"], pt: "Ah, não. No verão passado a estrada estava fechada, então pegamos um desvio longo também." },
        { speaker: 'them', text: "Yes, about twenty minutes more. Look, someone on the road.", pt: "Sim, uns vinte minutos a mais. Olhe, alguém na estrada." },
        { speaker: 'you', text: "Yes! There is a ____ with a sign that says “L.A.”", answer: "hitchhiker", accepted: ["traveler"], wrong: ["hitchhike", "hiker", "hitchhikers of"], pt: "Sim! Tem um caroneiro com uma placa escrita “L.A.”" },
        { speaker: 'them', text: "Ha! Everybody goes to L.A. We’re almost in town.", pt: "Ha! Todo mundo vai para L.A. Estamos quase na cidade." },
        { speaker: 'you', text: "Great. Thank you, Hank. I will ____ show you the way to the best diner in town!", answer: "gladly", accepted: ["happily"], wrong: ["glad", "gladness", "gladder"], pt: "Ótimo. Obrigado, Hank. Vou mostrar com prazer o caminho até a melhor lanchonete da cidade!" },
    ],
  },
})

export const santaFeDialogues: Sense[] = [dlg1, dlg2, dlg3]

const boss1: Dialogue = {
  scene: "In a dusty pickup on Route 66, an artist with paint on her hands stops next to your motorhome.",
  scenePt: "Numa picape empoeirada na Rota 66, uma artista com as mãos sujas de tinta para ao lado do seu motorhome.",
  partner: { name: "Dolores, a artista da estrada", icon: "👩🏽‍🎨" },
  turns: [
    { speaker: 'them', text: "Hello, traveler! I’m Dolores. I drive this road every week, from Chicago to the desert.", pt: "Olá, viajante! Sou a Dolores. Dirijo por esta estrada toda semana, de Chicago até o deserto." },
    { speaker: 'you', text: "Wow! Everybody in New Mexico seems to drive a ____.", answer: "pickup", accepted: ["truck"], wrong: ["pick up of", "pickups", "picnic"], pt: "Uau! Todo mundo no Novo México parece dirigir uma picape." },
    { speaker: 'them', text: "Ha! It’s the best car for the desert. Do you know the history of this road?", pt: "Ha! É o melhor carro para o deserto. Você conhece a história desta estrada?" },
    { speaker: 'you', text: "A little. In the 1960s, many young people ____ along Route 66.", answer: "hitchhiked", accepted: ["traveled"], wrong: ["hitchhike", "hitched hike", "hijacked"], pt: "Um pouco. Nos anos 1960, muitos jovens pediam carona pela Rota 66." },
    { speaker: 'them', text: "Yes, my brother too! Now the road is quieter.", pt: "Sim, o meu irmão também! Hoje a estrada é mais tranquila." },
    { speaker: 'you', text: "But Route 66 is full of ____ for the old days.", answer: "nostalgia", wrong: ["nostalgic", "nostalgias", "neuralgia"], pt: "Mas a Rota 66 é cheia de nostalgia dos velhos tempos." },
    { speaker: 'them', text: "True. Look at that old motel sign.", pt: "É verdade. Olhe aquela placa velha de motel." },
    { speaker: 'you', text: "I see it. The old motel has a ____ sign from the 1950s.", answer: "faded", accepted: ["old"], wrong: ["fade", "fading", "fated"], pt: "Estou vendo. O motel antigo tem uma placa desbotada dos anos 1950." },
    { speaker: 'them', text: "And the signs for the strange attractions! A snake museum, a giant cowboy...", pt: "E as placas das atrações estranhas! Um museu de cobras, um caubói gigante..." },
    { speaker: 'you', text: "Ha! Route 66 is famous for its strange ____ attractions.", answer: "roadside", wrong: ["road side of", "roadsides", "ride side"], pt: "Ha! A Rota 66 é famosa pelas atrações estranhas de beira de estrada." },
    { speaker: 'them', text: "Yesterday we saw one: a big sign for a snake farm.", pt: "Ontem vimos uma: uma placa enorme de uma fazenda de cobras." },
    { speaker: 'you', text: "Yes! We saw a funny ____ for a snake museum, too.", answer: "billboard", accepted: ["sign"], wrong: ["billboards", "bill board of", "keyboard"], pt: "Isso! A gente também viu um outdoor engraçado de um museu de cobras." },
    { speaker: 'them', text: "And how is your old motorhome on the mountains?", pt: "E como vai o seu motorhome velho nas montanhas?" },
    { speaker: 'you', text: "Slow, but OK. The old motorhome climbs ____ up the mountain.", answer: "steadily", accepted: ["slowly"], wrong: ["steady", "steadly", "stead"], pt: "Devagar, mas bem. O motorhome velho sobe a montanha sem parar, devagarinho." },
    { speaker: 'them', text: "Good. And don’t forget gas! The next town is far.", pt: "Ótimo. E não esqueça a gasolina! A próxima cidade é longe." },
    { speaker: 'you', text: "I know. Pump number four. Fill it ____, please!", answer: "up", wrong: ["on", "in", "full"], pt: "Eu sei. Bomba número quatro. Pode completar, por favor!" },
    { speaker: 'them', text: "Ha! You learn fast. You will remember this road.", pt: "Ha! Você aprende rápido. Você vai lembrar desta estrada." },
    { speaker: 'you', text: "Yes. You will ____ the memories of this road trip forever.", answer: "cherish", accepted: ["treasure"], wrong: ["cherry", "cherishes", "perish"], pt: "Sim. Você vai guardar com carinho as lembranças desta viagem para sempre." },
  ],
}

const boss2: Dialogue = {
  scene: "Dolores takes you to her studio, an adobe house full of paintings, pots and a big loom.",
  scenePt: "A Dolores leva você ao ateliê dela, uma casa de adobe cheia de quadros, potes e um tear grande.",
  partner: { name: "Dolores, a artista da estrada", icon: "👩🏽‍🎨" },
  turns: [
    { speaker: 'them', text: "Welcome to my house and studio! What do you think?", pt: "Bem-vindo à minha casa e ateliê! O que acha?" },
    { speaker: 'you', text: "It’s beautiful! Most houses in Santa Fe are made of ____, right?", answer: "adobe", accepted: ["mud"], wrong: ["adobes", "abode", "adobo"], pt: "É linda! A maioria das casas de Santa Fe é feita de adobe, né?" },
    { speaker: 'them', text: "Yes. Mud, straw and sun. And it’s cool inside, even in summer.", pt: "Sim. Barro, palha e sol. E é fresco por dentro, até no verão." },
    { speaker: 'you', text: "I know. ____ walls keep the house cool in summer.", answer: "Adobe", accepted: ["Mud"], wrong: ["Adobes", "Abode", "Adobo"], pt: "Eu sei. Paredes de adobe deixam a casa fresca no verão." },
    { speaker: 'them', text: "Come, look at my paintings of the desert.", pt: "Venha, veja os meus quadros do deserto." },
    { speaker: 'you', text: "They are amazing. The desert ____ changes color at sunset, and you paint every color.", answer: "landscape", accepted: ["scenery"], wrong: ["landscapes", "land scape of", "lands"], pt: "São incríveis. A paisagem do deserto muda de cor no pôr do sol, e você pinta todas as cores." },
    { speaker: 'them', text: "Thank you. First I draw it in pencil, then I paint.", pt: "Obrigada. Primeiro eu desenho a lápis, depois pinto." },
    { speaker: 'you', text: "Me too! I always ____ the landscape before I paint it.", answer: "sketch", accepted: ["draw"], wrong: ["sketches", "scratch", "sketched"], pt: "Eu também! Eu sempre esboço a paisagem antes de pintá-la." },
    { speaker: 'them', text: "And here is my pottery corner. This is clay from the river.", pt: "E aqui é o meu canto de cerâmica. Esta é argila do rio." },
    { speaker: 'you', text: "Nice. This bowl is made of red ____?", answer: "clay", accepted: ["mud"], wrong: ["clays", "play", "claw"], pt: "Que legal. Esta tigela é feita de argila vermelha?" },
    { speaker: 'them', text: "Yes. Do you want to try? Take some clay.", pt: "Sim. Quer tentar? Pegue um pouco de argila." },
    { speaker: 'you', text: "OK! Do I ____ the clay into a small bowl like this?", answer: "mold", accepted: ["mould", "shape"], wrong: ["molds", "mould of", "mild"], pt: "Tá! Eu moldo a argila em forma de tigelinha assim?" },
    { speaker: 'them', text: "Perfect. And then it goes into the hot oven.", pt: "Perfeito. E depois vai para o forno quente." },
    { speaker: 'you', text: "Wow, the ____ gets hotter than 1,000 degrees!", answer: "kiln", accepted: ["oven"], wrong: ["kill", "kilns", "kilt"], pt: "Uau, o forno de cerâmica passa dos mil graus!" },
    { speaker: 'them', text: "Yes. And this is my grandmother’s loom.", pt: "Sim. E este é o tear da minha avó." },
    { speaker: 'you', text: "My grandmother still weaves rugs on an old ____, too!", answer: "loom", wrong: ["looms", "room", "bloom"], pt: "A minha avó também ainda tece tapetes num tear antigo!" },
    { speaker: 'them', text: "Then you understand art. You have an artist’s eyes.", pt: "Então você entende de arte. Você tem olhos de artista." },
    { speaker: 'you', text: "Thank you! Santa Fe is a very ____ city, with more than 200 galleries.", answer: "artistic", accepted: ["creative"], wrong: ["artist", "art", "artistical"], pt: "Obrigado! Santa Fe é uma cidade muito artística, com mais de 200 galerias." },
  ],
}

const boss3: Dialogue = {
  scene: "On your last day, Dolores drives you to a mesa in the desert to watch the sunset.",
  scenePt: "No seu último dia, a Dolores leva você de carro a uma chapada no deserto para ver o pôr do sol.",
  partner: { name: "Dolores, a artista da estrada", icon: "👩🏽‍🎨" },
  turns: [
    { speaker: 'them', text: "This is my favorite place in the world. Look around you.", pt: "Este é o meu lugar favorito no mundo. Olhe em volta." },
    { speaker: 'you', text: "It’s incredible. The desert is so ____ that you see no houses for hours.", answer: "vast", accepted: ["huge", "big"], wrong: ["vastly", "waste", "vest"], pt: "É incrível. O deserto é tão imenso que você não vê casas por horas." },
    { speaker: 'them', text: "And no rain. Only a few centimeters a year.", pt: "E nada de chuva. Só alguns centímetros por ano." },
    { speaker: 'you', text: "I see. The land here is ____, but many plants still grow.", answer: "arid", accepted: ["dry"], wrong: ["acid", "arrid", "avid"], pt: "Entendi. A terra aqui é árida, mas muitas plantas crescem mesmo assim." },
    { speaker: 'them', text: "Look! Something is moving on the road.", pt: "Olhe! Tem algo se mexendo na estrada." },
    { speaker: 'you', text: "Ha! A ____ is rolling across the road, like in a cowboy movie!", answer: "tumbleweed", wrong: ["tumble", "tumbleweeds", "tumbler"], pt: "Ha! Uma tumbleweed está rolando pela estrada, como num filme de caubói!" },
    { speaker: 'them', text: "And be careful where you walk. Stay on the trail.", pt: "E cuidado onde pisa. Fique na trilha." },
    { speaker: 'you', text: "I know. Stay on the trail: there are ____ here.", answer: "rattlesnakes", accepted: ["snakes"], wrong: ["rattlesnake of", "rattles", "rattlesnaking"], pt: "Eu sei. Fique na trilha: tem cascavéis aqui." },
    { speaker: 'them', text: "Good. And at night, you can hear the wild dogs of the desert.", pt: "Isso. E à noite dá para ouvir os cães selvagens do deserto." },
    { speaker: 'you', text: "Yes! A ____ was howling near our camp last night.", answer: "coyote", accepted: ["wolf"], wrong: ["coyotes", "coyot", "coy"], pt: "Isso! Um coiote estava uivando perto do nosso acampamento ontem à noite." },
    { speaker: 'them', text: "A famous painter loved this desert too, you know.", pt: "Uma pintora famosa também amava este deserto, sabia?" },
    { speaker: 'you', text: "I know! Georgia O’Keeffe painted the ____ of New Mexico for forty years.", answer: "landscape", accepted: ["scenery"], wrong: ["landscapes", "land", "lanscape of"], pt: "Eu sei! Georgia O’Keeffe pintou a paisagem do Novo México por quarenta anos." },
    { speaker: 'them', text: "Her paintings are still perfect today.", pt: "Os quadros dela continuam perfeitos hoje." },
    { speaker: 'you', text: "Yes. Her paintings of the desert were ____.", answer: "timeless", accepted: ["classic"], wrong: ["timely", "timeles", "time less"], pt: "Sim. As pinturas dela do deserto eram atemporais." },
    { speaker: 'them', text: "The sun is going down. Are you happy you came?", pt: "O sol está se pondo. Você está feliz por ter vindo?" },
    { speaker: 'you', text: "Very! The view from the mesa is amazing. It’s worth the ____.", answer: "drive", wrong: ["driver", "drove", "ride of"], pt: "Muito! A vista da chapada é incrível. Vale a viagem." },
    { speaker: 'them', text: "Tomorrow you go to the Grand Canyon. Drive carefully!", pt: "Amanhã você vai para o Grand Canyon. Dirija com cuidado!" },
    { speaker: 'you', text: "I will, Dolores. Thank you for everything. The bags are in the car. Let’s hit the ____!", answer: "road", wrong: ["street", "way", "route"], pt: "Pode deixar, Dolores. Obrigado por tudo. As malas estão no carro. Vamos pegar a estrada!" },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const santaFeBosses: Dialogue[] = [boss1, boss2, boss3]
