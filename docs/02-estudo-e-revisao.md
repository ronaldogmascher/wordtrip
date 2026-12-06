# 02 · Estudo e revisão

Código principal: `src/study/` (scheduler, scoring, answer, session, examples, grammarTip,
dialogue, speech, pomodoro, activeTime, practice) e `src/screens/Study.tsx`.

## O card de estudo

Um `StudyCard` (tabela `cards`) tem id `${senseId}#meaning`, nasce **só quando o sentido é
respondido pela primeira vez** e guarda o cartão FSRS, o modo de resposta (`choice` ou `typing`),
as sequências que trocam o modo, a origem (`route`, `side-trip`, `explorer`, `pack`) e as frases já
vistas na rodada (`seenExamples`).

**Antes de responder:** selos (semáforo, classe gramatical ou "💬 frase do dia a dia", tempo
verbal da frase, "nova", "📓 Diário", "🏪 Lojinha"), a definição em inglês com 🔊, a frase com
lacuna e os botões **Traduzir** (abre a definição em português), **Dica** (mostra a primeira letra
de cada palavra: `w____`) e, em card novo de múltipla escolha, **Já sei**. Cada palavra da frase e
da definição pode ser tocada para abrir o Dicionário num popup.

**Depois de responder (tudo na mesma tela):** tarja de certo/quase/errado; 💡 dica gramatical se
errou; âncora da Oficina (se houver); a palavra em destaque com IPA do sotaque, 🔊, 🐢/🐆 e ☆
favorito; tradução; a frase completa com tradução; o significado; o bloco retrátil **➕ Mais sobre
a palavra** (IPA e áudio do outro sotaque, nota de uso, "Também valem", conjugação, sinônimos e
antônimo com tradução e IPA, 🎙️ Treinar a pronúncia); os quatro botões de nota; e o rodapé fixo
com "Volta em…", a nova cor do semáforo e **Continuar**. O app lembra se o aluno prefere o ➕ aberto
(`localStorage`).

O áudio da resposta toca sozinho depois do efeito sonoro. Heterônimos (*live*, *read*, *lead*,
*tear*, *wind*, *wound*, *bow*) são enviados à voz com grafia alternativa conforme o IPA
(`sayAs` em `speech.ts`). "a.m./p.m." são lidos como letras, sem pausa.

### Frases que mudam

`pickExample`: cada aparição (nova ou revisão) usa uma frase ainda não vista na rodada; quando
todas foram vistas, começa outra rodada sem repetir a última. O chefão também sorteia a frase.

### Múltipla escolha → escrita

- Todo card começa em **múltipla escolha** (4 opções). As 3 erradas vêm da mesma classe
  gramatical e **na mesma forma da resposta** (se a resposta é *wants*, as erradas também têm
  -s; `formSlot`/`inSlot`). Frases do dia a dia trazem suas próprias opções erradas (`wrong`).
- **2 acertos seguidos com nota ≥ 7** → passa a **escrita**. **2 erros seguidos na escrita** →
  volta à múltipla escolha.
- **Já sei** (só card novo): troca para escrita; se acertar exato sem tradução e sem dica, aplica
  FSRS "Easy" e o card já fica em escrita, com revisão bem mais distante.

## Respostas aceitas (`src/study/answer.ts`)

- Normaliza caixa, espaços, apóstrofo curvo e pontuação final.
- Valem como iguais: **contrações** por extenso (*I'm* = *I am*, *can't* = *cannot*), **grafia
  britânica** (*colour*, *favourite*, *centre*…), e as alternativas cadastradas no exemplo
  (`accepted`).
- **Resposta de uma palavra precisa ser exata.** Letra trocada é erro (o card vai para 🔴).
- **Resposta de várias palavras:** perdoa uma letra trocada (distância 1) numa palavra de 5+
  letras, marcando como **typo** ("Quase!"), mas **nunca** quando: a palavra é verbo (qualquer
  forma de `VERB_FORMS`), o erro só tira/põe um -s ou -d final, ou o erro vira outra palavra real
  (*then/than*, *were/where*… lista `REAL_WORDS`).
- Na múltipla escolha não existe typo: opção diferente é erro.
- Quando o aluno acerta, "Também valem" lista as outras respostas aceitas.

## Dica gramatical depois do erro (`grammarTip.ts`)

Só nas lições (nunca nas provas). Compara o que foi digitado com a forma pedida e explica:
3ª pessoa (+s), passado regular (+ed) ou irregular, particípio, -ing, plural (regular ou
irregular), "aqui fica sem -s", "aqui vai a forma base", ou "atenção à ortografia" (com as letras
que faltaram destacadas, `letterDiff`). Se for outra palavra, não mostra dica.

## Nota e FSRS (`scoring.ts`, `scheduler.ts`)

- Quatro botões: **Errei (2) · Difícil (5) · Bom (8) · Fácil (10)**. Sem números visíveis.
- O botão do **último acerto** já vem marcado (memória da visita); erro começa em Errei.
- Nota final = nota escolhida − **typo 2** − **tradução 3** − **dica 2**, limitada a 0–10; resposta
  errada fica no máximo **3**. Se o desconto muda a faixa, aparece um aviso discreto embaixo dos
  botões. Os botões Traduzir e Dica não mostram desconto.
- **Modo iniciante** (`beginnerMode`): a tradução da definição já vem aberta e não desconta.
  Frases do dia a dia mostram sempre a situação em português, sem desconto.
- Faixas → rating do FSRS: 0–3 Again, 4–6 Hard, 7–8 Good, 9–10 Easy. ts-fsrs com `enable_fuzz`.
- Card que volta em menos de 15 minutos (passos de aprendizado) é repetido no fim da mesma sessão.
- Cada resposta grava um `ReviewEntry` (nota dada, nota final, certo, typo, tradução, dica, Já sei,
  duração) e soma no dia (`days`): cards, novas e km.

## Semáforo (`lightOf`)

| Estado | Regra |
|---|---|
| sem cor | card nunca respondido (FSRS `New`) |
| 🔴 Descobrindo | última resposta errada (`missed`), até o próximo acerto |
| 🟡 Aprendendo | acertou; intervalo < 21 dias (1º acerto já é 🟡) |
| 🟢 Aprendido | estado Review com intervalo ≥ 21 dias (`LEARNED_DAYS`) |

Cartões antigos sem o campo `missed` usam a regra antiga (não-Review = 🔴) até a próxima
resposta. **Para chefões e mini chefões conta todo card 🟡 ou 🟢** (`countsForBoss`), exatamente o
que a tela mostra.

## Meta diária e sessões (`session.ts`)

- Meta = **cards por dia** (`cardsPerDay`, padrão 15, ajustável de 10 a 100 no cadastro e em
  Ajustes). **70% revisões** (arredondado para baixo) e o resto **novas**: 15 → 10 + 5.
- Revisões entram por **maior risco de esquecer** (menor retrievability). As que não cabem ficam
  para o dia seguinte.
- Vaga de revisão sobrando vira palavra nova, até no máximo **metade da meta** (`newCap`).
- **Modo recuperação:** liga quando as revisões vencidas passam da meta inteira; aí as novas pausam
  e a meta toda vai para revisões. Desliga quando as vencidas cabem nas vagas de revisão do dia.
- Novas vêm primeiro das palavras do **Diário de bordo** (Explorador, prioridade), depois da rota
  na ordem das cidades **desbloqueadas**. A ordem em que as novas aparecem é embaralhada.
- Estimativa no Plano de hoje: ~12 s por revisão, ~30 s por nova.

| Sessão (`/estudar?tipo=`) | O que traz |
|---|---|
| `mixed` · Sessão do dia | revisões do dia + novas, espalhadas (`interleave`); a partir de Medellín, 1 ditado a cada 6 cards (até 3) |
| `reviews` · Só revisão | todas as revisões vencidas, sem limite |
| `new` · Só novas | novas dentro da meta (desligado no modo recuperação) |
| `pack` · pacote da lojinha | revisões do pacote + até 10 novas dentro do limite do dia; a **1ª sessão** do pacote sempre traz uma **degustação de 10** mesmo com o limite estourado |
| `revisit` · Revisitar a cidade | até 20 palavras já estudadas da cidade, as de maior risco primeiro (vencidas ou não), valendo como revisão |
| `custom` · 🔁 Revisões (Autoescola) | cards da rota já respondidos que passam nos filtros (nível, semáforo, tema), 10 a 50, sorteados e embaralhados a cada vez (ou os de maior risco primeiro, embaralhados), valendo como revisão; filtros na URL (`nivel`, `cor`, `tema`, `n`, `fracos`) |
| `workshop` · Treinar as palavras da Oficina | as palavras que estão na Oficina, valendo como revisão |
| `detour` · Desvio | revisões do desvio + até 10 novas, fora do limite diário |
| `city` · só no modo desenvolvedor | até 10 novas de uma cidade, mesmo trancada |

Terminar a Sessão do dia marca `sessionDone`; terminar qualquer sessão com cards marca
`exerciseDone` (ver sequência em docs/03). Sessão vazia mostra "Tudo em dia!" (no pacote, com dica
para aumentar os cards por dia sem exagerar).

## Frases do dia a dia e mini-diálogos

- **Frase do dia a dia** (`kind: 'phrase'`): a expressão inteira é o que se aprende; a lacuna é uma
  palavra dela, com 3 opções erradas próprias. Aparecem nas 3 últimas cidades do A2 (fora do
  chefão e do progresso da cidade), em todas as cidades do B1 (≥ 8, cerca de 10 por cidade) e,
  no B2, como expressões idiomáticas (≥ 12, cerca de 15 por cidade).
- **Mini-diálogo** (`kind: 'dialogue'`): uma cena curta é **um card só**. O outro personagem fala;
  nas falas do viajante 🧳 ou se escolhe a palavra da lacuna, ou a fala mais natural entre 3 com
  erros típicos de brasileiro. Começa de escolher; depois de alguns acertos, as lacunas passam a
  ser digitadas (aceitando todas as respostas cadastradas), exceto as marcadas `choiceOnly`.
  Conta como certa só com todas as falas certas (typo vale). No fim, 🔊 ouve a conversa inteira.
  No B1, 2 a 3 por cidade, estudados depois das frases; no B2, um diálogo mais longo por cidade.

## Áudio e voz

- Voz do navegador (`speechSynthesis`), grátis e normalmente offline. Velocidade normal 0,9.
- Segundo botão de velocidade configurável em Ajustes (0,3–2, padrão 0,5): ícone 🐢 "Devagar"
  abaixo de 1, 🐆 "Rápido" acima.
- Voz feminina/masculina por sotaque (padrão: americano feminino, britânico masculino). O gênero é
  adivinhado pelo nome da voz (inclui códigos de vozes Android); sem voz do gênero, usa a primeira
  do idioma e Ajustes avisa.
- Sotaque principal (US ou UK) decide o áudio e o IPA principal; o outro fica no ➕.

## Tempo ativo e pomodoro

- **Tempo ativo** (`useActiveTime`): conta segundos só com a tela visível e interação no último
  minuto; grava no dia a cada 15 s.
- **Pomodoro** ("🅿️ Parada para descanso"): 25 min de estudo ativo, 5 de pausa, pausa longa de
  15 a cada 4 blocos. A pausa espera o card atual terminar. Vem **ligado só se a meta diária for
  maior que 30 min** (`POMODORO_GOAL_MINUTES`); meta padrão 30 min. Ajustável em Ajustes.
