# 06 · Dados, backup e sincronização

## Onde cada coisa fica

- **Conteúdo** (palavras, frases, cidades, pacotes, trilhas): estático, em `src/content/` e nos
  módulos das trilhas; vai dentro do bundle e funciona offline.
- **Progresso do aluno:** IndexedDB, banco `wordtrip`, via Dexie (`src/db/db.ts`). O app pede
  `navigator.storage.persist()` para o navegador não apagar os dados com pouco espaço.
- **Preferências do aparelho** em `localStorage` (não vão no backup): tema (`wordtrip-theme`),
  modo desenvolvedor (`wordtrip.devMode`), estado da sincronização (`wordtrip:sync`), token do
  Google (`wordtrip:drive-token`, vale ~1 h), "➕ Mais" aberto (`wordtrip:more-word-open`).
- **Dicionário WordNet:** `public/data/en/dictionary.json`, gerado no build (não versionado),
  baixado sob demanda e guardado no Cache Storage (fora do precache do PWA).

## Tabelas (`WordTripDB`)

| Tabela | Chave | Conteúdo |
|---|---|---|
| `profile` | `'me'` | nome, personagem, pet, motorhome, cidade de partida, nível declarado |
| `settings` | `'app'` | meta em cards e minutos, sotaque, vozes, velocidade, pomodoro, modo iniciante, recuperação, sons, lembrete do seguro, último backup, recados já mostrados, versões de migração (`kmScale`, `numbersTrail`) |
| `cards` | `senseId#meaning` | card de estudo: FSRS (+ `missed`), modo, sequências, origem, frases vistas |
| `reviews` | auto | cada resposta de card (inclui erros de prova com `exam: true`) |
| `days` | data local `YYYY-MM-DD` | tempo ativo, cards, novas, km (`xp`), respostas de prática, `sessionDone`, `exerciseDone` |
| `bossAttempts` | auto | toda prova: chefões (`en:…`), CNH (`school:cnh`), nivelamento (`placement:A1`), pacotes (`pack:en:pack:…`); acertos, total, passou, `unfinished`, `skipped`, `mistakes` |
| `rewards` | phaseId | recompensa pessoal e quando foi liberada |
| `explorer` | auto | palavras do Diário (caixa de entrada ou prontas, sentido da rota ou próprio, desvio) |
| `detours` | auto | desvios (texto importado) |
| `ipaCards` / `ipaReviews` | som / auto | FSRS de cada som e respostas do treino de IPA |
| `numberCards` | `num:<nível>:<item>` | FSRS dos cards da trilha dos números |
| `schoolLessons` | id | recorde de aulas e mini chefões: `ipa:*`, `dict:*`, `num:*`, `dir:*`, `gram:*`, `rival:N`, aulas da Autoescola |
| `practiceLog` | auto | cada resposta de prática: data, trilha (`school`, `ipa`, `grammar`, `numbers`, `dictation`, `workshop`, `rival`, `directions`, `favorites`), detalhe, km |
| `mnemonics` | senseId | âncora da Oficina |
| `workshops` | auto | sessões da Oficina (palavras e as produzidas certo) |
| `purchases` | auto | compras com ⛽ (pacotes, ditados, `spare-tire`) e dias de hotel (`hotel-day`, custo 0); `usedFor` = dia coberto |
| `duels` | auto | duelos enviados e respondidos |
| `dictations` | auto | ditados feitos (precisão, trilha) |
| `favorites` | senseId | sentidos marcados com ⭐ |
| `recordings` | `senseId#first/#latest` | áudios do aluno (**só no aparelho**) |

Mudança de esquema: sempre uma nova `this.version(n).stores({...})` com só as tabelas/índices novos.
Nunca altere versões antigas. `getSettings()` espalha os padrões por cima do salvo, então campos
novos de `Settings` precisam de valor padrão (ou de `undefined` tratado no código).

Migrações de dados rodam ao abrir o app, nesta ordem (`App.tsx`): recalcular km se a escala mudou
(`migrateKm`), reset único da versão antiga da trilha dos números (`resetOldNumbersTrail`), perdão
de provas travadas por um bug passado (`forgiveHungTests`), aplicar estepes/hotel
(`applySpareTires`), sincronização automática. Elas também rodam depois de restaurar um backup ou
baixar do Drive.

## Seguro do motorhome (backup) — `src/db/backup.ts`

- "Seguro" é o **backup**: um arquivo JSON `wordtrip-seguro-AAAA-MM-DD.json` com todas as tabelas
  exceto `recordings`. Datas gravadas como `{"$date": "<ISO>"}`. Campo `version` (hoje 1): arquivo
  de versão mais nova é recusado com aviso.
- **Carregar** substitui tudo (tabelas desconhecidas são ignoradas; gravações ficam) e conta como
  backup em dia.
- Lembrete no Início a cada N dias (padrão 7; 0 desliga) desde o último backup ou o início da
  viagem. Ao fim de uma lição, chefão ou mini chefão (`saveNudge`, ligado por padrão): sincroniza
  se o Drive estiver conectado; senão (ou se falhar) mostra lembrete com atalho para o seguro.
- Atualizar o app não apaga dados. Apagam: limpar dados do navegador, desinstalar, mudar o domínio
  do site, ou (iPhone) 7 dias sem abrir o site sem estar instalado na tela inicial.

## Sincronização com o Google Drive — `src/sync/`

- Login com Google Identity Services (token, sem backend), escopo
  `https://www.googleapis.com/auth/drive.appdata`: o app só enxerga a **pasta escondida do app**
  (appDataFolder) no Drive do próprio usuário, nunca os outros arquivos.
- A viagem inteira é **um arquivo** `wordtrip-viagem.json` (mesmo formato do backup).
- Decisão (`plan.ts`, puro e testado), comparando com o que este aparelho sincronizou por último
  (impressão digital FNV-1a dos dados, ignorando a data do backup, e `modifiedTime` do arquivo):
  sem arquivo → envia (se há dados); primeira vez no aparelho → instalação vazia baixa, senão
  conflito; só o Drive mudou → baixa; só o aparelho mudou → envia; os dois → **conflito** (o aluno
  escolhe qual viagem fica; a outra é substituída).
- Automática ao abrir o app e quando ele vai para o segundo plano, só com token válido e sem
  conflito pendente. Token expirado: cartão no Início pede um toque. Cada envio conta como backup.
- No cadastro, "Já viajo em outro aparelho" traz a viagem do Drive.
- Peça do painel: aparece com a CNH, abre no chefão do Rio.

### Configuração do Google Cloud (sem segredos)

O client id OAuth fica em `src/sync/drive.ts` (`GOOGLE_CLIENT_ID`); é público por natureza (não há
client secret no fluxo de token do navegador). Para recriar:

1. Criar um projeto no Google Cloud e ativar a **Google Drive API**.
2. Tela de consentimento OAuth: tipo externo, escopo `drive.appdata`.
3. Credencial **OAuth client ID** do tipo "Aplicativo da Web", com **origens JavaScript
   autorizadas**: a origem do GitHub Pages (`https://wordtrip-app.github.io`) e
   `http://localhost:5173` para desenvolvimento. Se o domínio mudar, acrescente a nova origem.
4. Colocar o client id em `GOOGLE_CLIENT_ID` (string vazia desliga a sincronização no app).
5. O app está em **modo de teste**: só contas cadastradas em *Público → Usuários de teste* (até
   100) conseguem entrar; as outras recebem erro 403. Para abrir a todos, é preciso publicar o app
   (verificação do Google). Nunca coloque e-mails de testadores no repositório.

## Exportar dados — `src/db/dataExport.ts`

- **CSV** (`wordtrip-palavras-AAAA-MM-DD.csv`): uma linha por card com palavra, tradução, nível,
  semáforo, revisões, esquecimentos, intervalo, próxima revisão, origem. Separador `;` e BOM para
  o Excel em português.
- **SQL** (`wordtrip-dados-AAAA-MM-DD.sql`): script SQLite com todas as tabelas do backup
  (objetos achatados em colunas `pai_filho`, listas em JSON) e uma tabela `words` para `JOIN` por
  `senseId`.
- Peça do painel: abre no chefão de Noronha. Não substitui o seguro.
