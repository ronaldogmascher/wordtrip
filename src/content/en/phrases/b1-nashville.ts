import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Nashville (B1): everyday phrases, mini-dialogues and the boss conversations. Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B1', ...f })

export const nashvillePhrases: Sense[] = [
  p('Turn it up!', 'tɝːn ɪt ʌp', 'tɜːn ɪt ʌp', {
    definition: 'make the music louder, please',
    definitionPt: 'Começa a tocar a sua música favorita e o som está baixo.',
    translationPt: 'Aumenta o som!',
    example: { text: 'This is my favorite song! Turn it ____!', answer: 'up', wrong: ['upper', 'high', 'top'], pt: 'Esta é a minha música favorita! Aumenta o som!' },
    note: 'O contrário é turn it down: abaixa o som.',
    topics: ['music', 'communication'],
  }),
  p('I’ve got goosebumps', 'aɪv ɡɑːt ˈɡuːsbʌmps', 'aɪv ɡɒt ˈɡuːsbʌmps', {
    definition: 'what you say when music or a story touches you so much that the hair on your arms stands up',
    definitionPt: 'A cantora tem uma voz tão linda que os pelos do seu braço arrepiam.',
    translationPt: 'Estou arrepiado!',
    example: { text: 'Her voice is so beautiful. I’ve got ____!', answer: 'goosebumps', wrong: ['goosebump', 'goose bump of', 'geese bumps'], pt: 'A voz dela é tão linda. Estou arrepiado!' },
    note: 'Goose é ganso: a pele arrepiada parece pele de ganso.',
    topics: ['feelings', 'health'],
  }),
  p('Is there a cover charge?', 'ɪz ðer ə ˈkʌvɚ tʃɑːrdʒ', 'ɪz ðeər ə ˈkʌvə tʃɑːdʒ', {
    definition: 'a question to know if you have to pay just to go into a bar with live music',
    definitionPt: 'Antes de entrar no bar com banda ao vivo, você quer saber se paga entrada.',
    translationPt: 'Tem couvert? Paga entrada?',
    example: { text: 'Before we go in: is there a cover ____?', answer: 'charge', wrong: ['charger', 'price of', 'charging'], pt: 'Antes de entrar: tem couvert?' },
    topics: ['money', 'places'],
  }),
  p('Let’s grab a bite', 'lets ɡræb ə baɪt', 'lets ɡræb ə baɪt', {
    definition: 'let’s go and eat something quick',
    definitionPt: 'Está com fome e quer comer alguma coisa rápida antes do show.',
    translationPt: 'Vamos comer alguma coisa',
    example: { text: 'I’m hungry. Let’s grab a ____ before the show.', answer: 'bite', wrong: ['bit', 'bait', 'bites of'], pt: 'Estou com fome. Vamos comer alguma coisa antes do show.' },
    note: 'Grab é agarrar, pegar rápido: grab a coffee, grab a taxi.',
    topics: ['food'],
  }),
  p('Let’s hear it for the band!', 'lets hɪr ɪt fɚ ðə bænd', 'lets hɪər ɪt fə ðə bænd', {
    definition: 'what a host says to ask everybody to clap for the musicians',
    definitionPt: 'O show acabou e você quer que todo mundo aplauda os músicos.',
    translationPt: 'Palmas para a banda!',
    example: { text: 'That was amazing! Let’s hear it for the ____!', answer: 'band', wrong: ['bend', 'bands', 'banned'], pt: 'Foi incrível! Palmas para a banda!' },
    topics: ['music', 'communication'],
  }),
  p('Sing along!', 'sɪŋ əˈlɔːŋ', 'sɪŋ əˈlɒŋ', {
    definition: 'sing together with the singer',
    definitionPt: 'O cantor quer que o público inteiro cante junto.',
    translationPt: 'Cantem junto!',
    example: { text: 'Everybody knows this one. Sing ____!', answer: 'along', wrong: ['long', 'alone', 'with of'], pt: 'Todo mundo conhece esta. Cantem junto!' },
    topics: ['music'],
  }),
  p('That song is stuck in my head', 'ðæt sɔːŋ ɪz stʌk ɪn maɪ hed', 'ðæt sɒŋ ɪz stʌk ɪn maɪ hed', {
    definition: 'you can’t stop hearing a song in your mind',
    definitionPt: 'Você ouviu uma música de manhã e ela não sai da sua cabeça.',
    translationPt: 'Essa música grudou na minha cabeça',
    example: { text: 'I can’t stop humming it. That song is ____ in my head!', answer: 'stuck', wrong: ['stick', 'stucked', 'sticky'], pt: 'Não consigo parar de cantarolar. Essa música grudou na minha cabeça!' },
    note: 'Stuck é o passado de stick (grudar).',
    topics: ['music', 'feelings'],
  }),
  p('How spicy do you want it?', 'haʊ ˈspaɪsi du ju wɑːnt ɪt', 'haʊ ˈspaɪsi du ju wɒnt ɪt', {
    definition: 'a question about how much hot pepper the food should have',
    definitionPt: 'No restaurante de frango apimentado, você escolhe o nível de pimenta.',
    translationPt: 'Quão apimentado você quer?',
    example: { text: 'Mild, medium or hot? How ____ do you want it?', answer: 'spicy', wrong: ['spice', 'spicily', 'hot of'], pt: 'Fraco, médio ou forte? Quão apimentado você quer?' },
    note: 'Mild = suave; hot, aqui, é apimentado (não quente).',
    topics: ['food'],
  }),
  p('I’m a big fan', 'aɪm ə bɪɡ fæn', 'aɪm ə bɪɡ fæn', {
    definition: 'I like your work very, very much',
    definitionPt: 'Você encontra uma cantora de quem conhece todas as músicas.',
    translationPt: 'Sou muito seu fã',
    example: { text: 'I know all your songs. I’m a big ____!', answer: 'fan', wrong: ['fun', 'fans', 'fame'], pt: 'Conheço todas as suas músicas. Sou muito seu fã!' },
    topics: ['music', 'feelings'],
  }),
  p('Break a leg!', 'breɪk ə leɡ', 'breɪk ə leɡ', {
    definition: 'good luck, said to someone before they go on stage',
    definitionPt: 'Uma amiga vai subir no palco pela primeira vez.',
    translationPt: 'Merda! Boa sorte!',
    example: { text: 'Your first show tonight? Break a ____!', answer: 'leg', wrong: ['legs', 'arm', 'lag'], pt: 'Seu primeiro show hoje? Boa sorte!' },
    note: 'No teatro, desejar good luck dá azar. Por isso se diz break a leg, como o nosso “merda”.',
    topics: ['communication', 'music'],
  }),
]

const honkyTonk: Sense = dialogue('nashville-honky-tonk', 'A night on Broadway', {
  cefr: 'B1',
  summaryPt: 'Num bar de música ao vivo: a entrada, aumentar o som, cantar junto, dançar e pedir bis',
  topics: ['music', 'places'],
  dialogue: {
    scene: 'You walk into a honky-tonk, a bar with live country music, on Broadway.',
    scenePt: 'Você entra num honky-tonk, um bar com música country ao vivo, na Broadway.',
    partner: { name: 'Shelby, a garçonete do bar', icon: '👱🏼‍♀️' },
    turns: [
      { speaker: 'them', text: 'Hey there! Welcome to the Rusty Boot. Live music all day!', pt: 'Olá! Bem-vindo ao Rusty Boot. Música ao vivo o dia todo!' },
      { speaker: 'you', text: 'Great! Before we go in: is there a cover ____?', answer: 'charge', wrong: ['charger', 'price of', 'charging'], pt: 'Ótimo! Antes de entrar: tem couvert?' },
      { speaker: 'them', text: 'No, it’s free! But please tip the band. Look at the dance floor!', pt: 'Não, é de graça! Mas, por favor, dê gorjeta para a banda. Olhe a pista de dança!' },
      { speaker: 'you', text: 'Wow! Last night, the whole bar ____ their boots to the music, too.', answer: 'stomped', wrong: ['stomp', 'stamped of', 'stopped'], pt: 'Uau! Ontem à noite, o bar inteiro também batia as botas no chão no ritmo da música.' },
      { speaker: 'them', text: 'The next one is a famous song. Everybody knows it.', pt: 'A próxima é uma música famosa. Todo mundo conhece.' },
      { speaker: 'you', text: 'This is my favorite song! Turn it ____!', answer: 'up', wrong: ['upper', 'high', 'top'], pt: 'Esta é a minha música favorita! Aumenta o som!' },
      { speaker: 'them', text: 'Ha! I can’t, honey, it’s live. But listen to the singer.', pt: 'Ha! Não dá, querido, é ao vivo. Mas escute o cantor.' },
      { speaker: 'you', text: 'He says: “Everybody knows this one. Sing ____!”', answer: 'along', wrong: ['long', 'alone', 'with of'], pt: 'Ele está dizendo: “Todo mundo conhece esta. Cantem junto!”' },
      { speaker: 'them', text: 'Did you dance last night too?', pt: 'Você dançou ontem à noite também?' },
      { speaker: 'you', text: 'Yes! My cowboy partner ____ me around the dance floor.', answer: 'twirled', accepted: ['spun'], wrong: ['twirl', 'twirling', 'twisted of'], pt: 'Dancei! O meu par de caubói me rodopiou pela pista de dança.' },
      { speaker: 'them', text: 'Ha! The band is finishing. Do you want more?', pt: 'Ha! A banda está terminando. Você quer mais?' },
      { speaker: 'you', text: 'Of course! Yesterday the crowd ____ “One more song!” at the end of the show.', answer: 'yelled', accepted: ['shouted', 'screamed'], wrong: ['yell', 'yellow', 'yielded'], pt: 'Claro! Ontem o público gritou “Mais uma!” no fim do show.' },
      { speaker: 'them', text: 'And it worked?', pt: 'E deu certo?' },
      { speaker: 'you', text: 'Yes! The crowd wanted an ____, so the band played one more song.', answer: 'encore', wrong: ['encores', 'anchor', 'record of'], pt: 'Deu! O público pediu bis, então a banda tocou mais uma música.' },
      { speaker: 'them', text: 'Then let’s yell together! ... There they go!', pt: 'Então vamos gritar juntos! ... Lá vão eles!' },
      { speaker: 'you', text: 'That was amazing! Let’s hear it for the ____!', answer: 'band', wrong: ['bend', 'bands', 'banned'], pt: 'Foi incrível! Palmas para a banda!' },
    ],
  },
})

const hotChicken: Sense = dialogue('nashville-hot-chicken', 'Nashville hot chicken', {
  cefr: 'B1',
  summaryPt: 'No restaurante de frango apimentado: comer antes do show, o nível de pimenta e o pãozinho',
  topics: ['food', 'places'],
  dialogue: {
    scene: 'Before a show, you and your friend Lucy go to a famous hot chicken restaurant.',
    scenePt: 'Antes de um show, você e a sua amiga Lucy vão a um restaurante famoso de frango apimentado.',
    partner: { name: 'Darnell, o cozinheiro', icon: '👨🏾‍🍳' },
    turns: [
      { speaker: 'them', text: 'Welcome to Hot Hen Chicken! What can I get you?', pt: 'Bem-vindos ao Hot Hen Chicken! O que vai ser?' },
      { speaker: 'you', text: 'Hi! We’re hungry, so we said: let’s grab a ____ before the show.', answer: 'bite', wrong: ['bit', 'bait', 'bites of'], pt: 'Oi! A gente está com fome, então falou: vamos comer alguma coisa antes do show.' },
      { speaker: 'them', text: 'Good idea. Our chicken is the best in town.', pt: 'Boa ideia. O nosso frango é o melhor da cidade.' },
      { speaker: 'you', text: 'Two chickens, please. Lucy, mild, medium or hot? How ____ do you want it?', answer: 'spicy', wrong: ['spice', 'spicily', 'hot of'], pt: 'Dois frangos, por favor. Lucy, fraco, médio ou forte? Quão apimentado você quer?' },
      { speaker: 'them', text: 'Medium for her. And for you?', pt: 'Médio para ela. E para você?' },
      { speaker: 'you', text: 'Hot, please. I love spicy food!', wrong: ['Hot, please. I love food spicy!', 'Hot, please. I loves spicy food!', 'Hot, please. I am love spicy food!'], pt: 'Forte, por favor. Adoro comida apimentada!' },
      { speaker: 'them', text: 'Here you go! Careful, it’s really hot.', pt: 'Aqui está! Cuidado, é bem apimentado.' },
      { speaker: 'you', text: 'Mmm! Nashville hot chicken is ____ outside and very spicy.', answer: 'crispy', accepted: ['crunchy'], wrong: ['crisp of', 'crispier', 'crispy of'], pt: 'Hum! O frango apimentado de Nashville é crocante por fora e bem picante.' },
      { speaker: 'them', text: 'Do you want a biscuit with it?', pt: 'Quer um pãozinho junto?' },
      { speaker: 'you', text: 'Yes! For breakfast, I had a warm ____ with butter and honey, and I want another one!', answer: 'biscuit', wrong: ['biscuits', 'basket', 'cookie of'], pt: 'Quero! No café da manhã, comi um pãozinho quente com manteiga e mel, e quero outro!' },
      { speaker: 'them', text: 'Here. And a cold lemonade for your red face!', pt: 'Aqui. E uma limonada gelada para esse seu rosto vermelho!' },
    ],
  },
})

const songwriterNight: Sense = dialogue('nashville-songwriter-night', 'Songwriter night', {
  cefr: 'B1',
  summaryPt: 'Na noite de compositores: desejar boa sorte, ficar arrepiado, ser fã e a música que gruda',
  topics: ['music', 'feelings'],
  dialogue: {
    scene: 'At a small cafe, new songwriters play their own songs. You talk to one of them.',
    scenePt: 'Num cafezinho, compositores novos tocam as próprias músicas. Você conversa com uma delas.',
    partner: { name: 'June, a compositora iniciante', icon: '👩🏻' },
    turns: [
      { speaker: 'them', text: 'Hi! Are you here for songwriter night?', pt: 'Oi! Você veio para a noite dos compositores?' },
      { speaker: 'you', text: 'Yes! The cafe is full of ____ singers with big dreams, like you!', answer: 'aspiring', accepted: ['young'], wrong: ['aspire', 'inspiring', 'aspiration'], choiceOnly: true, pt: 'Vim! O café está cheio de cantores aspirantes com grandes sonhos, como você!' },
      { speaker: 'them', text: 'Ha! I moved here from Ohio two years ago. Tonight I play here for the first time.', pt: 'Ha! Eu me mudei de Ohio para cá há dois anos. Hoje toco aqui pela primeira vez.' },
      { speaker: 'you', text: 'Your first show tonight? Break a ____!', answer: 'leg', wrong: ['legs', 'arm', 'lag'], pt: 'Seu primeiro show hoje? Boa sorte!' },
      { speaker: 'them', text: 'Thanks! ... So, what did you think?', pt: 'Obrigada! ... E aí, o que achou?' },
      { speaker: 'you', text: 'Your voice is so beautiful. I’ve got ____!', answer: 'goosebumps', wrong: ['goosebump', 'goose bump of', 'geese bumps'], pt: 'A sua voz é tão linda. Estou arrepiado!' },
      { speaker: 'them', text: 'Really? It was just me and my guitar, no band.', pt: 'Sério? Era só eu e o violão, sem banda.' },
      { speaker: 'you', text: 'Yes! You sang ____, and the whole room went quiet.', answer: 'softly', accepted: ['quietly', 'gently'], wrong: ['soft', 'softy', 'softer'], pt: 'Sério! Você cantou baixinho, e a sala inteira ficou em silêncio.' },
      { speaker: 'them', text: 'Thank you! Do you know any of my songs?', pt: 'Obrigada! Você conhece alguma música minha?' },
      { speaker: 'you', text: 'I know all your songs on the internet. I’m a big ____!', answer: 'fan', wrong: ['fun', 'fans', 'fame'], pt: 'Conheço todas as suas músicas da internet. Sou muito seu fã!' },
      { speaker: 'them', text: 'Wow, my first fan! What’s your favorite?', pt: 'Nossa, o meu primeiro fã! Qual é a sua favorita?' },
      { speaker: 'you', text: 'The one about the river. I can’t stop humming it. That song is ____ in my head!', answer: 'stuck', wrong: ['stick', 'stucked', 'sticky'], pt: 'A do rio. Não consigo parar de cantarolar. Essa música grudou na minha cabeça!' },
      { speaker: 'them', text: 'That makes me so happy. Come back next Friday!', pt: 'Isso me deixa tão feliz. Volte na próxima sexta!' },
    ],
  },
})

export const nashvilleDialogues: Sense[] = [honkyTonk, hotChicken, songwriterNight]

const rubyMae = { name: 'Ruby Mae, a rainha do country', icon: '👩🏼‍🎤' }

const musicCity: Dialogue = {
  scene: 'In a bar on Broadway, you meet Ruby Mae, an old country star who has sung in Nashville for forty years.',
  scenePt: 'Num bar da Broadway, você conhece a Ruby Mae, uma velha estrela do country que canta em Nashville há quarenta anos.',
  partner: rubyMae,
  turns: [
    { speaker: 'them', text: 'Well, hello, sugar! I’m Ruby Mae. Why are you in Nashville?', pt: 'Ora, olá, docinho! Sou a Ruby Mae. Por que você está em Nashville?' },
    { speaker: 'you', text: 'I love music! I know that thousands of young people move to Nashville to become a ____.', answer: 'songwriter', accepted: ['singer'], wrong: ['songwriters', 'song writer of', 'songbird'], pt: 'Adoro música! Sei que milhares de jovens se mudam para Nashville para virar compositor.' },
    { speaker: 'them', text: 'True! I came here at eighteen with one suitcase and one guitar.', pt: 'Verdade! Cheguei aqui com dezoito anos, com uma mala e um violão.' },
    { speaker: 'you', text: 'Like my brother! He ____ his first song when he was only twelve.', answer: 'composed', accepted: ['wrote'], wrong: ['compose', 'composted', 'composing'], pt: 'Igual ao meu irmão! Ele compôs a primeira música quando tinha só doze anos.' },
    { speaker: 'them', text: 'A family of artists! But it’s a hard life here. Every week there are tests for new singers.', pt: 'Uma família de artistas! Mas a vida aqui é dura. Toda semana tem teste para cantores novos.' },
    { speaker: 'you', text: 'I know. Hundreds of singers ____ for the TV show last week.', answer: 'auditioned', wrong: ['audition', 'auditing', 'additioned'], pt: 'Eu sei. Centenas de cantores fizeram teste para o programa de TV semana passada.' },
    { speaker: 'them', text: 'And only one wins. Before that, I played in the street for tips.', pt: 'E só um ganha. Antes disso, eu tocava na rua por gorjeta.' },
    { speaker: 'you', text: 'Like him! Look, a young man is ____ on the corner with an old guitar.', answer: 'busking', accepted: ['playing'], wrong: ['busk', 'basking', 'busting'], pt: 'Igual a ele! Olhe, um rapaz está tocando na esquina com um violão velho.' },
    { speaker: 'them', text: 'Yes! That was me in 1985. And one day, a man in a suit heard me.', pt: 'Isso! Era eu em 1985. E um dia, um homem de terno me ouviu.' },
    { speaker: 'you', text: 'Wow! And a big record ____ signed the young singer!', answer: 'label', accepted: ['company'], wrong: ['labels', 'table', 'level'], pt: 'Uau! E uma grande gravadora contratou a jovem cantora!' },
    { speaker: 'them', text: 'Exactly! My life changed. But I never forgot where I came from.', pt: 'Exatamente! A minha vida mudou. Mas nunca esqueci de onde eu vim.' },
    { speaker: 'you', text: 'That’s you! Even after she became famous, the singer stayed ____.', answer: 'humble', accepted: ['modest'], wrong: ['humbly', 'humid', 'humor'], pt: 'É você! Mesmo depois de ficar famosa, a cantora continuou humilde.' },
    { speaker: 'them', text: 'Aw, sugar. And my fans never left me.', pt: 'Ah, docinho. E os meus fãs nunca me abandonaram.' },
    { speaker: 'you', text: 'I read it in the newspaper: “Her fans ____ come to her show every Friday.”', answer: 'faithfully', accepted: ['loyally'], wrong: ['faithful', 'faithfuly', 'fatefully'], pt: 'Eu li no jornal: “Os fãs dela vão fielmente ao show toda sexta-feira.”' },
    { speaker: 'them', text: 'Ha! It’s true. Now go, the bars are opening.', pt: 'Ha! É verdade. Agora vá, os bares estão abrindo.' },
    { speaker: 'you', text: 'I know! Live bands play ____ in the bars on Broadway.', answer: 'nightly', wrong: ['night', 'nightlife', 'knightly'], pt: 'Eu sei! Bandas ao vivo tocam toda noite nos bares da Broadway.' },
    { speaker: 'them', text: 'Not only at night, sugar. Here there is music from ten in the morning!', pt: 'Não só à noite, docinho. Aqui tem música desde as dez da manhã!' },
  ],
}

const porchSession: Dialogue = {
  scene: 'Ruby Mae invites you to her house and shows you the instruments and the secrets of a country song.',
  scenePt: 'A Ruby Mae convida você para a casa dela e mostra os instrumentos e os segredos de uma música country.',
  partner: rubyMae,
  turns: [
    { speaker: 'them', text: 'Come sit with me, sugar. This is where I play every evening.', pt: 'Venha sentar comigo, docinho. É aqui que eu toco todo fim de tarde.' },
    { speaker: 'you', text: 'I love it! In the South, families sit on the ____ on summer nights, right?', answer: 'porch', accepted: ['veranda'], wrong: ['porches', 'pouch', 'perch'], pt: 'Adorei! No Sul, as famílias sentam na varanda nas noites de verão, né?' },
    { speaker: 'them', text: 'Yes, and they play music. What is this instrument, with the round body?', pt: 'Sim, e tocam música. Que instrumento é este, de corpo redondo?' },
    { speaker: 'you', text: 'That’s easy! My grandpa played the ____ on the porch every evening.', answer: 'banjo', wrong: ['banjos', 'bingo', 'banjo of'], pt: 'Essa é fácil! O meu avô tocava banjo na varanda todo fim de tarde.' },
    { speaker: 'them', text: 'And this one? It looks like a violin.', pt: 'E este? Parece um violino.' },
    { speaker: 'you', text: 'It’s a fiddle! In my old group, the ____ player was the best musician.', answer: 'fiddle', accepted: ['violin'], wrong: ['fiddles', 'riddle', 'middle'], pt: 'É uma rabeca! No meu antigo grupo, o rabequeiro era o melhor músico.' },
    { speaker: 'them', text: 'Ha! Now watch my fingers on the banjo.', pt: 'Ha! Agora olhe os meus dedos no banjo.' },
    { speaker: 'you', text: 'Wow! You are ____ the strings of your banjo very fast.', answer: 'plucking', accepted: ['picking'], wrong: ['pluck', 'plucked of', 'plugging'], pt: 'Uau! Você está dedilhando as cordas do banjo bem rápido.' },
    { speaker: 'them', text: 'This is fast, happy mountain music.', pt: 'Isto é música rápida e alegre das montanhas.' },
    { speaker: 'you', text: 'I know it! On Sundays, they play ____ music in the park.', answer: 'bluegrass', wrong: ['blue grass of', 'bluegrasses', 'blues'], pt: 'Eu conheço! Aos domingos, eles tocam bluegrass no parque.' },
    { speaker: 'them', text: 'Do you play guitar? It’s not hard.', pt: 'Você toca violão? Não é difícil.' },
    { speaker: 'you', text: 'A little. You only need three ____ to play many country songs.', answer: 'chords', wrong: ['chord', 'cords of', 'chores'], pt: 'Um pouco. Você só precisa de três acordes para tocar muitas músicas country.' },
    { speaker: 'them', text: 'Right! Now let’s write a sad song. What are country songs about?', pt: 'Isso! Agora vamos escrever uma música triste. Do que falam as músicas country?' },
    { speaker: 'you', text: 'Easy! Most country songs are about ____ and old trucks.', answer: 'heartbreak', accepted: ['love'], wrong: ['heartbroken', 'heartbeat', 'heart break of'], choiceOnly: true, pt: 'Fácil! A maioria das músicas country fala de coração partido e de caminhonete velha.' },
    { speaker: 'them', text: 'Ha! Exactly. Now sing the song with me.', pt: 'Ha! Exatamente. Agora cante a música comigo.' },
    { speaker: 'you', text: 'Wait... I forgot the words of the second ____.', answer: 'verse', wrong: ['verses', 'versus', 'worse'], pt: 'Espere... Esqueci a letra da segunda estrofe.' },
    { speaker: 'them', text: 'Then sing with me. You take the low notes, I take the high ones.', pt: 'Então cante comigo. Você faz as notas graves, eu faço as agudas.' },
    { speaker: 'you', text: 'Like my aunts! The two sisters ____ beautifully when they sing together.', answer: 'harmonize', accepted: ['harmonise'], wrong: ['harmony', 'harmonizes of', 'hypnotize'], pt: 'Igual às minhas tias! As duas irmãs fazem uma harmonia linda quando cantam juntas.' },
    { speaker: 'them', text: 'And to finish, an old trick from the mountains: yo-de-lay-ee-hoo!', pt: 'E para terminar, um truque antigo das montanhas: iô-de-lei-i-rú!' },
    { speaker: 'you', text: 'Ha! The old cowboy ____ at the end of every song, just like that!', answer: 'yodeled', accepted: ['yodelled', 'sang'], wrong: ['yodel', 'yelled of', 'modeled'], pt: 'Ha! O velho caubói cantava tirolesa no fim de cada música, igualzinho!' },
    { speaker: 'them', text: 'You learn fast, sugar!', pt: 'Você aprende rápido, docinho!' },
  ],
}

const starStyle: Dialogue = {
  scene: 'On your last day, Ruby Mae shows you her stage clothes, a whiskey distillery, a Greek temple and her old bar.',
  scenePt: 'No seu último dia, a Ruby Mae mostra as roupas de palco dela, uma destilaria de uísque, um templo grego e o bar antigo dela.',
  partner: rubyMae,
  turns: [
    { speaker: 'them', text: 'Today, I’ll show you my closet. A country star needs shiny clothes!', pt: 'Hoje, vou mostrar o meu armário. Uma estrela do country precisa de roupa brilhante!' },
    { speaker: 'you', text: 'Wow! In this photo, the singer wore a jacket covered in ____. Is that you?', answer: 'rhinestones', wrong: ['rhinestone', 'rain stones of', 'milestones'], pt: 'Uau! Nesta foto, a cantora usou uma jaqueta coberta de strass. É você?' },
    { speaker: 'them', text: 'Yes, 1992! And look at this one, with the strings on the arms.', pt: 'Sim, 1992! E olhe esta, com os fios nos braços.' },
    { speaker: 'you', text: 'I love it! I bought a cowboy jacket with ____ on the sleeves, too.', answer: 'fringe', wrong: ['fringes of', 'fridge', 'frame'], pt: 'Adorei! Eu também comprei uma jaqueta de caubói com franjas nas mangas.' },
    { speaker: 'them', text: 'Good taste! And here is a photo from my first show.', pt: 'Bom gosto! E aqui está uma foto do meu primeiro show.' },
    { speaker: 'you', text: 'Ha! Everybody in the bar was wearing ____ and boots.', answer: 'denim', accepted: ['jeans'], wrong: ['denims of', 'demon', 'dinner'], pt: 'Ha! Todo mundo no bar estava de jeans e botas.' },
    { speaker: 'them', text: 'It was a simple time. Now, let’s drive out of the city.', pt: 'Era um tempo simples. Agora, vamos sair de carro da cidade.' },
    { speaker: 'you', text: 'Where are we going? To an old whiskey ____ outside the city?', answer: 'distillery', wrong: ['distilleries', 'distill', 'destiny'], pt: 'Aonde a gente vai? A uma velha destilaria de uísque fora da cidade?' },
    { speaker: 'them', text: 'Exactly! Look at all this wood.', pt: 'Exatamente! Olhe toda essa madeira.' },
    { speaker: 'you', text: 'I see! The whiskey rests in a wooden ____ for years.', answer: 'barrel', accepted: ['cask'], wrong: ['barrels', 'borrow', 'barren'], pt: 'Estou vendo! O uísque descansa num barril de madeira por anos.' },
    { speaker: 'them', text: 'And people buy it everywhere.', pt: 'E as pessoas compram em todo lugar.' },
    { speaker: 'you', text: 'Of course! Tennessee ____ is famous all over the world.', answer: 'whiskey', accepted: ['whisky'], wrong: ['whiskers', 'risky', 'whiskeys of'], pt: 'Claro! O uísque do Tennessee é famoso no mundo inteiro.' },
    { speaker: 'them', text: 'Now, back to the city. I want to show you something strange: a Greek temple!', pt: 'Agora, de volta à cidade. Quero mostrar uma coisa estranha: um templo grego!' },
    { speaker: 'you', text: 'I read about it. Nashville has a full-size ____ of the Parthenon from Greece.', answer: 'replica', accepted: ['copy'], wrong: ['replicas', 'reply', 'republic'], pt: 'Eu li sobre isso. Nashville tem uma réplica em tamanho real do Partenon da Grécia.' },
    { speaker: 'them', text: 'Yes! And now, the last stop: my old bar.', pt: 'Isso! E agora, a última parada: o meu bar antigo.' },
    { speaker: 'you', text: 'Look! I put a coin in the ____ and chose an old song.', answer: 'jukebox', wrong: ['jukeboxes', 'juice box', 'toolbox'], pt: 'Olhe! Coloquei uma moeda na jukebox e escolhi uma música antiga.' },
    { speaker: 'them', text: 'My song! I sang it in 1980... It makes me feel old.', pt: 'A minha música! Cantei em 1980... Isso me faz sentir velha.' },
    { speaker: 'you', text: 'I understand. Old country songs make my mom feel ____ too.', answer: 'nostalgic', accepted: ['sentimental'], wrong: ['nostalgia', 'nostalgically', 'logic'], pt: 'Entendo. As músicas country antigas deixam a minha mãe nostálgica também.' },
    { speaker: 'them', text: 'Will you sing it with me, sugar? Two voices?', pt: 'Você canta comigo, docinho? Duas vozes?' },
    { speaker: 'you', text: 'Yes! Like the husband and wife in the show. They sang a ____ on stage.', answer: 'duet', wrong: ['duets', 'duel', 'due'], pt: 'Sim! Igual ao marido e à mulher do show. Eles cantaram um dueto no palco.' },
    { speaker: 'them', text: '... Bravo! You are ready for the road. Go, and come back to Nashville!', pt: '... Bravo! Você está pronto para a estrada. Vá, e volte para Nashville!' },
    { speaker: 'you', text: 'I will, Ruby Mae. Thank you for everything!', wrong: ['I will, Ruby Mae. Thanks you for everything!', 'I will, Ruby Mae. Thank you for anything!', 'I go, Ruby Mae. Thank you for everything!'], pt: 'Vou voltar, Ruby Mae. Obrigado por tudo!' },
  ],
}

/** Each try at the boss picks one of these conversations. */
export const nashvilleBosses: Dialogue[] = [musicCity, porchSession, starStyle]
