import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Anchorage (B2): idioms and expressions, one long dialogue and the boss conversations (arguing about
// a rental car bill and an overbooked flight). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const anchoragePhrases: Sense[] = [
  p("Break the ice", "breɪk ði aɪs", "breɪk ði aɪs", {
    definition: "say or do something to make people feel relaxed when they meet for the first time",
    definitionPt: "Dizer ou fazer algo para as pessoas relaxarem quando se conhecem.",
    translationPt: "Quebrar o gelo",
    example: { text: "Nobody was talking, so the pilot told a joke to break the ____.", answer: "ice", wrong: ["eyes", "ices", "nice"], pt: "Ninguém falava, então o piloto contou uma piada para quebrar o gelo." },
    topics: ['communication', 'people'],
  }),
  p("That’s a rip-off!", "ðæts ə ˈrɪp ɔːf", "ðæts ə ˈrɪp ɒf", {
    definition: "that price is much too high; they are cheating you",
    definitionPt: "Esse preço é alto demais; estão te enganando.",
    translationPt: "Isso é um roubo!",
    example: { text: "Twenty dollars for a coffee? That’s a ____!", answer: "rip-off", wrong: ["tip-off", "rip-out", "rip-up"], pt: "Vinte dólares por um café? Isso é um roubo!" },
    topics: ['money'],
  }),
  p("Read the fine print", "riːd ðə faɪn prɪnt", "riːd ðə faɪn prɪnt", {
    definition: "look carefully at the small, less visible details of a contract before you agree",
    definitionPt: "Olhar com atenção os detalhes pequenos de um contrato antes de aceitar.",
    translationPt: "Ler as letras miúdas",
    example: { text: "Before you sign the rental contract, read the fine ____.", answer: "print", wrong: ["prints", "paint", "point"], pt: "Antes de assinar o contrato de aluguel, leia as letras miúdas." },
    topics: ['money', 'communication'],
  }),
  p("Once in a blue moon", "wʌns ɪn ə bluː muːn", "wʌns ɪn ə bluː muːn", {
    definition: "very rarely",
    definitionPt: "Muito raramente.",
    translationPt: "Uma vez na vida, outra na morte",
    example: { text: "I fly in small planes only once in a blue ____.", answer: "moon", wrong: ["mood", "moan", "noon"], pt: "Só ando de aviãozinho uma vez na vida, outra na morte." },
    topics: ['time'],
  }),
  p("Bite the bullet", "baɪt ðə ˈbʊlɪt", "baɪt ðə ˈbʊlɪt", {
    definition: "accept and do something unpleasant because there is no other choice",
    definitionPt: "Aceitar e fazer algo desagradável porque não há outra escolha.",
    translationPt: "Engolir o sapo, encarar",
    example: { text: "OK, I’ll bite the ____ and take the six a.m. flight.", answer: "bullet", wrong: ["ballot", "bucket", "bullets"], pt: "Tá, vou encarar e pegar o voo das seis da manhã." },
    topics: ['feelings', 'actions'],
  }),
  p("Meet me halfway", "miːt mi ˌhæfˈweɪ", "miːt mi ˌhɑːfˈweɪ", {
    definition: "let’s both give up part of what we want so we can agree",
    definitionPt: "Vamos os dois ceder um pouco para chegar a um acordo.",
    translationPt: "Vamos chegar a um meio-termo",
    example: { text: "I won’t pay three hundred dollars. Can you meet me ____?", answer: "halfway", wrong: ["half", "highway", "hallway"], pt: "Não vou pagar trezentos dólares. Podemos chegar a um meio-termo?" },
    topics: ['communication', 'money'],
  }),
  p("Fair enough", "fer ɪˈnʌf", "feər ɪˈnʌf", {
    definition: "OK, that is reasonable; I accept that",
    definitionPt: "Tudo bem, é razoável; aceito.",
    translationPt: "Justo, faz sentido",
    example: { text: "You pay for the windshield and we cancel the surcharge? Fair ____.", answer: "enough", wrong: ["tough", "rough", "enter"], pt: "Você paga o para-brisa e nós cancelamos a sobretaxa? Justo." },
    topics: ['communication'],
  }),
  p("It costs a fortune", "ɪt kɑːsts ə ˈfɔːrtʃən", "ɪt kɒsts ə ˈfɔːtʃuːn", {
    definition: "it is extremely expensive",
    definitionPt: "É caríssimo.",
    translationPt: "Custa uma fortuna",
    example: { text: "Flying to the remote villages costs a ____.", answer: "fortune", wrong: ["fortunes", "future", "torture"], pt: "Voar até as vilas isoladas custa uma fortuna." },
    topics: ['money'],
  }),
  p("That’s the last straw!", "ðæts ðə læst strɑː", "ðæts ðə lɑːst strɔː", {
    definition: "this is the final problem in a series, and now I can’t accept any more",
    definitionPt: "Este é o último de uma série de problemas, e agora não aceito mais.",
    translationPt: "Foi a gota d’água!",
    example: { text: "First the dent, now an airport surcharge? That’s the last ____!", answer: "straw", wrong: ["straws", "stray", "strap"], pt: "Primeiro o amassado, agora uma sobretaxa de aeroporto? Foi a gota d’água!" },
    topics: ['feelings'],
  }),
  p("It’s beyond my control", "ɪts bɪˈjɑːnd maɪ kənˈtroʊl", "ɪts bɪˈjɒnd maɪ kənˈtrəʊl", {
    definition: "I can’t change or stop this situation",
    definitionPt: "Não consigo mudar nem impedir esta situação.",
    translationPt: "Não depende de mim",
    example: { text: "I’m sorry, sir. The weather is beyond my ____.", answer: "control", wrong: ["controls", "contract", "patrol"], pt: "Sinto muito, senhor. O tempo não depende de mim." },
    topics: ['communication'],
  }),
  p("I’d like to file a complaint", "aɪd laɪk tə faɪl ə kəmˈpleɪnt", "aɪd laɪk tə faɪl ə kəmˈpleɪnt", {
    definition: "I want to tell a company officially that I am unhappy with its service",
    definitionPt: "Quero dizer oficialmente a uma empresa que estou insatisfeito com o serviço.",
    translationPt: "Gostaria de registrar uma reclamação",
    example: { text: "Excuse me, I’d like to ____ a complaint about my bill.", answer: "file", wrong: ["fill", "fail", "files"], pt: "Com licença, gostaria de registrar uma reclamação sobre a minha conta." },
    topics: ['communication', 'money'],
  }),
  p("We’re all in the same boat", "wɪr ɔːl ɪn ðə seɪm boʊt", "wɪər ɔːl ɪn ðə seɪm bəʊt", {
    definition: "we all have the same problem",
    definitionPt: "Estamos todos com o mesmo problema.",
    translationPt: "Estamos todos no mesmo barco",
    example: { text: "Calm down, everyone. We’re all in the same ____.", answer: "boat", wrong: ["boot", "boats", "bath"], pt: "Calma, pessoal. Estamos todos no mesmo barco." },
    topics: ['feelings', 'people'],
  }),
  p("Take it or leave it", "teɪk ɪt ɔːr liːv ɪt", "teɪk ɪt ɔː liːv ɪt", {
    definition: "this is my final offer, and I won’t change it",
    definitionPt: "Esta é a minha oferta final, e não vou mudar.",
    translationPt: "É pegar ou largar",
    example: { text: "One hundred dollars, no more. Take it or ____ it.", answer: "leave", wrong: ["live", "leaf", "love"], pt: "Cem dólares, nem um a mais. É pegar ou largar." },
    topics: ['money', 'communication'],
  }),
  p("Cut corners", "kʌt ˈkɔːrnɚz", "kʌt ˈkɔːnəz", {
    definition: "do something badly or cheaply to save time or money",
    definitionPt: "Fazer algo malfeito ou barato para economizar tempo ou dinheiro.",
    translationPt: "Fazer nas coxas, economizar onde não deve",
    example: { text: "A good bush pilot never cuts ____ on safety.", answer: "corners", wrong: ["corner", "coroners", "covers"], pt: "Um bom piloto do interior nunca economiza na segurança." },
    topics: ['work'],
  }),
  p("The land of the midnight sun", "ðə lænd əv ðə ˈmɪdnaɪt sʌn", "ðə lænd əv ðə ˈmɪdnaɪt sʌn", {
    definition: "a place so far north that the sun is still in the sky late at night in summer",
    definitionPt: "Lugar tão ao norte que, no verão, o sol continua no céu tarde da noite.",
    translationPt: "A terra do sol da meia-noite",
    example: { text: "In June, Alaska is the land of the ____ sun.", answer: "midnight", wrong: ["midnights", "midway", "midst"], pt: "Em junho, o Alasca é a terra do sol da meia-noite." },
    topics: ['nature', 'places'],
  }),
]

const dlg1: Sense = dialogue("anchorage-floatplane", "A floatplane to the dog camp", {
  cefr: 'B2',
  summaryPt: "Voo de hidroavião até um acampamento de cães de trenó: medo, turbulência e huskies",
  topics: ['transport', 'animals'],
  dialogue: {
    scene: "At Lake Hood, a bush pilot is taking you in her floatplane to a sled dog camp on a glacier.",
    scenePt: "No Lago Hood, uma piloto do interior vai levar você no hidroavião dela até um acampamento de cães de trenó numa geleira.",
    partner: { name: "Nina, the bush pilot", icon: "🛩️" },
    turns: [
      { speaker: 'them', text: "Welcome aboard! Have you ever seen so many planes on one lake?", pt: "Bem-vindo a bordo! Já viu tantos aviões num lago só?" },
      { speaker: 'you', text: "Never. I read that Lake Hood is the busiest ____ base in the world.", answer: "floatplane", accepted: ["seaplane"], wrong: ["floatplanes", "airplane", "floating"], pt: "Nunca. Li que o Lago Hood é a base de hidroaviões mais movimentada do mundo." },
      { speaker: 'them', text: "That’s right. Did you visit the aviation museum?", pt: "Isso mesmo. Vocês visitaram o museu de aviação?" },
      { speaker: 'you', text: "Yes, yesterday the pilot showed us the old planes in the ____.", answer: "hangar", wrong: ["hanger", "hunger", "hangars"], pt: "Sim, ontem o piloto nos mostrou os aviões antigos no hangar." },
      { speaker: 'them', text: "You look a bit pale. Are you OK?", pt: "Você parece meio pálido. Tudo bem?" },
      { speaker: 'you', text: "Honestly? I’m ____ to fly in such a small plane.", answer: "reluctant", accepted: ["nervous", "scared"], wrong: ["relevant", "reluctance", "redundant"], pt: "Sinceramente? Estou relutante em voar num avião tão pequeno." },
      { speaker: 'them', text: "Don’t worry, I’ve done this for twenty years. Here we go!", pt: "Não se preocupe, faço isso há vinte anos. Lá vamos nós!" },
      { speaker: 'you', text: "Wow! In thirty seconds, the floatplane is ____!", answer: "airborne", wrong: ["airport", "inborn", "airbase"], pt: "Uau! Em trinta segundos, o hidroavião já está no ar!" },
      { speaker: 'them', text: "Hold on, it may get bumpy near the peaks.", pt: "Segure firme, pode chacoalhar perto dos picos." },
      { speaker: 'you', text: "Whoa! The small plane hit some ____ over the mountains!", answer: "turbulence", wrong: ["turbulent", "tolerance", "trouble"], pt: "Opa! O aviãozinho pegou turbulência sobre as montanhas!" },
      { speaker: 'them', text: "Look down. Do you see any towns or roads?", pt: "Olhe para baixo. Vê alguma cidade ou estrada?" },
      { speaker: 'you', text: "Almost nothing. Alaska is huge but ____ populated.", answer: "sparsely", accepted: ["thinly"], wrong: ["sparse", "spacious", "separately"], pt: "Quase nada. O Alasca é enorme, mas pouco povoado." },
      { speaker: 'them', text: "Here we are, on the glacier! Meet Tom; he trains the dogs.", pt: "Chegamos, na geleira! Conheça o Tom; ele treina os cães." },
      { speaker: 'you', text: "Nice to meet you! I see the ____ talks to every dog by name.", answer: "musher", wrong: ["mushers", "masher", "usher"], pt: "Prazer! Vejo que o condutor fala com cada cão pelo nome." },
      { speaker: 'them', text: "Listen to them! What’s all that noise?", pt: "Escute só! Que barulheira é essa?" },
      { speaker: 'you', text: "The ____ are howling because they want to run.", answer: "huskies", wrong: ["husky", "hustles", "huskier"], pt: "Os huskies estão uivando porque querem correr." },
      { speaker: 'them', text: "Your turn now. Any advice from the musher?", pt: "Agora é a sua vez. Algum conselho do condutor?" },
      { speaker: 'you', text: "Yes: hold on to the ____ with both hands!", answer: "sled", accepted: ["sledge"], wrong: ["slid", "sleds", "slide"], pt: "Sim: segure no trenó com as duas mãos!" },
      { speaker: 'them', text: "Ha! Do people really race like this?", pt: "Ha! O pessoal corre assim de verdade?" },
      { speaker: 'you', text: "Of course! Every March, teams ____ more than 1,500 kilometers across Alaska.", answer: "mush", wrong: ["mushed", "mash", "rush"], pt: "Claro! Todo mês de março, equipes conduzem trenós por mais de 1.500 quilômetros pelo Alasca." },
      { speaker: 'them', text: "Would you do this again?", pt: "Você faria isso de novo?" },
      { speaker: 'you', text: "Maybe! But I fly in small planes only once in a blue ____.", answer: "moon", wrong: ["mood", "moan", "noon"], pt: "Talvez! Mas só ando de aviãozinho uma vez na vida, outra na morte." },
    ],
  },
})

export const anchorageDialogues: Sense[] = [dlg1]

const dale = { name: "Dale, o gerente durão do aeroporto", icon: "🧾" }

const boss1: Dialogue = {
  scene: "You return your rental car at the airport. Dale, the manager, hands you a bill twice as big as the price you booked.",
  scenePt: "Você devolve o carro alugado no aeroporto. O Dale, o gerente, entrega uma conta com o dobro do preço que você reservou.",
  partner: dale,
  turns: [
    { speaker: 'them', text: "Here’s your final bill. Five hundred and eighty dollars.", pt: "Aqui está a conta final. Quinhentos e oitenta dólares." },
    { speaker: 'you', text: "What? I booked it for three hundred. I think you ____ me for the extra day.", answer: "overcharged", wrong: ["overcharge", "overheard", "recharged"], pt: "O quê? Reservei por trezentos. Acho que vocês me cobraram a mais pelo dia extra." },
    { speaker: 'them', text: "No extra day. But there’s damage to the car: a dent on the door.", pt: "Não tem dia extra. Mas o carro tem dano: um amassado na porta." },
    { speaker: 'you', text: "There’s a small ____ in the door, but it isn’t new. It was there when I picked it up.", answer: "dent", wrong: ["tent", "dents", "dense"], pt: "Há um amassadinho na porta, mas não é novo. Já estava lá quando peguei o carro." },
    { speaker: 'them', text: "I’m afraid we charge for every mark. Rules are rules.", pt: "Receio que cobramos por cada marca. Regra é regra." },
    { speaker: 'you', text: "So it’s company ____: you charge for every scratch? Even old ones?", answer: "policy", wrong: ["polish", "police", "polity"], pt: "Então é norma da empresa: vocês cobram por cada arranhão? Até os antigos?" },
    { speaker: 'them', text: "Two hundred and fifty for the door. That’s the standard price.", pt: "Duzentos e cinquenta pela porta. É o preço padrão." },
    { speaker: 'you', text: "Come on. Three hundred dollars for a tiny scratch is ____.", answer: "unreasonable", accepted: ["unfair", "ridiculous", "outrageous"], wrong: ["reasonable", "unreadable", "unseasonable"], pt: "Ah, por favor. Trezentos dólares por um arranhãozinho é um absurdo." },
    { speaker: 'them', text: "You signed the contract. It’s all there, on page four.", pt: "Você assinou o contrato. Está tudo lá, na página quatro." },
    { speaker: 'you', text: "Lesson learned: before you sign the rental contract, read the fine ____.", answer: "print", wrong: ["prints", "paint", "point"], pt: "Lição aprendida: antes de assinar o contrato de aluguel, leia as letras miúdas." },
    { speaker: 'them', text: "And there’s also the crack in the windshield.", pt: "E ainda tem a trinca no para-brisa." },
    { speaker: 'you', text: "That part is true. A stone from a truck cracked the ____ on the highway.", answer: "windshield", accepted: ["windscreen"], wrong: ["windshields", "windmill", "shield"], pt: "Essa parte é verdade. Uma pedra de um caminhão trincou o para-brisa na estrada." },
    { speaker: 'them', text: "So you agree to pay. Your insurance doesn’t cover everything, you know.", pt: "Então você concorda em pagar. O seu seguro não cobre tudo, sabia?" },
    { speaker: 'you', text: "Wait, and you say the ____ on this rental car is one thousand dollars?", answer: "deductible", accepted: ["excess"], wrong: ["deducted", "detectable", "digestible"], pt: "Espera, e você diz que a franquia deste carro alugado é de mil dólares?" },
    { speaker: 'them', text: "Correct. Also, there’s a forty-dollar fee for using the airport location.", pt: "Correto. Além disso, há uma taxa de quarenta dólares por usar a loja do aeroporto." },
    { speaker: 'you', text: "Nobody told us about the airport ____. First the dent, now this? That’s the last straw!", answer: "surcharge", wrong: ["surcharges", "discharge", "surface"], pt: "Ninguém nos falou da sobretaxa do aeroporto. Primeiro o amassado, agora isso? Foi a gota d’água!" },
    { speaker: 'them', text: "I don’t make the prices, I just follow them.", pt: "Não sou eu que faço os preços, só sigo." },
    { speaker: 'you', text: "Then I ____ on speaking to the manager.", answer: "insist", wrong: ["insists", "assist", "resist"], pt: "Então eu insisto em falar com o gerente." },
    { speaker: 'them', text: "I am the manager. Look, what do you suggest?", pt: "Eu sou o gerente. Olha, o que você sugere?" },
    { speaker: 'you', text: "I won’t pay three hundred dollars. Can you meet me ____? I pay the windshield, you forget the door.", answer: "halfway", wrong: ["half", "highway", "hallway"], pt: "Não vou pagar trezentos dólares. Podemos chegar a um meio-termo? Eu pago o para-brisa, e você esquece a porta." },
    { speaker: 'them', text: "Hmm. I can cancel the door if you pay the windshield and the airport fee.", pt: "Hmm. Posso cancelar a porta se você pagar o para-brisa e a taxa do aeroporto." },
    { speaker: 'you', text: "And the late fee? Could you ____ the late fee? The flight was delayed.", answer: "waive", accepted: ["cancel", "drop"], wrong: ["wave", "waived", "weave"], pt: "E a taxa de atraso? Você poderia dispensar a taxa de atraso? O voo atrasou." },
    { speaker: 'them', text: "All right, all right. No late fee. Deal?", pt: "Tá bom, tá bom. Sem taxa de atraso. Fechado?" },
    { speaker: 'you', text: "You pay for the windshield and we cancel the surcharge? No... but fair ____. Deal!", answer: "enough", wrong: ["tough", "rough", "enter"], pt: "Você paga o para-brisa e nós cancelamos a sobretaxa? Não... mas justo. Fechado!" },
  ],
}

const boss2: Dialogue = {
  scene: "At the gate, Dale announces that your flight to Fairbanks is full. You and your family have no seats.",
  scenePt: "No portão, o Dale anuncia que o seu voo para Fairbanks está lotado. Você e a sua família ficaram sem lugar.",
  partner: dale,
  turns: [
    { speaker: 'them', text: "I’m sorry, there are no more seats on this flight. You’ll have to fly tomorrow.", pt: "Sinto muito, não há mais lugares neste voo. Vocês vão ter que voar amanhã." },
    { speaker: 'you', text: "What? We have tickets! You ____ the flight, so four people couldn’t board?", answer: "overbooked", wrong: ["overbook", "overlooked", "overcooked"], pt: "O quê? Temos passagem! Vocês venderam passagens demais para o voo, então quatro pessoas não puderam embarcar?" },
    { speaker: 'them', text: "It happens. Some passengers don’t show up, so we sell a few extra seats.", pt: "Acontece. Alguns passageiros não aparecem, então vendemos uns lugares a mais." },
    { speaker: 'you', text: "But this changes everything. Our ____ includes Denali, Juneau and the Yukon.", answer: "itinerary", accepted: ["plan", "route"], wrong: ["itineraries", "inventory", "literary"], pt: "Mas isso muda tudo. O nosso roteiro inclui Denali, Juneau e Yukon." },
    { speaker: 'them', text: "I understand, but there’s nothing I can do. The plane is full.", pt: "Entendo, mas não há nada que eu possa fazer. O avião está cheio." },
    { speaker: 'you', text: "I know my rights. If they cancel your flight, they must ____ you. And this is the same thing.", answer: "compensate", accepted: ["pay"], wrong: ["compensated", "complicate", "compete"], pt: "Conheço os meus direitos. Se cancelarem o seu voo, eles têm que te indenizar. E isso é a mesma coisa." },
    { speaker: 'them', text: "We can offer a voucher for two hundred dollars.", pt: "Podemos oferecer um vale de duzentos dólares." },
    { speaker: 'you', text: "A voucher isn’t enough. The airline should ____ me for the hotel night too.", answer: "reimburse", accepted: ["refund", "pay"], wrong: ["reimbursed", "rehearse", "disburse"], pt: "Um vale não basta. A companhia aérea deveria me reembolsar pela noite de hotel também." },
    { speaker: 'them', text: "Hotel? Why do you need a hotel? It’s just one night.", pt: "Hotel? Para que vocês precisam de hotel? É só uma noite." },
    { speaker: 'you', text: "We have a six-hour ____ in Anchorage already, and the kids are exhausted.", answer: "layover", accepted: ["stopover"], wrong: ["leftover", "layovers", "makeover"], pt: "Já temos uma escala de seis horas em Anchorage, e as crianças estão exaustas." },
    { speaker: 'them', text: "Everybody is tired, sir.", pt: "Todo mundo está cansado, senhor." },
    { speaker: 'you', text: "I’m so ____ that I woke up at three in the morning. Please, be human.", answer: "jet-lagged", accepted: ["tired"], wrong: ["jet-setter", "jagged", "lagged"], pt: "Estou com tanto jet lag que acordei às três da manhã. Por favor, seja humano." },
    { speaker: 'them', text: "Look, I’m sorry. The schedule is beyond my control.", pt: "Olha, sinto muito. A programação não depende de mim." },
    { speaker: 'you', text: "I understand that the weather is beyond my ____, but overbooking is your choice.", answer: "control", wrong: ["controls", "contract", "patrol"], pt: "Entendo que o tempo não depende da gente, mas vender passagem a mais é escolha de vocês." },
    { speaker: 'them', text: "Other passengers are angry too, you know.", pt: "Outros passageiros também estão bravos, sabia?" },
    { speaker: 'you', text: "Exactly. Calm down, everyone. We’re all in the same ____. Let’s ask for the same thing.", answer: "boat", wrong: ["boot", "boats", "bath"], pt: "Exatamente. Calma, pessoal. Estamos todos no mesmo barco. Vamos pedir a mesma coisa." },
    { speaker: 'them', text: "Fine. Hotel, dinner, and three hundred dollars each. And our bags stay on the plane.", pt: "Tá bem. Hotel, jantar e trezentos dólares para cada um. E as malas ficam no avião." },
    { speaker: 'you', text: "No way! Last time it took us an hour to ____ our bags. We need them tonight.", answer: "retrieve", accepted: ["get", "collect"], wrong: ["retrieved", "relieve", "retire"], pt: "De jeito nenhum! Da última vez levamos uma hora para recuperar as nossas malas. Precisamos delas hoje à noite." },
    { speaker: 'them', text: "I’ll ask the crew to take them off. Is that acceptable?", pt: "Vou pedir à equipe para tirá-las. Isso é aceitável?" },
    { speaker: 'you', text: "Yes. I think my complaint is completely ____, and I’m glad you listened.", answer: "legitimate", accepted: ["valid", "fair"], wrong: ["legislate", "legitimacy", "intimate"], pt: "Sim. Acho que a minha reclamação é totalmente legítima, e fico feliz que você tenha ouvido." },
    { speaker: 'them', text: "The first flight tomorrow leaves at six a.m. Do you want it?", pt: "O primeiro voo amanhã sai às seis da manhã. Vocês querem?" },
    { speaker: 'you', text: "Six? Ugh. OK, I’ll bite the ____ and take the six a.m. flight.", answer: "bullet", wrong: ["ballot", "bucket", "bullets"], pt: "Seis? Argh. Tá, vou encarar e pegar o voo das seis da manhã." },
    { speaker: 'them', text: "Thank you for your patience. Anything else?", pt: "Obrigado pela paciência. Mais alguma coisa?" },
    { speaker: 'you', text: "Just one thing. I’m going to make a ____ with my travel insurance, so I need all this in writing.", answer: "claim", wrong: ["claims", "clam", "climb"], pt: "Só uma coisa. Vou abrir um pedido de indenização no meu seguro-viagem, então preciso de tudo isso por escrito." },
  ],
}

export const anchorageBosses: Dialogue[] = [boss1, boss2]
