import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Memphis (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const memphisPhrases: Sense[] = [
  p('Let’s get this party started!', 'lets ɡet ðɪs ˈpɑːrti ˈstɑːrtɪd', 'lets ɡet ðɪs ˈpɑːti ˈstɑːtɪd', {
    definition: 'what you say when you want the fun to begin now',
    definitionPt: 'A banda subiu no palco e você quer que a festa comece já.',
    translationPt: 'Vamos começar a festa!',
    example: { text: 'The band is here! Let’s get this party ____!', answer: 'started', wrong: ['start', 'starting', 'starts of'], pt: 'A banda chegou! Vamos começar a festa!' },
    topics: ['music', 'feelings'],
  }),
  p('Dig in!', 'dɪɡ ɪn', 'dɪɡ ɪn', {
    definition: 'start eating, the food is ready',
    definitionPt: 'A comida chegou à mesa e você chama todo mundo para atacar.',
    translationPt: 'Podem atacar! Bom apetite!',
    example: { text: 'The ribs are on the table. Dig ____!', answer: 'in', wrong: ['on', 'into of', 'inside'], pt: 'A costela está na mesa. Podem atacar!' },
    note: 'Dig é cavar: “cavar” no prato é começar a comer com vontade.',
    topics: ['food'],
  }),
  p('Can I get a napkin?', 'kæn aɪ ɡet ə ˈnæpkɪn', 'kæn aɪ ɡet ə ˈnæpkɪn', {
    definition: 'a polite question to ask for a piece of paper to clean your hands and mouth',
    definitionPt: 'As suas mãos estão cheias de molho barbecue.',
    translationPt: 'Pode me dar um guardanapo?',
    example: { text: 'My hands are full of sauce. Can I get a ____?', answer: 'napkin', wrong: ['napkins', 'nap', 'kitchen'], pt: 'As minhas mãos estão cheias de molho. Pode me dar um guardanapo?' },
    topics: ['food', 'communication'],
  }),
  p('This place is packed', 'ðɪs pleɪs ɪz pækt', 'ðɪs pleɪs ɪz pækt', {
    definition: 'there are too many people here',
    definitionPt: 'O bar está tão cheio que não dá nem para entrar.',
    translationPt: 'Este lugar está lotado',
    example: { text: 'We can’t get in. This place is ____!', answer: 'packed', wrong: ['pack', 'packing', 'picked'], pt: 'Não dá para entrar. Este lugar está lotado!' },
    topics: ['places', 'descriptions'],
  }),
  p('I can’t believe my eyes', 'aɪ kænt bɪˈliːv maɪ aɪz', 'aɪ kɑːnt bɪˈliːv maɪ aɪz', {
    definition: 'what you say when you see something so surprising that it doesn’t look real',
    definitionPt: 'Você vê uma coisa tão surpreendente que parece mentira.',
    translationPt: 'Não acredito no que estou vendo',
    example: { text: 'Is that the real Elvis? I can’t believe my ____!', answer: 'eyes', wrong: ['eye', 'ice', 'eyed'], pt: 'Aquele é o Elvis de verdade? Não acredito no que estou vendo!' },
    topics: ['feelings'],
  }),
  p('It gave me chills', 'ɪt ɡeɪv mi tʃɪlz', 'ɪt ɡeɪv mi tʃɪlz', {
    definition: 'it touched me so much that I felt a little cold and shaky',
    definitionPt: 'Uma música ou um lugar emocionou tanto que deu até um frio na espinha.',
    translationPt: 'Me deu arrepios',
    example: { text: 'The museum was so powerful. It gave me ____.', answer: 'chills', wrong: ['chill', 'cold of', 'chilly'], pt: 'O museu foi tão forte. Me deu arrepios.' },
    topics: ['feelings'],
  }),
  p('Keep the change', 'kiːp ðə tʃeɪndʒ', 'kiːp ðə tʃeɪndʒ', {
    definition: 'you don’t need to give me money back; the rest is a tip',
    definitionPt: 'Você paga com uma nota maior e deixa o troco de gorjeta.',
    translationPt: 'Pode ficar com o troco',
    example: { text: 'Here’s twenty dollars. Keep the ____!', answer: 'change', wrong: ['changes', 'exchange', 'money of'], pt: 'Aqui estão vinte dólares. Pode ficar com o troco!' },
    topics: ['money'],
  }),
  p('What a legend!', 'wʌt ə ˈledʒənd', 'wɒt ə ˈledʒənd', {
    definition: 'what you say about someone who is amazing and that people will always remember',
    definitionPt: 'Um músico velhinho toca três horas sem parar.',
    translationPt: 'Que lenda!',
    example: { text: 'He played for three hours at eighty years old! What a ____!', answer: 'legend', wrong: ['legendary', 'legends', 'lemon'], pt: 'Ele tocou três horas com oitenta anos! Que lenda!' },
    topics: ['people', 'feelings'],
  }),
  p('Never give up', 'ˈnevɚ ɡɪv ʌp', 'ˈnevə ɡɪv ʌp', {
    definition: 'don’t stop trying, even when it is very hard',
    definitionPt: 'Você quer dar força para alguém que está passando por uma dificuldade.',
    translationPt: 'Nunca desista',
    example: { text: 'It’s hard, but never give ____.', answer: 'up', wrong: ['down', 'off', 'upper'], pt: 'É difícil, mas nunca desista.' },
    topics: ['feelings', 'communication'],
  }),
  p('Take your time', 'teɪk jɚ taɪm', 'teɪk jə taɪm', {
    definition: 'do it slowly, there is no hurry',
    definitionPt: 'Alguém está apressado, mas não precisa correr.',
    translationPt: 'Sem pressa, vá com calma',
    example: { text: 'There’s no hurry. Take your ____.', answer: 'time', wrong: ['times', 'hour', 'tame'], pt: 'Não tem pressa. Vá com calma.' },
    topics: ['time', 'communication'],
  }),
]

const barbecueJoint: Sense = dialogue('memphis-barbecue', 'Memphis barbecue', {
  cefr: 'B1',
  summaryPt: 'Na churrascaria: a costela sem molho, o tempero seco, a defumação e o guardanapo',
  topics: ['food', 'places'],
  dialogue: {
    scene: 'You and your friends have lunch at a famous barbecue restaurant in a small alley.',
    scenePt: 'Você e os seus amigos almoçam numa churrascaria famosa num beco.',
    partner: { name: 'Mama Lou, a dona da churrascaria', icon: '👩🏾' },
    turns: [
      { speaker: 'them', text: 'Welcome, baby! Sit down. What do you want?', pt: 'Bem-vindo, querido! Sente aí. O que vai querer?' },
      { speaker: 'you', text: 'Hi! A big plate of pork ____ with no sauce, please.', answer: 'ribs', wrong: ['rib of', 'robs', 'ribbons'], pt: 'Oi! Um pratão de costela de porco sem molho, por favor.' },
      { speaker: 'them', text: 'No sauce? Good choice. In Memphis we use a dry rub.', pt: 'Sem molho? Boa escolha. Em Memphis a gente usa tempero seco.' },
      { speaker: 'you', text: 'I saw it in the kitchen. The cook ____ salt, sugar and spices on the ribs.', answer: 'rubbed', accepted: ['put'], wrong: ['rub', 'robbed', 'rubbing'], pt: 'Eu vi na cozinha. O cozinheiro esfregou sal, açúcar e temperos nas costelas.' },
      { speaker: 'them', text: 'And then the fire does the rest.', pt: 'E depois o fogo faz o resto.' },
      { speaker: 'you', text: 'I know! In Memphis, they ____ the ribs slowly for many hours.', answer: 'smoke', accepted: ['cook'], wrong: ['smokes', 'smoky', 'smock'], pt: 'Eu sei! Em Memphis, eles defumam as costelas devagar por muitas horas.' },
      { speaker: 'them', text: 'Here they are, hot from the fire!', pt: 'Aqui estão, quentinhas do fogo!' },
      { speaker: 'you', text: 'Thanks! Come on, guys. The ribs are on the table. Dig ____!', answer: 'in', wrong: ['on', 'into of', 'inside'], pt: 'Obrigado! Vamos, pessoal. A costela está na mesa. Podem atacar!' },
      { speaker: 'them', text: 'So? How are they?', pt: 'E aí? Como estão?' },
      { speaker: 'you', text: 'Wow! The ribs were so ____ that the meat fell off the bone.', answer: 'tender', accepted: ['soft'], wrong: ['tenderly', 'tinder', 'tend'], pt: 'Nossa! A costela estava tão macia que a carne soltava do osso.' },
      { speaker: 'them', text: 'Now try my sauce, on the side.', pt: 'Agora prove o meu molho, à parte.' },
      { speaker: 'you', text: 'Mmm! The barbecue sauce is sweet and ____.', answer: 'tangy', accepted: ['sour'], wrong: ['tango', 'tang of', 'tingly'], pt: 'Hum! O molho barbecue é doce e azedinho.' },
      { speaker: 'them', text: 'Ha! Your hands are a mess, baby.', pt: 'Ha! As suas mãos estão uma bagunça, querido.' },
      { speaker: 'you', text: 'I know! My hands are full of sauce. Can I get a ____?', answer: 'napkin', wrong: ['napkins', 'nap', 'kitchen'], pt: 'Eu sei! As minhas mãos estão cheias de molho. Pode me dar um guardanapo?' },
      { speaker: 'them', text: 'Here you go. Enjoy!', pt: 'Aqui está. Bom apetite!' },
    ],
  },
})

const bealeStreet: Sense = dialogue('memphis-beale-street', 'A night on Beale Street', {
  cefr: 'B1',
  summaryPt: 'Na Beale Street: o blues em todo bar, o clube lotado, a gaita e o troco de gorjeta',
  topics: ['music', 'places'],
  dialogue: {
    scene: 'At night, you walk down Beale Street looking for a blues club.',
    scenePt: 'À noite, você desce a Beale Street procurando um clube de blues.',
    partner: { name: 'Marcus, o porteiro do clube', icon: '🧑🏿' },
    turns: [
      { speaker: 'them', text: 'Hey, welcome to Beale Street! Looking for live music?', pt: 'Ei, bem-vindo à Beale Street! Procurando música ao vivo?' },
      { speaker: 'you', text: 'Yes! On Beale Street, you can hear the ____ in every bar, right?', answer: 'blues', wrong: ['blue', 'blows', 'bluest'], pt: 'Sim! Na Beale Street, dá para ouvir blues em todo bar, né?' },
      { speaker: 'them', text: 'That’s right. But this club is full tonight.', pt: 'Isso mesmo. Mas este clube está cheio hoje.' },
      { speaker: 'you', text: 'Oh no. We can’t get in. This place is ____!', answer: 'packed', wrong: ['pack', 'packing', 'picked'], pt: 'Ah, não. Não dá para entrar. Este lugar está lotado!' },
      { speaker: 'them', text: 'Wait, I’ll find you a table. Do you hear that old man?', pt: 'Espere, vou achar uma mesa para vocês. Está ouvindo aquele velhinho?' },
      { speaker: 'you', text: 'Yes! Last night, the old man played the ____ and sang the blues, too.', answer: 'harmonica', wrong: ['harmonicas', 'harmony', 'harmonic'], pt: 'Estou! Ontem à noite, o velhinho também tocou gaita e cantou blues.' },
      { speaker: 'them', text: 'The blues is real music. It talks about hard times.', pt: 'O blues é música de verdade. Fala de tempos difíceis.' },
      { speaker: 'you', text: 'I agree. The blues has a ____ and honest sound.', answer: 'gritty', accepted: ['raw'], wrong: ['grit', 'pretty', 'greedy'], choiceOnly: true, pt: 'Concordo. O blues tem um som cru e sincero.' },
      { speaker: 'them', text: 'Here’s your table. That’s ten dollars each.', pt: 'Aqui está a mesa. São dez dólares cada.' },
      { speaker: 'you', text: 'Here’s twenty dollars. Keep the ____!', answer: 'change', wrong: ['changes', 'exchange', 'money of'], pt: 'Aqui estão vinte dólares. Pode ficar com o troco!' },
      { speaker: 'them', text: 'Thanks! Enjoy the show. Look, the band is coming on stage.', pt: 'Obrigado! Aproveitem o show. Olhe, a banda está subindo no palco.' },
      { speaker: 'you', text: 'The band is here! Let’s get this party ____!', answer: 'started', wrong: ['start', 'starting', 'starts of'], pt: 'A banda chegou! Vamos começar a festa!' },
    ],
  },
})

const hotelDucks: Sense = dialogue('memphis-hotel-ducks', 'The ducks of the hotel', {
  cefr: 'B1',
  summaryPt: 'No hotel dos patos: o chafariz do saguão, o tapete vermelho e um passeio sem pressa',
  topics: ['animals', 'places'],
  dialogue: {
    scene: 'In an old hotel in Memphis, ducks walk to the fountain in the lobby every morning. You ask the receptionist about it.',
    scenePt: 'Num hotel antigo de Memphis, patos andam até o chafariz do saguão toda manhã. Você pergunta à recepcionista.',
    partner: { name: 'Ellen, a recepcionista do hotel', icon: '👩🏼‍💼' },
    turns: [
      { speaker: 'them', text: 'Good morning! Are you here for the ducks?', pt: 'Bom dia! Você veio pelos patos?' },
      { speaker: 'you', text: 'Yes! Every morning, five ____ walk to the fountain in the hotel lobby, right?', answer: 'ducks', wrong: ['duck', 'docks', 'dukes'], pt: 'Vim! Toda manhã, cinco patos andam até o chafariz do saguão do hotel, né?' },
      { speaker: 'them', text: 'Yes! At eleven o’clock, they come down in the elevator.', pt: 'Isso! Às onze horas, eles descem no elevador.' },
      { speaker: 'you', text: 'And then the ducks walk on a red ____, like movie stars.', answer: 'carpet', accepted: ['rug'], wrong: ['carpets', 'carrot', 'car pet of'], pt: 'E aí os patos andam num tapete vermelho, como estrelas de cinema.' },
      { speaker: 'them', text: 'Look, here they come!', pt: 'Olhe, lá vêm eles!' },
      { speaker: 'you', text: 'Is that real? I can’t believe my ____!', answer: 'eyes', wrong: ['eye', 'ice', 'eyed'], pt: 'Isso é de verdade? Não acredito no que estou vendo!' },
      { speaker: 'them', text: 'Ha! And now they jump into the water. They stay until five.', pt: 'Ha! E agora eles pulam na água. Ficam até as cinco.' },
      { speaker: 'you', text: 'How nice! The ducks swim in the ____ all day.', answer: 'fountain', wrong: ['fountains', 'mountain', 'fount of'], pt: 'Que graça! Os patos nadam no chafariz o dia inteiro.' },
      { speaker: 'them', text: 'Are you going to Graceland today?', pt: 'Você vai a Graceland hoje?' },
      { speaker: 'you', text: 'Yes, we are going there after lunch.', wrong: ['Yes, we are going to there after lunch.', 'Yes, we go there after of lunch.', 'Yes, we are going there after the lunch of.'], pt: 'Vou, a gente vai lá depois do almoço.' },
      { speaker: 'them', text: 'There are always many people there. Don’t hurry.', pt: 'Sempre tem muita gente lá. Não se apresse.' },
      { speaker: 'you', text: 'Thanks! I always tell my friends: there’s no hurry. Take your ____.', answer: 'time', wrong: ['times', 'hour', 'tame'], pt: 'Obrigado! Eu sempre digo aos meus amigos: não tem pressa. Vá com calma.' },
    ],
  },
})

export const memphisDialogues: Sense[] = [barbecueJoint, bealeStreet, hotelDucks]

const vince = { name: 'Vince, o sósia do Elvis', icon: '🕺🏻' }

const kingOfRock: Dialogue = {
  scene: 'In front of a small recording studio, you meet Vince, an Elvis impersonator with a white jumpsuit and big sunglasses.',
  scenePt: 'Na frente de um pequeno estúdio de gravação, você conhece o Vince, um sósia do Elvis de macacão branco e óculos escuros enormes.',
  partner: vince,
  turns: [
    { speaker: 'them', text: 'Well, hello there! I’m Vince. People say I look like the King of Rock and Roll.', pt: 'Ora, olá! Sou o Vince. Dizem que eu pareço o Rei do Rock.' },
    { speaker: 'you', text: 'You do! You grew long ____ to look like Elvis, right?', answer: 'sideburns', wrong: ['sideburn of', 'sideboards', 'side burns of'], pt: 'Parece mesmo! Você deixou crescer costeletas compridas para ficar parecido com o Elvis, né?' },
    { speaker: 'them', text: 'Thank you, thank you very much! Come, let me show you where it all began.', pt: 'Obrigado, muito obrigado! Venha, deixe eu mostrar onde tudo começou.' },
    { speaker: 'you', text: 'I know this place! Elvis recorded his first song in a small ____ in Memphis.', answer: 'studio', wrong: ['studios', 'stadium', 'study'], pt: 'Eu conheço este lugar! O Elvis gravou a primeira música num estúdio pequeno em Memphis.' },
    { speaker: 'them', text: 'Yes, in 1954. He was just a young man who drove a truck.', pt: 'Sim, em 1954. Ele era só um rapaz que dirigia caminhão.' },
    { speaker: 'you', text: 'And the ____ heard the young truck driver and gave him a chance.', answer: 'producer', wrong: ['product', 'producers', 'produce'], pt: 'E o produtor ouviu o jovem caminhoneiro e deu uma chance para ele.' },
    { speaker: 'them', text: 'Right! Then he went on TV. And he moved like this!', pt: 'Isso! Depois ele foi para a TV. E se mexia assim!' },
    { speaker: 'you', text: 'Ha! In the 1950s, Elvis ____ his hips on TV, and parents were shocked.', answer: 'gyrated', accepted: ['shook', 'moved'], wrong: ['gyrate', 'girated of', 'generated'], pt: 'Ha! Nos anos 1950, Elvis rebolava na TV, e os pais ficavam chocados.' },
    { speaker: 'them', text: 'The kids loved it. Their parents hated it.', pt: 'Os jovens adoravam. Os pais detestavam.' },
    { speaker: 'you', text: 'Of course. Rock and roll was the music of ____ teenagers.', answer: 'rebellious', accepted: ['young'], wrong: ['rebel of', 'rebellion', 'religious'], pt: 'Claro. O rock era a música dos adolescentes rebeldes.' },
    { speaker: 'them', text: 'And the girls screamed and cried!', pt: 'E as garotas gritavam e choravam!' },
    { speaker: 'you', text: 'Yes! Elvis was the ____ of millions of teenagers.', answer: 'idol', accepted: ['hero'], wrong: ['idle', 'idols', 'idea'], pt: 'É! O Elvis era o ídolo de milhões de adolescentes.' },
    { speaker: 'them', text: 'The young people wanted to be different from their parents.', pt: 'Os jovens queriam ser diferentes dos pais.' },
    { speaker: 'you', text: 'I know. Rock and roll was music for teenagers who wanted to ____ against their parents.', answer: 'rebel', accepted: ['fight'], wrong: ['rebels', 'rabble', 'revel'], pt: 'Eu sei. O rock era a música dos adolescentes que queriam se rebelar contra os pais.' },
    { speaker: 'them', text: 'And look at my moves! Turn, and point!', pt: 'E olhe os meus passos! Gira, e aponta!' },
    { speaker: 'you', text: 'Wow! You ____ on one foot and pointed at the crowd, just like him!', answer: 'swiveled', accepted: ['swivelled', 'turned', 'spun'], wrong: ['swivel', 'shoveled', 'swiveling'], pt: 'Uau! Você girou num pé só e apontou para o público, igualzinho a ele!' },
    { speaker: 'them', text: 'Ha! He was a true artist.', pt: 'Ha! Ele era um artista de verdade.' },
    { speaker: 'you', text: 'Yes. He was a ____ great singer.', answer: 'truly', accepted: ['really'], wrong: ['true', 'truely', 'trulier'], pt: 'É. Ele foi um cantor verdadeiramente genial.' },
  ],
}

const graceland: Dialogue = {
  scene: 'Vince takes you to Graceland, Elvis’s house, which is a museum today, full of fans from all over the world.',
  scenePt: 'O Vince leva você a Graceland, a casa do Elvis, que hoje é um museu cheio de fãs do mundo inteiro.',
  partner: vince,
  turns: [
    { speaker: 'them', text: 'Today, we go to Graceland, the house of the King. Look at all these people!', pt: 'Hoje, vamos a Graceland, a casa do Rei. Olhe quanta gente!' },
    { speaker: 'you', text: 'I know! For his fans, a trip to Graceland is a ____.', answer: 'pilgrimage', wrong: ['pilgrim', 'pilgrimages', 'pill image'], pt: 'Eu sei! Para os fãs dele, uma viagem a Graceland é uma peregrinação.' },
    { speaker: 'them', text: 'Some come from Japan, from Brazil, from everywhere!', pt: 'Uns vêm do Japão, do Brasil, de todo lugar!' },
    { speaker: 'you', text: 'And they wait for hours. Yesterday the fans waited ____ in the rain to see Graceland.', answer: 'patiently', accepted: ['calmly'], wrong: ['patient', 'patiencely', 'impatient'], pt: 'E esperam por horas. Ontem os fãs esperaram pacientemente na chuva para ver Graceland.' },
    { speaker: 'them', text: 'Look at his stage clothes in the museum.', pt: 'Olhe as roupas de palco dele no museu.' },
    { speaker: 'you', text: 'Wow! In the 1970s, Elvis wore a white ____ with rhinestones.', answer: 'jumpsuit', accepted: ['suit'], wrong: ['jumper of', 'jumpsuits', 'swimsuit'], pt: 'Uau! Nos anos 1970, o Elvis usava um macacão branco com strass.' },
    { speaker: 'them', text: 'Shiny, right? Big belts, big collars...', pt: 'Brilhante, né? Cinto grandão, gola grandona...' },
    { speaker: 'you', text: 'Ha! Elvis wore ____ clothes in his shows, and everybody loved it.', answer: 'outrageous', accepted: ['crazy', 'flashy'], wrong: ['outrage', 'courageous', 'outrageously'], pt: 'Ha! O Elvis usava roupas extravagantes nos shows, e todo mundo adorava.' },
    { speaker: 'them', text: 'And every August, there is a special night here.', pt: 'E todo mês de agosto tem uma noite especial aqui.' },
    { speaker: 'you', text: 'Yes! Every August, fans hold a ____ to Elvis with candles.', answer: 'tribute', wrong: ['tributes', 'tribe', 'attribute'], pt: 'Isso! Todo mês de agosto, os fãs fazem uma homenagem ao Elvis com velas.' },
    { speaker: 'them', text: 'And many people dress like him. Like me!', pt: 'E muita gente se veste igual a ele. Como eu!' },
    { speaker: 'you', text: 'Of course! Yesterday, an Elvis ____ sang his famous songs in front of the hotel.', answer: 'impersonator', wrong: ['impersonate', 'impostor of', 'impersonation'], pt: 'Claro! Ontem, um sósia do Elvis cantou as músicas famosas dele na frente do hotel.' },
    { speaker: 'them', text: 'Was it me? Ha! The King died in 1977, but...', pt: 'Era eu? Ha! O Rei morreu em 1977, mas...' },
    { speaker: 'you', text: 'But his songs will live ____.', answer: 'forever', wrong: ['ever', 'for every', 'never'], pt: 'Mas as músicas dele vão viver para sempre.' },
    { speaker: 'them', text: 'That’s right. You know, he started singing in church.', pt: 'Isso mesmo. Sabe, ele começou cantando na igreja.' },
    { speaker: 'you', text: 'Like other stars! Many great soul singers started by singing ____ in church.', answer: 'gospel', wrong: ['gospels', 'gossip', 'gospel of'], pt: 'Como outras estrelas! Muitos grandes cantores de soul começaram cantando gospel na igreja.' },
    { speaker: 'them', text: 'Come to church with me on Sunday. The music is amazing.', pt: 'Venha à igreja comigo no domingo. A música é incrível.' },
    { speaker: 'you', text: 'Yes! Last Sunday, the church ____ sang so loudly that the walls shook.', answer: 'choir', wrong: ['choirs', 'chair', 'core'], pt: 'Vou! No domingo passado, o coral da igreja cantou tão alto que as paredes tremeram.' },
  ],
}

const civilRights: Dialogue = {
  scene: 'On your last day, Vince takes off his sunglasses and takes you to the National Civil Rights Museum.',
  scenePt: 'No seu último dia, o Vince tira os óculos escuros e leva você ao Museu Nacional dos Direitos Civis.',
  partner: vince,
  turns: [
    { speaker: 'them', text: 'Today, no jokes, my friend. Let’s visit a very important place.', pt: 'Hoje, sem brincadeiras, meu amigo. Vamos visitar um lugar muito importante.' },
    { speaker: 'you', text: 'I know. The civil rights museum is in an old ____.', answer: 'motel', accepted: ['hotel'], wrong: ['motels', 'model', 'metal'], pt: 'Eu sei. O museu dos direitos civis fica num antigo hotel de estrada.' },
    { speaker: 'them', text: 'Yes, the Lorraine Motel. Do you know what happened here?', pt: 'Isso, o Lorraine Motel. Você sabe o que aconteceu aqui?' },
    { speaker: 'you', text: 'Yes. A man ____ Martin Luther King Jr. at a motel in Memphis in 1968.', answer: 'assassinated', accepted: ['killed', 'shot'], wrong: ['assassin', 'assassinate', 'associated'], pt: 'Sei. Um homem assassinou Martin Luther King Jr. num motel em Memphis, em 1968.' },
    { speaker: 'them', text: 'Right. He came to Memphis to help some workers.', pt: 'Isso. Ele veio a Memphis para ajudar uns trabalhadores.' },
    { speaker: 'you', text: 'I know. In 1968, the ____ workers of Memphis stopped working for better pay.', answer: 'garbage', accepted: ['sanitation'], wrong: ['garage', 'garbages', 'cabbage'], pt: 'Eu sei. Em 1968, os lixeiros de Memphis pararam de trabalhar por salários melhores.' },
    { speaker: 'them', text: 'Yes. They carried signs that said: I AM A MAN.', pt: 'Isso. Eles levavam cartazes que diziam: EU SOU UM HOMEM.' },
    { speaker: 'you', text: 'It’s still true today: in this city, workers ____ when their pay is too low.', answer: 'strike', accepted: ['protest'], wrong: ['strikes', 'struck of', 'stroke'], pt: 'Isso ainda vale hoje: nesta cidade, os trabalhadores fazem greve quando o salário é baixo demais.' },
    { speaker: 'them', text: 'Before all this, life here was very hard for Black people.', pt: 'Antes disso tudo, a vida aqui era muito difícil para os negros.' },
    { speaker: 'you', text: 'I know. Old laws ____ Black and white people in schools and restaurants.', answer: 'segregated', accepted: ['separated'], wrong: ['segregate', 'aggregated', 'segregation'], pt: 'Eu sei. Leis antigas segregavam negros e brancos nas escolas e nos restaurantes.' },
    { speaker: 'them', text: 'And people fought back, but without violence.', pt: 'E as pessoas reagiram, mas sem violência.' },
    { speaker: 'you', text: 'I read about it. People ____ the buses because Black passengers had to sit in the back.', answer: 'boycotted', accepted: ['avoided'], wrong: ['boycott', 'boy caught', 'bycotted'], pt: 'Eu li sobre isso. As pessoas boicotaram os ônibus porque os passageiros negros tinham que sentar no fundo.' },
    { speaker: 'them', text: 'Yes. And King never used violence.', pt: 'Isso. E o King nunca usou violência.' },
    { speaker: 'you', text: 'That’s right. Martin Luther King Jr. believed in ____ protest.', answer: 'nonviolent', accepted: ['peaceful'], wrong: ['violent', 'non violence of', 'nonviolence'], pt: 'É verdade. Martin Luther King Jr. acreditava no protesto pacífico.' },
    { speaker: 'them', text: 'He wanted the same rights for everyone.', pt: 'Ele queria os mesmos direitos para todo mundo.' },
    { speaker: 'you', text: 'Yes. Martin Luther King Jr. fought for ____ between Black and white Americans.', answer: 'equality', accepted: ['justice'], wrong: ['equal of', 'quality', 'equally'], pt: 'Sim. Martin Luther King Jr. lutou pela igualdade entre negros e brancos americanos.' },
    { speaker: 'them', text: 'This museum makes everybody quiet.', pt: 'Este museu deixa todo mundo em silêncio.' },
    { speaker: 'you', text: 'It’s true. I was ____ moved by the museum.', answer: 'deeply', accepted: ['very'], wrong: ['deep', 'deeper', 'dearly'], pt: 'É verdade. Fiquei profundamente emocionado com o museu.' },
    { speaker: 'them', text: 'Let’s walk to the river and think a little.', pt: 'Vamos caminhar até o rio e pensar um pouco.' },
    { speaker: 'you', text: 'Look! A long ____ full of coal is going down the Mississippi.', answer: 'barge', accepted: ['boat'], wrong: ['barges', 'badge', 'bargain'], pt: 'Olhe! Uma barcaça comprida cheia de carvão está descendo o Mississippi.' },
    { speaker: 'them', text: 'Goodbye, my friend. Remember what you learned here.', pt: 'Tchau, meu amigo. Lembre do que você aprendeu aqui.' },
    { speaker: 'you', text: 'I will, Vince. And I’ll tell everybody: it’s hard, but never give ____.', answer: 'up', wrong: ['down', 'off', 'upper'], pt: 'Vou lembrar, Vince. E vou dizer a todo mundo: é difícil, mas nunca desista.' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const memphisBosses: Dialogue[] = [kingOfRock, graceland, civilRights]
