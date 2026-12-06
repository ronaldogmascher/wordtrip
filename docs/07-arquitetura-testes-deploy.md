# 07 · Arquitetura, testes e deploy

## Mapa das pastas (`src/`)

| Pasta | O que tem |
|---|---|
| `main.tsx`, `App.tsx` | entrada, `HashRouter`, rotas, barra de baixo, migrações ao abrir |
| `content/` | modelo (`types.ts`), helpers de construção (`helpers.ts`), índice (`index.ts`), trechos (`legs.ts`), países (`countries.ts`), IPA de palavras (`pronounce.ts`), tradução de sinônimos (`wordPt.ts`); `en/` com todo o conteúdo em inglês (ver docs/08) |
| `db/` | Dexie (`db.ts`), backup (`backup.ts`), exportação CSV/SQL (`dataExport.ts`) |
| `study/` | FSRS e semáforo, nota, checagem de respostas, montagem das sessões, frases que mudam, dica gramatical, tipos de erro, diálogos, voz, pomodoro, tempo ativo, registro de prática |
| `game/` | km, progresso das cidades, chefões, bônus, tentativas, guarda de prova, painel (`features.ts`), nivelamento, lojinha, hotel, estatísticas, relatórios, provas, recados, mini chefões das trilhas |
| `school/` | Autoescola: aulas, IPA das aulas, quiz e CNH, níveis do cadastro |
| `numbers/`, `ipa/`, `directions/`, `grammar/`, `dictation/` | as trilhas: dados, geradores de perguntas, regras de abertura |
| `workshop/` | Oficina e rival |
| `favorites/`, `explorer/`, `detour/`, `dictionary/` | favoritos, Diário, desvios, WordNet |
| `duel/`, `share/`, `recordings/`, `voice/`, `audio/` | duelo e caravana, imagens para compartilhar, export de gravações (.zip), microfone, efeitos sonoros |
| `shop/store.ts` | escritas da lojinha no banco (comprar, estepes, hotel) |
| `sync/` | Google Drive: API (`drive.ts`), decisão (`plan.ts`), fluxo (`sync.ts`) |
| `screens/` | uma tela por rota |
| `components/` | peças reutilizáveis (Fold, Info, FeatureGate, Recommend, LightBadge, TrafficLight, DialoguePlayer, DictationCard, StreakCalendar…) |
| `index.css`, `theme.ts`, `longText.ts`, `dev.ts`, `version.ts` | estilos, tema, justificação de texto longo, modo desenvolvedor, versão |

`scripts/`: `build-dictionary.mjs` (gera o WordNet, roda no `predev`/`prebuild`) e
`build-word-ipa.mjs` (regenera `src/content/en/wordIpa.ts` a partir do CMU Pronouncing Dictionary;
rodar à mão quando entrarem verbos ou sinônimos novos).

## Padrões de código

- **Regras puras e testáveis:** módulos de `game/`, `study/` e das trilhas recebem dados e devolvem
  resultados, sem React e sem Dexie (o comentário do topo diz "Kept free of the database so it is
  easy to test"). Escritas no banco ficam em funções pequenas (`store.ts`, `saveAnswer`,
  `recordPractice`, `attempts.ts`).
- **Telas leem com `useLiveQuery`** (dexie-react-hooks), então tudo se atualiza sozinho.
- **Constantes de regra com nome** no topo de cada módulo (`BOSS_PASS_SHARE`, `KM_SCALE`, `HOTEL`,
  `SHELVES`…). O manual do app (`src/manual/topics.ts`) importa essas constantes para não divergir.
- Transações Dexie para gravações que mexem em mais de uma tabela. Cuidado: `markExerciseDone`
  roda fora da transação da prova (`Dexie.ignoreTransaction`), senão a gravação falha.
- Nada de bibliotecas novas sem necessidade; nada que exija servidor.
- Comentários em inglês explicam o **porquê**; textos de tela em português.

## Testes

- Vitest (`npm test`), arquivos `*.test.ts` ao lado do código. Testes que usam o banco importam
  `fake-indexeddb`.
- `src/content/content.test.ts` valida todo o conteúdo: ids únicos, 50 sentidos por cidade
  publicada, 80 cidades em 4 trechos, cada exemplo com exatamente uma lacuna e resposta que é o
  lema ou uma forma dele, definição que não entrega a resposta, frases do dia a dia com 3 opções
  erradas, diálogos bem formados (falas do viajante com 3 erradas distintas, chefões com 8+ falas),
  B1 com 2+ diálogos, 2+ conversas de chefão e 8+ frases, diálogos que **repetem a frase da lição**
  (4 palavras seguidas; frase do dia a dia, 3), pacotes com 30 sentidos, verbos com formas,
  histórias de chefão em todas as cidades, 3+ frases diferentes por card (A1, A2 e B1 até a
  cidade 14). `anchors.test.ts` exige âncora sugerida para as 600 palavras do A1.
- Ao adicionar conteúdo, rode os testes: eles pegam a maioria dos erros de formato.

## Build e PWA

- `npm run build` = `tsc -b` + `vite build` (dicionário gerado antes).
- `vite-plugin-pwa` com `registerType: 'autoUpdate'`: o app se atualiza sozinho na próxima
  abertura. Todo o conteúdo vai no bundle principal e é precacheado; o limite de precache foi
  elevado para **5 MB por arquivo**. O dicionário (`data/**`) e o pdf.js ficam fora do precache.
  Quando entrar um segundo idioma, separar o conteúdo num chunk por idioma.
- Manifesto em português, `start_url` e `scope` iguais ao `base` (`/wordtrip/`, ou a variável
  `BASE_PATH`). Ícones em `public/icons/`.
- Links compartilhados usam a própria origem do app (`APP_URL` em `share/cards.ts`), então seguem o
  site se ele mudar de endereço.

## Deploy (GitHub Pages)

- `.github/workflows/deploy.yml`: em todo push e PR roda `npm ci`, lint, testes e build (Node 22).
  Só na `main` publica o `dist/` no GitHub Pages (Pages configurado com *Source: GitHub Actions*).
- Endereço: `https://wordtrip-app.github.io/wordtrip/` (organização `wordtrip-app`; até a
  1.37 era `ronaldogmascher.github.io`, que deixou de funcionar). Mudar conta ou repositório muda o
  domínio, e o IndexedDB não vai junto (o aluno precisa do seguro ou do Drive), além de exigir a
  nova origem no cliente OAuth (docs/06).

## Versão e fluxo de trabalho

- `src/version.ts`: `APP_VERSION` (mostrada no fim de Ajustes). Subir o minor a cada rodada que
  chega ao celular e acrescentar uma linha no topo do `CHANGELOG.md` (raiz do repositório).
- `docs/10-proximos-passos.md`: o que falta fazer; item feito sai de lá no mesmo PR.
- O dono faz o merge dos PRs e testa no celular. Um PR por assunto; conteúdo de cidades em lotes
  (até 4 cidades por PR). Não começar a próxima etapa sem pedido explícito.
- PRs empilhados: depois que o anterior entra, troque a base para `main` antes do merge.
- Todo PR que muda regra atualiza `docs/` e, se for visível, o manual do app (`src/manual/topics.ts`) (ver `CLAUDE.md`).
