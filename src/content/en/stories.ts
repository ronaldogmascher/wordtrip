// The story of each city: its boss (a fictional local character) and a curiosity about the place,
// in Portuguese and English. Shown on the boss screen and in the ⓘ of the city on the map.

export interface CityStory {
  boss: {
    name: string
    /** Who the boss is and how they challenge the traveler, in Portuguese. */
    about: string
    icon: string
  }
  curiosity: { pt: string; en: string }
}

export const STORIES: Record<string, CityStory> = {
  'en:a1:01': {
    boss: { name: 'Dona Neide, a vizinha curiosa', icon: '👵', about: 'Ela só deixa o motorhome sair da rua depois de ouvir tudo sobre a viagem. E quer ouvir em inglês!' },
    curiosity: {
      pt: 'O inglês e o português têm milhares de palavras parecidas, os chamados cognatos: hospital, animal, chocolate, problem, important… Você já sabe mais inglês do que imagina.',
      en: 'English and Portuguese share thousands of similar words, called cognates: hospital, animal, chocolate, problem, important… You already know more English than you think.',
    },
  },
  'en:a1:02': {
    boss: { name: 'Seu Jorge do Pastel', icon: '🥟', about: 'Feirante há 30 anos, ele desafia os fregueses na barraca de pastel com caldo de cana. Quem erra paga o pastel.' },
    curiosity: {
      pt: 'Aos domingos, a Avenida Paulista fecha para os carros e vira uma grande área de lazer, com música, bicicletas e artistas de rua.',
      en: 'On Sundays, Paulista Avenue closes to cars and becomes a big open space for people, with music, bikes and street artists.',
    },
  },
  'en:a1:03': {
    boss: { name: 'Zé do Pandeiro', icon: '🪘', about: 'Sambista das noites da Lapa. Cada resposta certa vale um compasso de samba; cada erro, uma batida fora do ritmo.' },
    curiosity: {
      pt: 'O Cristo Redentor foi inaugurado em 1931. Tem 30 metros de altura, mais 8 de pedestal, e foi eleito uma das Sete Maravilhas do Mundo Moderno em 2007.',
      en: 'Christ the Redeemer opened in 1931. It is 30 meters tall, plus an 8-meter base, and in 2007 it was named one of the New Seven Wonders of the World.',
    },
  },
  'en:a1:04': {
    boss: { name: 'Seu Tonico, o sineiro', icon: '🔔', about: 'Guarda as igrejas barrocas há décadas e toca o sino a cada resposta errada. Dizem que ele conhece todas as ladeiras da cidade.' },
    curiosity: {
      pt: 'Ouro Preto foi a capital de Minas Gerais até 1897 e, em 1980, virou o primeiro lugar do Brasil a ser Patrimônio Mundial da UNESCO.',
      en: 'Ouro Preto was the capital of Minas Gerais until 1897. In 1980, it became the first place in Brazil on the UNESCO World Heritage list.',
    },
  },
  'en:a1:05': {
    boss: { name: 'Mestra Dandara', icon: '🤸', about: 'Comanda a roda de capoeira no Pelourinho. O desafio acontece no ritmo do berimbau: quem hesita, sai da roda.' },
    curiosity: {
      pt: 'Salvador foi a primeira capital do Brasil, de 1549 a 1763. O Pelourinho, seu centro histórico, é Patrimônio Mundial da UNESCO.',
      en: 'Salvador was the first capital of Brazil, from 1549 to 1763. Pelourinho, its historic center, is a UNESCO World Heritage Site.',
    },
  },
  'en:a1:06': {
    boss: { name: 'Seu Raimundo, o pescador das lagoas', icon: '🎣', about: 'Ele só leva você de barco pelo rio Preguiças se acertar as perguntas. Conhece cada duna pelo nome.' },
    curiosity: {
      pt: 'Os Lençóis Maranhenses não são um deserto: chove muito no começo do ano, e é a água da chuva que forma as lagoas entre as dunas. A melhor época para ver as lagoas cheias vai de junho a setembro.',
      en: 'Lençóis Maranhenses is not a desert: it rains a lot at the start of the year, and the rain fills the lagoons between the dunes. The best time to see them full is from June to September.',
    },
  },
  'en:a1:07': {
    boss: { name: 'Capitã Iara, guarda do parque marinho', icon: '🐬', about: 'Protege os golfinhos e as tartarugas da ilha e só deixa mergulhar quem mostra que sabe as palavras.' },
    curiosity: {
      pt: 'A Baía do Sancho, em Fernando de Noronha, já foi eleita várias vezes a melhor praia do mundo. Para proteger a natureza, o número de visitantes na ilha é controlado.',
      en: 'Sancho Bay, in Fernando de Noronha, has been voted the best beach in the world many times. To protect nature, the number of visitors on the island is limited.',
    },
  },
  'en:a1:08': {
    boss: { name: 'O Boto-cor-de-rosa', icon: '🐬', about: 'Na lenda amazônica, ele vira um moço elegante de chapéu branco e aparece nas festas. Aqui, ele testa os visitantes antes de voltar para o rio.' },
    curiosity: {
      pt: 'O Teatro Amazonas foi inaugurado em 1896, no tempo da borracha, com materiais trazidos da Europa. Perto de Manaus, o rio Negro e o Solimões correm lado a lado sem se misturar: é o Encontro das Águas.',
      en: 'The Amazon Theatre opened in 1896, during the rubber boom, with materials brought from Europe. Near Manaus, the Negro and Solimões rivers run side by side without mixing: the Meeting of the Waters.',
    },
  },
  'en:a1:09': {
    boss: { name: 'Tião da Comitiva', icon: '🤠', about: 'Peão pantaneiro, atravessa o gado pelos campos alagados. Você vai junto, mas só se responder certo no caminho.' },
    curiosity: {
      pt: 'O Pantanal é a maior planície alagável do mundo. O tuiuiú, uma ave de pescoço preto e vermelho, é o símbolo da região.',
      en: 'The Pantanal is the largest tropical wetland in the world. The jabiru, a bird with a black and red neck, is the symbol of the region.',
    },
  },
  'en:a1:10': {
    boss: { name: 'Kauã, guia de flutuação', icon: '🤿', about: 'Só libera o rio para quem souber as palavras. Ele diz que a água é tão clara que dá para ler os pensamentos dos peixes.' },
    curiosity: {
      pt: 'A água dos rios de Bonito é muito transparente porque o calcário do solo segura as partículas de terra. Dá para ver os peixes a vários metros de profundidade.',
      en: 'The rivers in Bonito are very clear because the limestone in the ground holds the dirt particles. You can see fish several meters deep.',
    },
  },
  'en:a1:11': {
    boss: { name: 'DJ Marola', icon: '🎧', about: 'O rei da balada da orla. O desafio é na pista: cada acerto aumenta o volume, cada erro arranha o disco.' },
    curiosity: {
      pt: 'Em 2021, a faixa de areia da praia central de Balneário Camboriú foi alargada de cerca de 25 para 70 metros, porque os prédios altos faziam sombra na praia à tarde.',
      en: 'In 2021, the main beach in Balneário Camboriú was widened from about 25 to 70 meters, because the tall buildings covered the sand with shade in the afternoon.',
    },
  },
  'en:a1:12': {
    boss: { name: 'Fiscal Bento, da aduana', icon: '🛂', about: 'O chefão de fronteira: confere o passaporte, a bagagem e todo o inglês que você aprendeu no Brasil antes de liberar a saída.' },
    curiosity: {
      pt: 'As Cataratas do Iguaçu têm cerca de 275 quedas. A maior é a Garganta do Diabo. Foz do Iguaçu fica na Tríplice Fronteira, onde o Brasil encontra a Argentina e o Paraguai.',
      en: 'Iguazu Falls has about 275 waterfalls. The biggest one is the Devil’s Throat. Foz do Iguaçu is on the Triple Frontier, where Brazil meets Argentina and Paraguay.',
    },
  },
  'en:a2:01': {
    boss: { name: 'Don Carlitos', icon: '💃', about: 'Dançarino de tango em San Telmo. Cada pergunta é um passo da dança, e ele não perdoa quem pisa no pé.' },
    curiosity: {
      pt: 'O tango nasceu nos bairros do porto de Buenos Aires e Montevidéu no fim do século XIX. Em 2009, virou Patrimônio Cultural Imaterial da Humanidade.',
      en: 'Tango was born in the port neighborhoods of Buenos Aires and Montevideo at the end of the 19th century. In 2009, UNESCO added it to the list of Intangible Cultural Heritage.',
    },
  },
  'en:a2:02': {
    boss: { name: 'Mestre Hans, o chocolateiro', icon: '🍫', about: 'Dá um pedaço de chocolate para cada acerto. Para cada erro, ele come um na sua frente.' },
    curiosity: {
      pt: 'Bariloche cresceu com imigrantes alemães, suíços e austríacos. Com as montanhas, os lagos e o chocolate, ganhou o apelido de "Suíça argentina".',
      en: 'Bariloche grew with German, Swiss and Austrian immigrants. With its mountains, lakes and chocolate, it got the nickname "the Argentine Switzerland".',
    },
  },
  'en:a2:03': {
    boss: { name: 'Ramón, o gaúcho da estância', icon: '🐎', about: 'Desafia os viajantes perto da fogueira, com chimarrão na mão e o vento da Patagônia nas costas.' },
    curiosity: {
      pt: 'A geleira Perito Moreno tem uma parede de gelo de cerca de 60 metros acima da água. De tempos em tempos, blocos enormes se soltam e caem no lago com um estrondo.',
      en: 'The Perito Moreno Glacier has a wall of ice about 60 meters above the water. Now and then, huge blocks break off and fall into the lake with a loud crash.',
    },
  },
  'en:a2:04': {
    boss: { name: 'Dona Carmen das empanadas', icon: '🥟', about: 'Só vende empanada para quem pedir em inglês. E as dela são as melhores do Mercado Central.' },
    curiosity: {
      pt: 'O Chile tem cerca de 4.300 km de comprimento e, em média, só 180 km de largura. De Santiago, dá para ver a Cordilheira dos Andes logo ali.',
      en: 'Chile is about 4,300 km long but, on average, only 180 km wide. From Santiago, you can see the Andes mountains very close.',
    },
  },
  'en:a2:05': {
    boss: { name: 'Diego, o astrônomo', icon: '🔭', about: 'O desafio é de madrugada, olhando as estrelas. Para cada resposta certa, ele mostra uma constelação nova.' },
    curiosity: {
      pt: 'O Atacama é o deserto não polar mais seco do mundo. O céu limpo atrai alguns dos maiores observatórios do planeta, como o ALMA.',
      en: 'The Atacama is the driest non-polar desert in the world. Its clear sky brings some of the biggest observatories on the planet, like ALMA.',
    },
  },
  'en:a2:06': {
    boss: { name: 'Dom Evaristo, o mineiro de sal', icon: '⛏️', about: 'Corta blocos de sal há 40 anos. As perguntas dele são duras como o chão do salar.' },
    curiosity: {
      pt: 'O Salar de Uyuni é o maior deserto de sal do mundo, com cerca de 10.000 km². Na época das chuvas, uma camada fina de água transforma o salar num espelho gigante.',
      en: 'Salar de Uyuni is the largest salt flat in the world, about 10,000 km². In the rainy season, a thin layer of water turns it into a giant mirror.',
    },
  },
  'en:a2:07': {
    boss: { name: 'Amaru, guardião inca', icon: '🏔️', about: 'Protege a cidade sagrada e só deixa entrar quem prova que aprendeu. Amaru quer dizer "serpente" em quéchua.' },
    curiosity: {
      pt: 'Machu Picchu foi construída no século XV com pedras encaixadas sem argamassa, tão bem que nem uma lâmina passa entre elas. O mundo só conheceu a cidade em 1911.',
      en: 'Machu Picchu was built in the 15th century with stones that fit together without mortar, so well that not even a blade fits between them. The world only learned about it in 1911.',
    },
  },
  'en:a2:08': {
    boss: { name: 'Chef Rosa do ceviche', icon: '👩‍🍳', about: 'O desafio é na cozinha dela: limão, peixe fresco, pimenta e perguntas rápidas como uma faca afiada.' },
    curiosity: {
      pt: 'Quase nunca chove em Lima, apesar da neblina frequente. O ceviche é tão importante que é patrimônio cultural do Peru e tem até um dia nacional.',
      en: 'It almost never rains in Lima, even with the frequent fog. Ceviche is so important that it is part of Peru’s cultural heritage and even has a national day.',
    },
  },
  'en:a2:09': {
    boss: { name: 'Vovó Tartaruga', icon: '🐢', about: 'Tem mais de 100 anos e já viu muito viajante passar. É lenta, mas não perdoa erro.' },
    curiosity: {
      pt: 'Charles Darwin visitou as Ilhas Galápagos em 1835, e o que viu ali ajudou a criar a teoria da evolução. As tartarugas gigantes das ilhas podem viver mais de 100 anos.',
      en: 'Charles Darwin visited the Galápagos Islands in 1835, and what he saw there helped him create the theory of evolution. The giant tortoises can live more than 100 years.',
    },
  },
  'en:a2:10': {
    boss: { name: 'Don Arturo, o silletero', icon: '💐', about: 'Carrega flores nas costas na Feira das Flores e perguntas na ponta da língua.' },
    curiosity: {
      pt: 'Medellín é chamada de "cidade da eterna primavera" por causa do clima ameno o ano todo. Na Comuna 13, escadas rolantes ao ar livre ajudaram a transformar o bairro.',
      en: 'Medellín is called "the city of eternal spring" because of its mild weather all year. In Comuna 13, outdoor escalators helped change the neighborhood.',
    },
  },
  'en:a2:11': {
    boss: { name: 'Doña Fátima, a palenquera', icon: '🍍', about: 'Com o vestido colorido e a bacia de frutas na cabeça, ela desafia os turistas nas ruas da cidade murada.' },
    curiosity: {
      pt: 'As muralhas de Cartagena têm cerca de 11 km e foram construídas para proteger a cidade dos ataques de piratas. As palenqueras vêm de San Basilio de Palenque, uma comunidade fundada por africanos que fugiram da escravidão.',
      en: 'The walls of Cartagena are about 11 km long and were built to protect the city from pirate attacks. The palenqueras come from San Basilio de Palenque, a community founded by Africans who escaped slavery.',
    },
  },
  'en:a2:12': {
    boss: { name: 'Capitã Marina, piloto do canal', icon: '⚓', about: 'O chefão de fronteira: ela leva o motorhome pelas eclusas, mas só se você provar todo o inglês da América do Sul.' },
    curiosity: {
      pt: 'No Canal do Panamá, os navios sobem cerca de 26 metros pelas eclusas até o Lago Gatún e depois descem do outro lado. O canal foi inaugurado em 1914 e liga o Atlântico ao Pacífico.',
      en: 'In the Panama Canal, ships go up about 26 meters through the locks to Gatún Lake and then down on the other side. The canal opened in 1914 and connects the Atlantic to the Pacific.',
    },
  },
  'en:b1:01': {
    boss: { name: 'Óscar, o guarda-parque', icon: '🧑🏽‍🌾', about: 'Guarda-parque do Arenal há 20 anos, ele leva os visitantes pela trilha do vulcão. Só deixa seguir viagem quem conversar com ele em inglês do começo ao fim.' },
    curiosity: {
      pt: 'A Costa Rica aboliu o exército em 1948 e investiu o dinheiro em escolas e saúde. O país tem cerca de 5% de todas as espécies do planeta, e mais de um quarto do território é protegido em parques e reservas.',
      en: 'Costa Rica abolished its army in 1948 and spent the money on schools and health care. The country has about 5% of all the species on the planet, and more than a quarter of its land is protected in parks and reserves.',
    },
  },
  'en:b1:02': {
    boss: { name: 'Ixchel, a guia maia', icon: '👩🏽', about: 'Descendente dos maias, ela conhece cada pedra de Tikal. Na conversa, quer ver se você entende a história do povo dela em inglês.' },
    curiosity: {
      pt: 'Tikal foi uma das maiores cidades maias, com talvez 90 mil habitantes. Os templos passam da copa da selva, e em 2018 lasers revelaram milhares de construções ainda escondidas sob as árvores da região.',
      en: 'Tikal was one of the largest Maya cities, with perhaps 90,000 people. Its temples rise above the jungle canopy, and in 2018 lasers revealed thousands of buildings still hidden under the trees of the region.',
    },
  },
  'en:b1:03': {
    boss: { name: 'Marisol, a bióloga marinha', icon: '👩🏽‍🔬', about: 'Ela cuida das tartarugas marinhas e dos recifes do Caribe mexicano. Só deixa seguir viagem quem conversa com ela em inglês sobre o mar que ela protege.' },
    curiosity: {
      pt: 'Até 1970, Cancún era uma ilha quase vazia, com poucas famílias de pescadores. O governo mexicano escolheu o lugar para criar um polo turístico, e hoje a cidade recebe milhões de visitantes por ano. No litoral fica o Sistema Recifal Mesoamericano, a segunda maior barreira de corais do mundo.',
      en: 'Until 1970, Cancún was an almost empty island with a few fishing families. The Mexican government chose it to build a tourist center, and today the city gets millions of visitors a year. Along the coast is the Mesoamerican Reef, the second largest barrier reef in the world.',
    },
  },
  'en:b1:04': {
    boss: { name: 'Itzel, a guia maia', icon: '🧭', about: 'Guia de bicicleta e professora de ioga, ela conhece cada pedra das ruínas e cuida do hostel ecológico onde trabalha. Só deixa seguir viagem quem conversa com ela em inglês sobre as ruínas, o bem-estar e a natureza.' },
    curiosity: {
      pt: 'Tulum foi uma das últimas cidades construídas pelos maias e ainda era habitada quando os espanhóis chegaram, por volta de 1518. O nome antigo era Zamá, que quer dizer amanhecer, porque o sol nasce no mar bem em frente ao templo. O muro que cerca a cidade deu o nome atual: tulum significa muralha em maia.',
      en: 'Tulum was one of the last cities built by the Maya, and people still lived there when the Spanish arrived, around 1518. Its old name was Zamá, which means dawn, because the sun rises from the sea right in front of the temple. The wall around the city gave it its present name: tulum means wall in Maya.',
    },
  },
  'en:b1:05': {
    boss: { name: 'Rosa, a guia de arte', icon: '👩🏽‍🎨', about: 'Ela conhece cada quadro de Frida Kahlo, cada mural de Diego Rivera e cada esquina do centro histórico. Só deixa seguir viagem quem conversa com ela em inglês sobre arte, história e a vida na cidade grande.' },
    curiosity: {
      pt: 'A Cidade do México foi construída em cima de Tenochtitlán, a capital asteca, que ficava numa ilha no meio de um lago. Como o solo é mole, a cidade afunda alguns centímetros por ano, e dá para ver a catedral do Zócalo levemente torta. A casa de Frida Kahlo, a Casa Azul, virou museu em 1958.',
      en: 'Mexico City was built on top of Tenochtitlán, the Aztec capital, which stood on an island in the middle of a lake. Because the ground is soft, the city sinks a few centimeters every year, and you can see that the cathedral in the Zócalo leans a little. Frida Kahlo’s home, the Blue House, became a museum in 1958.',
    },
  },
  'en:b1:06': {
    boss: { name: 'Raúl, o mergulhador do penhasco', icon: '🏊🏽‍♂️', about: 'Ele salta todo dia de um penhasco de 35 metros em La Quebrada, inclusive à noite, com tochas nas mãos. Só deixa seguir viagem quem conversa com ele em inglês sobre coragem, o mar e a velha Acapulco das estrelas.' },
    curiosity: {
      pt: 'Os mergulhadores de La Quebrada saltam de cerca de 35 metros desde os anos 1930. Eles precisam pular no momento exato em que a onda entra na fenda entre as pedras, porque só assim a água fica funda o bastante. Nos anos 1950 e 1960, Acapulco recebia estrelas como Elizabeth Taylor e Frank Sinatra, e John e Jackie Kennedy passaram a lua de mel lá.',
      en: 'The cliff divers of La Quebrada have jumped from about 35 meters since the 1930s. They must jump at the exact moment a wave comes into the narrow gap between the rocks, because only then is the water deep enough. In the 1950s and 1960s, Acapulco welcomed stars like Elizabeth Taylor and Frank Sinatra, and John and Jackie Kennedy spent their honeymoon there.',
    },
  },
  'en:b1:07': {
    boss: { name: 'Grace, a astronauta', icon: '👩🏽‍🚀', about: 'Engenheira e ex-piloto, ela já foi à Estação Espacial e hoje treina os novos astronautas da NASA em Houston. Só deixa seguir viagem quem conversa com ela em inglês sobre o espaço, a ciência e o futuro.' },
    curiosity: {
      pt: 'A primeira palavra dita da Lua, em 1969, foi "Houston": Neil Armstrong avisou "Houston, Tranquility Base here. The Eagle has landed." O Centro Espacial Johnson, onde fica o Controle da Missão, treina os astronautas americanos desde os anos 1960. Houston também tem o maior complexo médico do mundo, o Texas Medical Center.',
      en: 'The first word spoken from the Moon, in 1969, was "Houston": Neil Armstrong said "Houston, Tranquility Base here. The Eagle has landed." The Johnson Space Center, home of Mission Control, has trained American astronauts since the 1960s. Houston also has the largest medical complex in the world, the Texas Medical Center.',
    },
  },
  'en:b1:08': {
    boss: { name: 'Maria, a guarda-parque do Álamo', icon: '🎖️', about: 'Ela conhece de cor cada um dos treze dias do cerco do Álamo e cada pedra das velhas missões espanholas. Só deixa seguir viagem quem conversa com ela em inglês sobre a história do Texas e a vida no velho oeste.' },
    curiosity: {
      pt: 'O Álamo começou como a Missão San Antonio de Valero, uma igreja espanhola de 1718, e só depois virou forte. Em 1836, cerca de duzentos defensores resistiram por treze dias ao exército do general Santa Anna. O River Walk, o calçadão de quilômetros na beira do rio, nasceu de um projeto dos anos 1930 para proteger a cidade das enchentes.',
      en: 'The Alamo began as Mission San Antonio de Valero, a Spanish church from 1718, and only later became a fort. In 1836, about two hundred defenders held out for thirteen days against the army of General Santa Anna. The River Walk, a path of several kilometers along the river, grew out of a 1930s project to protect the city from floods.',
    },
  },
  'en:b1:09': {
    boss: { name: 'Big Earl, o trompetista', icon: '🎺', about: 'Ele toca trompete nas esquinas do French Quarter há mais de quarenta anos e conhece cada clube de jazz da Frenchmen Street. Só deixa seguir viagem quem conversa com ele em inglês sobre música, o Mardi Gras e a força da cidade.' },
    curiosity: {
      pt: 'Nova Orleans é chamada de berço do jazz: no começo do século 20, músicos como Louis Armstrong misturaram ritmos africanos, blues e marchas de bandas de metais. No Mardi Gras, o carnaval da cidade, as pessoas nos carros alegóricos jogam colares de contas para o público. A cidade fica em boa parte abaixo do nível do mar, protegida por diques.',
      en: 'New Orleans is called the birthplace of jazz: in the early 20th century, musicians such as Louis Armstrong mixed African rhythms, blues and brass band marches. During Mardi Gras, the city carnival, people on the floats throw bead necklaces to the crowd. Much of the city lies below sea level, protected by levees.',
    },
  },
  'en:b1:10': {
    boss: { name: 'Tía Marisol, a dona do café cubano', icon: '👵🏽', about: 'Ela chegou de Havana ainda criança e há cinquenta anos serve cafezinho na janelinha do seu café em Little Havana. Só deixa seguir viagem quem conversa com ela em inglês sobre a história da família, a Ocean Drive e a noite de Miami.' },
    curiosity: {
      pt: 'Miami Beach tem a maior coleção de prédios Art Deco do mundo: são centenas de hotéis dos anos 1930 pintados em tons pastel. Desde os anos 1960, milhares de cubanos chegaram à cidade, e o bairro de Little Havana virou o coração dessa comunidade. Hoje, mais da metade dos moradores de Miami fala espanhol em casa.',
      en: 'Miami Beach has the largest collection of Art Deco buildings in the world: hundreds of hotels from the 1930s painted in pastel colors. Since the 1960s, thousands of Cubans have arrived in the city, and the Little Havana neighborhood became the heart of that community. Today, more than half of the people in Miami speak Spanish at home.',
    },
  },
  'en:b1:11': {
    boss: { name: 'Capitã Jo, a caçadora de tesouros', icon: '🧭', about: 'Ela passou a vida mergulhando atrás de navios afundados e conhece cada recife entre Key West e Dry Tortugas. Só deixa seguir viagem quem conversa com ela em inglês sobre a estrada sobre o mar, os tesouros perdidos e os personagens da ilha.' },
    curiosity: {
      pt: 'A Overseas Highway liga Miami a Key West por cerca de 180 quilômetros de ilhas e pontes; a mais famosa, a Seven Mile Bridge, tem quase 11 quilômetros sobre o mar. Em Key West, galos e galinhas andam soltos pelas ruas, e na casa de Ernest Hemingway vivem dezenas de gatos, muitos com seis dedos nas patas.',
      en: 'The Overseas Highway links Miami to Key West across about 180 kilometers of islands and bridges; the most famous one, the Seven Mile Bridge, runs for almost 11 kilometers over the sea. In Key West, roosters and hens walk freely in the streets, and dozens of cats live in Ernest Hemingway’s house, many of them with six toes on their paws.',
    },
  },
  'en:b1:12': {
    boss: { name: 'Gloria, a avó que ama montanha-russa', icon: '👵🏼', about: 'Aos 75 anos, ela tem passe anual de todos os parques e já andou em cada montanha-russa de Orlando dezenas de vezes. Só deixa seguir viagem quem conta para ela, em inglês, sobre os brinquedos, a magia dos parques e a Orlando de verdade, com os lagos e as tempestades de verão.' },
    curiosity: {
      pt: 'Antes dos parques temáticos, Orlando era uma cidadezinha cercada de laranjais. Hoje recebe mais de 70 milhões de visitantes por ano, mais do que qualquer outra cidade dos Estados Unidos. No verão, quase toda tarde cai uma tempestade com raios, e os brinquedos ao ar livre fecham até ela passar.',
      en: 'Before the theme parks, Orlando was a small town surrounded by orange groves. Today it welcomes more than 70 million visitors a year, more than any other city in the United States. In summer, a thunderstorm with lightning comes almost every afternoon, and the outdoor rides close until it passes.',
    },
  },
  'en:b1:13': {
    boss: { name: 'Ruby Mae, a rainha do country', icon: '👩🏼‍🎤', about: 'Ela chegou a Nashville aos 18 anos com uma mala e um violão, tocou na rua por gorjeta e virou estrela. Só deixa seguir viagem quem conversa com ela em inglês sobre a vida de músico, os instrumentos do country e as roupas de brilho de palco.' },
    curiosity: {
      pt: 'Nashville é chamada de Music City: o programa de rádio Grand Ole Opry vai ao ar de lá desde 1925, e nos bares da Broadway tem música ao vivo de graça desde as dez da manhã. A cidade também tem uma réplica em tamanho real do Partenon de Atenas, construída em 1897.',
      en: 'Nashville is called Music City: the Grand Ole Opry radio show has been on the air from there since 1925, and the bars on Broadway have free live music from ten in the morning. The city also has a full-size replica of the Parthenon in Athens, built in 1897.',
    },
  },
  'en:b1:14': {
    boss: { name: 'Vince, o sósia do Elvis', icon: '🕺🏻', about: 'De macacão branco, costeletas e óculos escuros, ele imita o Rei do Rock na porta dos estúdios de Memphis há trinta anos. Só deixa seguir viagem quem conversa com ele em inglês sobre o rock, Graceland e a história dos direitos civis.' },
    curiosity: {
      pt: 'Memphis é chamada de berço do rock: foi num estudiozinho da cidade que Elvis Presley gravou a primeira música, em 1954. A cidade também guarda o Lorraine Motel, onde Martin Luther King Jr. foi assassinado em 1968, hoje o Museu Nacional dos Direitos Civis. E num hotel do centro, patos descem de elevador todo dia às 11h e andam num tapete vermelho até o chafariz.',
      en: 'Memphis is called the birthplace of rock and roll: in a tiny studio in the city, Elvis Presley recorded his first song in 1954. The city is also home to the Lorraine Motel, where Martin Luther King Jr. was assassinated in 1968, now the National Civil Rights Museum. And in a downtown hotel, ducks ride the elevator every day at 11 a.m. and walk on a red carpet to the fountain.',
    },
  },
  'en:b1:15': {
    boss: { name: "Dolores, a artista da estrada", icon: "👩🏽‍🎨", about: "Ela dirige uma picape velha pela Rota 66 há trinta anos, pintando o deserto e vendendo cerâmica nas feiras. Só deixa seguir viagem quem conversa com ela em inglês sobre a estrada, a arte dos povos Pueblo e a comida apimentada do Novo México." },
    curiosity: {
      pt: "Santa Fe é a capital estadual mais antiga dos Estados Unidos: foi fundada pelos espanhóis em 1610, antes até da chegada dos peregrinos do Mayflower. Por lei, quase todas as construções do centro precisam ter o estilo de adobe, e no restaurante a pergunta oficial do estado é \"Red or green?\", sobre a cor da pimenta. Quem quer as duas responde \"Christmas\".",
      en: "Santa Fe is the oldest state capital in the United States: the Spanish founded it in 1610, even before the Mayflower pilgrims arrived. By law, almost every building downtown must have the adobe style, and in restaurants the official state question is \"Red or green?\", about the color of the chile. If you want both, you say \"Christmas\".",
    },
  },
  'en:b1:16': {
    boss: { name: "Nina, a guarda-parque do cânion", icon: "🥾", about: "Ela trabalha no Grand Canyon há vinte anos e já desceu e subiu o cânion mais de mil vezes. Só deixa seguir viagem quem conversa com ela em inglês sobre as rochas, os animais e a segurança na trilha." },
    curiosity: {
      pt: "O Grand Canyon tem 446 quilômetros de comprimento e quase 2 quilômetros de profundidade, e as rochas do fundo têm quase dois bilhões de anos. Lá embaixo, na aldeia de Supai, do povo havasupai, a correspondência ainda chega no lombo de mulas: é a única rota dos correios dos Estados Unidos feita assim até hoje.",
      en: "The Grand Canyon is 446 kilometers long and almost 2 kilometers deep, and the rocks at the bottom are almost two billion years old. Down in the village of Supai, home of the Havasupai people, the mail still arrives on the backs of mules: it is the only route of the US Postal Service that still works this way.",
    },
  },
  'en:b1:17': {
    boss: { name: "Grace, a tecelã navajo", icon: "🧶", about: "Ela tece tapetes como a mãe e a avó, cria ovelhas perto das grandes rochas e conhece todas as histórias do vale. Só deixa seguir viagem quem conversa com ela em inglês, com respeito, sobre a terra, as tradições e o cinema do Velho Oeste." },
    curiosity: {
      pt: "Monument Valley fica dentro da Nação Navajo, na divisa entre Utah e Arizona, e o nome navajo quer dizer “vale entre as rochas”. O diretor John Ford filmou sete faroestes ali, a partir de No Tempo das Diligências (1939), e foi na estrada que leva ao vale que Forrest Gump decidiu parar de correr. Curiosidade: no verão, a Nação Navajo adianta o relógio e o resto do Arizona não, então o horário muda quando você entra na reserva.",
      en: "Monument Valley is inside the Navajo Nation, on the border between Utah and Arizona, and its Navajo name means “valley between the rocks”. Director John Ford filmed seven westerns there, starting with Stagecoach (1939), and it was on the road to the valley that Forrest Gump decided to stop running. Fun fact: in summer, the Navajo Nation moves its clocks forward and the rest of Arizona does not, so the time changes when you enter the reservation.",
    },
  },
  'en:b1:18': {
    boss: { name: "Vinnie, o mágico da Strip", icon: "🎩", about: "Ele faz mágica nos palcos de Las Vegas há quarenta anos e conhece todos os truques dos cassinos. Só deixa seguir viagem quem conversa com ele em inglês sobre jogos, shows e a vida que nunca para na cidade das luzes, sem perder a cabeça (nem o dinheiro)." },
    curiosity: {
      pt: "Las Vegas quer dizer “as campinas” em espanhol: no século 19, era um ponto de descanso com fontes de água no meio do deserto de Mojave. Hoje, a cidade celebra dezenas de milhares de casamentos por ano, muitos em capelinhas onde um imitador do Elvis pode conduzir a cerimônia. E os cassinos quase não têm relógios nem janelas, para ninguém perceber as horas passando.",
      en: "Las Vegas means “the meadows” in Spanish: in the 19th century, it was a resting place with springs of water in the middle of the Mojave Desert. Today, the city celebrates tens of thousands of weddings every year, many in little chapels where an Elvis impersonator can lead the ceremony. And casinos have almost no clocks or windows, so nobody notices the hours go by.",
    },
  },
  'en:b1:19': {
    boss: { name: "Sargento Bill, o veterano da Marinha", icon: "🎖️", about: "Ele passou trinta anos nos navios da Marinha e hoje mostra a baía de San Diego aos turistas. Só deixa seguir viagem quem conversa com ele em inglês sobre navios, focas, baleias e a vida tranquila da cidade, sem enjoar no mar." },
    curiosity: {
      pt: "San Diego é considerada o lugar onde a Califórnia começou: em 1769, frades espanhóis fundaram ali a primeira das 21 missões do estado. Todo inverno, as baleias-cinzentas passam pela costa da cidade numa migração de mais de 15 mil quilômetros, ida e volta, entre o Alasca e o México. E as manhãs de maio e junho são tão nubladas que ganharam apelido: “May Gray” e “June Gloom”.",
      en: "San Diego is known as the place where California began: in 1769, Spanish friars founded the first of the state’s 21 missions there. Every winter, gray whales pass the city’s coast on a migration of more than 15,000 kilometers, there and back, between Alaska and Mexico. And the mornings of May and June are so cloudy that they have nicknames: “May Gray” and “June Gloom”.",
    },
  },
  'en:b1:20': {
    boss: { name: "Stella, a diretora de Hollywood", icon: "🎬", about: "Ela dirige filmes desde os 25 anos e já levou atores desconhecidos ao tapete vermelho. Só deixa seguir viagem quem conversa com ela em inglês sobre cinema, fama e o trânsito de Los Angeles, como um ator de verdade." },
    curiosity: {
      pt: "O famoso letreiro de Hollywood nasceu em 1923 como propaganda de um loteamento e dizia “HOLLYWOODLAND”; as quatro últimas letras saíram em 1949. Cada letra tem cerca de 14 metros de altura. E a Calçada da Fama, no Hollywood Boulevard, já tem mais de 2.700 estrelas com nomes de artistas.",
      en: "The famous Hollywood sign was born in 1923 as an advertisement for new houses, and it said “HOLLYWOODLAND”; the last four letters came down in 1949. Each letter is about 14 meters tall. And the Walk of Fame, on Hollywood Boulevard, has more than 2,700 stars with the names of artists.",
    },
  },
  'en:b1:21': {
    boss: { name: "Walt, o poeta eremita", icon: "📜", about: "Ele mora sozinho há trinta anos numa cabana sem luz elétrica, no meio das sequoias, e escreve tudo à mão. Só deixa seguir viagem quem conversa com ele em inglês sobre a estrada, a floresta e o silêncio, sem olhar o celular." },
    curiosity: {
      pt: "O nome Big Sur vem do espanhol “el sur grande”, o grande sul, como os colonos de Monterey chamavam aquela costa selvagem. A estrada Highway 1 levou 18 anos para ser construída e só abriu em 1937; a famosa ponte Bixby Creek tem cerca de 80 metros de altura. Até hoje, deslizamentos de terra às vezes fecham a estrada por meses.",
      en: "The name Big Sur comes from the Spanish “el sur grande”, the big south, as the settlers in Monterey called that wild coast. Highway 1 took 18 years to build and only opened in 1937; the famous Bixby Creek Bridge is about 80 meters high. Even today, landslides sometimes close the road for months.",
    },
  },
  'en:b1:22': {
    boss: { name: "Frankie, o condutor do bondinho", icon: "🚋", about: "Antes de conduzir o bondinho mais antigo da cidade, ele foi guia em Alcatraz por vinte anos. Só deixa seguir viagem quem conversa com ele em inglês sobre as ladeiras, a velha prisão e a San Francisco das startups, sem largar o poste na descida." },
    curiosity: {
      pt: "Os bondinhos de San Francisco começaram a rodar em 1873 e são puxados por um cabo de aço que corre debaixo da rua; hoje são um dos últimos sistemas desse tipo ainda funcionando no mundo. A ponte Golden Gate abriu em 1937, e a cor dela tem nome: “laranja internacional”. Já Alcatraz foi prisão federal de 1934 a 1963.",
      en: "San Francisco’s cable cars started running in 1873, and they are pulled by a steel cable that moves under the street; today they are one of the last systems of this kind still working in the world. The Golden Gate Bridge opened in 1937, and its color has a name: “international orange”. Alcatraz was a federal prison from 1934 to 1963.",
    },
  },
  'en:b1:23': {
    boss: { name: "Rita, a escaladora do El Capitan", icon: "🧗", about: "Ela já subiu o El Capitan mais de trinta vezes e passa os invernos numa cabana na neve. Só deixa seguir viagem quem conversa com ela em inglês sobre escalada, ursos e o frio da montanha, sem olhar para baixo." },
    curiosity: {
      pt: "O El Capitan tem cerca de 900 metros de granito na vertical, e a primeira escalada, em 1958, levou 47 dias espalhados por mais de um ano. A Yosemite Falls cai 739 metros, uma das cachoeiras mais altas da América do Norte. E foi para proteger este vale e as sequoias gigantes que Abraham Lincoln assinou uma lei em 1864, a primeira do tipo nos Estados Unidos.",
      en: "El Capitan is about 900 meters of vertical granite, and the first climb, in 1958, took 47 days over more than a year. Yosemite Falls drops 739 meters, one of the highest waterfalls in North America. And to protect this valley and the giant sequoias, Abraham Lincoln signed a law in 1864, the first of its kind in the United States.",
    },
  },
  'en:b1:24': {
    boss: { name: "June, a dona da livraria", icon: "📚", about: "Ela passa os dias entre estantes e cafés e conhece cada food truck da cidade. Só deixa seguir viagem quem conversa com ela em inglês sobre livros, café e bicicletas na garoa." },
    curiosity: {
      pt: "O nome da cidade foi decidido no cara ou coroa, em 1845: os dois fundadores queriam homenagear as suas cidades natais, Portland (no Maine) e Boston, e Portland ganhou. A Powell’s City of Books ocupa um quarteirão inteiro e tem cerca de um milhão de livros, novos e usados. E o International Rose Test Garden tem mais de 10 mil roseiras de mais de 600 tipos, por isso Portland é a City of Roses.",
      en: "The city’s name was chosen with a coin toss in 1845: the two founders wanted to name it after their hometowns, Portland (in Maine) and Boston, and Portland won. Powell’s City of Books fills a whole city block and has about a million new and used books. And the International Rose Test Garden has more than 10,000 rose bushes of over 600 kinds, which is why Portland is the City of Roses.",
    },
  },
  'en:b1:25': {
    boss: { name: "Ray, o peixeiro do mercado", icon: "🐟", about: "Ele arremessa salmões no mercado há vinte anos e nunca deixou um cair. Só deixa seguir viagem quem conversa com ele em inglês sobre peixe, chuva, música e o caminho até o Canadá." },
    curiosity: {
      pt: "O Pike Place Market abriu em 1907 e é um dos mercados públicos mais antigos dos Estados Unidos ainda funcionando; lá os peixeiros jogam os peixes por cima do balcão para os clientes verem. O Space Needle, de 184 metros, foi construído para a Feira Mundial de 1962. E apesar da fama de chuvosa, Seattle tem menos chuva por ano que Nova York: o que ela tem é muito dia nublado e garoa.",
      en: "Pike Place Market opened in 1907 and is one of the oldest public markets in the United States that still works today; there, the fishmongers throw fish over the counter for the customers to see. The 184-meter Space Needle was built for the 1962 World’s Fair. And even with its rainy fame, Seattle gets less rain per year than New York: what it has is lots of cloudy days and drizzle.",
    },
  },
  'en:b1:26': {
    boss: { name: "Agente Claire, da fronteira canadense", icon: "🍁", about: "Ela confere passaportes na fronteira há quinze anos, sempre séria e sempre educada. Só deixa entrar no Canadá, e fechar o trecho B1, quem conversa com ela em inglês sobre documentos, a vida canadense e a viagem inteira desde a Costa Rica." },
    curiosity: {
      pt: "O Stanley Park é maior que o Central Park de Nova York, e o calçadão em volta dele tem uns 9 quilômetros. Em 2010, Vancouver recebeu as Olimpíadas de Inverno, e o Canadá ganhou o ouro no hóquei masculino e no feminino. E a moeda de um dólar canadense tem um mergulhão (loon, em inglês), por isso o povo a chama de loonie.",
      en: "Stanley Park is bigger than New York’s Central Park, and the seawall around it is about 9 kilometers long. In 2010, Vancouver hosted the Winter Olympics, and Canada won gold in both men’s and women’s hockey. And the Canadian one-dollar coin has a loon on it, so people call it the loonie.",
    },
  },
  'en:b2:01': {
    boss: { name: "Dale, o gerente durão do aeroporto", icon: "🧾", about: "Ele cuida da locadora de carros e do portão de embarque e conhece cada regra de cada contrato. No B2, o chefão não faz prova: você precisa argumentar em inglês, com educação e firmeza, para não pagar o que não deve." },
    curiosity: {
      pt: "O Lago Hood, em Anchorage, é a base de hidroaviões mais movimentada do mundo. Em 1964, a cidade sofreu o terremoto de magnitude 9,2, o mais forte da história dos Estados Unidos. E é daqui que sai, todo mês de março, a largada cerimonial da Iditarod, a famosa corrida de trenós puxados por cães.",
      en: "Lake Hood, in Anchorage, is the busiest floatplane base in the world. In 1964, the city was hit by a magnitude 9.2 earthquake, the strongest in United States history. And every March, the ceremonial start of the Iditarod, the famous sled dog race, happens right here.",
    },
  },
  'en:b2:02': {
    boss: { name: "Hank, o guia de montanha teimoso", icon: "🏔️", about: "Ele já subiu o Denali doze vezes e acha que sabe tudo, do tempo ao futuro do parque. Para seguir viagem, você precisa discordar dele em inglês, com bons argumentos e sem perder a educação." },
    curiosity: {
      pt: "Com 6.190 metros, o Denali é a montanha mais alta da América do Norte, e o nome quer dizer “a alta” na língua de um povo atabascano da região. O parque é maior que o estado de New Hampshire e tem uma única estrada, de cerca de 150 quilômetros, onde carros particulares quase não entram. E só mais ou menos metade dos alpinistas que tentam chegar ao cume consegue.",
      en: "At 6,190 meters, Denali is the highest mountain in North America, and its name means “the high one” in the language of an Athabascan people of the region. The park is bigger than the state of New Hampshire and has a single road, about 150 kilometers long, where private cars are mostly not allowed. And only about half of the climbers who try to reach the summit make it.",
    },
  },
  'en:b2:03': {
    boss: { name: "Rick, o dono da agência de passeios", icon: "🚢", about: "Ele vende passeios para os turistas dos navios e quer cada vez mais navios na cidade. Para seguir viagem, você precisa debater com ele em inglês, numa reunião da cidade e no balcão da agência, até chegar a um acordo." },
    curiosity: {
      pt: "Juneau é a capital do Alasca desde 1906, e não há estrada que a ligue ao resto do país: tudo chega de barco ou de avião. A Geleira Mendenhall fica a uns vinte minutos do centro. E em 2023 a cidade, de cerca de 32 mil moradores, recebeu mais de 1,6 milhão de passageiros de cruzeiro, o que levou a um grande debate sobre limites.",
      en: "Juneau has been the capital of Alaska since 1906, and no road connects it to the rest of the country: everything arrives by boat or plane. The Mendenhall Glacier is about twenty minutes from downtown. And in 2023 the city, home to about 32,000 people, received more than 1.6 million cruise passengers, which started a big debate about limits.",
    },
  },
  'en:b2:04': {
    boss: { name: "Marge, a dona das cabanas", icon: "🪵", about: "Ela aluga cabanas de troncos à beira de um lago há quarenta invernos e é famosa por nunca baixar o preço. Só deixa seguir viagem quem negocia com ela em inglês e defende o próprio conforto sem perder a educação." },
    curiosity: {
      pt: "Em 1896, encontraram ouro num riacho perto do rio Klondike, e dezenas de milhares de pessoas partiram para o norte. Dawson chegou a ter cerca de 30 mil moradores e depois encolheu para poucas centenas quando o ouro acabou. Hoje o Yukon inteiro tem cerca de 45 mil habitantes, a maioria em Whitehorse, e a aurora boreal aparece no céu do fim de agosto até abril.",
      en: "In 1896, gold was found in a creek near the Klondike River, and tens of thousands of people headed north. Dawson grew to about 30,000 people and then shrank to a few hundred when the gold ran out. Today the whole Yukon has about 45,000 people, most of them in Whitehorse, and the northern lights fill the sky from late August to April.",
    },
  },
}
