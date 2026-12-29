---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Referência Técnica"
chapterCode: "R1"
chapterLead: "Condições exatas, fórmulas, limites e casos especiais"
refBadges: [{"cls": "is-cadence", "text": "Especificação verificada no código"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "Cobre as seções 1–16"}]
---

# Condições, Limites e Fórmulas Exatas


Esta referência lista as travas, fórmulas, valores padrão, pausas e exceções exatas usadas pela **Automatização da Economia**, para que você possa prever — ou conferir — cada decisão tomada pelo mod.

::: tip Nota sobre valores das regras do jogo
Valores como manutenção de capacidade comercial, inflação da cunhagem, fatores de distância de acesso ao mercado e escalonamento de custo de O.C.R. são lidos dinamicamente das definições ativas do jogo durante a execução. Os números abaixo refletem o EU5 1.4 sem modificações; se outro mod alterar essas definições, a Automatização da Economia se adapta automaticamente.
:::

## 1. Frequência, Gatilhos e Passagem de Automação {#cadence}

<FlowChart kind="loop" />

### Agenda de Revisões

| Ciclo | Frequência | O que avalia | Condição principal |
| --- | --- | --- | --- |
| **Revisão completa mensal** | Dia 1 de todo mês | Todas as etapas ligadas (métodos, edificações, O.C.R., controle, mercados, estradas, aprimoramentos, urbanização, canais/desembarcadouros, edificações públicas, tarifas, pedidos comerciais, comércio dos mercados, fechamento/subsídios/destruição, finanças, crédito, Direitos Urbanos, conselho, marinha) | Chave principal `Construir e melhorar automaticamente` está **ON** |
| **Revisão de construção (extra)** | Diária (`bp_api_cadence_mode = 1`, padrão) / Ao terminar o trabalho (`2`) / Só mensal (`0`) | Apenas edificações lucrativas comuns (nunca O.C.R. nem longo prazo) | **Dias 2–20 (após dia 1)**; `tesouro ≥ ouro_a_manter + custo_típico` E `saldo_orçamento_mensal ≥ custo_típico`. Também dispara ao cancelar obra. Vale a partir do próximo mês |
| **Métodos de Produção** | Semanal (a cada 7 dias) + imediatamente ao ligar | Edificações próprias ativas, espaço por espaço | Roda mesmo durante dívida ou guerra |
| **Manutenção no início da guerra** | Imediata (no dia em que a guerra começa ou você entra) | O mod só ajusta a manutenção militar com Finanças no geral e Manutenção militar ativos. A manutenção militar salta para o percentual configurado de **Guerra** | Taxas fiscais, cunhagem e custo da Corte continuam mensais |

### Automações do Jogo Assumidas

Em cada revisão mensal (e imediatamente ao alternar uma chave), o mod desliga a automação equivalente do jogo enquanto é responsável por aquela etapa:

| Configuração do mod (ON) | Automação do jogo desligada |
| --- | --- |
| Chave principal (`Construir e melhorar automaticamente`) | `Edificações`, `Expansão Automática de Edificações` |
| `Expansão de O.C.R.` OU `O que se constrói = Marcado` | `O.C.R.`, `Expansão Automática de O.C.R.` |
| `Métodos de produção` | `Métodos de Produção` |
| `Fechamento e reabertura` | `Fechar e Abrir Edificações`, `Subsidiar Edificações` |
| `Finanças no geral` | `Saldo`, cunhagem automatizada, taxa fiscal automática por estamento |
| `Gestão de crédito` | `Gestão de Crédito` |
| `Tarifas de exportação` | `Tarifas` |
| `Conselho de Ministros` (`Trabalho do conselho` / `Preencher assentos vagos`) | `Conselho de Ministros` (e `Membros do Conselho de Ministros` ao preencher assentos) |
| `Construção naval` (em Presença Marítima) | `Construção de Marinha` |
| `Almirantes` (em Presença Marítima) | `Substituir Almirantes` e treino automático (todas as frotas) |

### Modo `O que se constrói = Marcado`

Ajustar **Condições de obra → O que se constrói** para `Marcado` (`bp_api_marked_only`) coloca o mod em um modo estritamente conduzido pelo jogador:

| Aspecto | Comportamento no modo `Marcado` |
| --- | --- |
| **O que É construído** | Somente edificações e O.C.R. marcadas como **Expansão Automática** na interface do jogo. As marcas são lidas durante a análise e a obra começa na análise seguinte |
| **Verificações puladas** | Lucratividade, prazo de retorno, faltas de insumos e limites de inícios por mercado são **ignorados** |
| **Ainda obrigatório** | `Ouro a manter`, trabalhadores (+ janela de promoção), orçamento mensal e elegibilidade de construção do motor |
| **O que é PARADO** | Ampliações/novas edificações sem marca, primeiras edificações num mercado, controle (Oficiais de Justiça), mercados, estradas, urbanização, aprimoramentos, canais/desembarcadouros, edificações públicas e destruição |
| **Contas por finalidade** | Param de poupar; os saldos já guardados nas contas voltam ao dinheiro comum do Tesouro |
| **Interação com O.C.R.** | O.C.R. marcadas são construídas pelo mod mesmo com `Expansão de O.C.R.` desligada; `O.C.R.` e `Expansão Automática de O.C.R.` do jogo seguem desligadas |
| **Desenvolver primeiro** | Um local rural marcado como Desenvolver primeiro **não** espera virar Vila |
| **Sistemas inalterados** | Métodos de produção, comércio, tarifas, pedidos comerciais, fechamento/reabertura, finanças e Direitos Urbanos automáticos continuam conforme configurados |

### Regras de Reversibilidade

- Desligar uma chave ou a chave principal **devolve apenas** as automações do jogo que o próprio mod desligou.
- **Tarifas de exportação OFF**: restaura os valores anteriores ao mod (qualquer valor que não fosse nem `0` nem o teto da tarifa volta a `0`).
- **Fechamento e reabertura OFF**: remove na hora os subsídios do mod e reabre as edificações fechadas pelo mod (tenta de novo todo mês se o jogo bloquear a reabertura).
- **Comércio dos mercados OFF**: devolve os mercados geridos pelo mod à automação do jogo mantendo as transações ativas; mercados desligados manualmente continuam desligados.
- **Tesouro e Dívidas**: com a chave principal desligada, o mod não inicia nada e apenas conclui a devolução do que assumiu.

---

## 2. Métodos de Produção {#production-methods}

<FlowChart kind="pm" />

Avaliados toda semana em cada edificação própria ativa (inclusive em terras de outro país, onde podem ser excluídas apenas por tipo). Métodos travados pelo jogo **não** são ignorados; exclua tipos em **Por tipo → Métodos** ou locais em **Locais excluídos**.

### Fórmula do Limiar de Troca

Uma edificação com vários espaços de método é avaliada de forma independente, espaço por espaço. Um espaço muda para `best_method` se, e somente se:

```text
best_profit > current_profit + max(0.02, 0.10 × max(|best_profit|, |current_profit|))
```

Edificações atualmente com lucro `0` ainda são verificadas e mudam sempre que existir um método lucrativo.

### Trava de Falta de Insumos

Um insumo é tratado como **em falta** quando AMBAS as condições valem naquele mercado:

- Falta no mercado **`> 5%`**
- Estoque do mercado **`< 12 meses`** de demanda (`bp_api_stock_months = 12`)

| Caso | Regra |
| --- | --- |
| **Edificação normal** | Métodos que usam um insumo em falta que o método atual **ainda não** usa são descartados |
| **Exceção de edificação parada** | Uma edificação parada por falta de insumos, sem um método melhor sem faltas, pode mudar para um método cujo insumo está em falta, mas **não completamente esgotado** |
| **Sem tabela de faltas ainda** | Logo após carregar um save, as trocas esperam até a tabela mensal de faltas ser gerada |

### Ritmo das Trocas (Memória de 6 Tabelas)

Para evitar que dezenas de edificações migrem ao mesmo tempo para o mesmo insumo escasso:

- Qualquer insumo em falta em **alguma das últimas 6 tabelas mensais** tem ritmo limitado por `(mercado, mercadoria)`.
- Entre as duas primeiras tabelas, no máximo **1 edificação** pode mudar para esse insumo.
- Nas tabelas seguintes, as trocas ficam limitadas à quantidade que a **oferta excedente** consegue suprir.

---

## 3. Ampliação, Novas Edificações e Fórmula de Ordem {#buildings}

<FlowChart kind="buildings" />

### Elegibilidade e Travas de Segurança na Ampliação

**Candidato base**: edificação produtora própria, lucrativa, com trabalhadores completos, abaixo do nível máximo, sem obra em andamento e com **pelo menos 3 meses** de registros de lucro.

**Valor mensal esperado**: lucro atual por nível menos qualquer queda de lucro observada nos últimos 3 meses. (Enquanto a extensão automática de longo prazo está ativa, a tendência de queda é limitada a **8 trimestres**.)

Todas as travas abaixo precisam passar para iniciar 1 nível:

| Trava | Condição exata |
| --- | --- |
| **Permissão do motor** | O jogo permite construir; o local tem vaga no nível máximo contando os níveis já em construção |
| **Limite de níveis de edificação** *(opcional, padrão OFF)* | Total de níveis de edificação incluindo obras em andamento `≤ Supported Building Levels`. Excesso existente nunca é destruído; aprimoramentos de substituição, mercados, estradas e O.C.R. não são afetados |
| **Retorno** | Valor somado ao longo de `base_payback_months + extension_months` **`≥ price`**. Usa sempre o **lucro inteiro** (nunca descontado por `Valor do Lucro fora do Tesouro`) |
| **Insumos** *(pulada no modo `Marcado`)* | Pelo menos um método tem insumos suficientes no mercado, E nenhuma edificação ativa sua do mesmo tipo naquele mercado tem lucro zero/negativo por falta de insumos |
| **Materiais de construção** | Espera **apenas** quando um material está em falta no mercado **e** seu estoque não pôde ser lido. Se o estoque puder ser lido, a obra segue (consumindo o estoque) |
| **Trabalhadores** | `unemployed + promotions_within(months_allowed_for_promotion)` **`≥ new_level_staffing`** (janela padrão: `24` meses; `0` verifica só desempregados atuais) |
| **Orçamento** | `price ≤ treasury - gold_to_keep` E `price ≤ remaining_monthly_budget` |
| **Limites de início** | `≤ starts_per_market` (padrão `6`, faixa `1–20`), **1 por local**, **50 no total / mês** |
| **Segurança do local** | Ainda pertence a você e **não está numa frente de guerra** (Seção 5) |

### Fórmula de Multiplicadores de Ordem

Todos os candidatos aprovados pelas travas começam em ordem decrescente de:

```text
Rank = (Value / Price)
     × TreasuryFactor
     × ControlFactor
     × (1 + ShortageBonus + EmploymentBonus)
     × GrowFirst
     × WarGoods
     × PipelineSaturation
     × ScarceLabor
     × MaterialStockBalance
```

| Fator | Definição exata e padrão |
| --- | --- |
| **TreasuryFactor** | `treasury_share + (1 - treasury_share) × non_treasury_weight`, em que `treasury_share = (profit × control × location_rate) / profit`. Padrão `non_treasury_weight = 100%` (Crescimento), `70%` (Equilibrado), `30%` (Cauteloso) |
| **ControlFactor** | Ponderado por `Valor do controle` (padrão `70%`): em `100%`, multiplica pelo controle; em `0%`, ignora o controle |
| **ShortageBonus + EmploymentBonus** | `1 + shortage_weight × output_shortage_share + employment_weight × (eligible_unemployed / max_eligible_this_month)` (padrão `0%` cada; aditivos entre si) |
| **GrowFirst / Locais a desenvolver** | `× 1.5` |
| **WarGoods** | `× 1.5` em guerra **ou** com `Preparação para a guerra` ligada, para edificações que produzem mercadoria usada por suas unidades e em falta no mercado |
| **PipelineSaturation** | Curva suave no mesmo mercado (`bp_diversity_effects.txt`, só na ordem): `scale = max(3, floor(market_location_count × 0.02) + 1)`; `factor = max(0.4, scale / (scale + queued_levels))`. O primeiro projeto sem fila mantém `1.0` |
| **ScarceLabor** | Reduz a posição ao disputar trabalhadores escassos (só na ordem; travas de segurança inalteradas) |
| **MaterialStockBalance** *(padrão OFF)* | Favorece projetos lucrativos que fornecem materiais de construção sob pressão; reduz saídas já em excesso ou insumos escassos e caros (só na ordem) |
| **Regras explícitas** | Tipos em **Primeiro** sempre vêm antes dos comuns. Tipos, edificações e locais **Excluídos** saem antes da ordenação |

### Novas Edificações e Primeira Edificação num Mercado

| Tipo | Padrão | Regra de candidato | Fórmula de valor | Limite / Pausa |
| --- | --- | --- | --- | --- |
| **Tipos comprovados (Novas edificações)** | ON | Qualquer edificação lucrativa, com equipe cheia e 3m de registros num mercado (mesmo no nível máx. ou ampliação OFF) libera outros locais seus no **mesmo mercado** (maior controle antes quando peso do controle `> 0`) | `min(proven_profit_per_level, engine_expected_profit)` | Até **3 outros locais** por tipo por mercado |
| **Primeira edificação num mercado** | ON | Um tipo comprovado vira candidato em **outro mercado** onde você possui **0** desse tipo (pode haver edificações estrangeiras), só se a saída faltar e os insumos bastarem com o método comprovado | `0.5 × min(proven_profit_per_level, engine_expected_profit)` | **1 local/tipo**, **3/mês** no total; **pausa de 3 meses** após concluir por `(mercado, tipo)` |

---

## 4. O.C.R., Estradas, Aprimoramentos, Urbanização, Canais e Contas Públicas {#extra-construction}

<FlowChart kind="urban" />

### Expansão de O.C.R. e Edificações de Melhoria de O.C.R.

- **Expansão de O.C.R.** (padrão ON, modo `Apenas insumos`; opcional `Crescimento e alimento`):
  - `Apenas insumos`: expande O.C.R. próprias que produzem um insumo que falta às suas edificações no mercado, completas e com camponeses desempregados.
  - `Crescimento e alimento`: considera também O.C.R. lucrativas e faltas de alimento.
  - Compete no **mesmo orçamento mensal, trabalhadores e limites de início** das edificações. O custo real é estimado pelas definições ativas (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) com margem de segurança.
- **Edificações de melhoria de O.C.R.** (padrão OFF): investimentos dedicados (ex.: madeireiras) avaliados à parte da `Expansão de O.C.R.` por produção real da O.C.R., trabalhadores completos, manutenção, oferta e atraso de construção.

### Estradas (padrão ON)

Três modos (`bp_api_road_mode`), além da substituição opcional de estradas antigas (`bp_api_road_upgrade`, padrão ON):

- **Padrão (`1`, padrão)**: uma estrada por vez; enquanto uma estrada do mod está em obra, a próxima é escolhida e se poupa para ela.
  - Elegibilidade: `market_access < 75%`, lucro próprio `≥ 0.5` e vizinho terrestre (nunca por estreito) com maior acesso ao mercado.
  - Usa terreno, tipo de estrada e velocidades de propagação ativas do jogo (`bp_road_edge_cost`).
  - Ganho e ordem: ganho de proximidade **`≥ 1`**, ordenado por `gain × lower_tax_base / distance`.
  - Retorno e materiais: custo dentro de `Investimento em controle: retorno (anos)` (com extensão). Aguarda se madeira/alvenaria/areia esgotarem (`bp_api_road_goods_months = 0`). Sem aço, rebaixa ferrovia.
  - Financiamento: conta **Estradas** (se parcela = `0`, exige `≥ 100` ducados acima da reserva).
- **Melhores rotas (`2`)**: constrói todas as estradas nas rotas de melhor Proximidade e Acesso ao mercado, ignorando retorno.
- **Malha completa (`3`)**: primeiro Melhores rotas, depois cada par restante de locais vizinhos próprios, ignorando retorno.
- **Limite mensal** (`bp_api_road_max`): para Melhores rotas e Malha completa (padrão **`5`**, faixa **`1–50`**).

### Aprimoramentos (padrão ON, máx. 1/mês)

Maior nível primeiro; **não avaliados pelo lucro**. Começam só se o preço couber acima de `gold_to_keep`, dentro da proporção do orçamento de construção e do restante do orçamento mensal, sem falta de materiais do próximo tipo. **Edificações Defensivas** (Paliçada → Castelo e além) são aprimoradas **somente com `Preparação para a guerra` ligada**.

### Urbanização — Vila / Cidade / Megalópole (padrão ON)

Inicia no máximo **1 local / mês**; limite simultâneo **`1 + floor(locais_próprios / 100)`** (máx. **`4`**, e **`1` por província**). Obra parada (**6 meses** sem avanço ou **2×** o tempo) deixa de contar. O próximo local pausa novas construções por até **`24 meses`**.

| Etapa | População | Observações |
| --- | --- | --- |
| Rural → **Vila** | **`5,000`** *(`5,000–50,000`; `Desenvolver Primeiro` isento)* | Vilas+Cidades da província `< ceil(locais / 5)` (dobrado se média `≥ 40k`; `0` se `< 10k`) |
| Vila → **Cidade** | **`30,000`** *(dinâmico se outro mod reduzir)* | Por acesso ao mercado (`< 65%` por último) |
| Cidade → **Megalópole** | **`400,000`** | Só capital como Cidade em Centro de Mercado; aguarda se nenhuma Vila puder virar Cidade ou após **1 ano** sem início |

- **Ordem de Vilas**: espaço de níveis de edificação (pop., desenv., acesso) menos ducados/mês perdidos (`1` ducado = `1` nível, peso O.C.R. `1`) + rio (`0.5`) + Porto Natural (`1`); províncias com déficit de comida vêm depois. Padrões: `min_control = 0%`, `Perto da capacidade` (`≥ 60%`) = `Como os demais`, `Manter matérias-primas escassas` = ON.
- **Exclusões rígidas** *(`Desenvolver Primeiro` isento)*: `ouro, prata, cavalos, ferro`; oficial de justiça; `< 1` nível disponível; perda líquida; matéria-prima em falta no mercado (estoque `< 12m`).
- **Comida e materiais**: comida do mercado cobre a perda pela **média de 12 meses**, com estoque para **`24 meses`**. Mercados com vidro, alvenaria e madeira vêm primeiro (máx. 1 por vez onde faltam).
- **Contas separadas Vila e Cidade** (caixa usa `tesouro_livre + conta_correspondente`):

| Grau | Economia na conta | Limite total de caixa |
| --- | --- | --- |
| Vila | `max(700, 1.1 × last_cost)` *(menos se o jogo permitir)* | `max(1,200, 1.1 × last_cost)` |
| Cidade | `max(2,500, 1.1 × last_cost)` | `max(4,400, 1.1 × last_cost)` |
| Megalópole | `max(8,800, 1.1 × last_cost)` | `max(16,000, 1.1 × last_cost)` |

### Canais, Desembarcadouros e Pontes (Canais/Desemb. ON, Pontes OFF; 1/mês)

- **Canal com Eclusa**: Cidade com `development ≥ 20` à beira de rio, lago ou costa.
- **Desembarcadouro**: Vila costeira (ordenada por distância da capital, acesso ao mercado e qualidade portuária).
- **Pontes** (padrão OFF): construídas em locais com rio e estrada quando ligadas.
- **Prioridade e mão de obra**: projetos têm prioridade se a mão de obra esperada e as rotas mais curtas cobrirem custo e manutenção. Se o primeiro não tiver trabalhadores previstos, outra opção com equipe vai na frente.

### Contas de Edificações Públicas e Edificações Públicas Manuais

Fórmulas exatas de pontuação de locais (`bp_np_stage_order`):

| Conta (parcela padrão) | Fórmula de alvo |
| --- | --- |
| **Educação** (`5%`; Equilibrado `10%`) | `population × clamp((100 - literacy) / 100, 0.1, 1.0) × effect_size` |
| **Produção de Alimentos** (`5%`) | `population × (1 + clamp((|consumption| - production) / max(|consumption|, 0.001), 0, 1)) × effect_size` |
| **Estoque de Alimentos** (`5%`) | `population × (1.5 if province_food_percentage ≥ 80% else 1.0)` |
| **Saúde** (`5%`) | `population × effect_size × (2.0 if disease_present else 1.0)` |
| **Fé** (`5%`) | `population × non_state_share_weight × effect_size` com pesos `0.875` (`<25%` estatal), `0.625` (`<50%`), `0.375` (`<75%`), `0.17` (`<90%`), `0.05` (`<99%`), `0.01` (`≥99%`). Exige `has_any_convertable_pops` |

- Obras pagas por conta **não** entram em `Edificações públicas: Por mês` (padrão `1`, faixa `0–10`) e continuam mesmo com `Por mês = 0`.
- Pôr um tipo em `Excluído` bloqueia tanto as obras manuais quanto as pagas por conta.
- **Mosteiros** (Ortodoxos / Miafisistas): pagos com Influência Religiosa mantendo `≥ keep_influence`, 1 por vez, contados em `Por mês`.
- **Construir para mão de obra** (`bp_rf_army`, padrão OFF): o modo automático usa base fiscal e custos estimados mesmo com `0` regulares. **Fator de investimento** (`bp_rf_factor`, `0–3×`, padrão `1×` = referência do jogo; `0×` = exército atual). **Efetivo alvo** (`bp_rf_target`, `0–5,000,000`) substitui o cálculo automático. Considerado após **2 meses** de falta; o recrutamento segue manual.
---

## 5. Tesouro, Orçamento Mensal, Contas por Finalidade, Dívidas e Guerra {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Ouro a Manter e Orçamento Mensal

```text
gold_to_keep = max(
  reserve_min [default 50],
  monthly_income × reserve_months [default 1],
  50 + last_month_deficit (if last month was negative)
)

monthly_budget = new_treasury_inflow (excluding windfalls > 2× normal)
               + 0.10 × old_free_cash (above reserve & accounts)
               - base_account_deposits
```

O orçamento mensal não gasto passa para o mês seguinte até **1 custo típico de construção**.

### Contas por Finalidade

Cada finalidade poupa em sua própria conta, sem empréstimo cruzado. Parcelas ociosas permanecem no orçamento comum. Saldos retornam ao tesouro comum ao desligar a etapa ou após **`24 meses`** sem meta. A poupança pausa em déficit, queda contínua do tesouro, falência, dívida alta ou guerra abaixo da reserva (metade se superávit `< 5%`).

| Conta | Crescimento / Equilibrado / Cauteloso (`0–50%`) | Teto | Notas |
| --- | --- | --- | --- |
| **Estradas** | `6%` / `5%` / `3%` | `1.05 ×` próxima estrada | Conta independente |
| **Mercados** | `10%` / `7%` / `5%` | `1.05 ×` próximo mercado | Novos Mercados e Realocação |
| **Urbanização** | `10%` / `7%` / `5%` | `1.05 ×` próxima etapa | Divide **`3 : 1`** (Vila : Cidade) |
| **Controle** | `4%` / `3%` / `2%` | `1.05 ×` próximo oficial | Conta independente |
| **Educação / Comida / Saúde / Fé** | `5%` cada (`0–30%`; Educ. Equil. `10%`) | `1.05 ×` próxima meta | Reduz em aperto; `0` em crise |
| **Corte** *(só com Court Automation)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Só poupa enquanto o mod pedir |

- **Teto combinado (`bp_api_frame_cap`)**: padrão **`60%`** (`30–90%`). Só entram as contas que estão poupando neste mês; acima do teto, todas reduzem por `cap / sum`.
- **Sem prazo-limite**: cada conta independente poupa até `1.05×` da meta.

### Extensão de Investimento de Longo Prazo

Estende os meses de retorno das edificações em `+ext` (e os anos de controle/mercados em `+ext / 12`), até **`+180 meses`** (`+15 anos`):

| Condição | Efeito na extensão |
| --- | --- |
| `year < 1800` E `no loans` E `balance ≥ 0` E `3mo_avg ≥ 0` E `typical_cost ≤ 1 month income` E `treasury > reserve + typical_cost` | **`+12 meses / mês`** (teto `180`) |
| Existe qualquer empréstimo | **Volta a `0`** |
| Exatamente um dos dois saldos (atual / média 3m) está negativo | **Mantém** |
| Ambos os saldos (atual e média 3m) estão negativos | **Cai de `-12` a `-36 meses`** |
| `year ≥ 1800` OU Tesouro insuficiente | **Cai pela metade** |

### Gastar Cedo em Déficit *(padrão `0` = desligado)*

Quando maior que `0`, `balance < 0` e o Tesouro vai zerar nesse número de meses: `gold_to_keep` cai para **1 mês de despesas** e o retorno sobe para **pelo menos `120 meses`**.

### Faixas de Dívida *(com `Construir também com dívidas` desligado)*

| Estado | Comportamento |
| --- | --- |
| `balance > 0` E `debt ≤ 12 × monthly_surplus` | O valor da dívida é somado a `gold_to_keep` (ouro emprestado nunca é gasto). Retorno limitado a **`36 meses`**. Só edificações comuns e O.C.R. começam |
| `debt > 12 × monthly_surplus` OU `(debt > 0 AND balance ≤ 0)` | **Todas as novas obras param**. Métodos de produção seguem trocando |
| **Gestão de crédito ON** | Títulos do Governo **não** contam na trava de dívida; em vez disso, o valor deles é somado a `gold_to_keep` |

### Regras de Guerra

- **Reserva mínima de guerra**: `1.5 × (army + navy + fort + mercenary maintenance) + 6 × monthly_deficit`. Enquanto a manutenção não puder ser lida, nenhuma obra começa.
- **Frente de guerra**: locais seus a até **distância 50** da fronteira inimiga, OU locais sitiados/ocupados e seus vizinhos imediatos. Nenhuma edificação, O.C.R., aprimoramento, urbanização, mercado, edificação de controle ou estrada começa na frente.

---

## 6. Comércio, Tarifas de Exportação, Operações, Finanças e Crédito {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Tarifas de Exportação (ON, mensal)

Ajusta a tarifa de exportação de cada mercadoria para `0` ou para o limite do país (`max_tariff`):

| Finalidade | Teto aplicado quando | Atribuição padrão |
| --- | --- | --- |
| `Construção` | Falta em mercado próprio, OU usada em obra com estoque `< 3` meses de demanda | Materiais de construção |
| `Receita tarifária` | Demanda de exportação ≥ `1` em ao menos um mercado próprio | Demais mercadorias |
| `Receita de tarifas` | Exportada de um mercado próprio | Todas as outras mercadorias |
| `Excluído` | Nunca alterada pelo mod | Escolha manual |

### Pedidos Comerciais (ON, mensal)

- **Pedidos de importação**: material de construção, insuficiente sem importações e estoque `< 1` mês de demanda. Máx. **2 novos pedidos/vez**. Capacidade muda **±1/mês**. Cancelado após **2 execuções seguidas** sem falta ou sem comércio (pausa de **180 dias** após cancelamento sem comércio).
- **Pré-pedido antecipado** (ON por padrão): edificações recém-iniciadas marcam seus materiais por **60 dias**; tratados como em falta quando `stockpile < max(5, 3 × demand)` e `local_supply < 1.1 × demand + 1`.
- **Lucro mín. padrão**: apenas com este mod, `bp_defines.txt` define **`0`** (original `0.25`) para novas ordens comerciais; outro mod pode alterar esse valor.
- **Pedidos de exportação** (padrão OFF): excedente `> max(1, 0.1 × demand)`, estoque `≥ 3` meses, capacidade mercante livre `≥ 1`, máx. **2/mês**. Piso de lucro mínimo `0.25` (2 falhas seguidas → reduz em `1` ou cancela + pausa de `180 dias`). Trava de alimentos: estoque `≥ 50%` e saldo não negativo (cancela `< 25%`). Trava militar em guerra: estoque `≥ 6` meses.

### Comércio dos Mercados (ON, mensal)

Abrange mercados com centro próprio, o mercado da capital e qualquer mercado onde você tem **`≥ 0.1` de Capacidade Comercial** (inclusive os de centro estrangeiro):

- Até **3 importações de falta/mês/mercado** (construção, edificações e população).
- O resto da capacidade faz arbitragem lucrativa; transações com prejuízo são canceladas.
- Pedidos comerciais do jogador não são tocados.
- Não cria nem amplia transações com mercados centrados em países em guerra com você, embargando você ou isolados (exceto mercado da capital).

### Fechamento/Reabertura, Subsídios e Destruição (ON, mensal)

| Etapa | Condição exata | Limite |
| --- | --- | --- |
| **Fechar** | 3 meses seguidos de prejuízo, saída sem falta, não é insumo de 1 passo para falta, sem subsídio ativo, sem efeito local não-mercadoria essencial | Até **3 edificações / mês** |
| **Reabrir** | Fechada `≥ 3` meses E (saída ou produto seguinte entra em falta, OU não produz mercadoria) | Vale também para fechadas pelo jogador |
| **Subsídios** *(exige Fechamento/reabertura ON)* | Prejuízo contínuo, saída (ou 1 passo adiante) em falta e insumos suficientes. Novos subsídios só cabem enquanto total `≤ 25%` do superávit mensal (nenhum em déficit). Termina quando falta acaba, lucro volta com equipe cheia ou há déficit | Revisão global (inclui subsídios do jogador) |
| **Destruir** | Acima do limite atual do local E (3m prejuízo OU `≥ 3m` fechada). **Nunca em guerra** | **1 nível / mês** |

### Finanças no geral (OFF) · Gestão de crédito (ON)

Ative para delegar impostos, cunhagem e manutenção ao mod. Os jogos salvos mantêm suas configurações. Os empréstimos e pagamentos são gerenciados separadamente. Ao desligar a engrenagem, o jogo retoma a automação que o mod desativou. Se preferir, escolha o controle manual. Ao abrir as opções em uma versão anterior, sua escolha pode ter sido salva. Escolha os itens antes de ativar Finanças no geral. Os itens marcados podem mudar assim que o mod assume o controle. Ao desmarcar um item, o último valor permanece.

| Alavanca | Regra exata |
| --- | --- |
| **Taxas fiscais dos estamentos** | As metas iniciais de satisfação são 50% normalmente e 40% na economia. Ajuste por estamento. Com a proteção ativa, o piso inicial de 25% vale mesmo com dívida alta. O passo é 5% do máximo. A meta de austeridade não ultrapassa a normal. Selecione um estamento para definir metas próprias. Os demais seguem as comuns. Na economia, vale a menor das duas. Margem de recuperação 2% Na recuperação, acrescente essa margem ao valor atual até a meta. O mínimo tem prioridade. Meta com dívida alta 0% Comum a todos os estamentos se a dívida superar 10 vezes a base fiscal. O mínimo protegido continua valendo. Alta máxima com dívida elevada 100% |
| **Cunhagem** | `+1%` enquanto inflação da cunhagem `≤ allowed_cap` (padrão **`0%` / mês**, faixa `0–0.5%`). Ao passar: cai imediatamente pelo excesso (`≥ 1%`) e segura **1 ano** |
| **Custo da Corte** | O ajuste mensal visa a 60 de poder do governo. Compensa a variação sem o gasto da corte e cobre 50% da diferença. A alternância entre 55 e 65 continua disponível. Com déficit persistente, a meta padrão cai 5 pontos. O piso padrão é 50, exceto para coesão tribal. Em países com tributação desativada, os gastos da corte não têm efeito. |
| **Manutenção militar** | Paz 50% · Alerta 75% · Guerra 100% · Os itens marcados usam as taxas de paz, alerta ou guerra. A preparação usa as de guerra. Condições de alerta · Rival vizinho, Vizinho hostil, Hostil ou rival a uma zona marítima Ameaças por terra afetam exército e fortes. Pelo mar afetam a marinha. Se desativado, ambas afetam os três. Se um rival ou vizinho hostil causar alerta terrestre, alerte também a marinha se os dois tiverem portos, mesmo em mares diferentes. Se não, valem as taxas do exército, mesmo sob controle manual. Para manter a taxa manual ao entrar em guerra, desmarque a despesa no mod. Com a automação do orçamento do jogo desligada, abra a tela de economia e desative também o aumento automático ao entrar em guerra para cada despesa desejada (Manutenção de Exército, Manutenção de Marinha, Manutenção de Fortes). Na paz, o mínimo naval cobre patrulhas, seus reparos e forças disponíveis no modo direto. O mod precisa gerir a taxa naval. Prevalece a maior taxa. Na preparação e na guerra, a taxa de guerra substitui o mínimo de patrulha, mesmo se for menor. |
| **Gasto Diplomático** | O mod usa a maior taxa exigida pelas metas. Uma meta de 0 desativa essa proteção. Desligue esta engrenagem para definir a taxa manualmente. Uma redução pode diminuir os diplomatas disponíveis na próxima reposição. A meta de 0% envia 0,1%. Avalia cada súdito direto. Abaixo de 50 os pagamentos podem cair. A meta de austeridade não ultrapassa a normal. Lealdade de Súdito 55 / 50 · Reserva de diplomatas 1 · Diplomatas Mensais 0.10 · Ganho mensal em caso de falta 0.20 · Mínimo durante anexação 50% · Corte de até 20 pontos |
| **Outras manutenções** | Cultura 0%, alimentos e manutenção de construções 100%, colônias e exploração 100% (50% na economia). |
| **Gestão de crédito** | Modo automático toma empréstimo quando **AMBOS** último mês E média de 12 meses são negativos E `treasury < 2 × min(|last|, |avg|)` (exceção: 1º déficit se outro igual estourar o limite dos estamentos). Pega empréstimo de estamento se 1 bastar, senão títulos (máx. **`3 / mês`**). Resgata **1 título mais caro acessível/mês** fora de déficit |

Para ajustar “Gasto Diplomático” manualmente, desligue sua engrenagem antes de ativar “Finanças no geral”. Depois ajuste o controle no jogo. “Outras manutenções” controla as outras cinco despesas separadamente.

**Gasto Diplomático** · Limite de caixa × base tributária 1.5 · Economize abaixo deste múltiplo da base tributária. Na guerra, dobre o valor. · Economize também com empréstimos, desastres, estabilidade negativa, poder do governo abaixo de 0,55 ou poucos fundos. O mod ainda verifica a reserva e o déficit. · Limite por lealdade na austeridade 50% · Aumentar por lealdade na escassez · Desativado por padrão. Com dívida elevada, déficit persistente ou caixa abaixo da reserva do mod, ative para aumentar os gastos só pela lealdade. · Quando o valor total permite atingir a meta, mas o limite não, paga até o limite. Se desativado, ignora a meta quando nem 50 for possível. A proteção de pagamentos continua valendo. · Após cair abaixo do limite, exige esse múltiplo extra da base tributária antes de voltar ao normal. Padrão de 1,50 para entrar e 1,75 para sair, o dobro na guerra. Zero usa um só limite. · Meses de reserva na retomada 24 · Após uma restrição, mantém o orçamento reduzido até ser possível cobrir o aumento por estes meses sem ultrapassar os limites de reserva e déficit. Zero desativa a verificação.

Por exemplo, com limite básico de 4 diplomatas e mais 3 com gastos máximos, manter 5 exige 34% (limite de 5,02). Outras metas podem exigir mais. Aumentar o limite não concede diplomatas imediatamente.

---

## 7. Controle, Novos Mercados, Realocação, Locais Prioritários e Direitos Urbanos {#territory}

<FlowChartOps kind="markets" />

### Controle — Oficiais de Justiça (ON, máx. 1/mês)

```text
added_tax_base = min(1 - max_control, max(0, prox_source - prox) × 0.0075 + control_bonus) × potential_tax_base
value          = added_tax_base - upkeep
```

- A manutenção precisa ser **`≤ 50%`** do superávit mensal.
- O retorno precisa caber em `Investimentos em Controle: retorno (anos)` (padrão **`20`**, faixa `5–100`, mais `extension / 12`).
- **Governadores Locais e Navais** são **sempre manuais** (nunca planejados ou construídos pelo mod; os já construídos entram nos cálculos de controle, estradas e mercados).

### Novos Mercados e Realocação de Mercados (ambos OFF por padrão)

Ambos usam uma chave de 3 posições: `Desligado` / `Ver recomendações` / `Automático`.

| Recurso | Candidato e elegibilidade | Custo e retorno | Pausas e segurança |
| --- | --- | --- | --- |
| **Novo Mercado** | Atende regiões com `market_access < 50%`. Avalia até **8 lugares** (Vila/Cidade ou `MA < 25%`, sem tratado de Atração de Mercado). Ganha **`≥ 6` locais** e supera o erro da estimativa | Est. `(250 + 5 × monthly_income) × (1 + inflation) × max(0.10, MA)`. Ao poupar: retorno em **`0.5 × control_payback_years`** (ou prazo inteiro se ouro já estiver lá) | Máx. **1/ano**. Pausa de **5 anos** por local (ignorada se AM cair de `≥25%` para `<25%`). Bloqueado se rebelião `> 50%` e `≥ 10%` pop, ou frente de guerra |
| **Realocação de Mercado** | Avalia mercados próprios 1 por 1 (2–4 meses cada). Move o centro para a melhor Vila/Cidade própria ganhando base fiscal × controle × AM, deixando **`≥ 6` locais** | `800 × (1 + inflation)` poupados na conta de Mercados (`2×` o custo acima da reserva se Base = `0`). Precisa pagar preço + edificações perdidas em `control_payback_years` | Mercado da capital **nunca** muda. Trava de **5 anos** após criar/mover. Pausa global de **1 ano** entre criações/realocações |

Com ambos em `Automático`, quem traz mais receita por preço poupa primeiro (sem limite de 36 meses), e a poupança continua durante o intervalo de 1 ano. Enquanto poupa para um novo mercado, o mod segue avaliando outras áreas. Se uma realocação atender à área, ela tem prioridade.

### Desenvolver Primeiro e Locais a Desenvolver

- Reserva **1 vaga/mês cada** para novas edificações, Oficiais de Justiça e edificações públicas, mais **`× 1.5` na ordem** (travas de retorno continuam iguais).
- Um **Desenvolver primeiro** rural não constrói mais nada ali até virar Vila (exceto no modo `Marcado` ou com dívida).
- Suspenso (marcas mantidas) enquanto uma rebelião com **`> 50%` de progresso** tem **`≥ 10%`** de apoio local.

### Direitos Urbanos (6 grupos independentes)

**Indústria**, **Mercados**, **O.C.R.**, **Comida** e **Educação** oferecem `Automático` / `Ver recomendações` / `Desativado`; **Portos** oferece `Ver recomendações` / `Desativado`. De início só **Indústria** é `Automático`. Concessões automáticas respeitam Influência Política (`≥ 95`), leis, vagas e reserva da capital, nunca revogam direitos e compartilham o limite anual **`1–4`** (padrão **`1`**). Concessões manuais não gastam a cota.

---

## 8. Conselho de Ministros e Presença Marítima {#optional-systems}

<FlowChartOps kind="cabinet" />

### Conselho de Ministros *(padrão OFF, até 20 de 81 ações, máx. 12 assentos delegados)*

Apenas os primeiros **12 assentos** podem ser delegados (13º+ permanecem manuais).

Ordem padrão de 17 ações (`bp_cab_s1`–`bp_cab_s17`, nômades omitem a ação 67):

| # | Ação | Início | Fim | Urgente | Assentos padrão |
| --- | --- | --- | --- | --- | --- |
| 1 | Fortalecer Governo | `< 52` *(tribos `< 36`)* | `56` *(tribos `44`)* | `30` *(tribos `20`)* | — |
| 2 | Estabilizar País | `< 0` | `2` | `-25` | — |
| 3 | Esforço de Recuperação | Prosperidade `≤ -10%` | `0%` | — | `2` |
| 4 | Repressão aos Rebeldes | Progresso `≥ 50%` | `40%` | `≥ 75%` *(sem pausa)* | — |
| 5 | Apaziguar Estamento | Satisfação `< 45%` | `50%` | — | — |
| 6 | Integrar Província | Província conquistada | Integrada | — | `10` |
| 7 | Aumentar Controle na Província | `max - control ≥ 10%` | Atinge máx. | — | `1` *(país)* |
| 8 | Assentar Membros de Tribos | `≥ 1.000` membros de tribos | `< 500` | — | — |
| 9 | Assimilar Grupos Populacionais à Nossa Cultura | Província não núcleo | Núcleo *(ou `95%`)* | — | `1` |
| 10 | Converter Província | Abaixo da meta | `95%` | — | `2` |
| 11 | Reduzir Exaustão de Guerra | `3` guerra / `6` paz | `< 2` | `8` | — |
| 12 | Reduzir Inflação | `≥ 2%` | `1%` | — | — |
| 13 | Atenuar Preocupações | Disponível | — | — | — |
| 14 | Promover Instituições | Província precisa | — | — | — |
| 15 | Incentivar a Urbanização | Vila/província elegível | — | — | — |
| 16 | Esforços Diplomáticos | Disponível | — | — | — |
| 17 | Desenvolver Província | Prioridade / alto valor | — | — | `10` |

- **Distribuição**: dá 1 assento por tarefa ativa de cima para baixo antes do 2º assento. Gatilhos urgentes passam à frente da ordem.
- **Pausa por estagnação**: `Fortalecer Governo`, `Estabilizar País`, `Repressão aos Rebeldes`, `Reduzir Exaustão de Guerra` e `Reduzir Inflação` descansam **1 ano** se não melhorarem após 1 ano (dispensado em Urgente ou rebelião `≥ 75%`).
- **Regra de imposto em Apaziguar Estamento**: enquanto o mod define taxas fiscais, só apazigua estamentos que ficam `< 25%` de satisfação mesmo com imposto mínimo.
- **Incentivar Migração (`by_32`)**: padrão puxa para a Vila mais próxima de `30k` hab. (descansa 5 anos se estagnar ou perder elegibilidade); modo opcional puxa para maior capacidade livre.
- **Preencher assentos vagos (ON)**: escolhe o melhor personagem por habilidade relevante + eficiência do conselho + características. Contrata cortesão com IP `≥ 30` (máx. 1/mês). Opção **Priorizar personagens da Coroa** (OFF).

### Presença Marítima *(padrão OFF, só frotas delegadas)*

<FlowChartOps kind="navy" />

- **Modo de patrulha**: **Patrulha naval** (padrão) envia frotas delegadas ao mar. **Presença direta** (`bp_nv_direct`) mantém as frotas delegadas em portos próprios — todo mês, navios reparados somam presença sem mover ou dividir frotas.
- **Mares a patrulhar**: **Só mares com ganho** (padrão) pesa ganho contra custo. **Todos os mares ao alcance** (`bp_nv_all_seas`) eleva todos os mares não excluídos até a meta (Patrulha naval limita ao limiar de saída, ~`90`; Presença direta usa a meta definida).
- **Meta**: `90` de presença em horizonte de **60 meses**.
- **Mares agitados**: ignora onde o desgaste supera o reparo salvo `Prioridade` (`Só zonas calmas`).
- **Divisão de danificados (Patrulha naval)**: separa se um navio `< 50%` OU média `< 90%` (`0%` desativa). Mares agitados saem no meio do mês.
- **Painéis automáticos**: Patrulha naval e Construção naval abrem Objetivos ou recrutamento por alguns segundos. Atualizações periódicas aguardam em pausa (Mensal / Anual / Desligado); após alterar ajustes, podem iniciar mesmo em pausa ao fechar os painéis laterais. Abrir o recrutamento manualmente suspende pedidos até a próxima configuração automática.
- **Almirantes**: Diplomacia primeiro + velocidade, custo e reparo. Soberano e herdeiro excluídos por padrão. Substituição anual opcional por diferença (sugerido `20`, `10–50`). Suspende **Substituir Almirantes** e treino automático do jogo (restaurados ao desligar).
- **Melhorias e portos**: `Melhorias` (OFF) melhora 1 navio por vez em paz. **`Priorizar portos e marinheiros`** (OFF) inicia até 1 obra portuária/mês; **`Navios a planejar`** (`bp_rf_sea_share`, padrão `100%`; `0%` = só o próximo).
- **Construção naval e limites**: pesos **`Leve 100 / Galera 0 / Pesado 0`** (galera opcional; nunca transportes). Limites de **`50%`** de reposição mensal, **`50%`** reserva de marinheiros e **`100%`** manutenção naval mínima. Guerra ou `Preparação para guerra` pausam tudo. O mod só ajusta a manutenção militar com Finanças no geral e Manutenção militar ativos.

---

## Constantes e Pesos Ativos do Código {#live-constants}

Extraído diretamente do código ativo do MOD.

| Parâmetro | Valor | Fonte |
| --- | --- | --- |
| `bp_api_version` — API | **`6`** | `bp_api_values.txt:4` |
| `bp_api_road_share` — Urbanização | **`6%`** | `bp_share_effects.txt:17` |
| `bp_api_market_share` — Mercado | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_urban_share` — Urbanização | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_control_share` — Controle | **`4%`** | `bp_share_effects.txt:17` |
| `bp_urb_min_pop` — Urbanização (mín.) | **`5`** | `bp_cycle_effects.txt:540` |
| `bp_urb_w_river` — Urbanização (rio) | **`0.5`** | `bp_cycle_effects.txt:543` |
| `bp_urb_w_harbor` — Urbanização (porto) | **`1`** | `bp_cycle_effects.txt:544` |
| `bp_urb_w_rgo` — O.C.R. | **`1`** | `bp_cycle_effects.txt:542` |
| `bp_urb_min_control` — Controle (mín.) | **`0%`** | `bp_cycle_effects.txt:541` |
| `bp_urb_town_part` — Urbanização (Vila → Cidade) | **`75%`** | `bp_urban_values.txt:4` |
| `bp_urb_city_access` — Acesso ao Mercado | **`65%`** | `bp_urban_values.txt:60` |
| `bp_urb_rest_months` — Urbanização | **`36`** | `bp_urban_values.txt:126` |
| `bp_api_road_max` — Proximidade (máx. estrada) | **`5`** | `bp_cycle_effects.txt:574` |
| `bp_road_access_max` — Acesso ao Mercado (máx. estrada) | **`75%`** | `bp_cycle_effects.txt:526` |
| `bp_road_gain_min` — Proximidade (ganho mín. estrada) | **`1`** | `bp_cycle_effects.txt:534` |
| `bp_road_budget_min` — Tesouro (mín. estrada sem conta) | **`100`** | `bp_cycle_effects.txt:537` |
| `div_scale_coeff` — Edificações (coef. saturação) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Edificações (escala mín. saturação) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Edificações (piso de saturação) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Controle / Proximidade | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Tesouro (margem da meta da conta) | **`5%`** | `bp_cycle_effects.txt:356` |
| `bp_bs_far_months` — Tesouro (horizonte distante, meses) | **`36`** | `bp_cycle_effects.txt:353` |
| `bp_phase_thin` — Tesouro (superávit estreito) | **`5%`** | `bp_cycle_effects.txt:385` |
| `bp_phase_long_startup` — Tesouro (fator conta estreita) | **`50%`** | `bp_cycle_effects.txt:388` |
| `bp_fn_reads` — Edificações (leituras não reg./mês) | **`24`** | `bp_cycle_effects.txt:516` |
| `bp_fn_work` — Edificações (pares não reg./mês) | **`600`** | `bp_cycle_effects.txt:517` |
| `bp_fn_max` — Edificações (inícios não reg./mês) | **`1`** | `bp_cycle_effects.txt:518` |
| `bp_fn_every` — Edificações (ciclo não reg., meses) | **`6`** | `bp_cycle_effects.txt:519` |
| `order_min_profit` — Transação Comercial (lucro mín. ordem) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Transação Comercial (piso lucro exportação) | **`0.25`** | `bp_cycle_effects.txt:345` |
| `bp_api_order_xfood` — Transação Comercial (estoque export. comida) | **`50%`** | `bp_cycle_effects.txt:347` |
| `bp_api_order_xwar` — Transação Comercial (estoque guerra export., meses) | **`6`** | `bp_cycle_effects.txt:348` |
| `bp_pm_short_min` — Método de Produção (escassez mín.) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Mercado (estoque isento, meses) | **`12`** | `bp_cycle_effects.txt:76` |
