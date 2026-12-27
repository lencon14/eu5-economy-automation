# Controle, Mercados, Locais e Direitos

<div class="ea-glance"><span class="ea-badge is-on">Oficiais de Justiça: ON</span><span class="ea-badge is-manual">Governadores: Só manual</span><span class="ea-badge is-off">Mercados: OFF</span><span class="ea-badge is-on">Direitos Urbanos: ON</span><span class="ea-badge is-off">Direitos de mercado: OFF</span></div>

<FlowChartOps kind="markets" />

### Em Resumo: Controle, Mercados, Locais Prioritários e Direitos Urbanos

| Recurso | Padrão | Condições Principais | Limite / Pausa |
| --- | --- | --- | --- |
| **Oficiais de Justiça (Controle)** | ON | `ΔBaseFiscal − Manut.`, manut. `≤ 50%` superávit, retorno `≤ 20a` | Máx. `1/mês` |
| **Governadores Locais / Navais** | **Manual** | Nunca construídos pelo mod; existentes entram nos cálculos | O jogador decide |
| **Novos Mercados** | OFF (3 opções) | `AM < 50%`, 8 lugares, `≥ 6` locais, `0.5×` retorno ao poupar | `1/ano`, `5a` local, reb. |
| **Realocação de Mercados** | OFF (3 opções) | `800 × (1 + infl)`, nunca capital, `≥ 6` locais ficam | Trava `5a`, global `1a` |
| **Desenv. primeiro / a desenv.** | Nenhum | `× 1.5` na ordem; rural prioritário espera virar Vila | `1` vaga/mês cada |
| **Direitos Urbanos** | ON (Merc. OFF) | Direitos de indústria, `IP ≥ 95`, mantém reserva da capital | Máx. `1/ano` |

::: tip Referência Técnica
Condições exatas, fórmulas, limites e casos especiais: [Controle, Mercados, Realocação e Direitos Urbanos](/pt-BR/reference/conditions-and-formulas#territory) · [Diagnóstico e Soluções](/pt-BR/reference/troubleshooting) · [Compatibilidade e API (v5)](/pt-BR/reference/api-and-compatibility)
:::

## 5. Investimento em controle

- Constrói Oficiais de Justiça (elevam o controle máximo de um assentamento rural), a não ser que estejam em “Excluído” em “Por tipo”. O mod nunca constrói Governadores Locais nem Navais, nem num save em que uma versão anterior estava configurada para construí-los: onde ficam é uma decisão sobre todo o país, então você decide e os constrói. Os que você construiu contam nos cálculos de controle, estradas e mercados.
- Valor = base fiscal acrescida pelo controle maior − manutenção. A parte que não chega ao país conta pelo “Valor do Lucro fora do Tesouro” na ordem; o retorno é verificado com o valor inteiro. A manutenção também deve caber na metade do superávit mensal. No máximo um por mês.
- O dinheiro é visto por último: entre as edificações às quais só falta dinheiro, a de maior valor por preço vira a meta da conta de controle (seção 7), que poupa para ela. Havendo conta, só o dinheiro dela é usado; sem conta (“Base” de “Parcelas além do lucro” em 0), até metade do Tesouro acima da reserva.
- Só onde o preço volta dentro de “Investimentos em Controle: retorno (anos)”. O prazo configurado é o básico; a extensão automática está na seção 7.

## 6. Novos mercados e realocação (desligados por padrão)

- Candidatos: suas vilas e cidades e locais com acesso ao mercado abaixo de 25%. Ficam de fora os lugares com tratado de Atração de Mercado com o dono do mercado atual (como na ação do jogo).
- Um mercado novo é para os seus locais que nenhum mercado atende bem (acesso ao mercado abaixo de 50%). Essas áreas são examinadas uma após a outra, alguns meses cada: até oito lugares possíveis, com o acesso ao mercado a partir de cada um calculado passo a passo, como numa realocação. Valor de um lugar = o que esses locais ganham em base fiscal × controle × acesso ao mercado, menos tudo o que os seus locais perdem; o ganho dos que já são bem atendidos não conta, e a escolha em “Desenvolver primeiro” não entra na conta. O ganho deve superar o possível erro da estimativa, e pelo menos seis locais devem entrar no mercado.
- Custo estimado: (250 + 5 × renda nacional mensal) × (1 + inflação) × acesso ao mercado (mínimo 10%). Paga-se o preço real do jogo.
- Construído no melhor lugar da área, quando a renda a mais recupera o preço na metade de “Investimentos em Controle: retorno (anos)” (no prazo inteiro, se o ouro já estiver lá). No máximo um por ano, um por vez. O dinheiro sai da conta de mercados (seção 7). Enquanto se poupa para um, as outras áreas esperam. Abaixo da explicação de “Novos mercados” você vê para cada área onde virá um mercado, ou por que ainda não.
- Após pagar o início de um mercado num local, o mesmo país normalmente espera 5 anos antes de tentar de novo ali. Se o acesso cair de pelo menos 25% para menos de 25%, o local pode ser reconsiderado; outro país não é afetado.
- Não onde apoiadores de uma rebelião com mais de 50% de progresso são 10% ou mais da população, nem numa frente de guerra: com pouco controle, um mercado aumenta o imposto que o país não consegue cobrar, e isso acelera a rebelião.
- <strong>Realocação de mercados</strong> (desligado; chave própria): muda o centro de um mercado para a vila (ou maior) desse mercado de onde o acesso ao mercado mais rende para o seu país: a soma de base fiscal × controle × acesso ao mercado de todos os seus locais, com os que o mercado ganharia dos vizinhos ou perderia para eles. O mod examina seus mercados um após o outro, de dois a quatro meses cada, e calcula o acesso ao mercado passo a passo (terreno, estradas, rios, costas, portos). A mudança acontece quando o ganho supera o que a estimativa pode errar, a renda a mais recupera o preço e as edificações de mercado perdidas no prazo de “Investimentos em Controle: retorno (anos)”, pelo menos seis locais ficam no mercado e a conta de mercados tem o preço do jogo (com “Base” em 0 não há conta: o ouro acima da reserva precisa ser pelo menos o dobro do preço). O mercado da capital nunca muda; um recém-criado ou realocado fica cinco anos, e o lugar que um mercado deixou não recebe outro novo por cinco anos. Nenhuma das duas pontas pode estar na frente de guerra nem num local excluído; por um ano depois de criar ou realocar um mercado, nenhuma das duas coisas é feita. “Por mercado” diz de cada mercado por que fica ou para onde vai; um excluído ali com “Realocar” não é movido (isso fica nos espaços personalizados, mas não é gravado fora do save). O preço conta como gasto deste mês. A conta de mercados poupa enquanto uma das duas chaves estiver ligada. Com as duas ligadas, o próximo mercado novo vem primeiro: o preço de uma mudança é poupado nos meses em que não se poupa para um mercado novo. Um mercado novo cujo preço a conta não alcançaria em 36 meses, ou que espera ouro quando não há conta, não segura a mudança. Depois de um mercado novo, é a vez de uma realocação já encontrada; e onde uma realocação vai atender uma área, ela vem antes de um mercado novo.
- Cada uma das duas fica em “Desligado” (no início), “Ver recomendações” ou “Automático” (o que esta seção chama de ligado). Com “Ver recomendações”, o mod faz o mesmo cálculo e mostra o lugar, a renda a mais, o preço e os anos até recuperá-lo; não poupa nem paga nada, e uma simples recomendação não faz mais nada esperar. Depois que você mesmo o fizer, ele calcula de novo com o novo mapa.

## 10. Local prioritário e locais a desenvolver

### Local prioritário

*(“Desenvolver primeiro” na página “Locais”)*

“Escolher no mapa” seleciona um dos seus locais. Ele então vem primeiro na elevação a vila e cidade e em novas edificações, e é elevado e recebe desembarcadouros e canais mesmo com “Elevação a vila e cidade” ou “Canais e desembarcadouros” desligado (pontes, só com elas ligadas; seção 8). Um assentamento rural não constrói mais nada até virar vila (enquanto o jogo permitir a elevação e a conta de urbanização puder pagá-lo, e não com dívidas), e virar vila vem antes dos Oficiais de Justiça. “Remover” desfaz a escolha. A capital nunca é transferida.

### Locais a desenvolver

*(“Locais a desenvolver”)*

“Escolher no mapa” seleciona quantos locais seus quiser; escolher um de novo o tira, e “Limpar tudo” esvazia a lista. Com “Desenvolver por condições”, seus locais que atendem a todas as condições definidas entram no início de cada mês: Integração, Assentamento Rural ou Vila / Cidade, Controle abaixo de, Acesso ao Mercado abaixo de, população abaixo de ou pelo menos, e a mesma Província, Área, Região ou Mercado de um local escolhido (tudo desligado no início; terras tomadas que as atendem entram sozinhas). O mod nunca os escolhe por conta própria. A partir do mês seguinte, novas edificações, Oficiais de Justiça e edificações públicas guardam cada um uma vaga por mês para esses locais, que contam 1,5 vez mais na ordem; uma edificação ainda precisa se pagar no mesmo prazo. Locais na frente de batalha e os excluídos não iniciam nada por enquanto. Onde rebeldes com mais da metade do progresso reúnem um décimo da população, essa prioridade e as tarefas de crescimento do conselho ficam suspensas, mas a construção comum pode continuar (a marca fica). A lista mostra o Controle e o Acesso ao Mercado de cada local, seu estado (“Em obras”, “Aguardando”, “Frente”, “Rebeldes”, “Não é seu”), o que o mod iniciou ali neste mês e pagou, e até onde seus candidatos de edificação chegaram; abaixo, o total do mês. “Ver no mapa” muda para o Modo de Mapa “Locais a desenvolver”.

## 11. Direitos Urbanos

- <strong>Direitos Urbanos</strong> (ligado): concede direitos de indústria, no máximo um por ano, usando influência política, dentro dos direitos existentes, vagas, leis e da reserva da capital. Direitos existentes nunca são revogados. Desligar cancela as concessões ainda não feitas.
- <strong>Direitos de mercado</strong> (desligado; só com a opção acima ligada): acrescenta direitos de mercado onde o acesso ao mercado medido é insuficiente, classificados separadamente da indústria.
- <strong>Direitos Urbanos recomendados</strong>: “Recomendar Direitos Urbanos” dá uma consulta somente de leitura dos melhores locais para direitos de indústria, mercado, O.C.R., alimento, educação e porto, e de melhorias de um direito existente. Não concede nem gasta nada; “Abrir Direitos Urbanos” abre o painel normal do jogo, onde valem a confirmação e o preço do jogo.
