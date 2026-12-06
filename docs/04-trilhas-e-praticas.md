# 04 · Trilhas e práticas

Tudo aqui é **prática fora do calendário de revisões** dos cards da rota (exceto onde dito): dá km
de "demais", conta para a sequência e grava cada resposta em `practiceLog` (com a trilha e o
detalhe), mas não mexe no FSRS das palavras. As trilhas guardam o recorde dos mini chefões em
`schoolLessons` (melhor nota, total, data da primeira vitória).

**Padrão das trilhas da Autoescola:** desafios em cadeia; o primeiro está aberto e cada mini chefão
vencido abre o seguinte, **sem esperar o mapa**. O que está adiante da viagem mostra
`💡 Recomendado ao …`. Mini chefões vencem com **70%**, não têm limite de tentativas e, se o aluno
sair no meio, recomeçam do zero (aviso leve). Treinos livres têm quantidade escolhida: mínimo 10
(ou tudo, se houver menos), máximo o disponível, até 50 (`roundSize.ts`).

## 🚗 Autoescola e CNH (`src/school/`)

- Para quem se declarou "do zero" ou "pré-iniciante": o mapa fica trancado (cidades com cadeado)
  até a **prova da CNH**. Os outros níveis já começam com a CNH.
- **10 aulas iniciais:** alfabeto, cumprimentos, números, pronomes e verbo *to be*, cores, família,
  casa e objetos, comida, tempo (dias e meses), perguntas. Cada item = inglês + português + emoji,
  com IPA dos dois sotaques (`school/ipa.ts`). Aula = "conheça as palavras" (ouvir e repetir) +
  quiz de múltipla escolha (ver em português → escolher o inglês; ver o inglês → escolher o
  português; ouvir → escolher). Aula passa com **80%**, repetível à vontade.
- **CNH:** 30 perguntas de todas as aulas, 70%, regras de tentativa iguais às do chefão. Com a CNH
  o mapa abre e o selo aparece no topo do mapa.
- A Autoescola fica sempre aberta para "reciclagem" e hospeda a **Prática livre** (Início).

## 🔢 Trilha dos números (`src/numbers/`)

- 6 desafios (blocos retráteis) + 🏔️ Desafio avançado; cada **nível é um baralho de 30 cards
  fixos**, cada card com FSRS e semáforo próprios (tabela `numberCards`, id
  `num:<nível>:<item>`), como um pacote.

| Desafio | Níveis (abre após o mini chefão de…) |
|---|---|
| 1 · Números | Números 1 (0–100 e centenas; livre) · Números 2 (milhares, milhões, decimais, zero "oh"; após Números 1) |
| 2 · Preços | Preços (após Números 1) — dólar no US, libra no UK, jeito completo e do dia a dia |
| 3 · Horas | Horas (após Preços) — digital e tradicional, a.m./p.m., noon/midnight |
| 4 · Datas | Datas 1 (dia, mês, ordinais, andares, endereços; após Horas) · Datas 2 (anos, décadas, séculos, BC/AD; após Datas 1) |
| 5 · Medidas | Medidas (após Datas 1) · Medidas 2: conversões (após Medidas; perguntas de escolher + frase em inglês para memorizar) |
| 6 · Contas | Contas 1 (quatro operações e frações; após Medidas) |
| Avançado | Contas 2 (%, potência, raiz, média, sinais; após Contas 1; 💡 A2 ou 6.000 km) · Contas 3 (geometria; após Contas 2; 💡 B1 ou 15.000 km) |

- Jeitos de perguntar misturados: **read** (ver e escolher como se fala), **listen** (ouvir e
  digitar em algarismos), **write** (ler por extenso e digitar), **hear** (ouvir e escolher, para o
  que não se digita, como datas), **quiz** (escolha própria, nas conversões). Opções erradas:
  confusões clássicas (*thirteen × thirty*) e itens vizinhos.
- Treino = o baralho inteiro, 🔴 primeiro. Card igual ao da rota (tarja, semáforo, formas por
  extenso separadas por "ou (or)" com pausa no áudio, tradução, IPA dos dois sotaques, "Volta em").
  Nota: Difícil/Bom/Fácil depois de acertar; erro = Errei. Vírgula decimal é aceita com aviso.
- Medidas mostram embaixo da resposta a **📋 tabela** retrátil da medida (fórmula, valores
  comuns, truque; `guides.ts`).
- Mini chefão quando 24 de 30 (80%) estão 🟡/🟢: 20 perguntas sem repetir card. Vencer os 6
  desafios (não o avançado) abre o **🏆 Chefão dos números** (20 perguntas) → 🔢 Selo dos números.
- Só o nível da vez começa aberto; nível vencido fica com ícone e botão esmaecidos.
- **Treino livre** abaixo da trilha: categorias (cores incluídas), nível e quantidade; não mexe na
  trilha.

## 🧭 Direções (`src/directions/`)

- 5 desafios: 🧭 As palavras do caminho (pronto), 🏢 Em lugares fechados, 🚶 Na rua, 🚕 No
  transporte, 🛰️ GPS e instruções longas (estes quatro "em breve": `words: []`).
- Cada desafio: **✍️ palavras** (rodadas de 10: ver português, ver inglês ou ouvir), **🗺️ Siga o
  caminho** (rodadas de 6: o app lê e mostra instruções e o aluno toca, num mapinha SVG, o lugar
  aonde elas levam, saindo do 📍) e **⚔️ mini chefão** (14 palavras + 6 caminhos, 70%).
- Aberta desde o início (útil para quem vai viajar logo).

## 📝 Gramática (`src/grammar/`)

Trilha em 4 grupos, cada um com sua cadeia de desafios (o 1º de cada grupo aberto):

| Grupo | Desafios, em ordem |
|---|---|
| ⏳ Tempos verbais | present simple, negativa no presente, present continuous, past simple, future will, going to, present perfect |
| 📐 Regrinhas | a/an, singular e plural, in/on/at (tempo), in/on/at (lugar), much/many, the com países, for/since, make/do, say/tell |
| 🔗 Conectivos | 1 and/but/or/because/so · 2 first/then/after that/finally/also · 3 however/although/even though/instead · 4 besides/by the way/anyway/actually/therefore · 5 nevertheless/furthermore/moreover/whereas |
| 🪤 Armadilhas | pronúncias que constrangem (beach × bitch), falsos cognatos, frases que soam grosseiras (I want → Could I have…) |

- Tempos verbais: frases **geradas** a partir dos verbos da rota (`VERB_FORMS`) com marcador de
  tempo e tradução por um conjugador português próprio (`portuguese.ts`); escolher ou digitar.
  Regrinhas, conectivos e armadilhas: frases escritas à mão (`rules.ts`), sempre de escolher.
- Cada desafio: treino de 10 frases; **mini chefão** (10 perguntas, 70%) aparece depois de **10
  respostas treinadas** naquele assunto (contadas no `practiceLog`). Vencer abre o próximo desafio
  do grupo e libera o assunto no **🎯 Treino livre** (`/gramatica/livre`), que só tem assuntos
  vencidos.
- Marcos recomendados em `GRAMMAR_TOPIC_OPENS` (`game/features.ts`), na ordem em que o assunto
  aparece nas frases da viagem. Ao entrar, só o próximo desafio a vencer vem aberto.
- `/gramatica?tema=<id>` abre direto um assunto (link dos padrões de erro das provas).

## 🏕️ Trilha de IPA no camping (`src/ipa/`)

- 39 sons do inglês, cada um com símbolo grande, comparação com o português e dicas, em 5
  desafios: 🎣 Pescaria (ə, ɪ, iː, æ, θ), 🧗 Escalada (outras vogais), 🌲 Trilha na mata
  (ditongos), 🛶 Canoagem (consoantes traiçoeiras), 🔥 Fogueira (o resto).
- **Treinar:** cada som é um card FSRS (`ipaCards`), sessões de 10 com até 4 sons novos do
  desafio atual. Perguntas: ouvir uma palavra e escolher o símbolo, ver o símbolo e escolher a
  palavra, par mínimo (ship × sheep). Respostas em `ipaReviews`. Os símbolos seguem o sotaque.
- Chefão do desafio quando 80% dos sons estão 🟡/🟢 (70% para vencer). Depois de vencer, **👂
  Treinar os sons deste desafio** e 🔁 refazer o chefão. Recomendados: desafio 2 após a CNH,
  3 após o chefão da cidade 1, 4 após São Paulo, 5 após o Rio. Final: **🧑‍🌾 Guarda-florestal**
  (20 perguntas de todos os sons) → selo 👂 Ouvido afiado.

## 🎧 Ditado (`src/dictation/`)

- O app lê uma frase (voz do navegador) e o aluno escreve a frase inteira. Correção palavra por
  palavra, ignorando maiúsculas e pontuação: ✔ certa, ≈ quase (ortografia), ✘ errada, … faltou,
  − a mais; duas linhas (o que foi digitado e a correta, com tradução). Tudo verde = "✔ Perfeito!";
  só erros pequenos = "😉 Considerei correta".
- Frases vêm de palavras **já estudadas** (sem aspas nem algarismos, 4+ palavras), começando pelas
  vistas há mais tempo; nunca das palavras da própria sessão.
- **Na Sessão do dia**, a partir de Medellín (`en:a2:10`): 1 ditado a cada 6 cards, até 3.
- **Trilha** (8 desafios, recomendados no marco indicado): 🚲 Frases curtas 4–6 palavras (cidade
  4) · 🛵 médias 7–9 (cidade 6) · 🔗 contrações (cidade 8) · 🚗 longas 10+ (fim do A1) · ⏩
  velocidade normal, sem 🐢, 2 audições (A2 cidade 4) · ❓ perguntas e falas de diálogo (A2 cidade
  8) · 💬 frases do dia a dia (A2 cidade 10) · 📜 duas frases seguidas (B1 cidade 1). Treinos de 10;
  mini chefão de 8 frases depois de 10 treinadas, vence com 70% **das palavras**.
- **Treino livre** ganha modos com a trilha: 🔀 Misturado (70% das frases das últimas 3 cidades;
  após o desafio 1), 🗂️ Por assunto (após o 2), 🎯 As que mais errei (após o 3).
- **Ditados temáticos** da lojinha (400 ⛽): Aeroporto e imigração, No restaurante, Hotel e
  hospedagem; 20 frases cada, rodadas de 10 começando pelas não dominadas; dominada = 90% das
  palavras certas. Resultados em `dictations` (id `<packId>#<n>`).

## 🔧 Oficina e o rival (`src/workshop/`)

- Junta as **10 palavras mais fracas**: peso = esquecimentos × 3 + erros nos últimos 60 dias
  (erros de prova incluídos). Precisa de pelo menos 3. Convite no Início na 1ª vez, a cada 30 dias
  ou depois de vencer um chefão de cidade.
- Quatro estações por palavra: **⚓ âncora** (associação escrita pelo aluno, uma por palavra,
  mostrada no card nas revisões; as 600 palavras do A1 têm sugestão com "✏️ Usar esta âncora"),
  **✍️ produção** (português → inglês), **🎧 ditado** e **💬 frase própria** (precisa usar a palavra
  em alguma forma).
- Palavra **sai da Oficina** com 2 acertos seguidos nas revisões depois de passar por ela.
  **🎯 Treinar estas palavras** = sessão de cards que vale como revisão.
- **🧰 Zé Ferrugem:** o banco dele é toda palavra que já passou pela Oficina + as fracas atuais.
  Com 10 palavras ainda não desafiadas, ele provoca e desafia: ler a frase em português e digitar a
  palavra; 70% → **75 ⛽** e conquista no Mural. Mesmas palavras até vencer; depois volta com outras
  10 (`schoolLessons` `rival:N`).

## 🔁 Revisões (`/revisoes`, `study/customRound.ts`)

- Treino sob medida na Autoescola; abre no chefão de Foz do Iguaçu (fim do A1). Só **cards da rota
  já respondidos** (com cor); pacotes da lojinha, Diário de bordo e trilhas ficam de fora (as
  trilhas já têm treino livre próprio).
- 3 filtros retráteis, cada um com chave liga/desliga (desligado ou sem escolha = vale tudo;
  fechado, mostra o resumo ao lado do título): **nível** (trechos com cards vistos), **semáforo**
  (🔴🟡🟢) e **tema** (`TOPIC_PT`). Cada opção mostra quantos cards passam com os outros filtros.
- Quantidade de 10 a 50 (padrão 20, `RoundSize`). Os cards são **sorteados ao começar** e vêm
  embaralhados: os mesmos filtros nunca repetem a ordem. **🎯 Priorizar os mais fracos** (desligado
  por padrão) pega os de menor retrievability do FSRS entre os filtrados e também embaralha.
- Vale como revisão (FSRS, semáforo, km), como o Revisitar a cidade.

## ⭐ Favoritos (`src/favorites/`)

- ☆ no card depois de responder e nos cards do Dicionário marca o **sentido** (`favorites`).
- Página `/favoritos`: busca em inglês ou português por qualquer palavra já vista, inclusive das
  trilhas (aulas, cores, Direções, num grupo próprio); lista por tema em ordem alfabética com
  pronúncia e tradução; tocar abre o card só para consulta (`/card/:id`).
- **🎯 Treinar favoritos:** frases para completar (quantidade escolhida, filtro "só 🔴"); "💡 Ver
  opções" troca a digitação por 4 alternativas sem penalidade. Não mexe no FSRS. Palavras das
  trilhas não entram no treino (não têm frases).

## 📓 Diário de bordo, Desvios e Dicionário

- **Explorador:** o aluno anota uma palavra achada por aí (caixa de entrada rápida). Se já existe
  na rota, o sentido é estudado antes ("encontrada na estrada"). Se não, ele completa o card:
  escolhe o sentido no WordNet ou escreve a definição, e dá uma frase sua (a lacuna é gerada,
  `makeGap`). Sentido próprio tem id `ex:<id>`. Tem prioridade nas novas do dia, dá km e
  estatística, mas não libera chefões.
- **Desvio:** colar um texto ou PDF (`pdfjs-dist`); o app tira palavras gramaticais e as que o
  aluno já sabe, e lista as candidatas. As escolhidas viram palavras do desvio, treinadas na sessão
  própria (até 10 novas por sessão, fora do limite diário).
- **Dicionário** (`src/dictionary/`): WordNet 3.1 offline, baixado sob demanda (~5 MB
  comprimido) e guardado no Cache Storage; lematização própria e lista de palavras gramaticais.
  Aba própria e popup ao tocar numa palavra; mostra os cards do aluno daquela palavra; link ao
  Wiktionary (online).

## 🎙️ Gravações, 🚐 Caravana e ⚔️ Duelo

- **Treinar a pronúncia:** grava até 8 s com o microfone; guarda a **primeira** e a **mais
  recente** de cada sentido (`recordings`), só no aparelho (fora do backup e do sync). Ajustes
  mostra o espaço, apaga e exporta (.zip ou compartilhar).
- **Caravana:** desafio da semana igual para todos (depende só da data; semana de segunda a
  domingo; km, dias, minutos ou cards), convite pronto para grupo de WhatsApp, histórico de duelos.
- **Duelo por link** (sem servidor): o desafiante responde 10 perguntas de múltipla escolha com
  palavras que já estudou (das 60 primeiras da rota); o link `#/duelo?d=<base64url>` leva as
  perguntas e o placar; o amigo responde as mesmas e recebe o placar com botão de revanche. Se o
  amigo ainda não tem perfil, o duelo espera o cadastro. Não dá km nem mexe nas revisões.
- **Compartilhar:** imagens desenhadas em canvas (`src/share/`) para WhatsApp/Instagram com o
  link do app: cartão-postal, resumo da semana, conquistas.
- **📻 Rádio:** tela "em construção" (aprender com letras coladas pelo aluno, que ficam só no
  aparelho).
