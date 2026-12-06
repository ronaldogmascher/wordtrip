# 01 · Visão e tema

## O que é

WordTrip é um app de flashcards com repetição espaçada, no espírito do Anki, para aprender um
idioma do zero até o nível B2 (CEFR). Começa com inglês para quem fala português; a estrutura já
prevê outros idiomas (`LanguageCode`, ids com prefixo `en:`), e o espanhol é o próximo.

Funciona como **PWA**: abre no navegador, pode ser instalado na tela inicial e roda sem internet.
Todo o progresso fica no aparelho (IndexedDB). Não existe servidor nem conta; a única ligação
externa opcional é a sincronização com o Google Drive do próprio usuário.

## A ideia central: um card por sentido

Uma palavra tem vários significados (carregar = *load*, *carry*, *charge*). Por isso o WordTrip
não pergunta "como se diz X": cada card é **um sentido** de uma palavra, mostrado com:

- a definição em inglês, no estilo de dicionário para aprendizes (com tradução opcional);
- uma frase com uma lacuna (`____`) para escolher ou digitar a palavra;
- depois da resposta: palavra em destaque, IPA americano e britânico, áudio, tradução, frase
  traduzida, conjugação (verbos), sinônimos/antônimo com tradução e nota de uso.

Cada card tem **pelo menos 3 frases** em contextos diferentes; o app sorteia uma ainda não vista a
cada aparição. Assim se aprende a palavra, não a frase de cor.

Hierarquia: família → palavra (lema) → sentido → card. A mesma palavra pode voltar em cidades
seguintes com outro sentido, como um card próprio (palavras-coringa como *get*, *take*, *make*).

## O tema: a viagem de motorhome

O aluno é um viajante que dirige um motorhome da sua cidade até Nova York.

- **Rota de 80 cidades em 4 trechos**, um por nível CEFR. A ordem é lúdica (turística), não
  geográfica. Cada cidade é uma **fase** com 50 palavras; a última cidade de cada trecho é a
  **fronteira**, com um chefão maior.

| Trecho | Nível | Região | Cidades | Palavras acumuladas |
|---|---|---|---|---|
| 1 | A1 | Brasil (da "Sua cidade" a Foz do Iguaçu) | 12 | ~600 |
| 2 | A2 | América do Sul (Buenos Aires ao Canal do Panamá) | 12 | ~1.200 |
| 3 | B1 | América Central, México, EUA (Costa Rica a Vancouver) | 26 | ~2.500 |
| 4 | B2 | Canadá, Alasca e Nova York (Anchorage ao Empire State) | 30 | ~4.000 |

- A cidade 1 é a cidade do próprio aluno (nome escolhido no cadastro; padrão "Sua cidade"). Não
  pode ser um destino da rota: no cadastro e em Ajustes, digitar uma das 80 cidades (sem ligar
  para acento, maiúscula ou "- SP") mostra um aviso sugerindo um bairro dela ou outra cidade; o
  cadastro não segue e Ajustes não salva o nome repetido (`game/homeCity.ts`).
- Cada cidade tem um **chefão**: um personagem local fictício, com nome, ícone e uma descrição, e
  uma **curiosidade** sobre o lugar em português e inglês (`src/content/en/stories.ts`).
- Vencer o chefão dá o **cartão-postal** da cidade, a **recompensa pessoal** que o aluno definiu
  (opcional, do mundo real) e abre a próxima cidade. Cruzar uma fronteira dá um **upgrade
  visual** ao motorhome (bagageiro, suporte de bicicletas, placas solares, pintura nova).
- **Km** medem o estudo; cada km vira 1 **⛽ combustível**, gasto na lojinha do posto.
- O painel do motorhome **cresce com a viagem**: recursos aparecem trancados (🔒, como numa
  vitrine) e abrem em marcos (CNH ou chefões). A lista fica na **Garagem**.
- Do B1 em diante cada cidade traz também frases do dia a dia e mini-diálogos, e o chefão vira
  uma conversa com o personagem.

## Para quem

- Brasileiros de qualquer nível. No cadastro o aluno diz o nível (do zero a avançado) e a viagem
  começa no ponto certo: Autoescola (com a prova da CNH), mapa direto, ou o A1 todo aberto com
  prova de nivelamento para pular trechos.
- O próprio dono usa no dia a dia (celular para revisar, computador para estudar com foco) e
  compartilha com amigos e família para testar.

## Princípios de produto

- **Desafiar sem frustrar.** Todas as provas passam com 70%. Nas provas só se digita palavra já
  estudada e lacuna sem ambiguidade; o resto é de escolher.
- **Pedir ajuda não é ruim.** Dica e tradução existem para usar; os botões não mostram desconto.
  O desconto na nota serve só para o FSRS decidir quando a palavra volta. Dica e tradução nunca
  custam ⛽.
- **Constância acima de volume.** Meta em cards por dia, sequência de dias, estepe e hotel para
  não perder a sequência por um imprevisto.
- **Mostrar só o que importa agora.** Blocos retráteis; ao entrar numa tela, só o que o aluno
  precisa agora vem aberto.
- **Identidade visual única:** semáforo 🔴🟡🟢 em todo o app, sempre com emoji.
- **Vocabulário útil para o trabalho:** negócios, dados e finanças entram cedo, nas cidades onde
  calham, e em pacotes próprios mais adiante.
- **Sem música de fundo:** só sons curtos de acerto e erro (desligáveis em Ajustes).
- **Grátis e offline para sempre:** nada de API paga ou servidor; conteúdo original embutido.
- **Os dados são do aluno:** backup em arquivo, sincronização no Drive dele, exportação em CSV e
  SQL para ele explorar.

## Licença e conteúdo

Código sob PolyForm Noncommercial 1.0.0 (`LICENSE`); conteúdo original dos cards (`src/content/`)
sob CC BY-NC 4.0 (`CONTENT-LICENSE.md`); dados do WordNet com a licença do WordNet. Definições,
frases e traduções são escritas para o WordTrip, não copiadas de outras fontes.
