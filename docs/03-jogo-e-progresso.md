# 03 · Jogo e progresso

Código principal: `src/game/` (km, progress, boss, bossBonus, attempts, examGuard, features,
placement, shop, vacation, stats, reports, testStats, cheers, trailBosses), `src/shop/store.ts`.
As funções de `src/game/` são puras (sem banco) e testadas.

## Km, combustível e nível

- Cada resposta vale **km fixos**, que não dependem da nota e crescem com o trecho em que o
  viajante está (o trecho da primeira cidade cujo chefão ainda não foi vencido):

| Trecho | Revisão | Nova | Demais |
|---|---|---|---|
| A1 | 3 | 2 | 1 |
| A2 | 4 | 3 | 2 |
| B1 | 5 | 4 | 3 |
| B2 | 6 | 5 | 4 |

  **Demais** = toda prática fora dos cards da rota: Autoescola, trilhas, gramática, Oficina,
  favoritos, ditados (inclusive os da sessão) e **cards de pacote da lojinha**. Erros de prova não
  dão km. Duelo não dá km.
- Os km ficam em `days.xp`. Km nunca diminuem. Se a escala mudar, suba `KM_SCALE_VERSION`
  (`kmMigration.ts`): os km de todos os dias são recalculados do histórico ao abrir o app.
- **Nível do viajante** (📈): nível 2 com 100 km, depois +200, +300… (`levelOf`).
- **⛽ Combustível** = km totais + bônus − gastos. Bônus que não são km do estudo:
  chefão de cidade **+50**, fronteira **+200** (só na 1ª vitória), gabarito na 1ª tentativa **+25**,
  vitória sobre o rival da Oficina **+75**, dia de hotel vencido sem uso **+100**, e os km do
  nivelamento (abaixo). Gastar ⛽ nunca reduz km ou nível.
- **Km estimado por cidade** (só referência no mapa e para recomendações): A1 500, A2 750,
  B1 1.200, B2 1.500 (`CITY_KM`). Início do A2 ≈ 6.000 km; do B1 ≈ 15.000 km.

## Cidades, desbloqueio e chefões (`progress.ts`, `boss.ts`)

- Status de cada cidade: `done` (chefão vencido), `current` (a primeira não vencida), `open`
  (aberta desde o início para intermediário/avançado: todo o A1), `ahead`.
- Palavras novas só vêm de cidades desbloqueadas: todas até a atual (mais o A1 inteiro para
  intermediário/avançado). A próxima abre quando o chefão da anterior é vencido.
- O **chefão aparece** quando **80%** das 50 palavras da cidade estão 🟡/🟢. Frases do A2 não
  contam; no B1 só as 50 palavras contam para liberar.
- **Prova do chefão (A1 e A2):** 20 perguntas escritas (fronteira: **50**, com palavras do trecho
  inteiro), só com palavras já estudadas, cada uma com uma frase sorteada, sem tradução e sem dica.
- **Chefão do B1 em diante:** uma **conversa** com o personagem, sorteada entre 2 ou mais
  (`bossTalks`), com 8+ falas do viajante (no B2, 10+ e com opinião e argumento). Falas de escolher e lacunas para digitar; lacuna cuja
  palavra ainda não tem card vira de escolher (`choiceForUnstudied`).
- **Vence com 70%** (`passMark` = arredondado para cima). Placar escondido durante a prova.
- **Tentativas:** depois da 1ª derrota de uma rodada, revanche na hora; depois de **2 derrotas
  seguidas**, espera **24 h**.
- **Começou, valeu:** a tentativa é gravada como perdida ao começar (`startAttempt`) e completada
  no fim. Sair da tela pela barra de baixo pede confirmação; recarregar/fechar pede confirmação do
  navegador. Trocar de app e voltar não cancela.
- **Cada palavra que a prova pegou conta como erro, mesmo vencendo** (`markExamMisses`): FSRS Again
  (🔴, revisão em minutos) e um `ReviewEntry` com `exam: true` (não dá km e fica fora do % de
  acertos dos relatórios, mas entra nas Palavras mais difíceis e na Oficina). Na conversa, os
  mini-diálogos da cidade também voltam para revisão quando há erro.
- Cada erro é salvo na tentativa com seu **tipo** (`errorKind.ts`): 3ª pessoa sem -s, -s onde não
  vai, passado -ed, passado irregular, particípio, -ing, plural, singular, forma base, ortografia,
  palavra trocada, fala escolhida errada. O fim da prova mostra **🔍 Onde você mais errou** (% por
  tipo), com botão para o assunto da Gramática (`/gramatica?tema=`) ou para a Oficina.
- **Vitória:** cartão-postal, recompensa pessoal liberada, próxima cidade, ⛽, peças novas do painel
  (cartão 🆕). Fronteira: upgrade do motorhome.
- **Refazer a prova** depois de vencer (Revisitar a cidade): sem prêmio e sem espera; as refeitas
  ficam separadas no Dashboard. A **melhor nota** aparece no mapa ao lado do 🏆 e no Revisitar.
- Nenhuma prova repete pergunta na mesma rodada (`distinct.ts` para geradores aleatórios).

## Outras provas (mesmo padrão: 70%, placar só no fim, começou valeu)

| Prova | Id da tentativa | Regras |
|---|---|---|
| CNH (Autoescola) | `school:cnh` | 30 perguntas de todas as aulas; revanche igual à do chefão |
| Nivelamento A1 / A2 | `placement:A1`, `placement:A2` | 50 perguntas do trecho; 5 tentativas (2ª na hora, depois 24 h, 1 semana, 1 mês) |
| Mini chefão de pacote | `pack:<packId>` | 20 perguntas escritas quando 80% do pacote está 🟡/🟢; erros contam como nas cidades |
| Mini chefões das trilhas | linhas em `schoolLessons` | sem limite de tentativas; sair só recomeça do zero (aviso mais leve) |

**Nivelamento** (só intermediário e avançado, em degraus A1 → A2): passar marca todas as cidades do
trecho como vencidas (tentativas `skipped: true`, fora das estatísticas), cria as palavras não
estudadas como 🟡 com 1ª revisão espalhada entre 2 e 12 semanas (intervalo limitado a 20 dias para
nunca contarem como 🟢), e dá os km estimados do trecho (A1 6.000, A2 9.000) como bônus; gabarito
dá +10% disso em ⛽. A prova só aceita a palavra exata do card, e avisa isso antes.

## Medalhas e troféus

- 🏆 só para os chefões do mapa principal.
- 🥇 para mini chefões vencidos (trilhas, pacotes, Oficina/rival).
- Dashboard → Provas: medalha da **melhor nota** — 🥉 < 40%, 🥈 40–69%, 🥇 ≥ 70%; chefões do mapa
  vencidos mostram 🏆. A métrica é sempre **percentual**, nunca nota escolar.
- Mural de conquistas (fim do mapa): recompensas pessoais, 🔢 Selo dos números (chefão final dos
  números) e 🧰 vitórias sobre o Zé Ferrugem. O selo 👂 Ouvido afiado (Guarda-florestal) fica na
  tela da IPA, e a CNH aparece como selo no topo do mapa.
- 🏁 aparece só no calendário de sequência.

## O painel que cresce (`features.ts`)

Cada recurso tem um marco em que **aparece trancado** (🔒, mostrando o que o abre) e outro em que
**abre**. `start` = desde o início; `license` = depois da CNH (quem não precisa de CNH já começa com
ela); senão, o chefão da cidade indicada.

| Peça | Aparece | Abre |
|---|---|---|
| 🔢 Números, horas e cores · 🧭 Direções · 🏕️ IPA · 🎧 Ditado · 📝 Gramática · 🏪 Lojinha | início | início |
| 🚐 Caravana | CNH | chefão da cidade 1 |
| ☁️ Sincronizar pelo Google Drive | CNH | chefão do Rio (cidade 3) |
| 🔧 Oficina | chefão da cidade 1 | chefão de São Paulo (cidade 2) |
| 🏨 Hotel | CNH | chefão dos Lençóis (cidade 6) |
| 📤 Exportar para Excel e SQL | chefão da cidade 1 | chefão de Noronha (cidade 7) |
| 📻 Rádio (em construção) | chefão dos Lençóis | chefão de Foz (fronteira A1) |
| 🔁 Revisões | CNH | chefão de Foz (fronteira A1) |

Telas de peças fechadas mostram um cartão "abre ao …" (`FeatureGate`). A Garagem lista as peças na
ordem em que abrem. O **modo desenvolvedor** abre tudo.

As trilhas da Autoescola não esperam a viagem: dentro de cada uma, o mini chefão abre o próximo
desafio. O que está adiante da viagem mostra **💡 Recomendado ao …** (componente `Recommend`);
os marcos recomendados ficam em cada trilha (docs/04) e em `GRAMMAR_TOPIC_OPENS`.

## Lojinha "Parada no posto" (`shop.ts`)

- Aberta desde o início. A rota é sempre grátis; a lojinha só vende o que fica fora dela. Dicas e
  tradução nunca custam ⛽.
- **Pacotes de palavras** (30 palavras, nível A2 de conteúdo) em 4 prateleiras, todas abertas, com
  💡 Recomendado quando a prateleira está acima do trecho atual (ou dos km estimados dele):

| Prateleira | Nome | Recomendada no | Preço |
|---|---|---|---|
| 1 | 🧃 Básicos | A1 | 100 ⛽ |
| 2 | 🥨 Do dia a dia | A2 | 200 ⛽ |
| 3 | ☕ Especiais | B1 | 300 ⛽ |
| 4 | 🎁 Premium | B2 | 400 ⛽ |

  Pacotes em ordem alfabética dentro da prateleira; prateleiras sem pacote mostram os temas "em
  breve" (`COMING_SOON`). Novos pacotes só depois da trilha principal chegar ao B2 (Família e
  Namoro foram exceção por serem essenciais).
- Pacote comprado: palavras entram na repetição espaçada com selo 🏪 (km de "demais"); mini chefão
  dá um **ímã de geladeira** (souvenir) colado no motorhome.
- **Ditados temáticos:** 400 ⛽ cada (20 frases; ver docs/04).
- **🛞 Estepe:** 150 ⛽, no máximo 2 guardados.
- Gasto = soma das compras, mas pacote comprado por preço antigo conta pelo preço atual (a
  diferença volta ao tanque automaticamente, `spentFuel`).
- Compras ficam na tabela `purchases`. O modo desenvolvedor compra de graça.

## Sequência de dias, estepe e hotel

- **Um dia vale** com **10 min de estudo ativo E pelo menos um exercício inteiro terminado**
  (sessão de cards, aula/prova da Autoescola, rodada de trilha, gramática, IPA, ditado, Oficina,
  chefão). Dias antigos seguem as regras da época (`isStudyDay` com `STREAK_RULE_FROM` e
  `STREAK_BOTH_FROM`): nunca se perde sequência por mudança de regra.
- A sequência conta de hoje (ou de ontem, se hoje ainda não vale) para trás; dias cobertos mantêm
  a sequência mas não somam.
- **Estepe:** ao abrir o app (`applySpareTires`), os dias perdidos desde o último dia de estudo são
  cobertos por estepes, depois por dias de hotel, **só se houver o suficiente para todos**; senão a
  sequência se perde e os estepes ficam guardados.
- **🏨 Descanso no hotel:** a cada **14 dias seguidos** de estudo ganha 1 dia (máximo **7**
  guardados). Reserva a partir de amanhã; dá para cancelar as reservas futuras. Dia não usado em
  **6 meses** vira **100 ⛽**. Os dias se acumulam desde o início, mas só são gastos depois que a
  peça Hotel abre. Cada dia usado é uma compra de custo 0 (`hotel-day`, `usedFor` = data); o saldo
  é recalculado do histórico (`hotelLedger`).
- Calendário: 🏁 estudou, 🛞 estepe, 🏨 hotel, 🚩 sem estudo; hoje destacado até valer; dias antes
  do primeiro estudo ficam neutros.

## Recompensas, recados e relatórios

- **Recompensa pessoal** (`rewards`): texto livre definido no mapa para a cidade atual; liberada ao
  vencer o chefão e guardada no Mural.
- **Recados de incentivo** (`cheers.ts`): no fim de uma sessão, no máximo um, só para algo novo e
  cada um uma vez (ids em `settings.cheersShown`): relatório do mês pronto, sequência (3, 7, 14, 30,
  60, 100, 200, 365), palavras 🟢 (10…4.000), palavras começadas (25…4.000), km (1.000…100.000),
  semana melhor que a anterior.
- **Relatórios** (Dashboard): Acumulado histórico, Mensal (comparado ao mês anterior) e Anual
  (comparado ao ano anterior), calculados do histórico: dias de estudo, dias cobertos, maior
  sequência, tempo, km, palavras novas, acertos (sem os de prova), cidades, provas e mini chefões
  das trilhas. Tempo: `33 min` → `2h05min` → `73 horas` (a partir de 24 h, `studyTime`).
- **Prova (Dashboard → Provas):** por prova, tentativas até passar, refeitas à parte, melhor nota,
  média e evolução; deixadas no meio aparecem como tal.
