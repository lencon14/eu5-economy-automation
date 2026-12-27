# Automatização da Economia: especificação

<div class="ea-glance"><span class="ea-badge is-on">Métodos de Produção: ON</span><span class="ea-badge is-cadence">Revisão semanal de métodos</span><span class="ea-badge is-cadence">Análise diária (dias 1–20)</span><span class="ea-badge is-cadence">Revisão completa mensal</span></div>

<FlowChart kind="loop" />

### Em Resumo: Frequência e Métodos de Produção

| Sistema / Regra | Frequência / Limite | Notas |
| --- | --- | --- |
| **Revisão completa mensal** | Dia 1 de todo mês | Executa todos os módulos ligados; desliga automações equivalentes do jogo |
| **Análise diária extra** | Dias 1–20 (`bp_api_cadence_mode = 1`) | Só edificações comuns lucrativas; exige `tesouro > reserva + custo típico` |
| **Revisão de Métodos de Produção** | A cada 7 dias + ao ligar | Espaço por espaço; continua rodando com dívida e em guerra |
| **Limiar de troca de método** | `> max(0.02, 10% × max(|melhor|, |atual|))` | Inclui edificações com lucro `0` e métodos travados pelo jogo |
| **Trava de falta de insumo** | Falta `> 5%` E estoque `< 12 m` | Edificações paradas podem ignorar para insumos não esgotados |
| **Ritmo das 6 tabelas** | Falta em alguma das últimas 6 tabelas mensais | Máx. 1 troca no 1º intervalo; depois limitada à oferta excedente |

<FlowChart kind="pm" />

::: tip Referência Técnica
Condições exatas, fórmulas, limites e casos especiais: [Frequência e Métodos de Produção](/pt-BR/reference/conditions-and-formulas#cadence) · [Diagnóstico e Soluções](/pt-BR/reference/troubleshooting) · [Compatibilidade e API (v5)](/pt-BR/reference/api-and-compatibility)
:::

O que o mod examina e quando, como decide e o que faz; o que significa cada item da janela de configurações, e o que muda ao alterá-lo.

## 1. Quando age e o que faz

- Age só com “Construir e melhorar automaticamente” ligado na janela de configurações: uma análise completa por mês e, por padrão, análises das edificações entre os meses (próximo item). Senão, o mod não inicia nada; só termina de devolver o que tomou (seção 12).
- “Análise de obras” acrescenta análises entre os meses; o padrão é Diária (Mensal: nenhuma; Ao concluir: depois que uma obra termina; Diária: sempre que a leitura anterior acabou). Essas análises extras só reconsideram edificações comuns lucrativas, até o dia 20, dentro do mesmo orçamento do mês e dos mesmos limites. Só quando o Tesouro está acima da reserva mais um custo típico de construção e o que resta do orçamento do mês é pelo menos um custo típico de construção. O.C.R. e projetos de longo prazo continuam mensais; os métodos de produção são revistos toda semana (seção 2). Vale a partir do mês seguinte.
- Em cada análise mensal, desliga as automações “Edificações” e “Expansão Automática de Edificações” do jogo. Com “Expansão de O.C.R.” ligada, desliga também “O.C.R.” e “Expansão Automática de O.C.R.”; com os métodos de produção do próprio mod ligados, “Métodos de Produção”; e, com as etapas das seções 9, 15 e 16 ligadas, respectivamente “Fechar e Abrir Edificações”, “Subsidiar Edificações”, “Saldo” (e a cunhagem automatizada e a taxa fiscal automática por estamento), “Gestão de Crédito”, “Tarifas”, “Conselho de Ministros” (e, com “Preencher assentos vagos” ligado, também “Membros do Conselho de Ministros”) e “Construção de Marinha”. Religadas, ele as desliga de novo no mês seguinte. Mudar uma configuração faz isso na hora: o que o mod passa a executar é desligado, e o que ele deixa de executar é religado, só se o próprio mod o tinha desligado. Enquanto “O que se constrói” está em “Marcado”, ele desliga “Expansão Automática de O.C.R.” e “O.C.R.” seja qual for a configuração de “Expansão de O.C.R.”.
- Executa as etapas ligadas: métodos de produção, ampliação e novas edificações, investimento em controle, novos mercados, realocação de mercados e as etapas extras ligadas (1ª edificação própria num mercado, O.C.R., edificações de melhoria de O.C.R., estradas, aprimoramentos, edificações públicas, mosteiros, urbanização, canais e desembarcadouros, tarifas, pedidos comerciais, comércio dos seus mercados, fechamento e reabertura, subsídios, destruição, finanças, crédito, conselho, Presença Marítima, Direitos Urbanos).
- Toda construção usa a construção do próprio jogo; preço, tempo e materiais de construção seguem as regras do jogo.
- Com empréstimos e durante a guerra, os inícios de obras são restringidos pelas regras da seção 7. A troca de métodos continua.

## 2. Métodos de produção

- Para cada edificação sua ativa, a função do jogo lê o lucro de cada método disponível.
- Toda semana, se o método mais lucrativo rende mais que o atual por mais de 10% do maior dos dois lucros (no mínimo 0,02), a edificação muda para ele. Não há limite mensal por tipo ou mercado. Uma edificação cujo método atual não rende nada também é verificada, para que um método lucrativo possa salvá-la.
- Edificações com dois ou mais espaços de método são verificadas espaço por espaço; uma mudança altera só aquele espaço. Edificações com o método travado no jogo também mudam; exclua um tipo com “Métodos” em “Por tipo”, e um local com “Locais excluídos”. Suas edificações em terras de outro país também mudam; só podem ser excluídas por tipo.
- Espera por insumos: um método que usa um insumo em falta no mercado (falta acima de 5% e estoque do mercado abaixo de 12 meses) que o método atual não usa é descartado, e o melhor dos outros é adotado. Só uma edificação parada por falta de um insumo, e sem um método melhor, pode também mudar para um cujo insumo está em falta, mas não esgotado. Enquanto ainda não existe a tabela de faltas desse mercado (logo após carregar), as trocas esperam. A tabela é feita uma vez por mês.
- Ritmo das trocas: edificações que mudariam para um insumo em falta em alguma das últimas 6 tabelas mudam, por mercado e mercadoria, primeiro 1 entre uma tabela e a seguinte, e depois só quantas a oferta excedente puder suprir. Assim, muitas edificações não passam de uma vez ao mesmo insumo, criando uma nova falta.

## 14. O que ele não faz

::: info
- Destruir edificações, exceto enquanto “Destruição de níveis excedentes” está ligado (seção 9).
- Mudar as áreas das patrulhas que você criou ou comandar frotas que você não delegou (seção 16).
- Transações comerciais em mercados onde você não tem capacidade comercial (seção 9; os pedidos comerciais só importam materiais de construção, e exportam se você assim escolher).
- Acalmar rebeliões (satisfação, integração, conversão), além das tarefas do conselho que você escolher (seção 15).
:::
