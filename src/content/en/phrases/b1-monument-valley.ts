import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Monument Valley (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const monumentValleyPhrases: Sense[] = [
  p("Don’t let go!", "doʊnt let ɡoʊ", "dəʊnt let ɡəʊ", {
    definition: "keep holding it, it is dangerous to stop holding",
    definitionPt: "Continue segurando, não solte de jeito nenhum.",
    translationPt: "Não solte!",
    example: { text: "Hold the reins and don’t let ____!", answer: "go", wrong: ["goes", "going", "gone"], pt: "Segure as rédeas e não solte!" },
    topics: ['actions', 'sports'],
  }),
  p("Easy, boy!", "ˈiːzi bɔɪ", "ˈiːzi bɔɪ", {
    definition: "what you say to calm a horse or a dog",
    definitionPt: "Você acalma o cavalo ou o cachorro.",
    translationPt: "Calma, garoto!",
    example: { text: "The horse is nervous. Easy, ____! Easy!", answer: "boy", wrong: ["buy", "bay", "toy"], pt: "O cavalo está nervoso. Calma, garoto! Calma!" },
    topics: ['animals', 'communication'],
  }),
  p("Say cheese!", "seɪ tʃiːz", "seɪ tʃiːz", {
    definition: "what you say before you take a photo, so people smile",
    definitionPt: "Antes da foto, para todos sorrirem.",
    translationPt: "Digam “xis”!",
    example: { text: "Everybody, look at the camera and say ____!", answer: "cheese", wrong: ["cheers", "chess", "chase"], pt: "Pessoal, olhem para a câmera e digam “xis”!" },
    topics: ['communication', 'hobbies'],
  }),
  p("Can you take one more?", "kæn ju teɪk wʌn mɔːr", "kæn ju teɪk wʌn mɔː", {
    definition: "a polite way to ask for another photo",
    definitionPt: "Você pede para tirar mais uma foto.",
    translationPt: "Pode tirar mais uma?",
    example: { text: "The photo is too dark. Can you take one ____?", answer: "more", wrong: ["most", "mire", "many"], pt: "A foto ficou escura demais. Pode tirar mais uma?" },
    topics: ['communication', 'hobbies'],
  }),
  p("It looks like a movie", "ɪt lʊks laɪk ə ˈmuːvi", "ɪt lʊks laɪk ə ˈmuːvi", {
    definition: "the place is so beautiful or strange that it seems not real",
    definitionPt: "O lugar é tão bonito que parece cenário de cinema.",
    translationPt: "Parece um filme",
    example: { text: "Look at those red rocks! It looks like a ____!", answer: "movie", wrong: ["move", "moving", "moved"], pt: "Olhe aquelas rochas vermelhas! Parece um filme!" },
    topics: ['hobbies', 'descriptions'],
  }),
  p("Time stands still here", "taɪm stændz stɪl hɪr", "taɪm stændz stɪl hɪə", {
    definition: "this place is so quiet that it seems nothing changes",
    definitionPt: "O lugar é tão calmo que parece que o tempo não passa.",
    translationPt: "Aqui o tempo para",
    example: { text: "No phones, no cars, only the wind. Time stands ____ here.", answer: "still", wrong: ["steel", "stall", "stood"], pt: "Sem celular, sem carro, só o vento. Aqui o tempo para." },
    topics: ['time', 'feelings'],
  }),
  p("Thank you for sharing", "θæŋk ju fɔːr ˈʃerɪŋ", "θæŋk ju fɔː ˈʃeərɪŋ", {
    definition: "a polite way to thank someone who told you a story or a part of their life",
    definitionPt: "Você agradece a alguém que contou uma história pessoal.",
    translationPt: "Obrigado por compartilhar",
    example: { text: "What a beautiful story. Thank you for ____.", answer: "sharing", wrong: ["share", "shares", "shaving"], pt: "Que história linda. Obrigado por compartilhar." },
    topics: ['communication', 'feelings'],
  }),
  p("Do you mind if I take a photo?", "du ju maɪnd ɪf aɪ teɪk ə ˈfoʊtoʊ", "du ju maɪnd ɪf aɪ teɪk ə ˈfəʊtəʊ", {
    definition: "a polite question before you take a picture of a person or a place",
    definitionPt: "Você pergunta com educação antes de fotografar alguém.",
    translationPt: "Você se importa se eu tirar uma foto?",
    example: { text: "Your rug is beautiful. Do you ____ if I take a photo?", answer: "mind", wrong: ["mine", "mean", "minds"], pt: "O seu tapete é lindo. Você se importa se eu tirar uma foto?" },
    topics: ['communication', 'hobbies'],
  }),
  p("How do you say it in Navajo?", "haʊ du ju seɪ ɪt ɪn ˈnævəhoʊ", "haʊ du ju seɪ ɪt ɪn ˈnævəhəʊ", {
    definition: "a question to learn a word in the language of the people of this valley",
    definitionPt: "Você quer aprender uma palavra na língua do povo deste vale.",
    translationPt: "Como se diz em navajo?",
    example: { text: "How do you say “thank you” in ____?", answer: "Navajo", wrong: ["Nevada", "Navajos", "Mexico"], pt: "Como se diz “obrigado” em navajo?" },
    topics: ['communication', 'people'],
  }),
  p("Let’s sleep under the stars", "lets sliːp ˈʌndɚ ðə stɑːrz", "lets sliːp ˈʌndə ðə stɑːz", {
    definition: "let’s sleep outside, without a tent or a roof",
    definitionPt: "Vocês vão dormir ao ar livre, sem barraca nem teto.",
    translationPt: "Vamos dormir sob as estrelas",
    example: { text: "The night is warm. Let’s sleep under the ____!", answer: "stars", wrong: ["start", "stairs", "star"], pt: "A noite está quente. Vamos dormir sob as estrelas!" },
    topics: ['nature', 'hobbies'],
  }),
]

const dlg1: Sense = dialogue("monument-valley-jeep", "The jeep tour", {
  cefr: 'B1',
  summaryPt: "O passeio de jipe: rochas gigantes, arenito e os faroestes de John Ford",
  topics: ['places', 'hobbies'],
  dialogue: {
    scene: "You get into an open jeep with a Navajo guide for a tour of the valley.",
    scenePt: "Você sobe num jipe aberto com um guia navajo para um passeio pelo vale.",
    partner: { name: "Guide Tom", icon: "🚙" },
    turns: [
        { speaker: 'them', text: "Yá’át’ééh! That means hello in Navajo. Welcome to Monument Valley!", pt: "Yá’át’ééh! Quer dizer olá em navajo. Bem-vindos a Monument Valley!" },
        { speaker: 'you', text: "Yá’át’ééh! Wow, look! The big rocks ____ over the desert.", answer: "tower", accepted: ["rise"], wrong: ["towel", "towers", "tour"], pt: "Yá’át’ééh! Uau, olhe! As grandes rochas se erguem sobre o deserto." },
        { speaker: 'them', text: "Those two are the Mittens. They look like hands, right?", pt: "Aqueles dois são os Mittens. Parecem mãos, né?" },
        { speaker: 'you', text: "Yes! The two ____ look like big hands.", answer: "buttes", accepted: ["hills"], wrong: ["brutes", "bites", "boots"], pt: "Sim! Os dois morros parecem mãos enormes." },
        { speaker: 'them', text: "And they are made of soft red rock.", pt: "E eles são feitos de uma rocha vermelha macia." },
        { speaker: 'you', text: "I know. These red rocks are made of ____.", answer: "sandstone", wrong: ["sandstorm", "standstone", "limestone"], pt: "Eu sei. Estas rochas vermelhas são de arenito." },
        { speaker: 'them', text: "Many famous movies were made here. Do you like cowboy films?", pt: "Muitos filmes famosos foram feitos aqui. Você gosta de filme de caubói?" },
        { speaker: 'you', text: "Yes! My father loves old ____.", answer: "westerns", wrong: ["western", "westward", "wasters"], pt: "Sim! O meu pai adora faroestes antigos." },
        { speaker: 'them', text: "Then you know John Ford. He made seven films here.", pt: "Então você conhece o John Ford. Ele fez sete filmes aqui." },
        { speaker: 'you', text: "Yes. John Ford ____ many westerns in Monument Valley.", answer: "shot", accepted: ["filmed"], wrong: ["shoot", "shut", "shooted"], pt: "Sim. John Ford filmou muitos faroestes em Monument Valley." },
        { speaker: 'them', text: "Right. He stood on that point there and watched the cowboys ride.", pt: "Isso. Ele ficava naquele ponto ali e via os caubóis cavalgarem." },
        { speaker: 'you', text: "I see. The ____ chose this valley for his first western.", answer: "director", wrong: ["directors", "detector", "direction"], pt: "Entendi. O diretor escolheu este vale para o seu primeiro faroeste." },
        { speaker: 'them', text: "And here is the tallest one: the Totem Pole.", pt: "E aqui está o mais alto: o Totem Pole." },
        { speaker: 'you', text: "Amazing! A climber reached the top of the ____ in 1957, right?", answer: "pinnacle", wrong: ["pinnacles", "pineapple", "pickle"], pt: "Incrível! Um escalador chegou ao topo do pináculo em 1957, né?" },
        { speaker: 'them', text: "Yes, but now climbing is not allowed. The rocks are sacred to us.", pt: "Sim, mas hoje escalar é proibido. As rochas são sagradas para nós." },
    ],
  },
})

const dlg2: Sense = dialogue("monument-valley-horse", "The horseback ride", {
  cefr: 'B1',
  summaryPt: "O passeio a cavalo: montar, trotar e fugir da tempestade de areia",
  topics: ['animals', 'sports'],
  dialogue: {
    scene: "At a Navajo ranch, a young woman gives you a horse for a ride through the valley.",
    scenePt: "Num rancho navajo, uma moça entrega um cavalo para você passear pelo vale.",
    partner: { name: "Lena", icon: "🐴" },
    turns: [
        { speaker: 'them', text: "Hi! This is Thunder. He’s calm, don’t worry. Ready?", pt: "Oi! Este é o Thunder. Ele é calmo, não se preocupe. Pronto?" },
        { speaker: 'you', text: "I think so. It’s my first time! Can we go on a ____ ride at sunrise tomorrow, too?", answer: "horseback", wrong: ["horsepower", "horses", "backhorse"], pt: "Acho que sim. É a minha primeira vez! A gente pode fazer um passeio a cavalo ao nascer do sol amanhã também?" },
        { speaker: 'them', text: "Sure! Now, put your left foot here and get on.", pt: "Claro! Agora, ponha o pé esquerdo aqui e suba." },
        { speaker: 'you', text: "OK. I put my left foot here and ____ the horse?", answer: "mount", wrong: ["mountain", "amount", "mounts"], pt: "Tá. Eu ponho o pé esquerdo aqui e monto no cavalo?" },
        { speaker: 'them', text: "Yes! Good. Now hold these.", pt: "Isso! Ótimo. Agora segure isto." },
        { speaker: 'you', text: "Got it. Hold the ____ with both hands, right?", answer: "reins", wrong: ["rains", "reigns", "rein"], pt: "Entendi. Segurar as rédeas com as duas mãos, né?" },
        { speaker: 'them', text: "Right. Now let’s go a little faster. Squeeze with your legs.", pt: "Isso. Agora vamos um pouco mais rápido. Aperte com as pernas." },
        { speaker: 'you', text: "Wow! Look, the horses are ____ along the sandy road!", answer: "trotting", wrong: ["trotted", "rotting", "trotter"], pt: "Uau! Olhe, os cavalos estão trotando pela estrada de areia!" },
        { speaker: 'them', text: "Thunder likes you! Oh no, look at the sky over there.", pt: "O Thunder gostou de você! Ah, não, olhe o céu ali." },
        { speaker: 'you', text: "It’s all brown! Last year a ____ closed the road for three hours!", answer: "sandstorm", wrong: ["sandstone", "sandstorms", "standstorm"], pt: "Está tudo marrom! No ano passado uma tempestade de areia fechou a estrada por três horas!" },
        { speaker: 'them', text: "We need to go back. Turn Thunder around and ride to the ranch.", pt: "Precisamos voltar. Vire o Thunder e cavalgue até o rancho." },
        { speaker: 'you', text: "Phew, we made it! So now I must ____ here and tie my horse?", answer: "dismount", accepted: ["get off"], wrong: ["dismay", "dismounts", "discount"], pt: "Ufa, conseguimos! Então agora eu tenho que descer aqui e amarrar o meu cavalo?" },
        { speaker: 'them', text: "Yes. Good job! You are a real cowboy now.", pt: "Isso. Muito bem! Agora você é um caubói de verdade." },
        { speaker: 'you', text: "Thanks! When Thunder ran, you said “Don’t let ____!” and I didn’t!", answer: "go", wrong: ["goes", "going", "gone"], pt: "Valeu! Quando o Thunder correu, você disse “Não solte!” e eu não soltei!" },
    ],
  },
})

const dlg3: Sense = dialogue("monument-valley-photo", "At Forrest Gump Point", {
  cefr: 'B1',
  summaryPt: "No Forrest Gump Point: a foto no meio da estrada, as silhuetas e o rumo para o oeste",
  topics: ['hobbies', 'places'],
  dialogue: {
    scene: "On the long, straight road to the valley, many tourists stop to take photos in the middle of the road.",
    scenePt: "Na estrada longa e reta que leva ao vale, muitos turistas param para tirar fotos no meio da pista.",
    partner: { name: "Kenji, a tourist", icon: "📸" },
    turns: [
        { speaker: 'them', text: "Excuse me, are you taking photos here, too?", pt: "Com licença, você também está tirando fotos aqui?" },
        { speaker: 'you', text: "Yes! This is where Forrest Gump stopped running. Look, the tourists are ____ the famous road.", answer: "photographing", wrong: ["photographer", "photographs", "photocopying"], pt: "Sim! Foi aqui que o Forrest Gump parou de correr. Olhe, os turistas estão fotografando a estrada famosa." },
        { speaker: 'them', text: "Ha! Me too. Do you want a photo of you? Stand in the middle of the road. Quick, no cars now!", pt: "Ha! Eu também. Quer uma foto sua? Fique no meio da estrada. Rápido, agora não tem carro!" },
        { speaker: 'you', text: "Thank you! Everybody, look at the camera and say ____!", answer: "cheese", wrong: ["cheers", "chess", "chase"], pt: "Obrigado! Pessoal, olhem para a câmera e digam “xis”!" },
        { speaker: 'them', text: "Great! But the light is behind you, so you look all black.", pt: "Ótimo! Mas a luz está atrás de vocês, então vocês ficaram todos pretos." },
        { speaker: 'you', text: "That’s OK. Our photo will show only our ____. It’s art!", answer: "silhouettes", accepted: ["shapes"], wrong: ["silhouetted", "salutes", "solutions"], pt: "Tudo bem. A nossa foto vai mostrar só as nossas silhuetas. É arte!" },
        { speaker: 'them', text: "Ha! True. But your faces are very dark.", pt: "Ha! Verdade. Mas os seus rostos estão muito escuros." },
        { speaker: 'you', text: "Hmm, you’re right. The photo is too dark. Can you take one ____?", answer: "more", wrong: ["most", "mire", "many"], pt: "Hmm, você tem razão. A foto ficou escura demais. Pode tirar mais uma?" },
        { speaker: 'them', text: "Sure. ... Perfect! Where are you going after this?", pt: "Claro. ... Perfeita! Para onde vocês vão depois daqui?" },
        { speaker: 'you', text: "Las Vegas! Tomorrow we will drive ____ for eight hours.", answer: "westward", accepted: ["west"], wrong: ["western", "wayward", "westerns"], pt: "Las Vegas! Amanhã vamos dirigir rumo ao oeste por oito horas." },
        { speaker: 'them', text: "Long drive! Is there food on the way?", pt: "Viagem longa! Tem comida no caminho?" },
        { speaker: 'you', text: "Not much. There is ____ to buy food for fifty miles here.", answer: "nowhere", wrong: ["anywhere", "nowadays", "knowhow"], pt: "Pouca. Não tem onde comprar comida por oitenta quilômetros aqui." },
        { speaker: 'them', text: "Then take some snacks. This place is amazing, isn’t it?", pt: "Então leve uns lanches. Este lugar é incrível, não é?" },
        { speaker: 'you', text: "It is! Look at those red rocks! It looks like a ____!", answer: "movie", wrong: ["move", "moving", "moved"], pt: "É sim! Olhe aquelas rochas vermelhas! Parece um filme!" },
    ],
  },
})

export const monumentValleyDialogues: Sense[] = [dlg1, dlg2, dlg3]

const boss1: Dialogue = {
  scene: "Grace invites you into her hogan, where she is weaving a rug.",
  scenePt: "A Grace convida você para entrar no hogan dela, onde está tecendo um tapete.",
  partner: { name: "Grace, a tecelã navajo", icon: "🧶" },
  turns: [
    { speaker: 'them', text: "Come in, come in. Welcome to my home.", pt: "Entre, entre. Bem-vindo à minha casa." },
    { speaker: 'you', text: "Thank you! How do you say “thank you” in ____?", answer: "Navajo", wrong: ["Nevada", "Navajos", "Mexico"], pt: "Obrigado! Como se diz “obrigado” em navajo?" },
    { speaker: 'them', text: "Ahéhee’. And I read your face: you have a question about my house.", pt: "Ahéhee’. E estou lendo o seu rosto: você tem uma pergunta sobre a minha casa." },
    { speaker: 'you', text: "Yes! I read that the door of a ____ always faces east, to the rising sun.", answer: "hogan", wrong: ["hogans", "organ", "hoagie"], pt: "Sim! Li que a porta de um hogan sempre fica virada para o leste, para o sol nascente." },
    { speaker: 'them', text: "That’s right. We greet the sun every morning. Sit, please.", pt: "Isso mesmo. Nós saudamos o sol toda manhã. Sente-se, por favor." },
    { speaker: 'you', text: "Your rug is beautiful. Do you ____ if I take a photo?", answer: "mind", wrong: ["mine", "mean", "minds"], pt: "O seu tapete é lindo. Você se importa se eu tirar uma foto?" },
    { speaker: 'them', text: "Of course not. Thank you for asking.", pt: "Claro que não. Obrigada por perguntar." },
    { speaker: 'you', text: "Is it true that you wove this ____ with wool from your own sheep?", answer: "rug", accepted: ["carpet"], wrong: ["rag", "rugs", "rung"], pt: "É verdade que você teceu este tapete com lã das suas próprias ovelhas?" },
    { speaker: 'them', text: "Yes. I have forty sheep. When I was a little girl, I took care of them every day.", pt: "Sim. Eu tenho quarenta ovelhas. Quando eu era menina, cuidava delas todo dia." },
    { speaker: 'you', text: "Wow! My grandfather always says: “As a child, I was a sheep ____ in the mountains.”", answer: "herder", accepted: ["shepherd"], wrong: ["header", "hider", "harder"], pt: "Uau! O meu avô sempre diz: “Quando criança, eu era pastor de ovelhas nas montanhas.”" },
    { speaker: 'them', text: "Ha! Then he and I have a lot in common. And my mother taught me to weave.", pt: "Ha! Então ele e eu temos muito em comum. E a minha mãe me ensinou a tecer." },
    { speaker: 'you', text: "So your mother is a ____, too? She makes rugs at home?", answer: "weaver", wrong: ["waver", "weavers", "wafer"], pt: "Então a sua mãe também é tecelã? Ela faz tapetes em casa?" },
    { speaker: 'them', text: "Yes, and her mother, and her mother. The patterns come from our family.", pt: "Sim, e a mãe dela, e a mãe dela. Os desenhos vêm da nossa família." },
    { speaker: 'you', text: "Beautiful. In many families, children ____ the skills of their parents.", answer: "inherit", wrong: ["inhabit", "inherits", "inherent"], pt: "Que lindo. Em muitas famílias, os filhos herdam as habilidades dos pais." },
    { speaker: 'them', text: "Exactly. One day my granddaughter will make rugs, too. Now, are you hungry?", pt: "Exatamente. Um dia a minha neta vai fazer tapetes também. Agora, está com fome?" },
    { speaker: 'you', text: "Yes! We ate ____ with beans at the market yesterday. It was delicious!", answer: "frybread", accepted: ["bread"], wrong: ["fryer", "freebie", "fried"], pt: "Sim! Ontem a gente comeu pão frito com feijão na feira. Estava uma delícia!" },
    { speaker: 'them', text: "Then try mine, with honey. In my family, we always share food with guests.", pt: "Então experimente o meu, com mel. Na minha família, a gente sempre divide a comida com as visitas." },
    { speaker: 'you', text: "Thank you, Grace. This valley is the ____ land of the Navajo, and I feel welcome here.", answer: "ancestral", wrong: ["ancestor", "ancestors", "ancestry"], pt: "Obrigado, Grace. Este vale é a terra ancestral dos navajos, e eu me sinto bem-vindo aqui." },
  ],
}

const boss2: Dialogue = {
  scene: "At night, Grace’s family makes a fire outside the hogan, and her uncle tells old stories.",
  scenePt: "À noite, a família da Grace faz uma fogueira do lado de fora do hogan, e o tio dela conta histórias antigas.",
  partner: { name: "Grace, a tecelã navajo", icon: "🧶" },
  turns: [
    { speaker: 'them', text: "Come, sit by the fire. My uncle is going to tell a story.", pt: "Venha, sente perto do fogo. O meu tio vai contar uma história." },
    { speaker: 'you', text: "Thank you. My grandfather is the best ____ in my family, too.", answer: "storyteller", wrong: ["storytellers", "storey", "stroller"], pt: "Obrigado. O meu avô também é o melhor contador de histórias da minha família." },
    { speaker: 'them', text: "It’s winter, so we can tell the old stories. We tell them only when the snakes sleep.", pt: "É inverno, então podemos contar as histórias antigas. Só contamos quando as cobras dormem." },
    { speaker: 'you', text: "Great! Will your uncle ____ the history of the valley?", answer: "narrate", accepted: ["tell"], wrong: ["narrator", "narrates", "nominate"], pt: "Que ótimo! O seu tio vai narrar a história do vale?" },
    { speaker: 'them', text: "Yes. But first, he will sing. Listen.", pt: "Sim. Mas primeiro ele vai cantar. Escute." },
    { speaker: 'you', text: "Beautiful. In the ceremony, the people ____ together, right?", answer: "chant", accepted: ["sing"], wrong: ["chants", "chart", "change"], pt: "Lindo. Na cerimônia, as pessoas entoam cânticos juntas, né?" },
    { speaker: 'them', text: "Yes. Now, please be very quiet while he speaks.", pt: "Sim. Agora, por favor, fique bem quieto enquanto ele fala." },
    { speaker: 'you', text: "Of course. I will listen ____ during the story.", answer: "silently", accepted: ["quietly"], wrong: ["silent", "silence", "slightly"], pt: "Claro. Vou escutar em silêncio durante a história." },
    { speaker: 'them', text: "... And that is the story of the rocks. Did you like it?", pt: "... E essa é a história das rochas. Você gostou?" },
    { speaker: 'you', text: "Very much. What a beautiful story. Thank you for ____.", answer: "sharing", wrong: ["share", "shares", "shaving"], pt: "Muito. Que história linda. Obrigado por compartilhar." },
    { speaker: 'them', text: "Shh... listen. Out there, in the dark.", pt: "Psiu... escute. Lá fora, no escuro." },
    { speaker: 'you', text: "Yes! A coyote was ____ near our camp.", answer: "howling", wrong: ["holding", "howled", "bowling"], pt: "Sim! Um coiote estava uivando perto do nosso acampamento." },
    { speaker: 'them', text: "In our stories, Coyote is a trickster. He always makes trouble. Ha!", pt: "Nas nossas histórias, o Coiote é trapaceiro. Ele sempre arruma confusão. Ha!" },
    { speaker: 'you', text: "Ha! And now everything is quiet again. I love the ____ of the desert at night.", answer: "stillness", accepted: ["silence", "calm"], wrong: ["stiffness", "illness", "stillest"], pt: "Ha! E agora está tudo quieto de novo. Eu amo a quietude do deserto à noite." },
    { speaker: 'them', text: "Me too. And look up. No city lights here.", pt: "Eu também. E olhe para cima. Sem luzes de cidade aqui." },
    { speaker: 'you', text: "So many stars! Can we sleep under the ____ tonight?", answer: "stars", wrong: ["start", "stairs", "star"], pt: "Quantas estrelas! A gente pode dormir sob as estrelas hoje?" },
    { speaker: 'them', text: "Ha! It’s cold, but OK. I will bring blankets. And tomorrow my grandmother will bless you before your trip.", pt: "Ha! Está frio, mas tudo bem. Vou trazer cobertores. E amanhã a minha avó vai abençoar você antes da viagem." },
    { speaker: 'you', text: "Thank you. In my family, my grandmother ____ us before every trip, too.", answer: "blesses", wrong: ["bless", "blesser", "blouses"], pt: "Obrigado. Na minha família, a minha avó também nos abençoa antes de toda viagem." },
    { speaker: 'them', text: "Then you are part of our family now. Good night.", pt: "Então agora você faz parte da nossa família. Boa noite." },
    { speaker: 'you', text: "Good night, Grace. Now I know: you should speak ____ to the elders.", answer: "respectfully", accepted: ["politely"], wrong: ["respectively", "respectful", "respected"], pt: "Boa noite, Grace. Agora eu sei: você deve falar com respeito com os anciãos." },
  ],
}

const boss3: Dialogue = {
  scene: "At sunrise, Grace takes you to see the Mittens from a quiet place.",
  scenePt: "Ao nascer do sol, a Grace leva você para ver os Mittens de um lugar tranquilo.",
  partner: { name: "Grace, a tecelã navajo", icon: "🧶" },
  turns: [
    { speaker: 'them', text: "Good morning. This is the best moment of the day. Watch.", pt: "Bom dia. Este é o melhor momento do dia. Observe." },
    { speaker: 'you', text: "Wow. In the morning, the rocks ____ in the sun.", answer: "shimmer", accepted: ["shine"], wrong: ["shimmy", "summer", "shimmers"], pt: "Uau. De manhã, as rochas cintilam no sol." },
    { speaker: 'them', text: "And the sand changes color, too. Look at your shoes!", pt: "E a areia também muda de cor. Olhe os seus sapatos!" },
    { speaker: 'you', text: "Ha! My white shoes will be ____ after the trip!", answer: "reddish", wrong: ["radish", "reddest", "readies"], pt: "Ha! Os meus tênis brancos vão ficar avermelhados depois da viagem!" },
    { speaker: 'them', text: "The wind is strong up here. Hold your hat!", pt: "O vento é forte aqui em cima. Segure o chapéu!" },
    { speaker: 'you', text: "Yes, the top of the mesa is ____ and cold.", answer: "windswept", accepted: ["windy"], wrong: ["windscreen", "windsurf", "windowsill"], pt: "Sim, o topo da chapada é varrido pelo vento e frio." },
    { speaker: 'them', text: "People think this land is empty. But it’s not.", pt: "As pessoas acham que esta terra é vazia. Mas não é." },
    { speaker: 'you', text: "I see. The land around the rocks looks ____, but it is full of life.", answer: "barren", accepted: ["dry", "empty"], wrong: ["baron", "barrel", "barn"], pt: "Entendo. A terra em volta das rochas parece estéril, mas é cheia de vida." },
    { speaker: 'them', text: "Yes. Plants, lizards, birds... and families. Look, the houses down there.", pt: "Sim. Plantas, lagartos, pássaros... e famílias. Olhe as casas lá embaixo." },
    { speaker: 'you', text: "Yes, a few houses are ____ across the valley.", answer: "scattered", wrong: ["scatter", "shattered", "scatters"], pt: "Sim, algumas casas estão espalhadas pelo vale." },
    { speaker: 'them', text: "My grandfather’s old hogan is still there. Very old wood.", pt: "O hogan velho do meu avô ainda está lá. Madeira muito velha." },
    { speaker: 'you', text: "I can see it. The old hogan has ____ wooden walls.", answer: "weathered", accepted: ["old"], wrong: ["weather", "feathered", "gathered"], pt: "Estou vendo. O hogan velho tem paredes de madeira gastas pelo tempo." },
    { speaker: 'them', text: "Look! A horse, alone on the hill. It doesn’t move.", pt: "Olhe! Um cavalo, sozinho no morro. Ele não se mexe." },
    { speaker: 'you', text: "Yes. The horse stood ____ in the sun for a long time.", answer: "motionless", accepted: ["still"], wrong: ["motion", "emotionless", "motions"], pt: "Sim. O cavalo ficou imóvel no sol por muito tempo." },
    { speaker: 'them', text: "Like in the movies, right? John Ford loved this light.", pt: "Como nos filmes, né? O John Ford amava esta luz." },
    { speaker: 'you', text: "I understand why. Every view in this valley is ____.", answer: "cinematic", wrong: ["cinema", "cinnamon", "cinematics"], pt: "Entendo o porquê. Toda vista neste vale é cinematográfica." },
    { speaker: 'them', text: "And now the light goes up the rocks... and the shadow is gone.", pt: "E agora a luz sobe pelas rochas... e a sombra sumiu." },
    { speaker: 'you', text: "Amazing. The shadow ____ behind the rocks so fast!", answer: "vanished", accepted: ["disappeared"], wrong: ["vanish", "varnished", "banished"], pt: "Incrível. A sombra sumiu atrás das rochas tão rápido!" },
    { speaker: 'them', text: "Time to go. Las Vegas is waiting for you. A very different place!", pt: "Hora de ir. Las Vegas está esperando por você. Um lugar bem diferente!" },
    { speaker: 'you', text: "I know. No phones, no cars here, only the wind. Time stands ____ here. I will miss it.", answer: "still", wrong: ["steel", "stall", "stood"], pt: "Eu sei. Sem celular, sem carro aqui, só o vento. Aqui o tempo para. Vou sentir falta." },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const monumentValleyBosses: Dialogue[] = [boss1, boss2, boss3]
