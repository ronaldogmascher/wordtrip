# 05 · Telas e navegação

Rotas em `src/App.tsx` (HashRouter: os links são `#/caminho`, funcionam offline e no GitHub
Pages). Sem perfil, o app mostra só o **cadastro** (`Onboarding`).

## Barra de baixo

🏠 Início (`/`) · 🗺️ Mapa (`/mapa`) · 📓 Diário (`/diario`) · 📖 Dicionário (`/dicionario`) ·
📊 Dashboard (`/painel`) · ⚙️ Ajustes (`/ajustes`). Durante uma prova, tocar na barra pede
confirmação (`mayLeave`).

## Rotas

| Rota | Tela | Observação |
|---|---|---|
| `/estudar?tipo=…` | Study | sessões (ver docs/02); params `cidade`, `pacote`, `desvio` |
| `/chefao/:phaseId` | Boss | chefão da cidade |
| `/revisitar/:phaseId` | Revisit | treinar palavras da cidade ou refazer a prova |
| `/diario`, `/diario/completar/:id`, `/diario/desvio/novo`, `/diario/desvio/:id` | Journal, ExplorerForm, DetourNew, DetourView | |
| `/painel` | Dashboard | |
| `/garagem` | Garage | peças do painel |
| `/loja`, `/loja/:slug` | Shop, PackScreen | peça `shop` |
| `/caravana`, `/duelo`, `/duelo/novo` | Caravan, Duel | |
| `/dicionario`, `/dicionario/:word` | Dictionary | |
| `/numeros`, `/direcoes`, `/ipa`, `/gramatica`, `/gramatica/livre`, `/ditado` | trilhas | |
| `/oficina`, `/oficina/rival` | Workshop, Rival | peça `workshop` |
| `/favoritos`, `/card/:id` | Favorites, CardView | card só para consulta |
| `/revisoes` | Reviews | 🔁 Revisões: treino com filtros (abre no chefão de Foz) |
| `/hotel`, `/radio` | Hotel, Radio | peças |
| `/autoescola`, `/nivelamento` | School, Placement | |
| `/manual`, `/dicas` | Manual, Tips | manual do app e "Como estudar melhor" |

Telas de peça usam `FeatureGate`: enquanto a peça está fechada, mostram o que ela é e o que a abre.

## Cadastro (`Onboarding`)

Passos: apresentação (com "☁️ Já viajo em outro aparelho: trazer do Google Drive") → nome e cidade
de partida (não pode ser um destino da rota: aviso e botão bloqueado, ver docs/01) → nível de inglês (5 opções, cada uma explica onde a viagem começa) e sotaque → quem
dirige (🧔/👩) → pet (🐶/🐱/sem pet, com nome) → nome do motorhome → cards por dia (10–100) e
minutos por dia (com explicação do pomodoro acima de 30 min). Níveis do zero, pré e iniciante ligam
o modo iniciante. Depois do cadastro aparece "Como estudar melhor" (`/dicas`).

## Início (`Home`), de cima para baixo

1. Cabeçalho: "Fase N · Cidade", saudação, chips com ⓘ: 🎓 trecho (ou Autoescola), 🛣️ km, ⛽,
   📈 nível, 🛞 estepes (se houver).
2. Duelo esperando (se veio de um link antes do cadastro).
3. Calendário da sequência (semana; toca para abrir o mês).
4. Convite do chefão (quando apareceu), com as peças que ele abre.
5. "Primeiro, a Autoescola" (só para quem precisa da CNH).
6. **Plano de hoje** (revisões + novas, minutos estimados, aviso de recuperação, "Hoje: N cards ·
   X de Y min · Z km"), botões **Sessão do dia**, Só revisão, Só novas.
7. **🚗 Autoescola**: botão das aulas e da CNH e a **Prática livre** em grade de 2 colunas:
   Números | Direções, Gramática | IPA, Hotel | Ditado, Rádio | Garagem, Oficina | Lojinha,
   Favoritos | 🔁 Revisões. Embaixo, "N de 13 peças · Próxima: …".
8. Prova de nivelamento (intermediário/avançado, enquanto houver tentativa).
9. Cartão de sincronização (quando o login do Google expirou) e dica de instalar o app.
10. "Hora de renovar o seguro do motorhome" (backup vencido).
11. Convite da Oficina e do Zé Ferrugem (quando aplicável).
12. 🚐 Caravana (a partir da CNH; trancada até abrir).
13. 🚦 Como ler o semáforo + link para o manual.

## Mapa (`Map`)

- Topo: "Trecho N · nível · região", botão para o Mural, explicação curta. Sem CNH: aviso "Estrada
  fechada" e cidades com cadeado.
- Os 4 trechos são **retráteis**; o trecho atual começa aberto. Cada cidade também é retrátil
  (nome, estado com bandeira, ponto turístico); a **atual vem aberta e a tela rola até ela**.
- Cidade: ícone próprio quando alcançada (cadeado antes), km estimados, contagem 🔴🟡🟢, % para o
  chefão, nome do chefão, ⓘ com a curiosidade (PT/EN), prévia de temas e palavras, campo
  "🎁 Definir uma recompensa" (cidade atual), 🏆 com a melhor nota e "🗺️ Revisitar a cidade"
  (vencidas). Cidades sem conteúdo aparecem "em preparação".
- Fim: card do motorhome (nome, upgrades), 📮 cartões-postais (retráteis por mês), 🧲 ímãs, botão
  da lojinha e 🏆 Mural de conquistas (retrátil).

## Dashboard

Topo: **🧭 Acumulado histórico** (aberto). Depois, blocos retráteis (só o primeiro aberto):
🚦 Suas palavras · 🔥 Constância (com botão de compartilhar o resumo da semana) · ⏱️ Tempo de
estudo (7 dias) · 📅 Revisões dos próximos dias (7) · 🎯 Acertos (30 dias) · 🔍 Padrões de erro nas
provas · 🧗 Palavras mais difíceis (atalho para a Oficina) · 🏷️ Por tema · 🏕️ Trilha de IPA ·
📝 Provas (trilhas agrupadas e retráteis, em %) · 🗓️ Relatório por período (Mensal/Anual).

## Ajustes (blocos retráteis)

🚐 Viajante e motorhome · 📚 Estudo (meta em minutos, cards por dia, modo iniciante, pomodoro) ·
🎨 Aparência, sotaque e sons (tema claro/escuro/automático, sotaque principal, vozes, velocidade da
fala, efeitos sonoros) · 🛡️ Seguro e sincronização (Google Drive; salvar/carregar o seguro;
lembrete em dias; lembrete ao fim de lição) · 📤 Exportar dados (🔒 até abrir) · 🎙️ Suas gravações ·
📘 Ajuda (manual, dicas) · 💡 Sugestões (formulário externo) · 🧨 Zerar tudo (digitar ZERAR). No
fim, a versão do app: tocar 5 vezes liga o **modo desenvolvedor** (`src/dev.ts`, só neste
navegador): abre todas as cidades, peças e trilhas, mostra botões de teste por cidade e compra de
graça.

## Manual (`Manual`)

- Texto em `src/manual/topics.ts`: grupos (🗺️ A viagem, 🃏 Os cards, 🔥 Constância, 🚗 Autoescola,
  ⛽ Km, combustível e lojinha, 📊 Progresso e amigos, ⚙️ Ajustes), cada um com tópicos curtos em
  bullets. O grupo Ajustes segue a ordem dos blocos da tela de Ajustes.
- Explica só como o app funciona hoje: nada de histórico nem "mudou na versão X".
- Ao entrar, tudo fechado (inclusive 📌 Em resumo), com a frase "Toque num assunto para abrir, ou
  busque uma palavra".
- Busca no topo (`src/manual/search.ts`): sem diferenciar acento nem maiúscula, todas as palavras
  digitadas precisam aparecer no tópico. Cada resultado mostra o caminho (Grupo › Tópico) e um
  trecho; o toque abre o grupo e o tópico e rola até ele.
- Os números das regras vêm das constantes do código (`BOSS_PASS_SHARE`, `KM_SCALE`…).

## Padrão visual

- Coluna única, até 640 px, cartões (`.card`) arredondados com borda; espaço padrão de 16 px entre
  blocos. Cores em variáveis CSS (`src/index.css`): tema claro e escuro (segue o sistema ou a
  escolha em Ajustes, guardada em `localStorage`). Cor principal verde-petróleo.
- **Retráteis** (`Fold` ou `<details>`): ao entrar numa tela, só o que importa agora vem aberto
  (nível da vez, desafio a vencer, trecho/cidade atual, primeiro bloco do Dashboard). Listas longas
  de opções (treino livre da gramática, prateleiras) começam fechadas com um resumo ao lado do
  título ("N de M disponíveis").
- **Explicações** com ⓘ (`InfoIcon`/`Info`): tocar abre um balão; nada de textos longos soltos.
  Dicas longas viram tabelinha retrátil (fórmula, valores comuns, truque).
- **Texto justificado só em parágrafos longos** (≥ 160 caracteres, marcados por `useLongText`);
  textos curtos alinhados à esquerda.
- Botão principal da tela com `primary`; ação de continuar fixa no rodapé (`sticky-action`). No
  celular, no máximo 2–3 botões por linha (`.row`); grades de 2 colunas para menus.
- Itens vencidos ficam esmaecidos só no ícone e no botão de repetir (semáforo e 🏆 seguem normais).
- Contagens de semáforo no formato `🔴 N 🟡 N 🟢 N` + "X de 30 vistos" em cinza claro.
- Bandeiras BR/US/UK em SVG (`Flag.tsx`), porque emoji de bandeira vira letras no Windows.
- Sons de acerto e erro sintetizados com Web Audio (sem arquivos), desligáveis.
