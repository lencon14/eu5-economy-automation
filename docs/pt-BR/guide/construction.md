---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Especificação"
chapterCode: "03"
chapterLead: "Expansões, novas edificações, O.C.R., estradas, melhorias, urbanização, canais e desembarcadouros."
glanceKey: "construction"
---

# Edificações, Construção e O.C.R.

<FlowChart kind="buildings" />

### Em Resumo: Regras de Edificações, Estradas, Urbanização e Canais

| Recurso | Limite / Fórmula Exata | Teto / Limite |
| --- | --- | --- |
| **Ampliação de edificações** | Lucrativa, equipe cheia, `≥ 3m` de registro, retorno total `≥ preço` | `6/merc`, `1/loc`, `50/mês` |
| **Trabalhadores e promoção** | `desempregados + promoções_em(24 m) ≥ vagas` | `0` = só desempregados hoje |
| **Saturação na fila** | `max(0.4, scale / (scale + na_fila))` (`scale ≥ 3`) | Curva suave só na ordem |
| **Novas edificações (comprov.)** | Mesmo mercado, maior controle antes (`peso ctrl > 0`) | Até `3` outros locais |
| **1ª edificação num mercado** | Outro mercado com `0` próprias, falta na saída, `0.5×` valor | `1/tipo`, `3/mês`, pausa `3m` |
| **Estradas** | `AM < 75%`, lucro `≥ 0.5`, custo `1–50/mo (def. 5)`, ganho `≥ 1` | `1/mês`, sem estreitos |
| **Vila / Cidade / Megalópole** | Pop `30k` / `400k`; ouro `1.200 / 4.400 / 16.000d` (10a) | Sem Vila `< 30k` para novas |
| **Canais / Desemb. / Pontes** | Canal: Cidade `desenv ≥ 20`; Desemb.: Vila costeira; `controle ≥ 30%` | `1/mês`; Pontes OFF |


<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_braz_por.jpg" alt="Página de edificações" caption="Página de edificações" />

<ZoomShot src="/screenshots/rgo_braz_por.jpg" alt="O.C.R." caption="O.C.R." />

::: tip Referência Técnica
Condições exatas, fórmulas, limites e casos especiais: [Regras de Obras, Fórmula de Ordem e Obras Extras](/pt-BR/reference/conditions-and-formulas#buildings) · [Diagnóstico e Soluções](/pt-BR/reference/troubleshooting) · [Compatibilidade e API (v6)](/pt-BR/reference/api-and-compatibility)
:::

## 3. Ampliação de edificações

### Candidatos

suas edificações produtoras lucrativas, com trabalhadores completos, abaixo do nível máximo, sem obra em andamento e com três meses de registros de lucro. A marca de expansão automática do jogo não muda nada aqui, a não ser com “Marcado” do próximo parágrafo.

### Só o que foi marcado

com “O que se constrói” em “Marcado” (página “Edificações”, “Condições de obra”; “Tudo” no início), o mod só inicia as edificações e O.C.R. que você define como expansão automática no jogo, dentro da reserva, dos trabalhadores e do orçamento do mês. Elas não precisam dar lucro; o retorno e os inícios por mercado não são verificados. As marcas só são lidas nas análises enquanto “Marcado” está escolhido, e a construção começa na análise seguinte. Nada mais é construído: nem expansões ou edificações novas sem marca, nem controle, mercados, estradas, urbanização, aprimoramentos, canais e desembarcadouros, edificações públicas ou destruição. As contas da seção 7, exceto a da corte, param de poupar e liberam o saldo. As O.C.R. marcadas passam a ser construídas pelo mod mesmo com “Expansão de O.C.R.” desligada, e um local prioritário rural não espera virar vila. Métodos de produção, comércio, tarifas, pedidos, fechamento e reabertura, as etapas do Tesouro e os Direitos Urbanos automáticos seguem como configurados. O jogo pode avisar que a expansão automática dele está desativada: deixe assim. Voltar a “Tudo” devolve a cada etapa sua própria configuração, e as marcas deixam de contar.

### Valor

*(ganho esperado por mês)*

o lucro da edificação. Se o lucro caiu nos últimos três meses, o valor cai na mesma medida.

<strong>Um nível só começa se tudo valer</strong>:

- O jogo permite a construção (nível máximo, Tesouro e demais verificações do jogo). Há vaga no nível máximo desse tipo no local, contando as obras em andamento.
- “Respeitar limite de edificações” (desligado por padrão): não adicionar níveis acima dos Níveis de Edificação Suportados, inclusive os em construção. Níveis excedentes existentes não são removidos; aprimoramentos de substituição e investimentos sem novos níveis não são afetados.
- Retorno: o valor somado ao longo de “Retorno máximo (meses)” alcança o preço. O valor é o lucro inteiro, sem desconto por “Valor do Lucro fora do Tesouro”. O prazo configurado é o básico; a extensão automática está na seção 7.
- Insumos: pelo menos um método de produção da edificação tem todos os seus insumos em quantidade suficiente no mercado, e nenhuma das suas edificações ativas desse tipo no mesmo mercado está sem lucro por falta de insumos. Isso não é verificado nas edificações iniciadas com “Marcado”.
- Materiais: uma edificação só espera quando um material está em falta no mercado e seu estoque não pôde ser lido. Com uma leitura do estoque, ela segue (a obra consome o estoque).
- Trabalhadores: desempregados do local mais os promovidos dentro de “Meses previstos para promoção” preenchem o novo nível.
- Orçamento: o preço cabe acima da reserva e no que resta do orçamento deste mês (seção 7).
- Quantidade: inícios por mercado até o valor configurado, 1 obra por local e no máximo 50 por mês no total.
- Lugar: o local ainda é seu e não está numa frente de guerra (seção 7).

### Ordem

aprovados iniciam na ordem do valor por ducado de preço, multiplicado por:

- Parte que chega ao Tesouro: posição × (parcela que chega ao Tesouro + parcela restante × “Valor do Lucro fora do Tesouro”). A parte que chega ao Tesouro é lucro × controle × taxa do local.
- Controle: posição × controle, ponderado por “Valor do controle”.
- Falta: posição × (1 + “Valor de reduzir faltas” × parcela de falta da mercadoria que produz).
- Emprego: posição × (1 + “Valor do emprego” × parcela de desempregados que poderiam trabalhar ali; o maior do mês conta como cheio).
- “Equilíbrio de materiais e estoques” (desligado por padrão): favorece projetos lucrativos que fornecem materiais de construção sob pressão e reduz a posição de mercadorias já em excesso e de edificações que exigem insumos escassos e caros. As verificações de retorno, trabalhadores e orçamento não mudam.
- Local prioritário (seção 10): posição × 1,5.
- Em guerra, ou com “Preparação para a guerra” ligada: posição × 1,5 para as edificações que produzem mercadorias usadas por suas unidades e em falta no mercado.
- Projetos já na fila no mesmo mercado reduzem a posição dos semelhantes (nunca abaixo de 40%), e edificações que tomariam trabalhadores escassos ficam mais abaixo. As verificações não mudam.
- Tipos em “Primeiro”: antes dos outros. Tipos em “Excluído” e edificações excluídas uma a uma não são candidatos.

## 4. Novas edificações

### Tipos comprovados

*(“Novas edificações”, ligado por padrão)*

uma edificação lucrativa, com trabalhadores completos e três meses de registros num mercado prova que seu tipo compensa nesse mercado, também quando não pode ser ampliada (no nível máximo, ou com a ampliação desligada para seu tipo ou para essa edificação). O mesmo tipo vira candidato em até três outros locais seus desse mercado com trabalhadores. Seu valor é o lucro real por 1 nível dessa edificação, no máximo o que o jogo espera no novo local; verificações e ordem são as da ampliação. Se “Valor do controle” não é 0%, os locais com mais controle são buscados primeiro.

### Primeira edificação

*(“Primeira edificação num mercado”, ligado por padrão)*

um tipo comprovado num mercado vira candidato a ser construído como 1ª edificação noutro mercado onde você não tem nenhuma edificação desse tipo (edificações de outros países podem existir). Só quando, com o método de produção da edificação comprovada, sua produção falta nesse mercado e os insumos bastam. 1 local por tipo, no máximo 3 por mês. O valor é metade do lucro por 1 nível da comprovada (no máximo o que o jogo espera no novo local), e as verificações são as da ampliação. Nesse mercado, a próxima 1ª edificação do mesmo tipo só vem 3 meses depois de esta ficar pronta; os outros tipos não esperam.

## 8. Etapas extras de construção (ligadas por padrão, exceto as edificações de melhoria de O.C.R., as pontes e a permissão das edificações públicas)

- <strong>Expansão de O.C.R.</strong> (ligada; “O que se expande” é “Apenas insumos” ou “Crescimento e alimento”): Apenas insumos expande as suas O.C.R. que produzem um insumo que falta às suas edificações no mercado, onde estão completas e há camponeses desempregados. Crescimento e alimento considera também O.C.R. lucrativas e faltas de alimento. As expansões elegíveis competem com as edificações pelo mesmo orçamento mensal, trabalhadores e vagas de construção. A parte que chega ao Tesouro é a renda por nível mostrada pelo jogo; o restante do lucro conta pelo “Valor do Lucro fora do Tesouro” na ordem; o retorno é verificado com o lucro inteiro. Desligada, o mod não inicia nenhuma O.C.R. e deixa as duas configurações de automação de O.C.R. do jogo como você as definiu; o jogo então expande as O.C.R. se elas estiverem ligadas. Com “O que se constrói” em “Marcado”, veja a seção 3.
- <strong>Edificações de melhoria de O.C.R.</strong> (desligado): investimentos dedicados, como madeireiras, avaliados pela produção real da O.C.R., trabalhadores completos, manutenção, oferta e atraso de construção. Mesmo orçamento e classificação das outras edificações; independente de “Expansão de O.C.R.”.
- <strong>Estradas · Padrão</strong>: uma estrada por vez; enquanto uma iniciada pelo mod está em construção, a próxima é escolhida e se poupa para ela. Candidatos: locais com acesso ao mercado abaixo de 75%, lucro das suas edificações de pelo menos 0,5 e um local vizinho seu com acesso ao mercado maior (nunca do outro lado de um estreito). A ordem é quanto a estrada até esse vizinho melhora a proximidade do mais baixo (com o terreno, tipo de estrada e velocidade de propagação atuais, ganho mínimo de 1) × a base fiscal do mais baixo ÷ a distância. Só se constrói, e só se poupa para, uma estrada cujo preço esperado volta dentro de “Investimentos em Controle: retorno (anos)”, contado como nos Oficiais de Justiça (seção 5). Uma estrada espera enquanto faltam madeira, alvenaria ou areia no mercado dela; onde não há aço ou ele está em falta, constrói-se o tipo de estrada logo abaixo em vez de uma ferrovia. O dinheiro sai da conta de estradas (seção 7), e a estimativa é corrigida pelo valor realmente pago. Sem conta, só com 100 ducados ou mais acima da reserva. <strong>Melhores rotas</strong> Constrói todas as estradas das rotas que dão a melhor Proximidade a partir da capital, dos governadores e de outras fontes, e o melhor Acesso ao Mercado a partir dos centros de mercado, mesmo que não valham o custo. <strong>Malha completa</strong> Constrói primeiro as “Melhores rotas” e depois uma estrada entre todos os outros pares de locais vizinhos seus. Os dois últimos modos ignoram o retorno. Limite mensal de 1 a 50 trechos, 5 por padrão. É possível desativar a substituição de estradas antigas.
- <strong>Aprimoramentos</strong>: um aprimoramento por mês para o tipo seguinte, maior nível primeiro, se o preço couber acima da reserva, dentro da proporção do orçamento de construção e do que resta do orçamento do mês, sem falta de materiais do tipo seguinte. Não é avaliado pelo lucro. Tipos em “Excluído” não são aprimorados. Edificações Defensivas (de Paliçada a Castelo e além) só são aprimoradas com “Preparação para a guerra” ligada: não dão lucro e custam manutenção.
- <strong>Edificações públicas</strong> Tipos permitidos e prioritários dividem o limite mensal de 0 a 10 inícios (padrão 1), incluindo conselhos pagos com a conta de controle. Prioridades passam antes dos projetos lucrativos e os demais usam o saldo. Educação, alimentos, saúde e fé podem construir com suas contas sem permissão individual mesmo com o limite em 0. Exclusões continuam válidas. Limite total, trabalhadores e fundos são comuns, incluindo a manutenção das obras em andamento. <strong>Construir para o contingente</strong> (desligado por padrão) O modo automático considera a base fiscal e o consumo de contingente mesmo sem regulares. Use 1× para a referência do jogo ou 0× só para o exército atual. Uma meta fixa substitui esse cálculo. Após dois meses de déficit, o mod verifica trabalhadores, bens, custos, exclusões e limites. Você controla o recrutamento.
- <strong>Mosteiros</strong>: constrói Mosteiros Ortodoxos e Mosteiros Miafisistas (pagos com Influência Religiosa, não com ouro), uma obra por vez. Só quando há o preço mais “Influência Religiosa a manter”. Contam para “Por mês” de “Edificações públicas”.
- <strong>Elevação a vila e cidade</strong>: eleva um local em um nível (Assentamento Rural → Vila → Cidade; a capital como cidade no centro de mercado → Megalópole). No máximo uma começa por mês; pode haver uma em obras, mais uma a cada 100 locais seus (no máximo quatro), e uma por província. Uma vila vira cidade com 30 mil habitantes, e uma cidade vira Megalópole com 400 mil, mas só quando nenhuma vila puder virar cidade ou nenhuma tiver podido começar em um ano. Ordem das vilas: o número de níveis de edificação que cabem no local (habitantes, desenvolvimento, acesso ao mercado), menos o ouro perdido por mês (os níveis de O.C.R. que não cabem em uma vila e as edificações só rurais; 1 ducado conta como 1 nível), mais um rio e um porto natural; os locais cuja província ficaria sem alimento vêm depois dos demais. Ordem das cidades: o acesso ao mercado, com os locais abaixo de 65% depois dos demais. Uma província tem no máximo uma vila ou cidade a cada cinco locais (arredondando para cima; o dobro se os locais dela tiverem em média 40 mil habitantes ou mais, nenhuma se a média for inferior a 10 mil). O alimento do mercado precisa cobrir a perda, pela média dos últimos 12 meses, e o estoque precisa durar 24 meses. Primeiro vão os locais cujo mercado tem o vidro, a alvenaria e a madeira; depois os que têm pelo menos metade e, por fim, os demais. Um mercado em que faltam só tem um de cada vez. Uma elevação parada há 6 meses, ou que leva mais que o dobro do prazo, não conta mais como em obras. Exceto o local prioritário, continuam rurais: os assentamentos com ouro, prata, cavalos ou ferro; os que têm um Oficial de Justiça; aqueles onde uma vila teria espaço para menos de um nível de edificação; os que perderiam pelo menos tanto quanto trazem; e aqueles cuja matéria-prima falta no mercado, ou faltaria com uma vila (só bens usados por obras, edificações, estradas ou unidades; basta um estoque para 12 meses). A página “Urbanização” diz de cada local o que ele espera ou por que fica. O local cuja vez está próxima não recebe edificações novas até lá (no máximo 24 meses). O local prioritário vem antes de todos e pode passar do limite em um. O dinheiro sai das contas de vilas e de cidades (seção 7); se só restar uma vaga, ela fica com a conta que não começou a última. Começa com 700 para uma vila, 2.500 para uma cidade e 8.800 para uma Megalópole, ou com 1,1 vez o último custo desse nível; com menos onde o jogo já permite o nível a um preço menor. Além disso, o Tesouro fora a reserva e as outras contas precisa ter 1.200, 4.400 ou 16.000 (ou 1,1 vez o último custo; a conta guarda o que falta), para que um custo acima da conta não gaste a reserva.
- <strong>Canais e desembarcadouros</strong>: um por mês: Canal com Eclusa numa cidade com desenvolvimento 20 ou mais à beira de rio, lago ou costa, desembarcadouro numa vila costeira; primeiro os mais próximos da capital e com melhor acesso ao mercado (desembarcadouros também pela qualidade portuária). Exige 30% de controle local e um preço dentro da proporção do orçamento de construção. Pontes vêm desligadas por padrão; com “Pontes” escolhido (página “Edificações”, “Canais e desembarcadouros”), elas também são construídas em locais à beira de rio com estrada. Essa é a ordem básica. A prioridade vai aos projetos que, com a mão de obra prevista e as rotas melhores, devem aumentar a base tributária o suficiente para cobrir construção e manutenção. Sem trabalhadores previstos, outro local com pessoal disponível passa à frente. Os locais que você priorizou são preservados.
