# Presença Marítima

<div class="ea-glance"><span class="ea-badge is-off">OFF por padrão</span><span class="ea-badge is-manual">Só frotas delegadas</span><span class="ea-badge is-cadence">Planejamento mensal</span><span class="ea-badge is-off">Patrulha e Navios: OFF</span></div>

::: warning Aviso sobre Automação de Painéis
A criação de patrulhas e a construção naval abrem e fecham brevemente os painéis de Objetivos ou de recrutamento por alguns segundos. Deixe as patrulhas e a construção naval **DESLIGADAS** se isso interromper a sua partida.
:::

<FlowChartOps kind="navy" />

### Em Resumo: Padrões e Limites de Presença Marítima

| Configuração / Regra | Padrão | Notas |
| --- | --- | --- |
| **Meta de presença / horizonte** | `90` / `60 m` | Horizonte fixo; ordena por base fiscal → comércio |
| **Separar por dano** | Navio `< 50%` / Média `< 90%` | `0%` desliga; calmo = total, bravo = meio do mês |
| **Trocar almirantes (dif.)** | `0` (nunca trocar) | Faixa `10–50` (sugerido `20`); gov. e herdeiro fora |
| **Peso dos navios** | Leve `100` / Galé `0` / Pesado `0` | Opção de galés reserva; nunca transportes |
| **Limites de marinheiros** | `50%` rep. mensal / `50%` res. | Vale só para frotas delegadas |
| **Manut. marinha mín. (patr.)** | `100%` | Só em paz com patrulha ativa e mod na manut. |
| **Guerra / Prep. para guerra** | Suspende tudo | Retira frotas das patrulhas do mod; pausa tudo |

<ZoomShot src="/screenshots/navy_braz_por.jpg" alt="Página de presença marítima" caption="Página de presença marítima" />

::: tip Referência Técnica
Condições exatas, fórmulas, limites e casos especiais: [Metas de Presença Marítima, Desgaste e Limites](/pt-BR/reference/conditions-and-formulas#optional-systems) · [Diagnóstico e Soluções](/pt-BR/reference/troubleshooting) · [Compatibilidade e API (v5)](/pt-BR/reference/api-and-compatibility)
:::

## 16. Presença Marítima (desligada por padrão)

A página “Presença Marítima”; “Revisão mensal” a liga. Uma proposta sozinha não dá ordens nem custa nada.

- <strong>Onde</strong>: todo mês, as províncias marítimas alcançáveis dos seus portos são ordenadas pela Base Fiscal que um controle melhor traria e depois pelo comércio dos seus próprios mercados (os de outros países só se você escolher). Cada linha mostra o menor valor, os navios necessários para elevar e para manter a meta (90) e uma proposta. Em mar aberto os navios se desgastam, e os que estão em reparo no porto precisam ser substituídos, por isso são necessários mais navios. Novos navios só são construídos para mares cuja renda esperada supera o custo e a manutenção, e para os marcados com “Priorizar”; “Frota atual” indica os mares que usam só os navios que você já tem. “Priorizar” e “Excluído” são escolhas suas. Para uma província onde os navios se desgastam mais rápido do que os portos os reparam (“Mar muito bravo”), não se constroem navios, a menos que você a marque com “Priorizar”; onde restam zonas calmas, só essas são mantidas (“Só zonas calmas”). Quando há um porto melhor, ela volta ao plano. Se outro mod muda as regras da Presença Marítima ou do desgaste dos navios, o mod calcula com os valores alterados.
- <strong>Quais frotas</strong>: só as que você põe em “Delegar”. Frotas que você forma continuam suas até que as delegue; as que têm transportes não podem passar a ser delegadas. Se você mover uma frota delegada, tirá-la da patrulha, der outra missão, dividi-la ou fundi-la, o mod a devolve ao trabalho pelas suas regras, no mais tardar no mês seguinte. As frotas separadas e aquela com que ela se fundiu também são do mod. Para usar uma frota você mesmo, desligue “Delegar”. “Separar leves” passa os navios leves de uma frota delegada num porto seu para uma nova frota gerida pelo mod. A delegação vale só neste save e termina quando você desliga “Revisão mensal” (ela continua se você desligar o mod). O mod nunca põe frotas em reserva nem as tira dela.
- <strong>Patrulhas</strong>: com “Patrulhas” (desligado) ligado, as frotas delegadas sem ordens patrulham em paz os mares propostos. Se um mar não tem patrulha, o mod cria uma. Quando um mar atinge a meta, os navios que sobram vão para o próximo; uma frota sozinha é dividida ao meio. Uma frota num mar que só rende pelo comércio, ou não o bastante para os seus navios, sai antes da meta quando um mar mais alto no plano precisa de navios. Uma frota danificada que fica no mar sem patrulha vai ao porto para reparos. Uma frota reparada no porto parte para mares calmos quando está inteira; para mares bravos, parte no meio do mês, quando já está em condição de estar no mar no começo do mês seguinte (a Presença Marítima é decidida pelas frotas que estão no mar nesse momento). Ao desligar, só saem as frotas enviadas pelo mod.
- <strong>Navios danificados</strong>: quando uma frota delegada tem um navio abaixo de “Separar navios em condição abaixo de” (50%), ou sua média fica abaixo de 90%, só os navios danificados vão para uma frota à parte. Ela é reparada no porto e depois volta à patrulha do mesmo mar; os navios em bom estado ficam no mar. Com 0%, nada é separado.
- <strong>Painéis que se abrem sozinhos</strong>: para criar patrulhas e preparar as encomendas de navios, o mod abre “Objetivos” ou o painel de recrutamento por alguns segundos, muda brevemente o modo de mapa e fecha o painel. Ele não move o mouse nem usa o teclado. Isso só acontece quando necessário: quando o jogo é retomado após carregar, depois de ligar a opção e fechar todos os painéis, e na atualização periódica (uma vez por ano, ou todo mês). Com o jogo correndo, um painel aberto pode se fechar, e as unidades selecionadas deixam de estar selecionadas. Com o jogo pausado, o mod espera. Se você mesmo abrir o painel de recrutamento, as encomendas do mod param até ele voltar a abrir o painel sozinho. Se isso incomodar, não ligue as patrulhas nem a construção de navios. Se outro mod altera a tela “Objetivos”, só um dos dois tem efeito; crie então as patrulhas à mão, e as frotas delegadas entram nelas. Se o painel foi fechado antes de terminar ou uma frota precisa de um novo destino, ele pode abrir de novo no mês seguinte, qualquer que seja o intervalo.
- <strong>Almirantes</strong>: “Almirantes” (desligado) preenche na paz os comandos vagos: primeiro a habilidade diplomática, depois habilidades e características que ajudam na velocidade, na manutenção e nos reparos no mar. O governante e o herdeiro ficam de fora, a menos que você os ponha em “Permitir” ou “Priorizar”. Uma frota em reparo só recebe almirante depois de pronta. Com um valor em “Trocar almirantes com diferença de” (Nunca), uma vez por ano um almirante é trocado se o melhor candidato o superar por pelo menos essa diferença (não importa quem o escolheu); 20 é um bom começo.
- <strong>Melhorias e portos</strong>: “Melhoria de navios” (desligado) melhora na paz um navio por vez num porto seu. Se nenhuma frota sem ordens tem um navio a melhorar, as frotas em patrulha são chamadas ao porto, uma por vez, e depois voltam à patrulha. “Priorizar portos e marinheiros” (desligado) inicia no máximo uma edificação portuária por mês; se faltam marinheiros às patrulhas, as que os aumentam vêm primeiro.
- <strong>Navios novos</strong>: com “Construção naval” (desligado) ligado, em paz são encomendados os navios que faltam às patrulhas, nas vagas livres dos estaleiros, dentro da reserva e dos limites de marinheiros. Eles entram na frota delegada em patrulha que mais precisa. Enquanto está ligado, a Construção de Marinha do jogo fica desligada, e volta ao desligar; a página mostra o estado dela. Recrute você mesmo navios de guerra e de transporte. “Navios sugeridos para patrulhas” dá peso às classes: Navio Leve 100, Galé 0, Navio Pesado 0; “Permitir galés quando não for possível construir navios leves” (desligado). Transportes nunca são encomendados.
- <strong>Limites</strong>: “Limite mensal de marinheiros” (50% da reposição mensal, contando só as frotas delegadas), “Proporção de marinheiros na reserva” (50% após construir ou melhorar), “Manutenção de Marinha mínima em patrulha” (100%; só em paz, enquanto uma frota delegada patrulha e o mod define a manutenção militar).
- <strong>Guerra</strong>: em guerra, ou enquanto “Preparação para a guerra” está ligada, as frotas que o mod adicionou deixam essas patrulhas, e nenhum navio é encomendado ou melhorado nem almirantes são nomeados.
