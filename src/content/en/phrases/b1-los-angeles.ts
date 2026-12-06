import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Los Angeles (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const losAngelesPhrases: Sense[] = [
  p("Lights, camera, action!", "laɪts ˈkæmərə ˈækʃən", "laɪts ˈkæmərə ˈækʃən", {
    definition: "what the director says when the filming starts",
    definitionPt: "O que o diretor diz quando a filmagem começa.",
    translationPt: "Luz, câmera, ação!",
    example: { text: "OK, everybody ready? Lights, camera, ____!", answer: "action", wrong: ["active", "acting", "actor"], pt: "Tudo pronto, pessoal? Luz, câmera, ação!" },
    topics: ['hobbies', 'work'],
  }),
  p("That’s a wrap!", "ðæts ə ræp", "ðæts ə ræp", {
    definition: "we have finished filming",
    definitionPt: "A filmagem terminou.",
    translationPt: "Acabou a filmagem!",
    example: { text: "We finished the last scene. That’s a ____!", answer: "wrap", wrong: ["rap", "trap", "wrapped"], pt: "Terminamos a última cena. Acabou a filmagem!" },
    topics: ['work', 'hobbies'],
  }),
  p("Spoiler alert!", "ˈspɔɪlɚ əˈlɝːt", "ˈspɔɪlə əˈlɜːt", {
    definition: "careful: I’m going to tell you what happens in the story",
    definitionPt: "Cuidado: vou contar o que acontece na história.",
    translationPt: "Alerta de spoiler!",
    example: { text: "Don’t read this if you haven’t seen the film. Spoiler ____!", answer: "alert", wrong: ["alarm", "alerted", "allergy"], pt: "Não leia se ainda não viu o filme. Alerta de spoiler!" },
    topics: ['communication', 'hobbies'],
  }),
  p("The show must go on", "ðə ʃoʊ mʌst ɡoʊ ɑːn", "ðə ʃəʊ mʌst ɡəʊ ɒn", {
    definition: "we continue, even when there are problems",
    definitionPt: "A gente continua, mesmo quando tem problema.",
    translationPt: "O show tem que continuar",
    example: { text: "The singer was sick, but the show must go ____.", answer: "on", wrong: ["in", "at", "off"], pt: "A cantora estava doente, mas o show tem que continuar." },
    topics: ['communication', 'work'],
  }),
  p("Dream big", "driːm bɪɡ", "driːm bɪɡ", {
    definition: "have very large hopes for your future",
    definitionPt: "Tenha sonhos grandes para o seu futuro.",
    translationPt: "Sonhe alto",
    example: { text: "You can do anything. Dream ____!", answer: "big", wrong: ["bag", "beg", "bigger"], pt: "Você pode fazer qualquer coisa. Sonhe alto!" },
    topics: ['feelings'],
  }),
  p("Can I get your autograph?", "kæn aɪ ɡet jʊr ˈɔːtəɡræf", "kæn aɪ ɡet jɔːr ˈɔːtəɡrɑːf", {
    definition: "please write your name for me (said to a famous person)",
    definitionPt: "Pedido para uma pessoa famosa escrever o nome dela para você.",
    translationPt: "Pode me dar um autógrafo?",
    example: { text: "I love your movies! Can I get your ____?", answer: "autograph", wrong: ["autographs", "photograph", "paragraph"], pt: "Adoro os seus filmes! Pode me dar um autógrafo?" },
    topics: ['communication', 'people'],
  }),
  p("Bumper-to-bumper traffic", "ˌbʌmpɚ tə ˈbʌmpɚ ˈtræfɪk", "ˌbʌmpə tə ˈbʌmpə ˈtræfɪk", {
    definition: "so many cars that they almost touch and can’t move",
    definitionPt: "Tantos carros que quase encostam um no outro e não andam.",
    translationPt: "Trânsito parado, para-choque com para-choque",
    example: { text: "We were stuck in bumper-to-bumper ____ for an hour.", answer: "traffic", wrong: ["tragic", "trailer", "traffics"], pt: "Ficamos presos no trânsito parado por uma hora." },
    topics: ['transport'],
  }),
  p("Fingers crossed", "ˈfɪŋɡɚz krɔːst", "ˈfɪŋɡəz krɒst", {
    definition: "I hope it happens",
    definitionPt: "Torcendo para dar certo.",
    translationPt: "Tomara!, Dedos cruzados",
    example: { text: "My audition is tomorrow. Fingers ____!", answer: "crossed", wrong: ["cross", "crosses", "closed"], pt: "O meu teste é amanhã. Tomara!" },
    topics: ['feelings', 'communication'],
  }),
  p("I can’t believe my eyes", "aɪ kænt bɪˈliːv maɪ aɪz", "aɪ kɑːnt bɪˈliːv maɪ aɪz", {
    definition: "what I see is so surprising that it doesn’t seem real",
    definitionPt: "O que você está vendo é tão surpreendente que nem parece real.",
    translationPt: "Não acredito no que estou vendo",
    example: { text: "Is that a real movie star? I can’t believe my ____!", answer: "eyes", wrong: ["eye", "ears", "ice"], pt: "Aquilo é uma estrela de cinema de verdade? Não acredito no que estou vendo!" },
    topics: ['feelings'],
  }),
  p("Rush hour", "rʌʃ aʊɚ", "rʌʃ aʊə", {
    definition: "the time of day when everyone goes to work or home and the roads are full",
    definitionPt: "A hora do dia em que todo mundo vai para o trabalho ou volta para casa e as ruas lotam.",
    translationPt: "Hora do rush",
    example: { text: "Don’t drive at five o’clock; it’s rush ____.", answer: "hour", wrong: ["our", "hours", "hall"], pt: "Não dirija às cinco horas; é hora do rush." },
    topics: ['transport', 'time'],
  }),
]

const dlg1: Sense = dialogue("los-angeles-studio-tour", "The studio tour", {
  cefr: 'B1',
  summaryPt: "No passeio pelo estúdio: roteiro, cenas de risco, edição e dublagem",
  topics: ['hobbies', 'work'],
  dialogue: {
    scene: "You take a tour of a big film studio in Hollywood.",
    scenePt: "Você faz um passeio por um grande estúdio de cinema em Hollywood.",
    partner: { name: "Mia, the tour guide", icon: "🎥" },
    turns: [
        { speaker: 'them', text: "Welcome to the studio! Look, there are actors at that table.", pt: "Bem-vindos ao estúdio! Olhem, tem atores naquela mesa." },
        { speaker: 'you', text: "Wow! The actors are reading the ____ together.", answer: "script", wrong: ["scripts", "scrap", "receipt"], pt: "Uau! Os atores estão lendo o roteiro juntos." },
        { speaker: 'them', text: "Yes, they’re practicing. Behind them, you can see a fake beach.", pt: "Sim, estão ensaiando. Atrás deles, dá para ver uma praia de mentira." },
        { speaker: 'you', text: "Cool! So here they will shoot the beach ____ tomorrow morning?", answer: "scene", wrong: ["seen", "scenes", "scenery"], pt: "Legal! Então aqui vão gravar a cena da praia amanhã de manhã?" },
        { speaker: 'them', text: "Exactly. Now, see that man in black jumping from the roof?", pt: "Exatamente. Agora, estão vendo aquele homem de preto pulando do telhado?" },
        { speaker: 'you', text: "Is he the star? Oh, I see. A special actor does the dangerous ____ for the star.", answer: "stunts", wrong: ["stunt", "stints", "stumps"], pt: "Ele é a estrela? Ah, entendi. Um dublê faz as cenas de risco no lugar da estrela." },
        { speaker: 'them', text: "Right. And in that building, they cut the film and fix the mistakes.", pt: "Isso. E naquele prédio, eles cortam o filme e consertam os erros." },
        { speaker: 'you', text: "So they are ____ the movie now? When does it come out?", answer: "editing", wrong: ["edit", "edited", "exiting"], pt: "Então estão editando o filme agora? Quando ele estreia?" },
        { speaker: 'them', text: "In May. And next door, people put voices in other languages on the films.", pt: "Em maio. E aqui do lado, o pessoal põe vozes em outras línguas nos filmes." },
        { speaker: 'you', text: "Oh! In Brazil, they ____ a lot of movies into Portuguese.", answer: "dub", wrong: ["dubs", "dab", "dug"], pt: "Ah! No Brasil, dublam muitos filmes em português." },
        { speaker: 'them', text: "Yes! And last stop: our own little cinema.", pt: "Sim! E a última parada: o nosso próprio cineminha." },
        { speaker: 'you', text: "Little? This cinema has the biggest ____ in the city!", answer: "screen", wrong: ["scream", "screens", "green"], pt: "Pequeno? Este cinema tem a maior tela da cidade!" },
    ],
  },
})

const dlg2: Sense = dialogue("los-angeles-movie-night", "Movie night", {
  cefr: 'B1',
  summaryPt: "Noite de cinema: comédia ou suspense, legendas, um vilão e um final previsível",
  topics: ['hobbies', 'communication'],
  dialogue: {
    scene: "A friend from the campsite invites you to the movies.",
    scenePt: "Um amigo do camping convida você para ir ao cinema.",
    partner: { name: "Josh, a friend from the campsite", icon: "🍿" },
    turns: [
        { speaker: 'them', text: "Hey! Do you want to go to the movies tonight?", pt: "E aí! Quer ir ao cinema hoje à noite?" },
        { speaker: 'you', text: "Yes! I want to watch a ____ tonight; I need to laugh.", answer: "comedy", wrong: ["comedian", "comet", "comedies"], pt: "Quero! Quero ver uma comédia hoje à noite; preciso rir." },
        { speaker: 'them', text: "Hmm, I prefer something exciting. What about the new crime movie?", pt: "Hum, eu prefiro algo emocionante. Que tal o filme policial novo?" },
        { speaker: 'you', text: "OK! My wife loves a good ____ with a surprise ending.", answer: "thriller", wrong: ["thrill", "trailer", "thrilling"], pt: "Pode ser! A minha esposa adora um bom suspense com final surpreendente." },
        { speaker: 'them', text: "Great. It’s in English. Do you understand everything?", pt: "Ótimo. É em inglês. Você entende tudo?" },
        { speaker: 'you', text: "Not everything. I watch movies in English with ____ to learn new words.", answer: "subtitles", wrong: ["subtitle", "subtle", "titles"], pt: "Nem tudo. Eu vejo filmes em inglês com legenda para aprender palavras novas." },
        { speaker: 'them', text: "Smart! ... (After the movie) So, did you like it?", pt: "Esperto! ... (Depois do filme) E aí, gostou?" },
        { speaker: 'you', text: "The movie was so ____; I knew the end after ten minutes.", answer: "predictable", wrong: ["predicted", "prediction", "unpredictable"], pt: "O filme era tão previsível; eu sabia o final depois de dez minutos." },
        { speaker: 'them', text: "Ha! Yes. And the bad guy?", pt: "Ha! É. E o bandido?" },
        { speaker: 'you', text: "The ____ was so scary that my son hid behind the seat!", answer: "villain", wrong: ["village", "villa", "violin"], pt: "O vilão era tão assustador que o meu filho se escondeu atrás da poltrona!" },
        { speaker: 'them', text: "Ha! Don’t tell my sister the ending. She hasn’t seen it.", pt: "Ha! Não conte o final para a minha irmã. Ela ainda não viu." },
        { speaker: 'you', text: "Of course not! If I say something, I’ll start with: “Spoiler ____!”", answer: "alert", wrong: ["alarm", "alerted", "allergy"], pt: "Claro que não! Se eu falar alguma coisa, começo com: “Alerta de spoiler!”" },
    ],
  },
})

const dlg3: Sense = dialogue("los-angeles-walk-of-fame", "On the Walk of Fame", {
  cefr: 'B1',
  summaryPt: "Na Calçada da Fama: um super-herói de rua que quer ser ator de verdade",
  topics: ['people', 'feelings'],
  dialogue: {
    scene: "On Hollywood Boulevard, a man dressed as a superhero comes to talk to you.",
    scenePt: "No Hollywood Boulevard, um homem vestido de super-herói vem falar com você.",
    partner: { name: "Danny, a street performer", icon: "🦸" },
    turns: [
        { speaker: 'them', text: "Hi! Do you want a photo with a superhero? Only five dollars!", pt: "Oi! Quer uma foto com um super-herói? Só cinco dólares!" },
        { speaker: 'you', text: "Ha! Sure. The street performers on the boulevard are really ____.", answer: "entertaining", wrong: ["entertain", "entertainment", "entering"], pt: "Ha! Claro. Os artistas de rua da avenida são muito divertidos." },
        { speaker: 'them', text: "Thanks! But this isn’t my real job. I’m an actor!", pt: "Valeu! Mas este não é o meu trabalho de verdade. Eu sou ator!" },
        { speaker: 'you', text: "Really? So you moved to Los Angeles to ____ your dream of acting?", answer: "pursue", wrong: ["pursuit", "persuade", "purse"], pt: "Sério? Então você se mudou para Los Angeles para correr atrás do sonho de atuar?" },
        { speaker: 'them', text: "Exactly. Ten years ago. It isn’t easy.", pt: "Exatamente. Dez anos atrás. Não é fácil." },
        { speaker: 'you', text: "I know. Many actors ____ for years before they became famous.", answer: "struggled", wrong: ["struggle", "strangled", "snuggled"], pt: "Eu sei. Muitos atores batalharam anos antes de ficarem famosos." },
        { speaker: 'them', text: "Yes. But last month, I sang at an audition, and the director loved it!", pt: "Pois é. Mas no mês passado, eu cantei num teste, e a diretora adorou!" },
        { speaker: 'you', text: "Wow! So your singing ____ everybody at the audition?", answer: "impressed", wrong: ["impress", "impression", "pressed"], pt: "Uau! Então o seu canto impressionou todo mundo no teste?" },
        { speaker: 'them', text: "Well... the director smiled once. Maybe twice.", pt: "Bom... a diretora sorriu uma vez. Talvez duas." },
        { speaker: 'you', text: "Ha! You’re like my brother. My brother always ____ when he tells a story.", answer: "exaggerates", wrong: ["exaggerate", "exaggeration", "exasperates"], pt: "Ha! Você é igual ao meu irmão. O meu irmão sempre exagera quando conta uma história." },
        { speaker: 'them', text: "Ha! OK, OK. One day you’ll see me on the big screen. And you? What’s your dream?", pt: "Ha! Tá bom, tá bom. Um dia você vai me ver na telona. E você? Qual é o seu sonho?" },
        { speaker: 'you', text: "My only ____ right now is to finish this trip.", answer: "ambition", accepted: ["dream"], wrong: ["ambitious", "ammunition", "addition"], pt: "O meu único sonho agora é terminar esta viagem." },
    ],
  },
})

export const losAngelesDialogues: Sense[] = [dlg1, dlg2, dlg3]

const stella = { name: "Stella, a diretora de Hollywood", icon: "🎬" }

const boss1: Dialogue = {
  scene: "Stella gives you a small part in her new film. Today is your first day on the set.",
  scenePt: "A Stella dá a você um papel pequeno no filme novo dela. Hoje é o seu primeiro dia no set.",
  partner: stella,
  turns: [
    { speaker: 'them', text: "Welcome to my set! We start filming in ten minutes. Are you ready?", pt: "Bem-vindo ao meu set! Começamos a filmar em dez minutos. Está pronto?" },
    { speaker: 'you', text: "Yes! Actors must ____ their lines before they go on set, and I know mine.", answer: "memorize", accepted: ["memorise", "learn"], wrong: ["memory", "memorial", "memorized"], pt: "Sim! Os atores têm que decorar as falas antes de entrar no set, e eu sei as minhas." },
    { speaker: 'them', text: "Good. You play a taxi driver. A small part, but an important one.", pt: "Ótimo. Você faz um taxista. Um papel pequeno, mas importante." },
    { speaker: 'you', text: "I love it! My favorite ____ in the movie is the funny taxi driver!", answer: "character", wrong: ["characters", "charter", "caricature"], pt: "Adorei! O meu personagem favorito do filme é o taxista engraçado!" },
    { speaker: 'them', text: "Ha! Mine too. Did you meet the bad guy?", pt: "Ha! O meu também. Já conheceu o bandido?" },
    { speaker: 'you', text: "Yes. He’s a nice man, but he always plays the ____.", answer: "villain", wrong: ["village", "villa", "violin"], pt: "Já. Ele é um homem legal, mas sempre faz o vilão." },
    { speaker: 'them', text: "True. You know, I chose an actor nobody knew for my first film, too.", pt: "Verdade. Sabe, no meu primeiro filme eu também escolhi um ator que ninguém conhecia." },
    { speaker: 'you', text: "I read about it! The director ____ a young unknown actor as the hero.", answer: "cast", wrong: ["casted", "caste", "cost"], pt: "Eu li sobre isso! A diretora escalou um ator jovem e desconhecido como o herói." },
    { speaker: 'them', text: "Ha! You know my story. And how old was I then?", pt: "Ha! Você conhece a minha história. E quantos anos eu tinha?" },
    { speaker: 'you', text: "Everybody knows that! She ____ her first movie when she was only 25.", answer: "directed", wrong: ["direct", "director", "detected"], pt: "Todo mundo sabe! Ela dirigiu o primeiro filme com só 25 anos." },
    { speaker: 'them', text: "Ha! OK, quiet, please. Everybody ready?", pt: "Ha! Tá, silêncio, por favor. Todo mundo pronto?" },
    { speaker: 'you', text: "OK, everybody ready? Lights, camera, ____!", answer: "action", wrong: ["active", "acting", "actor"], pt: "Tudo pronto, pessoal? Luz, câmera, ação!" },
    { speaker: 'them', text: "(Later) Cut! Perfect! Did you see our star jump from the car?", pt: "(Mais tarde) Corta! Perfeito! Você viu a nossa estrela pular do carro?" },
    { speaker: 'you', text: "Yes! He did all his own ____ in the action movie, right?", answer: "stunts", wrong: ["stunt", "stints", "stumps"], pt: "Vi! Ele fez todas as próprias cenas de risco no filme de ação, né?" },
    { speaker: 'them', text: "Yes, he’s crazy! And that was the last scene of the day.", pt: "Sim, ele é maluco! E essa foi a última cena do dia." },
    { speaker: 'you', text: "We finished the last scene. That’s a ____!", answer: "wrap", wrong: ["rap", "trap", "wrapped"], pt: "Terminamos a última cena. Acabou a filmagem!" },
    { speaker: 'them', text: "Ha! You learn fast. Now come with me behind the stage.", pt: "Ha! Você aprende rápido. Agora venha comigo para trás do palco." },
    { speaker: 'you', text: "Can I come? I thought only the crew can go ____.", answer: "backstage", wrong: ["backpack", "background", "onstage"], pt: "Eu posso ir? Pensei que só a equipe pode ir aos bastidores." },
  ],
}

const boss2: Dialogue = {
  scene: "Tonight is the premiere of Stella’s film, and then the big award show. She takes you with her.",
  scenePt: "Hoje à noite é a estreia do filme da Stella e, depois, a grande cerimônia de prêmios. Ela leva você junto.",
  partner: stella,
  turns: [
    { speaker: 'them', text: "Tonight is the big night: the premiere of my new film!", pt: "Hoje é a grande noite: a estreia do meu filme novo!" },
    { speaker: 'you', text: "Wow! The stars walk on the red carpet at the ____.", answer: "premiere", wrong: ["premier", "premium", "primary"], pt: "Uau! As estrelas andam no tapete vermelho na estreia." },
    { speaker: 'them', text: "Yes! And look at my lead actress.", pt: "Sim! E olhe a minha atriz principal." },
    { speaker: 'you', text: "She looks ____ on the red carpet.", answer: "confident", wrong: ["confidence", "confidential", "convinced"], pt: "Ela parece confiante no tapete vermelho." },
    { speaker: 'them', text: "She is. You know, she almost won a big prize last year.", pt: "Ela é. Sabe, ela quase ganhou um prêmio importante no ano passado." },
    { speaker: 'you', text: "I know! They ____ her for best actress last year.", answer: "nominated", wrong: ["nominate", "nominee", "dominated"], pt: "Eu sei! Indicaram ela a melhor atriz no ano passado." },
    { speaker: 'them', text: "And this year, the best actor prize is very hard.", pt: "E este ano, o prêmio de melhor ator está muito disputado." },
    { speaker: 'you', text: "Right. There are five ____ for best actor this year.", answer: "nominees", wrong: ["nominee", "nominations", "nominates"], pt: "Isso. Há cinco indicados a melhor ator este ano." },
    { speaker: 'them', text: "Do you know who found my actress her first role?", pt: "Você sabe quem arrumou o primeiro papel da minha atriz?" },
    { speaker: 'you', text: "Her agent! Her ____ finds her roles in movies and TV shows.", answer: "agent", wrong: ["agency", "urgent", "agents"], pt: "O agente dela! O agente dela arruma papéis para ela no cinema e na TV." },
    { speaker: 'them', text: "Yes, but the most important thing is what she can do.", pt: "Sim, mas o mais importante é o que ela sabe fazer." },
    { speaker: 'you', text: "True. She has a real ____ for singing, too.", answer: "talent", accepted: ["gift"], wrong: ["talents", "talented", "tablet"], pt: "Verdade. Ela tem um talento de verdade para cantar também." },
    { speaker: 'them', text: "(At the award show) And the winner is... my actress! What a night!", pt: "(Na cerimônia) E a vencedora é... a minha atriz! Que noite!" },
    { speaker: 'you', text: "Amazing! She won an ____ for best actress!", answer: "award", accepted: ["prize"], wrong: ["reward", "awards", "aware"], pt: "Incrível! Ela ganhou um prêmio de melhor atriz!" },
    { speaker: 'them', text: "And now the best actor. Listen to his speech!", pt: "E agora o melhor ator. Ouça o discurso dele!" },
    { speaker: 'you', text: "Oh, the actor ____ thanked his mother in his speech!", answer: "publicly", wrong: ["public", "publicity", "politely"], pt: "Ah, o ator agradeceu publicamente à mãe no discurso!" },
    { speaker: 'them', text: "So sweet. And what do the critics say about my film?", pt: "Que fofo. E o que os críticos dizem do meu filme?" },
    { speaker: 'you', text: "The ____ loved the movie and gave it five stars!", answer: "critics", accepted: ["critic"], wrong: ["critical", "criticism", "crickets"], pt: "Os críticos adoraram o filme e deram cinco estrelas!" },
    { speaker: 'them', text: "Fantastic! Everybody wants to be in Hollywood tonight.", pt: "Fantástico! Hoje todo mundo quer estar em Hollywood." },
    { speaker: 'you', text: "Many people come to Los Angeles looking for ____ and money. You have both!", answer: "fame", wrong: ["famous", "flame", "game"], pt: "Muita gente vem a Los Angeles atrás de fama e dinheiro. Você tem os dois!" },
  ],
}

const boss3: Dialogue = {
  scene: "On your last day, Stella drives you across the city to the beach, and you talk about films.",
  scenePt: "No seu último dia, a Stella atravessa a cidade com você até a praia, e vocês conversam sobre filmes.",
  partner: stella,
  turns: [
    { speaker: 'them', text: "Let’s drive to the beach! Are you ready for the traffic?", pt: "Vamos para a praia! Está pronto para o trânsito?" },
    { speaker: 'you', text: "Oh no. In Los Angeles, everybody drives on the ____ to work.", answer: "freeway", accepted: ["highway"], wrong: ["freeways", "freely", "fairway"], pt: "Ah, não. Em Los Angeles, todo mundo vai trabalhar pela autoestrada." },
    { speaker: 'them', text: "And it’s five o’clock. Look at all these cars!", pt: "E são cinco horas. Olhe todos esses carros!" },
    { speaker: 'you', text: "Again! Last week, we were stuck in bumper-to-bumper ____ for an hour.", answer: "traffic", wrong: ["tragic", "trailer", "traffics"], pt: "De novo! Semana passada, ficamos presos no trânsito parado por uma hora." },
    { speaker: 'them', text: "Ha! Driving here isn’t for everybody.", pt: "Ha! Dirigir aqui não é para qualquer um." },
    { speaker: 'you', text: "Driving on these freeways is ____!", answer: "scary", accepted: ["frightening"], wrong: ["scared", "scar", "scarf"], pt: "Dirigir nestas autoestradas dá medo!" },
    { speaker: 'them', text: "Ha! Let’s talk about films. Be honest: my two space movies. Which is better?", pt: "Ha! Vamos falar de filmes. Seja sincero: os meus dois filmes espaciais. Qual é melhor?" },
    { speaker: 'you', text: "____, I think the sequel is better than the first movie.", answer: "Frankly", accepted: ["frankly", "Honestly", "honestly"], wrong: ["Frank", "Freely", "Frantic"], pt: "Sinceramente, acho a continuação melhor que o primeiro filme." },
    { speaker: 'them', text: "Me too! And what about my old film, the one about the singer?", pt: "Eu também! E o meu filme antigo, aquele da cantora?" },
    { speaker: 'you', text: "Honestly? I loved the actors, but the ____ was boring.", answer: "plot", accepted: ["story"], wrong: ["pilot", "plots", "slot"], pt: "Sinceramente? Adorei os atores, mas o enredo era chato." },
    { speaker: 'them', text: "Ouch! And my comedy last year?", pt: "Ai! E a minha comédia do ano passado?" },
    { speaker: 'you', text: "Oh, the comedy was ____; we laughed all the time.", answer: "hilarious", accepted: ["funny"], wrong: ["hilarity", "various", "hilly"], pt: "Ah, a comédia era hilária; rimos o tempo todo." },
    { speaker: 'them', text: "Good! And the end, with the kiss in the rain?", pt: "Que bom! E o final, com o beijo na chuva?" },
    { speaker: 'you', text: "The ending was so ____: they kissed in the rain!", answer: "cheesy", wrong: ["cheese", "cheeky", "chess"], pt: "O final era tão meloso: eles se beijaram na chuva!" },
    { speaker: 'them', text: "Ha! Everybody says that. And the famous film that everybody talks about this year?", pt: "Ha! Todo mundo diz isso. E aquele filme famoso de que todo mundo fala este ano?" },
    { speaker: 'you', text: "Everybody loves that movie, but I think it’s ____.", answer: "overrated", wrong: ["overate", "rated", "underrated"], pt: "Todo mundo adora aquele filme, mas eu acho superestimado." },
    { speaker: 'them', text: "Ha! Me too, but don’t tell anybody. Look, the Hollywood sign!", pt: "Ha! Eu também, mas não conte para ninguém. Olhe, o letreiro de Hollywood!" },
    { speaker: 'you', text: "I know! Yesterday I ____ cried when I saw the Hollywood sign.", answer: "literally", wrong: ["literary", "literal", "lately"], pt: "Eu sei! Ontem eu literalmente chorei quando vi o letreiro de Hollywood." },
    { speaker: 'them', text: "Ha! Last question: what do you tell your son about his future?", pt: "Ha! Última pergunta: o que você diz ao seu filho sobre o futuro dele?" },
    { speaker: 'you', text: "I always say: you can do anything. Dream ____!", answer: "big", wrong: ["bag", "beg", "bigger"], pt: "Eu sempre digo: você pode fazer qualquer coisa. Sonhe alto!" },
  ],
}

export const losAngelesBosses: Dialogue[] = [boss1, boss2, boss3]
