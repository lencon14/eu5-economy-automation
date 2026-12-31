---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Guia"
chapterCode: "06"
chapterLead: "Página de visão geral"
---

# Janela de Configurações e Listas

<ShotShowcase spec-lang="braz_por" :tabs='[{"id": "overview", "label": "Visão geral", "caption": "Visão geral", "file": "overview_braz_por.jpg"}, {"id": "buildings", "label": "Edificações", "caption": "Edificações", "file": "buildings_braz_por.jpg"}, {"id": "rgo", "label": "O.C.R.", "caption": "O.C.R.", "file": "rgo_braz_por.jpg"}, {"id": "urban", "label": "Urbanização", "caption": "Urbanização", "file": "urban_braz_por.jpg"}, {"id": "balance", "label": "Finanças", "caption": "Finanças", "file": "balance_braz_por.jpg"}, {"id": "trade", "label": "Comércio", "caption": "Comércio", "file": "trade_braz_por.jpg"}, {"id": "cabinet", "label": "Conselho de Ministros", "caption": "Conselho de Ministros", "file": "cabinet_braz_por.jpg"}, {"id": "navy", "label": "Presença Marítima", "caption": "Presença Marítima", "file": "navy_braz_por.jpg"}, {"id": "places", "label": "Locais", "caption": "Locais", "file": "places_braz_por.jpg"}]' />

<TemplateCards />

### Em Resumo: Padrões Principais e Faixas Ajustáveis

| Configuração | Padrão (Crescimento) | Faixa | Modelo: Equilibrado / Cauteloso |
| --- | --- | --- | --- |
| **Retorno máximo (meses)** | `60` | `12–240` (passo `12`) | `48` / `36` |
| **Ducados a manter (meses)** | `1` | `0–24` | `2` / `3` |
| **Mínimo de Ducados a manter** | `50` | `50–10.000` | `50` / `50` |
| **Proporção orç. construção** | `10%` | `5–50%` (passo `5%`) | `10%` / `5%` |
| **Parcela da conta Base** | `6% / 10% / 10% / 4%` | `0–50%` (passo `5%`) | `5/7/7/3%` / `3/5/5/2%` |
| **Valor do Lucro fora do Tesouro** | `100%` | `0–100%` (passo `10%`) | `70%` / `30%` |
| **Educação / Alimentos / Saúde / Fé** | `5%` cada | `0–30%` (passo `5%`) | Educ. `10%` / `5%` (resto `5%`) |
| **Teto das contas** | `60%` | `30–90%` (passo `5%`) | `60%` / `60%` |
| **Inícios por mercado e mês** | `6` | `1–20` | `6` / `6` |
| **Meses previstos para promoção** | `24` | `0–120` (passo `6`) | `24` / `24` |
| **Controle: retorno (anos)** | `20` | `5–100` (passo `5`) | `20` / `20` |
| **Edificações públicas / mês** | `1` | `0–10` | `1` / `1` |

::: tip Referência Técnica
Condições exatas, fórmulas, limites e casos especiais: [Limites Exatos, Padrões e Diagnóstico](/pt-BR/reference/conditions-and-formulas#cadence) · [Diagnóstico e Soluções](/pt-BR/reference/troubleshooting) · [Compatibilidade e API (v6)](/pt-BR/reference/api-and-compatibility)
:::

## 12. A janela de configurações

Aberta pelo painel do país: aba de conteúdo (ícone do livro) → “Decisões” → “Automatização da Economia: configurações”. Com o mod separado Automação da Corte no jogo, ela é aberta com “Automatização da Economia e da Corte: configurações”, e a mesma janela tem também a página “Corte”. Ela se esconde enquanto o menu do jogo está aberto e volta quando ele é fechado.

- A engrenagem no canto superior esquerdo, “Construir e melhorar automaticamente” (desligado), liga ou desliga o mod inteiro. Uma linha diz se ele está em execução e se a dívida segura a construção; enquanto só se constrói o que foi marcado, diz também quantas marcas leu da última vez.
- Cada página tem seus itens à esquerda e a “Explicação” à direita. Uma engrenagem dourada significa que o item está a cargo do mod; clique nela para ligar ou desligar o item. O rótulo ao lado diz quem faz o trabalho agora (o mod ou o jogo). Clique num item para ver à direita a explicação, as configurações e o que está excluído dele. A engrenagem junto ao nome de uma página é dourada quando o mod faz algum trabalho dessa página.
- “Usar as configurações recomendadas” volta as chaves e os números aos valores recomendados e encerra a delegação de todas as frotas. Permanecem as escolhas por tipo, por edificação e por mercadoria, quem decide cada assento do conselho, e os locais (locais a desenvolver e suas condições, locais e mercados excluídos, as províncias marítimas marcadas “Priorizar” ou “Excluído”). A automação do jogo é desligada nas tarefas que o mod assume e devolvida nas que ele deixa de fazer. “Restaurar a automação do jogo” só aparece enquanto ainda está desligada alguma automação do jogo que uma versão anterior desligou.
- Desligar o mod devolve o que ele tomou: a automação do jogo que desligou, os mercados, as tarifas de exportação, as edificações fechadas e seus subsídios. “Delegar” continua marcado em cada frota, e o mod segue com elas quando você o liga de novo.
- As configurações de saves que já usavam uma versão anterior não mudam, exceto estas: “Tomar empréstimo com o Tesouro abaixo de” passa de 50 para “Automático”, seus próprios pedidos comerciais também ficam com o mod onde “Pedidos Comerciais” está ligado, e os Governadores não são mais construídos. “Realocação de mercados” começa com o valor que “Novos mercados” tinha. A parcela “Base” vira “Estradas”, “Mercados”, “Urbanização” e “Controle”; se você a tinha mudado, a página “Finanças” diz uma vez como ela foi dividida.

Entre parênteses, abaixo: o valor recomendado e o intervalo que você pode definir com −/+.

### Visão geral

- “Estado atual”: uma linha por item, com quem cuida dele agora e o que foi iniciado neste mês; clique numa linha para abrir a página dela. “Construção agora”: enquanto a dívida detém ou limita a construção, o motivo e quando volta ao normal.
- “Modelo”: Crescimento (retorno 60 meses, manter 1 mês, proporção do orçamento de construção 10%, estradas 6%, mercados 10%, urbanização 10%, controle 4%, Valor do Lucro fora do Tesouro 100%), Equilibrado (48, 2, 10%, 5%, 7%, 7%, 3%, 70%), Cauteloso (36, 3, 5%, 3%, 5%, 5%, 2%, 30%). Escolher um preenche esses 8 números e as parcelas de educação (5%, 10%, 5%), alimentos, saúde e fé (5% cada), 12 números no total, e o cartão em que todos coincidem recebe “Em uso”. Quando diferem de todos os modelos, mostra “Personalizado”. Os valores recomendados são os de Crescimento.
- “Personalizado 1” a “Personalizado 3”: “Salvar” grava as configurações atuais no espaço e “Carregar” as restaura (ficam no save). Gravam-se as chaves e números, o local prioritário, os locais a desenvolver e suas condições, os locais e mercados excluídos, as províncias marítimas marcadas “Priorizar” ou “Excluído”, e as listas de tipos e de mercadorias (espaços antigos ainda carregam e não mudam as configurações que não contêm). Não se gravam as edificações excluídas uma a uma, quem decide cada assento do conselho, a cultura e a religião escolhidas para o conselho nem quais frotas estão delegadas.
- “Exportar” grava o espaço fora do save (pin_collections.txt do jogo), e “Importar” o lê para um espaço, mesmo a partir de outro save. São exportados os números, as chaves e as listas de tipos e de mercadorias. Não são exportados os locais (o local prioritário, os locais a desenvolver, o local e o tipo de uma condição de alcance, os locais e mercados excluídos, as províncias marítimas marcadas “Priorizar” ou “Excluído”) nem o nome do espaço; ao carregar, seus locais atuais são mantidos. Um espaço marcado “(sem listas)” (de uma versão anterior) mantém suas listas atuais; “(sem listas de tipos)” (gravado com outros tipos de edificação) carrega só as listas de mercadorias. O que foi exportado fica lá mesmo depois de remover o mod; isso não causa problemas.
- “Resultados”: obras iniciadas e ducados gastos até agora neste mês (dos quais, expansões de O.C.R. e estradas). Abaixo, os inícios por tarefa (projetos públicos, controle, aprimoramentos, urbanizações, mercados, canais, desembarcadouros e pontes). Depois, os ducados gastos em construção nos últimos 12 meses, separados em edificações lucrativas e o restante, e quanto se esperava, ao iniciá-las, que essas edificações lucrativas somassem por mês ao seu lucro e à Base Fiscal (estimativas, não o que ganharam; desligar o mod recomeça a contagem).

### Edificações

*(desligar detém só aquele item; as listas à direita estão na seção 13)*

- “Expansão” funciona sempre (seção 3). “Novas edificações” e “Primeira edificação num mercado” (ligados): seção 4. “Aprimoramentos” (ligado): seção 8.
- “Investimento em controle” (ligado) com seus “Investimentos em Controle: retorno (anos)” (20; 5–100, passos de 5): seção 5. Este prazo de retorno vale para controle, estradas normais e transferência de mercados. Para novos mercados, vale o prazo inteiro se já houver fundos ou metade ao poupar. Os outros modos de estradas o ignoram.
- “Canais e desembarcadouros” (ligado) com “Pontes” (desligado), “Mosteiros” (ligado) com “Influência Religiosa a manter” (0; 0–1000, passos de 10) e “Por mês” de “Edificações públicas” (1; 0–10): seção 8.
- “Métodos de produção” (ligado): seção 2. “Fechamento e reabertura”, “Subsídios” e “Destruição de níveis excedentes” (ligados): seção 9.
- “Condições de obra”: “O que se constrói” (Tudo; Marcado): seção 3. “Análise de obras” (Diária; Mensal, Ao encerrar): seção 1. Também avalia ao concluir ou cancelar a obra de uma edificação.
- “Retorno máximo (meses)” (60; 12–240, passos de 12): mais longo admite também edificações de retorno mais lento. A extensão automática está na seção 7.
- “Inícios por mercado e mês” (6; 1–20): contam ampliações, novas edificações, edificações públicas, O.C.R. e aprimoramentos.
- “Meses previstos para promoção” (24; 0–120, passos de 6): mais longo constrói também onde os desempregados ainda não bastam. Com 0, só conta os desempregados de hoje.
- “Respeitar limite de edificações” (desligado): seção 3.
- “Ordem dos candidatos”: os pesos abaixo decidem qual dos candidatos aprovados vem primeiro; nas edificações comuns, o retorno e as verificações de segurança não mudam.
- “Valor do Lucro fora do Tesouro” (100%; 0–100%): 100% ordena pelo lucro total da edificação, 0% só pela renda que chega ao Tesouro. Nas edificações comuns, O.C.R. e investimento em controle, afeta só a ordem; o retorno é verificado com o valor inteiro (seção 3). Nas edificações de melhoria de O.C.R., aplica-se ao próprio valor.
- “Valor do controle” (70%; 0–100%): 100% ordena por valor × controle, 0% ignora o controle.
- “Valor de reduzir faltas” (0%; 0–100%), “Valor do emprego” (0%; 0–100%), “Equilíbrio de materiais e estoques” (desligado): seção 3.

### O.C.R.

- “O que se expande” de “Expansão de O.C.R.” (ligada) (Apenas insumos; Crescimento e alimento) e “Edificações de melhoria de O.C.R.” (desligado): seção 8.
- “Por matéria-prima”: com a engrenagem de uma matéria-prima desligada, o mod não expande as O.C.R. dela.

### Urbanização

- Elevações e três modos de estradas na seção 8. Os seis grupos de direitos urbanos estão na seção 11.
- Configurações de “Elevação a vila e cidade”: “Urbanizar a partir da população” (5; 5–50, em milhares), “Urbanizar a partir do controle” (0%; 0–100%; com 0% não é considerado), “Valor de um rio” (0,5; 0–3), “Valor de um porto” (1; 0–4), “Manter valor da O.C.R.” (1; 0–3), “Perto da capacidade populacional” (“Como os outros”; também “Depois” e “Primeiro”), “Manter matérias-primas em falta” (ligado), “Voltar aos valores recomendados” (restaura só estes valores).

### Finanças

- Finanças no geral (OFF) · Gestão de crédito (ON) · Gasto Diplomático / Outras manutenções / Manutenção militar  ·  “Preparação para a guerra” (desligada): enquanto ligada, as edificações que produzem mercadorias usadas por suas unidades e em falta no mercado sobem de posição (× 1,5), como durante a guerra, e a manutenção militar fica nos percentuais de guerra, também na paz.
- “Ducados a manter (meses de renda)” (1; 0–24): seção 7. Mais alto mantém mais dinheiro e deixa menos para gastar. “Mínimo de Ducados a manter” (50; 50–10000): o dinheiro a manter nunca fica abaixo disso.
- “Proporção do orçamento de construção” (10%; 5–50%, passos de 5%): o limite de preço de aprimoramentos, canais e desembarcadouros, e a margem para edificações públicas e urbanização (seção 7).
- “Gastar cedo em déficit (meses)” (0 = nunca; 0–240, passos de 12): seção 7. Mais edificações, mas a dívida vem antes e cresce mais.
- “Construir também com dívidas” (desligado): ligado, não usa a regra de dívidas da seção 7 e constrói normalmente mesmo com dívidas.
- “Parcelas além do lucro”: “Estradas” (6%), “Mercados” (10%), “Urbanização” (10%), “Controle” (4%; cada uma 0–50%, em passos de 1% até 10% e depois de 5%), “Educação”, “Alimentos”, “Saúde”, “Fé” (5% cada; 0–30%) e “Teto das contas” (60%; 30–90%), o resto em passos de 5%: as contas da seção 7. Com 0, nada é guardado. Com a Automação da Corte no jogo, “Corte” (15%; 0–30%) também aparece ali. Abaixo das quatro primeiras aparecem o valor poupado e a meta, para que serve (o botão ao lado mostra o local no mapa), quanto tempo ainda falta e por que nada é guardado ou iniciado; vilas e cidades têm uma linha cada. Abaixo do teto, a soma das parcelas guardadas este mês.

### Comércio

- “Novos mercados” e “Realocação de mercados” (Desligado; Ver recomendações, Automático): seção 6. “Comércio dos mercados”, “Pedidos Comerciais” e “Tarifas de exportação” (ligados): seção 9.
- Configurações de “Pedidos Comerciais”: “Deixar também meus próprios Pedidos Comerciais com este mod” (ligado): seção 9. “Importar antes das construções do mod” (ligado): encomenda os materiais de uma edificação recém-iniciada antes que a demanda dela chegue ao mercado. “Travar as importações que faltam às obras” (desligado): enquanto eles faltam, outras transações não tiram o lugar dessas importações.
- “Criar também Pedidos Comerciais de exportação” (desligado): cria também pedidos de exportação para mercadorias com um excedente que não vem de importações e com pelo menos 3 meses da demanda local em estoque. Eles usam “Lucro mínimo da exportação” (0,25; de −0,5 a 1), “Parcela de alimentos para exportar” (50%; 0–100%) e “Meses de estoque de guerra” (6; 0–24).
- “Por mercadoria”: escolha para cada mercadoria seu “Fim da tarifa” (muda a cada clique) e se vale o “Pedido” (só materiais de construção). Uma coluna só pode ser mudada enquanto um item que a usa está ligado. Mercadorias com “Exportar” desligado não saem dos seus próprios mercados pelo comércio do mod (entre seus mercados ainda circulam), e o mod não faz pedidos de exportação para elas. “Importar” faz o mesmo com as mercadorias que entram nos seus próprios mercados vindas de outros mercados e com os pedidos de importação.
- “Por mercado”: para cada mercado, “Quem cuida” (quem conduz o comércio dele) e as engrenagens “Comércio” e “Realocar”. Um mercado com uma engrenagem desligada fica fora daquele item.

### Conselho de Ministros

[seção 15.](./cabinet)

### Presença Marítima

[seção 16.](./navy)

### Locais

- “Desenvolver primeiro”, “Locais a desenvolver” e “Desenvolver por condições”: seção 10.
- “Locais excluídos”: o mod não atua nos locais que você escolhe no mapa (construção, O.C.R., estradas, mercados, urbanização, Direitos Urbanos, métodos de produção, fechamento, tarefas do conselho). Na próxima revisão mensal, ele reabre ali as edificações que fechou e encerra os próprios subsídios.

## 13. Configurações por tipo e por edificação, e os últimos candidatos

As três listas à direita da página “Edificações”.

- “Por tipo”: os tipos de edificações que você possui. Filtre por nome, por botão de categoria (só aquela categoria) e com “Alterados”. As engrenagens “Expand.”, “Novo”, “Aprim.”, “Métodos” e “Fechar” excluem um tipo de um item de cada vez (uma coluna aparece enquanto o item dela está ligado).
- “Construção”, tipos produtores: “Automático” → “Primeiro” → “Excluído”. “Primeiro” amplia este tipo antes dos outros candidatos aprovados; “Excluído” o deixa fora de toda construção automática (ampliação, aprimoramento, novas edificações). “Grupo” dá a todos os tipos da mesma categoria as configurações deste tipo.
- Tipos de controle e infraestrutura (Oficiais de Justiça e afins): “Automático” ⇔ “Excluído”. Governadores Locais e Navais aparecem com “Manual” em vez de um botão: o mod nunca os constrói.
- Tipos públicos (não produtores): “Não permitido” → “Permitido” → “Prioridade” → “Excluído” (todos em Não permitido por padrão). Com “Não permitido”, as contas de educação, alimentos, saúde e fé (seção 7) ainda constroem os tipos delas; com “Excluído”, nem elas. Seção 8. As opções de reposição do exército ou portos também permitem edificações adequadas. As exclusões continuam válidas.
- “Fechamento, subsídios e destruição” em “Por edificação” (com “Fechamento e reabertura” ou “Destruição de níveis excedentes” ligado): suas edificações em estado “Fechada”, “Subsidiada” ou “Não lucrativa”. Com o botão em “Excluído”, este tipo de edificação neste local não é fechado, reaberto, subsidiado nem destruído. O mod reabre a que fechou e retira o próprio subsídio.
- “Edificações excluídas”: as edificações que você deixou fora da construção automática, uma a uma. “Remover” tira uma da lista, e o mod volta a contar com ela. “Tipos excluídos onde não há mais edificação”: tipos que você excluiu num local onde essa edificação não existe mais (nada desse tipo é construído ali); clique em um para incluí-lo de novo.
- “Últimos candidatos”: as edificações da última decisão e seu resultado. As que estão em construção também aparecem. Tipos novos num local, O.C.R., estradas, canais e outras obras não aparecem. O botão de uma linha, “Automático” ⇔ “Excluído”, vale só para este tipo de edificação neste local.
- Resultados: Não pode ser construída (verificação do jogo) / Aguardando registros / Sem valor esperado (valor 0 ou menos) / Retorno longo demais / Faltam mercadorias / Faltam trabalhadores / Adiada neste mês (aprovado, mas sem espaço por orçamento, quantidade por mercado ou obras simultâneas) / Iniciada / Em construção / Limite de edificações (“Respeitar limite de edificações” ligado, ou o local está na frente de guerra).

## [Pesquisa](./research)

Abra a lista de avanços para ver uma sugestão ou deixar o MOD atualizar a fila.
