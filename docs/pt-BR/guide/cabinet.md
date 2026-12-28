---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "Sistemas opcionais"
chapterCode: "07"
chapterLead: "Até 20 ações ordenadas para assentos delegados e preenchimento de cargos vagos."
glanceKey: "cabinet"
---

# Conselho de Ministros

<FlowChartOps kind="cabinet" />

### Em Resumo: Ordem Padrão de 17 Ações do Conselho

| # | Ação | Início | Fim | Urgente / Limite |
| --- | --- | --- | --- | --- |
| 1 | Fortalecer Governo | `< 52` *(tribos `< 36`)* | `56` *(tribos `44`)* | Urg. `30` *(tribos `20`)* |
| 2 | Estabilizar País | `< 0` | `2` | Urg. `-25` |
| 3 | Esforço de Recuperação | Prosperidade `≤ -10%` | `0%` | Máx. `2` assentos |
| 4 | Repressão aos Rebeldes | Progresso `≥ 50%` | `40%` | Sem pausa `≥ 75%` |
| 5 | Apaziguar Estamento | Satisfação `< 45%` | `50%` | `< 25%` imp. mín. se mod taxa |
| 6 | Integrar Província | Conquistada | Integrada | Máx. `10` assentos |
| 7 | Aumentar Controle na Província | `máx − ctrl ≥ 10%` | Máx. atingido | Máx. `1` *(país)* |
| 8 | Assentar Membros de Tribos | `≥ 1.000` | `< 500` | Omitida para nômades |
| 9 | Assimilar Cultura | Não núcleo | Núcleo / `95%` | Máx. `1` assento |
| 10 | Converter Província | Abaixo da meta | `95%` | Máx. `2` assentos |
| 11 | Reduzir Exaustão de Guerra | `3` guerra / `6` paz | `< 2` | Urg. `8` |
| 12 | Reduzir Inflação | `≥ 2%` | `1%` | Pausa 1a sem avanço |
| 13–17 | Preocup. / Instit. / Urb. / Dipl. / Desenv. | Disponível | — | Desenv. máx. `10` |

<ZoomShot src="/screenshots/cabinet_braz_por.jpg" alt="Conselho de Ministros" caption="Conselho de Ministros" />

::: tip Referência Técnica
Condições exatas, fórmulas, limites e casos especiais: [Tabela Padrão de 17 Ações do Conselho e Pausas](/pt-BR/reference/conditions-and-formulas#optional-systems) · [Diagnóstico e Soluções](/pt-BR/reference/troubleshooting) · [Compatibilidade e API (v6)](/pt-BR/reference/api-and-compatibility)
:::

## 15. Conselho de Ministros (desligado por padrão)

Com “Trabalho do conselho” (desligado) ligado na página “Conselho de Ministros”, o mod dá trabalho ao conselho. Enquanto está desligado, “Quem decide quando o mod não decide” oferece “Jogo” (a automação “Conselho de Ministros”) ou “À mão”.

- Com o mod, esta página define os assentos e as prioridades. Para cada assento você escolhe “Mod” (segue as prioridades), “Só esta tarefa” (uma tarefa à sua escolha) ou “Excluído” (não é tocado). Se você mudar a tarefa de um assento em “Mod”, o mod decide de novo pelas prioridades no começo do mês seguinte. Uma tarefa fora das prioridades é encerrada, mesmo com duração fixa; para mantê-la, ponha o assento em “Excluído”. Nenhum membro é substituído. Só os 12 primeiros assentos podem ser delegados. Os demais são manuais.
- Prioridades: até 20 das 81 ações do conselho do jogo, na sua ordem. Uma vez por mês as tarefas são preenchidas de cima para baixo; a que não é necessária agora deixa o assento para a seguinte. Ações que seu país ainda não pode usar podem ser escolhidas com antecedência. Em muitas delas você pode mudar o início e o fim, o número de assentos e “Lugares” (quais vêm primeiro), além de escolher a cultura de assimilação e a religião a difundir. Incentivar Migração leva gente para a Vila mais próxima dos 30 mil habitantes que uma Cidade exige, uma Vila após a outra (“Vilas perto de virar Cidade”; uma Vila que já chegou lá, que quase não cresceu em um ano ou que não pode mais virar Cidade descansa 5 anos), ou para onde há mais espaço em capacidade populacional e controle (“Primeiro onde há mais espaço”).
- Ordem recomendada, com início e fim. Tarefas curtas, mas que não se resolvem sem um assento: Fortalecer Governo (Potência Governamental abaixo de 52, até 56; tribos 36 e 44); Estabilizar País (Estabilidade abaixo de 0, até 2); Esforço de Recuperação (um local com −10% de Prosperidade ou menos, até 0); Repressão aos Rebeldes (rebeldes em 50%, até 40%); Apaziguar Estamento (satisfação abaixo de 45%, até 50%). Tarefas longas que não avançam sem um assento: Integrar Província (províncias conquistadas); Aumentar Controle na Província; Assentar Membros de Tribos (a partir de 1.000 membros de tribos em uma província, até menos de 500); Assimilar Grupos Populacionais à Nossa Cultura; Converter Província. O que vem sozinho com o tempo: Reduzir Exaustão de Guerra (a partir de 3 em guerra ou 6 em paz, até ficar abaixo de 2); Reduzir Inflação (a partir de 2%, até 1%); Atenuar Preocupações; Promover Instituições. Por último: Incentivar a Urbanização; Esforços Diplomáticos; Desenvolver Província (primeiro seus locais a desenvolver, depois as melhores províncias).
- Divisão dos assentos: cada tarefa com algo a fazer recebe um assento, na ordem, antes que outra receba o segundo (“Primeiro um assento por tarefa”, ligado). No primeiro dia de cada mês todas as tarefas são revistas. Quando uma mais alta tem algo a fazer, ela usa primeiro um membro livre, depois um segundo assento e depois o assento da tarefa mais baixa. O que foi alcançado fica, mas uma conversão não recomeça acima de 95%. No valor “Urgente em” (Potência Governamental 30, tribos 20; Exaustão de Guerra 8; Estabilidade −25), a tarefa ocupa um assento antes da ordem.
- Fortalecer Governo, Estabilizar País, Repressão aos Rebeldes, Reduzir Exaustão de Guerra e Reduzir Inflação descansam um ano quando um ano com assento não melhorou nada. Não descansam no valor urgente nem enquanto os rebeldes estão em 75% ou mais.
- Aumentar Controle na Província: o assento vai para uma província cujo Controle está pelo menos 10 pontos (“Margem para subir”) abaixo do seu próprio máximo e que não chegaria lá sozinha em um ano. No máximo, o assento é devolvido; “Manter o assento” o deixa lá.
- Apaziguar Estamento: enquanto o mod define as taxas fiscais, só recebe um assento o estamento que nem o imposto mínimo leva a 25% de satisfação. “Só esta tarefa” não segue esta regra.
- “Até onde”: a assimilação continua até o local virar núcleo ou até uma parcela à sua escolha, a conversão até uma parcela (95%). Ambas podem ser ajustadas de 50% a 100%.
- A tarefa vai para o membro com o melhor nível na habilidade que ela usa; a Eficiência do Conselho pessoal também conta.
- A assimilação e a conversão deixam de fora províncias com um local excluído e param se você excluir um depois. Outros trabalhos param quando os locais que você deixa ao mod nessa província ou área não precisam mais deles (um trabalho de prazo fixo vai até o fim). Uma província cuja parcela quase não muda em um ano descansa 5 anos. Ninguém é enviado para fora de uma província com um local a desenvolver ou excluído.
- “Preencher assentos vagos” (ligado): um assento sem membro recebe o melhor personagem disponível (as características também contam; generais e almirantes mantêm seus postos). Se ninguém puder servir, um cortesão é contratado, no máximo um por mês, enquanto você tiver 30 de Influência Política ou mais. “Priorizar personagens da Coroa” (desligado) compara primeiro os personagens elegíveis da Coroa.
- Saves anteriores: uma ordem do conselho que você nunca mudou passa a ser a nova recomendada; uma que você mudou é mantida, com mais 10 lugares.
