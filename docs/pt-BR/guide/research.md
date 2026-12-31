---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-research"
chapterGroup: "Sistemas opcionais"
chapterCode: "09"
chapterLead: "Abra a lista de avanços para ver uma sugestão ou deixar o MOD atualizar a fila."
---

# Pesquisa

[Janela de Configurações e Listas](./settings) → **Pesquisa**

Esta função começa desativada. Ative a chave geral e escolha um modo de pesquisa. A pesquisa nunca abre uma janela por conta própria.

| Modo de pesquisa | Fila de Pesquisa |
| --- | --- |
| **Desligado** | Oculta sugestões e mantém a fila. |
| **Só sugestões** | <span class="ea-control-label">Abrir lista de avanços</span><br>Abra Avanços para ver sugestões. Você controla a fila. |
| **Adicionar a pedido** | <span class="ea-control-label">Abrir lista e adicionar</span><br>Este botão nas configurações abre a lista e adiciona vários avanços com base nas opções atuais. |
| **Adicionar ao abrir** | <span class="ea-control-label">Abrir e atualizar a fila</span><br>Ao abrir Avanços, a pesquisa atual e os itens protegidos mantêm a ordem. O MOD revê os demais itens. |

Os dois modos de inclusão em lote pausam a pesquisa automática do jogo. Ao encerrar a delegação, o MOD só a reativa se tiver sido responsável por desativá-la. Se você reativar a pesquisa automática durante a delegação, o MOD voltará a pausá-la na próxima verificação.

## Tamanho da fila {#batch}

A meta inicial é de 3 avanços no total. Com uma pesquisa em andamento e outra na fila manualmente, sobra uma vaga. Se já houver quatro, os quatro serão mantidos.

::: tip Sugestão após a fila atual
Mesmo com a fila cheia, o modo de sugestões mostra um avanço para depois sem alterar a fila.
:::

Inclui a pesquisa atual e as escolhas manuais. Reduzir o limite preserva os itens protegidos.

## Fila de Pesquisa {#queue}

Itens herdados, pesquisa em curso e requisitos de escolhas manuais ficam protegidos.

<span class="ea-control-label">Remover</span> → <span class="ea-control-label">Abrir lista e remover</span>

Remover um requisito também remove os itens que dependem dele. O próximo cálculo poderá escolhê-los de novo.

## Metas prioritárias {#priority}

Escolha uma era na árvore, feche a árvore e volte às configurações. Selecione um nome para ver os pré-requisitos e o tempo estimado. Confirme com este botão.

<span class="ea-control-label">Abrir árvore de avanços</span> → <span class="ea-control-label">Pesquisa</span> → <span class="ea-control-label">Buscar</span> → <span class="ea-control-label">Adicionar prioridade</span>

::: warning Abrir árvore de avanços
Clicar em um avanço na árvore o coloca na fila. Defina prioridades aqui.
:::

Metas e requisitos têm prioridade nesta ordem. As metas bloqueadas permanecem na lista enquanto a próxima é considerada.

<span class="ea-control-label">Desafixar</span> · Retira a prioridade e mantém a fila atual.

## Limite de eras {#age-range}

Concluir a era primeiro · Até 1 era à frente · Até 2 eras à frente · Até a era atual

Começa na era mais antiga com avanços disponíveis ou na fila. Avanços bloqueados por instituições ou outros requisitos aguardam a liberação.

**Só as metas escolhidas e seus requisitos podem passar do limite de era.** Após adotar uma instituição, as condições serão verificadas quando você reabrir a lista ou solicitar outro lote.

## Prioridades de pesquisa {#fields}

Economia · Exército · Marítimo · Política interna · Diplomacia · Conhecimento

A economia começa em primeiro lugar. Ajuste o multiplicador de cada área e escolha quais condições do país considerar. Escolha uma posição e uma área. Pesos de ×4, ×2 e ×1. As demais usam ×0,5. Zere a lista para igualar os pesos.

## Avanços anteriores {#earlier}

Só por valor · Uma anterior a cada 3 · Priorizar os antigos · Mais antigos primeiro

Por padrão, é possível avançar até a era atual. Cada era de atraso multiplica o valor por 1,5. A cada três escolhas comuns, a prioridade vai para a era disponível mais antiga com pelo menos duas eras de atraso.

A diferença parte da era atual. Só contam as escolhas comuns do MOD já concluídas.

::: info Abrir lista de avanços
Não foi possível verificar a lista. Limpe a busca e os filtros e abra de novo.
:::
