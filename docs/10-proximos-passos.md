# Próximos passos e ideias pendentes

O que ainda **não** está no app. Quando um item for feito, ele sai daqui (e ganha a linha no
`CHANGELOG.md`). Nada daqui começa sem ordem explícita do Ronaldo, mesmo os aprovados.

Legenda: ✅ **aprovado**, aguarda a ordem · 💭 **ideia**, ainda não decidida · ⏸️ **em espera**
(depende de algo antes).

## Rota principal (mapa)

- ✅ **B1, cidades 19 a 26** (de San Diego, `en:b1:19`, até a fronteira do B1), em lotes de até 4
  cidades por PR, no formato de `docs/08`. A fronteira do B1 tem chefão em conversa longa (cerca de
  25 falas, por exemplo uma entrevista de emprego) que libera o B2.
- ✅ **B2, 30 cidades até Nova York:** 50 palavras por cidade + cerca de 15 frases e expressões
  idiomáticas ("break the ice", "call it a day") + um diálogo mais longo. Chefões viram conversas
  com opinião e argumento (reclamar de uma conta, negociar um aluguel).
- ✅ **Jogo "Who am I?"** (estilo Perfil, no B2): cartas "I am a place / an object / a job" com até
  10 dicas em inglês, da mais difícil para a mais fácil; menos dicas = mais km e ⛽. Baralhos:
  Lugares dos EUA, Profissões, Comida, Objetos de casa, Filmes e séries, Negócios e finanças. O
  1º baralho é presente ao vencer a fronteira do B1 (antes disso, cadeado no Início).
- ✅ **Palavras-coringa** (*get*, *take*, *make*, *like*): voltar nas cidades seguintes com os
  outros sentidos principais, um card por sentido. Hoje cada uma tem só o 1º sentido (`:v:1`).
- 💭 Recompensas grátis por constância (do plano do B1/B2): sequência de 30 dias = um pacote de
  diálogos; marco de km (ex.: 10.000) = carta rara do "Who am I?" com um lugar da cidade de partida.

## Trilhas da Autoescola

- ✅ **🧭 Direções, desafios 2 a 5**, um por PR: Em lugares fechados, Na rua, No transporte, GPS e
  instruções longas (já aparecem como "em breve" em `src/directions/trail.ts`).
- ✅ **📻 Rádio:** o aluno cola a letra de uma música e o app separa as palavras para treinar
  (ditado e lacunas). A letra fica só no aparelho; o app não traz letras prontas (direito
  autoral). Hoje a peça abre na fronteira de Foz com a tela "em construção". O Ronaldo considera
  importante, não firula.
- ⏸️ **Jogos de palavras:** palavras cruzadas (em espera até familiares testarem o app), forca e
  soletrando.
- 💭 Treino por tema com selo (o "Passeio por tema" do plano da V1): reunir os sentidos de um tema
  até um nível acima do aluno. Hoje os Favoritos por tema e a lojinha cobrem parte disso.

## Lojinha (Parada no posto)

Regra: pacotes novos só **depois da trilha até o B2** (exceção já aberta: Família e Namoro, por
serem vocabulário essencial). Formato: 30 palavras por frequência; temas grandes viram níveis
(30 + 30…); mini chefão de 20 perguntas a 70%; preço da prateleira (100/200/300/400 ⛽).

| Prateleira | Temas |
|---|---|
| 🥨 Do dia a dia (A2) | ✅ Igreja e fé (era o passeio "Parada na igreja"), Aeroporto, Saúde, Cozinha, Casa |
| ☕ Especiais (B1) | ✅ Inglês das ruas (gírias, contrações), Chat e internet (abreviações), Trabalho e entrevista, Dinheiro e banco, Cinema e séries |
| 🎁 Premium (B2) | ✅ Negócios, Tecnologia, Ciência, Política, Direito |
| A definir | 💭 Ideias do Ronaldo: Mercado (supermercado e feira), Ferramentas (reparos em casa), Salão (cabelo, barba e beleza), Shopping (lojas e trocas), Profissões (talvez um por área, Premium), Zoológico (Básicos), Polícia |
| A definir | 💭 Sugestões do Claude: Carro e estrada, Camping e natureza, Clima e estações, Festas e feriados, Emoções e sentimentos |

Os temas ✅ já aparecem como "em breve" (`COMING_SOON` em `src/game/shop.ts`).

- ✅ Formatos novos na lojinha (do plano do B1/B2): pacotes de diálogos (6 cenas de um tema:
  aeroporto e imigração, médico, hotel, aluguel de carro, entrevista, reunião), pacotes de 30
  expressões idiomáticas e baralhos extras do "Who am I?". Preços a definir na escala atual.
- ✅ **Personalização com ⛽:** cor do motorhome, adesivos, acessórios do personagem e do pet.

## Comunidade

- 💭 Ranking automático entre amigos. Precisa guardar dados fora do celular; só faria sentido
  junto com a sincronização, sem servidor pago.

## Estudo e jogo

- ✅ **Recalibrar o km estimado por cidade** (≈ 16/12): olhar o `practiceLog` do Ronaldo depois de
  ~2 semanas de uso e ajustar se a prática livre estiver mudando muito o ritmo.
- ✅ **Interface em inglês**, sugerida ao chegar no B1 (o campo `uiLanguage` já existe no perfil,
  sem tela ainda).
- 💭 Se as ilustrações das cidades não ficarem boas, o Claude escreve os prompts e o Ronaldo testa
  gerar as imagens no Gemini.

## Projeto e publicação

- ✅ **Manual em inglês** quando o beta em inglês terminar, antes do espanhol, mantendo as duas
  versões.
- ✅ **Espanhol** depois de validar a V1: jornada, mapa e caixa de sons próprios (a estrutura já é
  multi-idioma).
- ✅ **Organização grátis no GitHub** (o Ronaldo vai optar por ela; fazer só quando ele mandar).
  Passos: salvar o progresso (seguro ou sincronização) antes; transferir o repositório; conferir
  `base` em `vite.config.ts`; cadastrar a nova origem no cliente OAuth do Google (docs/06). Um
  domínio próprio pode vir depois, com outra migração do mesmo tipo.
- 💭 Publicar o app no Google (sair do modo de teste) se mais pessoas forem sincronizar; hoje cada
  pessoa precisa estar em *Usuários de teste* (até 100).

## Pendências do Ronaldo (testes no uso real)

- Testar a sincronização também no computador.
- Lembrar qual era a outra "regrinha chata" que faltou na Gramática, se não estiver lá.

## Limitações conhecidas

- **Desvios:** o app escolhe o sentido mais comum de cada palavra; em músicas e textos com gírias
  ou expressões ("drive me up the wall") ele erra. Dá para corrigir em Editar.
- **Dicionário offline (WordNet):** não traz tradução em português nem expressões idiomáticas; a
  tradução das palavras próprias é manual.
- **Palavras próprias** (Explorador e Desvios) não têm IPA, só áudio.
- **Voz masculina:** depende das vozes instaladas no aparelho; em alguns celulares não existe, e o
  app avisa em Ajustes.
