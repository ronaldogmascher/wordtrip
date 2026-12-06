# 08 · Conteúdo

Todo o conteúdo é **original**, escrito para o WordTrip (definições, frases, traduções, diálogos,
histórias), e fica em `src/content/` sob CC BY-NC 4.0. Nada é copiado de dicionários ou corpora.

## Onde fica cada coisa (`src/content/en/`)

| Arquivo | Conteúdo |
|---|---|
| `journey.ts` | as 80 cidades (nome, região, ponto turístico, ícone, trecho) e `SHIPPED`: quantas cidades de cada trecho já têm conteúdo (`available`) |
| `phases/NN-cidade.ts` | uma fase por cidade: id, número, nível, texto de chegada, as **50 palavras** (`senses`) e, quando houver, `phrases`, `dialogues`, `bossTalks` |
| `phrases/a2.ts` | frases do dia a dia das 3 últimas cidades do A2 (Medellín, Cartagena, Panamá) |
| `phrases/b1.ts`, `phrases/b1-<cidade>.ts` | por cidade do B1: frases do dia a dia, mini-diálogos e conversas do chefão |
| `phrases/b2-<cidade>.ts` | por cidade do B2: ~15 expressões idiomáticas, um diálogo longo e as conversas de argumentação do chefão |
| `examples/a1-NN.ts`, `a2-NN.ts`, `b1-NN.ts` | frases extras (2 por card) das cidades que nasceram com uma frase só; somadas aos exemplos do card em `content/index.ts` |
| `stories.ts` | chefão (nome, ícone, descrição em PT) e curiosidade (PT e EN) de cada cidade, por phaseId |
| `packs/<tema>.ts`, `packs/index.ts` | pacotes da lojinha (30 palavras cada) |
| `verbForms.ts` | formas de cada verbo (3ª pessoa, passado, particípio, -ing, irregular); o helper preenche `forms` sozinho |
| `wordIpa.ts` | IPA das formas verbais e de sinônimos/antônimos (gerado por `scripts/build-word-ipa.mjs`, não editar à mão) |
| `synonymPt.ts` | tradução dos sinônimos/antônimos que não são lemas do conteúdo |
| `anchorsA1.ts` | âncora sugerida (Oficina) das 600 palavras do A1, sempre "`<word>` soa como "…": …" |

Conteúdo das trilhas fica nas pastas delas: `school/lessons.ts`, `numbers/deck.ts`,
`ipa/sounds.ts`, `directions/trail.ts`, `grammar/rules.ts`, `dictation/packs.ts`. Os níveis
(`LEGS`) com as cidades por extenso ficam em `content/legs.ts` (usado no manual).

## Formato de um sentido (`types.ts` → `Sense`)

Criado com `sense(lemma, pos, ipaUS, ipaUK, {...})` ou, numa fase, `senseAt('A2')` / `senseAt('B1')`:

- **id** gerado: `en:<lema-slug>:<pos>:<n>` (ex.: `en:charge:v:1`; `n` para o 2º sentido da mesma
  palavra e classe). **Nunca mude nem reutilize um id publicado.** `family` quando a família difere
  do lema.
- `ipaUS` e `ipaUK` sem barras; `definition` (inglês de dicionário para aprendiz, **sem a própria
  palavra**), `definitionPt`, `translationPt` (curta), `synonyms` (1–2), `antonym` opcional,
  `topics` (da lista `TOPICS`), `area` (padrão `general`), `note` opcional (dica de uso em PT).
- `examples`: **3 frases** em contextos diferentes, cada uma com exatamente uma lacuna `____`,
  `answer` = a palavra inteira (lema ou uma forma dele: *wants*, *went*, *children*; nunca
  `____s`), `pt` (tradução da frase completa), `tense` (tag do tempo verbal; omitir se não há
  verbo) e `accepted` (outras respostas que cabem: grafia britânica, sinônimo exato).
- **Todas as frases usam só o sentido do card.** Outro sentido da mesma palavra vira outro card
  (palavras-coringa voltam em cidades seguintes com sentidos novos).
- Formas gramaticais crescem com a viagem: presente, 3ª pessoa e plurais desde o início; contínuo
  a partir da cidade 6; passado a partir da 8; perfeitos e outros tempos no A2 em diante.

**Frase do dia a dia:** `phrase(texto, ipaUS, ipaUK, {definition, definitionPt (a situação em
PT), translationPt, example: {text, answer (uma palavra da frase), wrong: [3], accepted?, pt},
note?, topics, cefr})` → id `en:phr:<slug>`.

**Mini-diálogo:** `dialogue(chave, título, {cefr, summaryPt, topics, dialogue})` → id
`en:dlg:<slug>`. `Dialogue` = `scene`/`scenePt`, `partner` {name, icon}, `turns`. Fala do outro
(`them`): só texto e `pt`. Fala do viajante (`you`): com lacuna (`answer`, `accepted`, 3 `wrong`,
`choiceOnly` se a lacuna for aberta demais para digitar) ou sem lacuna (a fala certa entre 3
`wrong` que são traduções literais ou erros típicos). `pt` sempre com a lacuna preenchida.

**Regra dos diálogos:** cada lacuna de diálogo e de conversa de chefão **repete a frase da lição**
daquela palavra (pelo menos 4 palavras seguidas iguais; frase do dia a dia, 3), variando um pouco
se quiser. Isso amarra palavra + frase + contexto. Lacunas de chefão só para palavras sem
ambiguidade.

## Como adicionar uma cidade

1. Escreva `phases/NN-cidade.ts` (NN = número na viagem inteira) exportando `phaseNN: Phase` com
   `id` igual ao `phaseId` da cidade em `journey.ts` (ex.: a 19ª do B1 é `en:b1:19`, número 43),
   `cefr`, `city`, `region`, `arrival` (texto curto em PT) e **50 sentidos** pelo nível CEFR e
   frequência, puxando o tema da cidade quando calhar (referência de mistura: ~13 verbos, ~24
   substantivos, ~9 adjetivos, ~4 advérbios). Já com **3 frases por card**.
2. Do B1 em diante, `phrases/b1-<cidade>.ts` com ~10 frases do dia a dia (mínimo 8), 3
   mini-diálogos e 3 conversas de chefão (8+ falas do viajante cada; cada tentativa sorteia uma),
   ligados na fase por `phrases`, `dialogues` e `bossTalks`.
   No B2, `phrases/b2-<cidade>.ts` com ~15 expressões idiomáticas (mínimo 12), **um** diálogo
   longo (10+ falas do viajante) e 2 conversas de chefão com opinião e argumento (reclamar,
   negociar, debater; 10+ falas do viajante cada).
3. Importe a fase em `content/index.ts` e acrescente-a ao array `phases` na ordem.
4. Aumente `SHIPPED` do trecho em `journey.ts`.
5. Acrescente o chefão e a curiosidade em `stories.ts`.
6. Verbos novos: forma em `verbForms.ts`. Sinônimos/antônimos que não são lemas: tradução em
   `synonymPt.ts`. Depois rode `build-word-ipa.mjs` para o IPA deles (precisa do arquivo do CMU;
   instruções no topo do script).
7. Rode `npm test` (o `content.test.ts` confere quase tudo) e confira as cidades por extenso de
   `content/legs.ts` (o manual do app mostra essa lista no tópico "A rota") e `docs/` se algo mudar.
8. Lotes de até 4 cidades por PR.

**Estado atual:** A1 (12) e A2 (12) completos; B1 completo (26, de Costa Rica a
Vancouver, a fronteira; o chefão de Vancouver tem conversas mais longas, e a 3ª, com 25 falas,
relembra o trecho inteiro). B2 com as 4 primeiras de 30 (Anchorage, Denali, Juneau e Yukon); a
próxima é Banff. As cidades do A1, do A2 e as 14 primeiras do B1 têm as frases extras
em `examples/`; Santa Fe em diante já nascem com 3 frases no próprio card.

## Como adicionar um pacote da lojinha

1. `packs/<tema>.ts` exportando um `Pack`: `id` `en:pack:<slug>` (o slug vira a URL
   `/loja/<slug>`), `shelf` (`basic`, `daily`, `special`, `premium`), `icon`, `name`, `about` (uma
   linha em PT), `souvenir` (ímã: ícone e nome), `boss` (mini chefão: ícone, nome, descrição) e
   **30 sentidos** feitos com `word(...)` de `packs/helpers.ts` (nível A2, uma frase por palavra).
2. Acrescente em `packs/index.ts`. A tela ordena por nome dentro da prateleira.
3. Tire o tema de `COMING_SOON` em `game/shop.ts`, se estava lá; se for o primeiro pacote de uma
   prateleira, atualize o tópico "Lojinha do posto" em `src/manual/topics.ts`.
4. Ids de sentido do pacote não podem repetir os da rota (o teste confere).

Ditado temático: entrada nova em `dictationPacks` (`dictation/packs.ts`), id `en:dict:<slug>`, 20
frases sem algarismos e sem aspas, com tradução.

## Tópicos (`TOPICS`)

actions, communication, descriptions, family, feelings, food, greetings, health, home, money,
nature, people, places, time, transport, work, sports, hobbies, music, animals, clothes. Nome em PT
de cada um em `game/preview.ts` (`TOPIC_PT`). Tópico novo: acrescente nos dois lugares.
