---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Referência Técnica"
chapterCode: "R2"
chapterLead: "Limites Exatos, Padrões e Diagnóstico"
refBadges: [{"cls": "is-cadence", "text": "Guia rápido de diagnóstico"}, {"cls": "is-on", "text": "Consulta direta"}]
---

# Condição → Comportamento e Diagnóstico


Use estas tabelas quando quiser saber **por que** o mod construiu, pulou, fechou ou pausou algo.

## 1. Glossário de Resultados de "Últimos candidatos"

Exibido na página **Edificações**, em **Últimos candidatos** (cobre o último ciclo de análise):

| Rótulo de resultado | Condição exata que o disparou | Como mudar |
| --- | --- | --- |
| **Não pode ser construída** | A verificação do jogo rejeitou o nível (nível máximo, falta tec./lei, espaço travado ou Tesouro) | Veja a dica do botão de construção do jogo nesse local |
| **Aguardando registros** | Menos de **3 meses** de lucro registrado | Aguarde acumular 3 registros mensais |
| **Sem valor esperado** | O valor mensal esperado (lucro menos queda recente de 3 meses) é `≤ 0` | Troque métodos ou resolva faltas de insumos/demanda |
| **Retorno longo demais** | Valor somado em `base_payback_months + extension_months` `< price` | Aumente `Retorno máximo (meses)`, reduza o custo ou aguarde a extensão de longo prazo |
| **Faltam mercadorias** | Um material necessário está em falta no mercado **e** seu estoque não pôde ser lido | Importe o material via Comércio / Pedidos Comerciais |
| **Faltam trabalhadores** | `unemployed + promotions_within(promotion_window) < new_level_staffing` | Aumente `Meses previstos para promoção` (padrão `24`) ou aguarde a população |
| **Adiada neste mês** | Passou em todas as travas, mas faltou orçamento mensal, vaga por mercado ou limite global (`50/mês`) | Aumente inícios por mercado (padrão `6`), baixe a reserva ou espere o próximo mês |
| **Iniciada** | A obra entrou na fila na última análise | — |
| **Em construção** | Já há um nível sendo construído nesse local | — |
| **Limite de edificações** | Passa dos Níveis de Edificação Suportados (`Respeitar limite de edificações` ON) **ou** o local está na frente de guerra | Desligue `Respeitar limite de edificações` ou aguarde a paz / mudança da frente |

## 2. "Por que o mod não está construindo nada agora?"

Confira estas condições de cima para baixo (a primeira que valer trava todos os novos inícios):

| # | Condição | Efeito | Como corrigir / verificar |
| --- | --- | --- | --- |
| 1 | Chave principal `Construir e melhorar automaticamente` está **OFF** | Não inicia nada; só termina de devolver o que assumiu | Abra as configurações → ligue a engrenagem no canto superior esquerdo |
| 2 | `debt > 12 × monthly_surplus` OU `(debt > 0 AND balance ≤ 0)` | Todas as novas obras pausadas (métodos seguem trocando) | Pague dívidas, estabilize o saldo ou ligue `Construir também com dívidas` |
| 3 | `treasury ≤ gold_to_keep` | Zero disponível acima da reserva (`≥ 50d` ou `50d + déficit`) | Baixe `Ducados a manter` / `reserve_min` ou aumente o superávit |
| 4 | Em guerra E manutenção militar ainda não pôde ser lida | Todas as obras pausadas até a leitura | Aguarde a próxima virada mensal |
| 5 | Todos os candidatos estão na **frente de guerra** (distância `≤ 50` da fronteira inimiga, sitiados/ocupados ou vizinhos) | Nada começa na linha de frente | Aguarde a frente mudar ou o fim da guerra |
| 6 | `O que se constrói` está em **`Marcado`** | Ignora tudo sem marca; espera se não houver marcas de expansão automática | Marque edificações no jogo ou volte para `Tudo` |
| 7 | `Respeitar limite de edificações` está **ON** | Bloqueia níveis acima de Níveis de Edificação Suportados | Desligue a opção ou aguarde limite maior |
| 8 | `Meses previstos para promoção` está em `0` | Exige todos os trabalhadores desempregados **hoje** | Volte ao padrão (`24` meses) |

## 3. "Por que um Método de Produção não trocou?"

| Causa | Verificação exata |
| --- | --- |
| Ganho abaixo do limiar | O ganho precisa superar **`max(0.02, 10% × max(|best|, |current|))`** |
| Insumo em falta | Falta **`> 5%`** E estoque **`< 12 meses`** (só edificações paradas ignoram) |
| Sem tabela de faltas | Logo após carregar um save, espera a tabela mensal de faltas |
| Ritmo de 6 tabelas ativo | Insumo faltou em alguma das **últimas 6 tabelas mensais** (1 troca no 1º intervalo, depois oferta excedente) |
| Excluído | Tipo desligado em **Por tipo → Métodos**, ou local em **Locais excluídos** |
| Chave desligada | `Métodos de produção` está OFF |

## 4. Diagnóstico Rápido por Sistema

| Sistema | Motivo comum para não disparar |
| --- | --- |
| **Estrada** | Padrão: outra estrada do mod em obra, `MA ≥ 75%`, lucro `< 0.5`, ganho `< 1`, retorno acima de `control_payback_years` ou falta madeira/alvenaria/areia. Melhores rotas/Malha completa: limite mensal (`1–50`, padrão `5`) atingido ou substituição desligada |
| **Urbanização** | Limite simultâneo (`1–4`, `1`/província) cheio; recurso excluído (`ouro/prata/ferro/cavalos`), oficial de justiça, `< 1` espaço de edificação, perda líquida ou insumo em falta (`< 12m`); média de comida 12m em déficit ou estoque `< 24m`; conta Vila/Cidade abaixo de `700 / 2,500 / 8,800` ou caixa abaixo de `1,200 / 4,400 / 16,000` (ou `1.1×`) |
| **Novo Mercado** | Chave em `Desativado` ou `Ver recomendações`; `MA ≥ 50%`; `< 6` locais; ganho não supera margem de erro; retorno `> 0.5×` ao poupar; espera 1 ano / 5 anos; rebelião `> 50%` e `≥ 10%` pop.; realocação com maior receita/preço |
| **Realocação de Mercado** | Chave em `Desativado` ou `Ver recomendações`; mercado da capital; excluído em `Por Mercado → Mover`; trava de 5 anos ou espera global de 1 ano; novo mercado com maior receita/preço |
| **Conselho** | Tarefa em pausa de 1 ano (sem urgência, rebelião `< 75%`); assento em `Excluído`, `Só esta tarefa` ou assento **13+** (limite de 12 assentos delegáveis); `Apaziguar` pulado por atingir `25%` no imposto mínimo |
| **Patrulha / Construção Naval** | Guerra ou `Preparação para guerra`; frota não delegada; Presença direta exige frotas reparadas nos portos próprios; mar `Áspero` sem `Prioridade`; teto de marinheiros (`50%` / `50%`); tela de recrutamento aberta à mão (aguarda próxima abertura automática) |

## 5. Matriz de Reversibilidade e Remoção

| Ação | Efeito imediato | Próxima revisão mensal |
| --- | --- | --- |
| Desligar **Tarifas de exportação** | Restaura valores anteriores (`0` se não era `0` nem teto); devolve `Tarifas` do jogo se o mod desligou | — |
| Desligar **Fechamento e reabertura** | Remove subsídios do mod na hora; começa a reabrir edificações fechadas pelo mod | Tenta reabrir qualquer uma que ainda estiver bloqueada |
| Desligar só **Subsídios** | Mantém subsídios atuais até a próxima análise | Remove os subsídios do mod |
| Desligar **Comércio dos mercados** | Devolve mercados do mod à automação do jogo (mantém transações ativas e desligados manuais) | — |
| Desligar **Pedidos Comerciais** | Cancela pedidos do mod; devolve pedidos do jogador como estão (os substituídos não voltam) | — |
| Desligar **Chave principal** | Não inicia nada; inicia a devolução | Termina reaberturas/devoluções pendentes |
| **Remover mod do save** | Desligue sempre a **Chave principal primeiro** — senão as automações desligadas pelo mod seguem desligadas até serem religadas no Painel de Automação | — |
