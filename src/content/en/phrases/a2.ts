import { phrase } from '../../helpers.ts'
import type { Sense } from '../../types.ts'

// Everyday phrases for the last cities of the A2 leg: a preview of the B1 format. They are studied
// with the city's words but stay out of the boss and of the city's progress.
// Sentences, notes and translations are original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'A2', ...f })

export const medellinPhrases: Sense[] = [
  p('How’s it going?', 'haʊz ɪt ˈɡoʊɪŋ', 'haʊz ɪt ˈɡəʊɪŋ', {
    definition: 'a friendly way to say hello and ask how someone is',
    definitionPt: 'Você encontra uma amiga no metrô e cumprimenta.',
    translationPt: 'Tudo bem? Como vai?',
    example: { text: 'Hey, Ana! How’s it ____?', answer: 'going', wrong: ['walking', 'making', 'running'], pt: 'Oi, Ana! Tudo bem?' },
    note: 'Resposta comum: "Pretty good, thanks! And you?". Ninguém espera que você conte como está de verdade.',
    topics: ['greetings'],
  }),
  p('Could you give me a hand?', 'kʊd ju ɡɪv mi ə hænd', 'kʊd juː ɡɪv miː ə hænd', {
    definition: 'a polite way to ask someone to help you',
    definitionPt: 'Sua mala está pesada e você pede ajuda para alguém.',
    translationPt: 'Você pode me dar uma mão?',
    example: { text: 'This bag is so heavy. Could you give me a ____?', answer: 'hand', wrong: ['help', 'arm', 'finger'], pt: 'Esta mala está muito pesada. Você pode me dar uma mão?' },
    note: 'give someone a hand = ajudar alguém. "Give me a help" está errado: diga "help me" ou "give me a hand".',
    topics: ['communication'],
  }),
  p('I’m running late', 'aɪm ˈrʌnɪŋ leɪt', 'aɪm ˈrʌnɪŋ leɪt', {
    definition: 'what you say when you will arrive after the time you agreed',
    definitionPt: 'Você vai chegar atrasado e manda mensagem para um amigo.',
    translationPt: 'Estou atrasado',
    example: { text: 'Sorry, I’m ____ late. I’ll be there in ten minutes.', answer: 'running', wrong: ['being', 'doing', 'walking'], pt: 'Desculpa, estou atrasado. Chego em dez minutos.' },
    note: 'I’m running late é o jeito natural de avisar que vai se atrasar; "I’m late" também serve, mas soa mais seco.',
    topics: ['time'],
  }),
  p('What do you recommend?', 'wʌt du ju ˌrekəˈmend', 'wɒt duː juː ˌrekəˈmend', {
    definition: 'a question to ask someone for their advice, for example in a café or restaurant',
    definitionPt: 'Num café, você não sabe o que pedir e pergunta ao atendente.',
    translationPt: 'O que você recomenda?',
    example: { text: 'Everything looks good. What do you ____?', answer: 'recommend', accepted: ['suggest'], wrong: ['indicate', 'tell', 'advice'], pt: 'Tudo parece bom. O que você recomenda?' },
    note: 'Em inglês não se usa indicate para "indicar" um lugar ou prato: diga recommend ou suggest.',
    topics: ['food', 'communication'],
  }),
  p('Take care!', 'teɪk ker', 'teɪk keə', {
    definition: 'a friendly way to say goodbye',
    definitionPt: 'Você se despede de um amigo que vai viajar.',
    translationPt: 'Se cuida!',
    example: { text: 'Bye, see you next week. Take ____!', answer: 'care', wrong: ['caution', 'attention', 'cares'], pt: 'Tchau, até semana que vem. Se cuida!' },
    topics: ['greetings'],
  }),
]

export const cartagenaPhrases: Sense[] = [
  p('How much is it?', 'haʊ mʌtʃ ɪz ɪt', 'haʊ mʌtʃ ɪz ɪt', {
    definition: 'a question to ask the price of something',
    definitionPt: 'Numa barraca da cidade antiga, você quer saber o preço de um chapéu.',
    translationPt: 'Quanto custa?',
    example: { text: 'I love this hat. How ____ is it?', answer: 'much', wrong: ['many', 'cost', 'price'], pt: 'Adorei este chapéu. Quanto custa?' },
    note: 'Para preço é sempre how much. How many é para contar coisas: how many hats?',
    topics: ['money'],
  }),
  p('Is that your best price?', 'ɪz ðæt jʊr best praɪs', 'ɪz ðæt jɔː best praɪs', {
    definition: 'a polite way to ask a seller for a lower price',
    definitionPt: 'O vendedor pediu caro e você tenta um desconto.',
    translationPt: 'Esse é o seu melhor preço?',
    example: { text: 'Twenty dollars? Is that your ____ price?', answer: 'best', accepted: ['final', 'lowest'], wrong: ['better', 'more', 'good'], pt: 'Vinte dólares? Esse é o seu melhor preço?' },
    note: 'Pechinchar é normal em feiras e mercados, mas não em lojas com preço na etiqueta.',
    topics: ['money'],
  }),
  p('It’s boiling!', 'ɪts ˈbɔɪlɪŋ', 'ɪts ˈbɔɪlɪŋ', {
    definition: 'an informal way to say that the weather is very hot',
    definitionPt: 'O sol do Caribe está forte e você comenta com um amigo.',
    translationPt: 'Está um calor de rachar!',
    example: { text: 'Let’s go to the beach. It’s ____ today!', answer: 'boiling', accepted: ['hot', 'roasting', 'scorching'], wrong: ['burning', 'cooking', 'heating'], pt: 'Vamos à praia. Está um calor de rachar hoje!' },
    note: 'boiling quer dizer "fervendo". O contrário, para um frio enorme, é "It’s freezing!".',
    topics: ['nature', 'descriptions'],
  }),
  p('Can I get the check, please?', 'kæn aɪ ɡet ðə tʃek pliːz', 'kən aɪ ɡet ðə tʃek pliːz', {
    definition: 'a polite way to ask for the bill in a restaurant',
    definitionPt: 'Você terminou o jantar e quer pagar.',
    translationPt: 'Pode trazer a conta, por favor?',
    example: { text: 'We’re done, thank you. Can I get the ____, please?', answer: 'check', accepted: ['bill'], wrong: ['account', 'count', 'note'], pt: 'Terminamos, obrigado. Pode trazer a conta, por favor?' },
    note: 'check é o americano; no Reino Unido se diz bill. Account é conta de banco, não a do restaurante.',
    topics: ['food', 'money'],
  }),
  p('No worries', 'noʊ ˈwɝːiz', 'nəʊ ˈwʌriz', {
    definition: 'a relaxed answer to thank you or sorry',
    definitionPt: 'Alguém agradece por você ter esperado.',
    translationPt: 'Sem problemas, de nada',
    example: { text: '“Thanks for waiting!” “No ____, take your time.”', answer: 'worries', accepted: ['problem'], wrong: ['nothing', 'thanks', 'matter'], pt: '“Obrigado por esperar!” “Sem problemas, fique à vontade.”' },
    note: 'Serve para obrigado e para desculpa. "Of nothing" (de nada traduzido ao pé da letra) não existe em inglês.',
    topics: ['communication'],
  }),
]

export const panamaPhrases: Sense[] = [
  p('I’m here on vacation', 'aɪm hɪr ɑːn veɪˈkeɪʃən', 'aɪm hɪə ɒn vəˈkeɪʃn', {
    definition: 'what you answer when an immigration officer asks why you are visiting',
    definitionPt: 'Na imigração, o oficial pergunta o motivo da sua viagem.',
    translationPt: 'Estou aqui de férias',
    example: { text: '“What’s the purpose of your visit?” “I’m here on ____.”', answer: 'vacation', accepted: ['holiday', 'business'], wrong: ['vacations', 'travel', 'tourism'], pt: '“Qual o motivo da sua visita?” “Estou aqui de férias.”' },
    note: 'Sem s: on vacation. No Reino Unido se diz on holiday. Se for a trabalho: I’m here on business.',
    topics: ['transport', 'communication'],
  }),
  p('Here you go', 'hɪr ju ɡoʊ', 'hɪə juː ɡəʊ', {
    definition: 'what you say when you give something to someone',
    definitionPt: 'O oficial pede seu passaporte e você entrega.',
    translationPt: 'Aqui está',
    example: { text: '“Passport, please.” “Sure, ____ you go.”', answer: 'here', wrong: ['there', 'take', 'this'], pt: '“Passaporte, por favor.” “Claro, aqui está.”' },
    note: 'Também se diz "Here you are". Os dois servem para entregar qualquer coisa.',
    topics: ['communication'],
  }),
  p('Excuse me', 'ɪkˈskjuːz mi', 'ɪkˈskjuːz miː', {
    definition: 'a polite way to get someone’s attention before you ask something',
    definitionPt: 'Você quer perguntar o caminho para alguém no porto.',
    translationPt: 'Com licença',
    example: { text: '____ me, where is the gate for the boat tour?', answer: 'Excuse', wrong: ['Permission', 'Sorry', 'Help'], pt: 'Com licença, onde fica o portão do passeio de barco?' },
    note: 'Para chamar a atenção, excuse me. "Permission" é tradução literal de "com licença" e não funciona.',
    topics: ['communication', 'places'],
  }),
  p('I’m just looking', 'aɪm dʒʌst ˈlʊkɪŋ', 'aɪm dʒʌst ˈlʊkɪŋ', {
    definition: 'what you tell a shop assistant when you do not need help yet',
    definitionPt: 'Na loja do aeroporto, o vendedor oferece ajuda.',
    translationPt: 'Só estou olhando',
    example: { text: '“Can I help you?” “No, thanks. I’m just ____.”', answer: 'looking', accepted: ['browsing'], wrong: ['seeing', 'watching', 'viewing'], pt: '“Posso ajudar?” “Não, obrigado. Só estou olhando.”' },
    topics: ['money', 'communication'],
  }),
  p('That makes sense', 'ðæt meɪks sens', 'ðæt meɪks sens', {
    definition: 'what you say when you understand an explanation',
    definitionPt: 'O guia explica como funcionam as eclusas e você entende.',
    translationPt: 'Faz sentido',
    example: { text: '“The ships wait here until the lock fills up.” “Oh, that ____ sense.”', answer: 'makes', wrong: ['does', 'has', 'gives'], pt: '“Os navios esperam aqui até a eclusa encher.” “Ah, faz sentido.”' },
    note: 'make sense = fazer sentido. Nunca "have sense".',
    topics: ['communication'],
  }),
]
