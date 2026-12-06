# WordTrip — guia para o Claude

WordTrip é um PWA offline de vocabulário (inglês primeiro, espanhol depois) para quem fala
português. Cada card é **um sentido** de uma palavra (definição em inglês + frase com lacuna),
agendado por **FSRS**, dentro de uma viagem de motorhome de "Sua cidade" (Brasil) até Nova York:
80 cidades em 4 trechos (A1, A2, B1, B2), cada cidade com 50 palavras e um chefão.

O dono do projeto não programa: o Claude escreve e mantém tudo. Mantenha o código simples, com
bons nomes e fácil de mudar. A fonte da verdade é o código; o manual em `docs/` descreve o estado
atual e precisa andar junto com ele.

## Manual (leia antes de mudar algo)

| Arquivo | Quando ler |
|---|---|
| [docs/01-visao-e-tema.md](docs/01-visao-e-tema.md) | Ideia do app, público, tema da viagem, princípios de produto |
| [docs/02-estudo-e-revisao.md](docs/02-estudo-e-revisao.md) | Card, FSRS, semáforo, nota, respostas aceitas, dicas, meta diária, sessões |
| [docs/03-jogo-e-progresso.md](docs/03-jogo-e-progresso.md) | Km, ⛽, nível, chefões e provas (70%), desbloqueios, painel, lojinha, estepe, hotel, sequência, medalhas |
| [docs/04-trilhas-e-praticas.md](docs/04-trilhas-e-praticas.md) | Autoescola, números, direções, gramática, IPA, ditado, Oficina, rival, favoritos, Diário, duelo |
| [docs/05-telas-e-navegacao.md](docs/05-telas-e-navegacao.md) | Rotas, cada tela, ordem dos blocos, retráteis, padrão visual |
| [docs/06-dados-backup-sync.md](docs/06-dados-backup-sync.md) | Tabelas do IndexedDB, backup ("seguro"), Google Drive, exportação |
| [docs/07-arquitetura-testes-deploy.md](docs/07-arquitetura-testes-deploy.md) | Pastas, padrões de código, testes, build, GitHub Pages, versão |
| [docs/08-conteudo.md](docs/08-conteudo.md) | Onde ficam palavras, frases, diálogos e pacotes; como adicionar cidades e pacotes |
| [docs/09-vocabulario-e-estilo.md](docs/09-vocabulario-e-estilo.md) | Nomes que o app usa (e os proibidos), tom dos textos, emojis |
| [docs/10-proximos-passos.md](docs/10-proximos-passos.md) | O que ainda não foi feito: aprovados aguardando ordem, ideias, pendências e limitações |

O histórico fica em [CHANGELOG.md](CHANGELOG.md) (uma linha por versão). Não leia o CHANGELOG
para trabalhar: só quando a pergunta for "quando/em que versão mudou X". Para acrescentar a linha
nova, basta ler as primeiras linhas da tabela.

## Stack e comandos

- Vite + React + TypeScript, react-router (`HashRouter`), Dexie (IndexedDB), ts-fsrs,
  vite-plugin-pwa. Sem backend e sem API paga: tudo funciona offline. A única chamada externa é a
  sincronização opcional com o Google Drive do próprio usuário.
- `npm run dev` (servidor local) · `npm run lint` (oxlint) · `npm test` (vitest) ·
  `npm run build` (checagem de tipos + build de produção). `dev` e `build` geram antes o
  dicionário WordNet (`scripts/build-dictionary.mjs`).
- Repositório `wordtrip-app/wordtrip` (organização). Publicado no GitHub Pages em
  `https://wordtrip-app.github.io/wordtrip/` (`base` em `vite.config.ts`) pelo
  `.github/workflows/deploy.yml` a cada push na `main` (o mesmo workflow roda lint, testes e build
  em todo PR).

## Convenções

- **Idiomas:** código, comentários, commits e PRs em **inglês** (o repositório é portfólio
  público). Textos do app em **português (pt-BR)**; conteúdo dos cards no idioma estudado. Este
  `CLAUDE.md` e `docs/` ficam em português, porque descrevem um produto em português e o dono lê.
- **Semáforo em tudo:** 🔴 Descobrindo (errou ou esqueceu), 🟡 Aprendendo (acertou, intervalo
  até 20 dias), 🟢 Aprendido (intervalo ≥ 21 dias). Card nunca respondido fica **sem cor**. Cor
  sempre acompanhada do emoji.
- **Repositório público:** nunca escreva dados pessoais, e-mails, tokens ou chaves no código, nos
  docs, em commits ou PRs. O client id OAuth do Google em `src/sync/drive.ts` é público por natureza.
- **Ids estáveis:** nunca mude nem reutilize o id de um sentido, pacote, ditado, trilha ou prova
  já publicado. O progresso salvo aponta para eles.
- **Lógica pura separada da tela:** regras ficam em módulos sem React e sem banco (com testes);
  as telas em `src/screens/` só juntam as peças.

## Regra de manutenção (todo PR)

1. **Mudou uma regra, tela, tabela ou conteúdo?** Atualize o arquivo de `docs/` correspondente no
   mesmo PR. O manual descreve só o estado atual; o histórico vai para o `CHANGELOG.md`.
2. Atualize também o **manual do app** (`src/screens/Manual.tsx`) quando a regra aparece para o
   usuário, e os textos de ajuda (ⓘ) da tela.
3. Suba a versão em `src/version.ts` (minor +1 por rodada que chega ao celular) e acrescente
   **uma linha curta** no topo da tabela do `CHANGELOG.md` (versão, data, PR, o que mudou). PR só
   de documentação ganha linha sem versão.
4. Fez algo que estava em `docs/10-proximos-passos.md`? Tire de lá. Ideia nova aprovada ou
   adiada? Acrescente lá com a marca certa.
5. Tabela nova no banco: nova `version(n)` no `WordTripDB` (nunca edite uma versão antiga) e
   confira se ela entra no backup (ver docs/06).
6. Rode `npm run lint`, `npm test` e `npm run build` antes de abrir o PR.
7. Um PR por assunto; PRs empilhados precisam ter a base trocada para `main` antes do merge.
