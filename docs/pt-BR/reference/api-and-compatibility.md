---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Referência Técnica"
chapterCode: "R3"
chapterLead: "Compatibilidade e API (v6)"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "Leitura dinâmica de defines"}, {"cls": "is-on", "text": "Pronto para Automação da Corte"}]
---

# Compatibilidade com Mods e API Externa (v6)


## 1. Compatibilidade com Regras Dinâmicas e Overhauls

A Automatização da Economia evita fixar números de balanceamento no código sempre que o motor os expõe:

- **Defines ao vivo**: manutenção de capacidade comercial, limite de satisfação para recrutamento, resistência intrínseca máxima a doenças, fator de inflação de cunhagem, modificador de habilidade do conselho, regras de distância e atração de mercado, escalonamento de custo de O.C.R., limites de desgaste/reparo naval e estoque máximo de marinheiros são lidos dinamicamente via valores `define:`.
- **Efeitos dinâmicos de edificação**: tipos criados por outros mods e efeitos alterados do jogo são inspecionados em tempo de execução (`bp_fx_*`, `bp_wt_*`) para classificar automaticamente edificações de educação, alimentos, estoque, saúde, fé, fortes, presença marítima e controle.
- **Limites de categoria urbana**: se outro mod reduzir a população exigida para elevar uma Vila a Cidade abaixo de `30.000`, o mod se adapta dinamicamente assim que observa o valor.
- **Limitação conhecida**: evite combinar com outros mods de **construção automática** que disputam o mesmo Tesouro e vagas de obra. Mods que alteram o painel **Objetivos** podem conflitar com a criação automática de patrulhas (você pode criar as patrulhas à mão e as frotas delegadas entram nelas).

## 2. Integração com Automação da Corte

Quando o mod complementar **Automação da Corte** está ativo:

- A decisão abre uma janela combinada (**Automatização da Economia e da Corte: configurações**) com uma página adicional **Corte**.
- Uma conta dedicada **Corte** (padrão **`15%`**, faixa `0–30%`) entra junto com Base, Educação, Alimentos, Saúde e Fé, sujeita ao `Teto das contas` compartilhado (`60%`).
- A conta Corte só poupa enquanto a Automação da Corte pede fundos (`cau_api_court_want`) e só paga para aquele mod via `bp_api_court_budget`.

## 3. Referência da API Externa (`bp_api_version = 6`)

Os nomes publicados `bp_api_*` têm garantia de não serem renomeados nem removidos silenciosamente entre versões. Símbolos `bp_` não listados são internos e podem mudar sem aviso.

### Trigger

| Nome | Escopo | Significado |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Verdadeiro quando a Automatização da Economia está rodando para um país humano (`bp_api_enabled` definido) |

### Variáveis de Saída Somente Leitura (`country`)

| Variável | Significado |
| --- | --- |
| `bp_api_version` *(script value)* | Versão atual da API (`6`) |
| `bp_api_base_sum` *(script value)* | Soma das parcelas de `estradas`, `mercados`, `urbanização` e `controle` |
| `bp_api_last_built` | Construções iniciadas na última análise |
| `bp_api_last_spent` | Ducados gastos na última análise (inclui contas por finalidade e públicas) |
| `bp_api_court_on` | `1` quando a conta Corte está ativa |
| `bp_api_court_bank` | Saldo atual guardado na conta Corte |
| `bp_api_court_budget` | Valor que a Automação da Corte pode gastar agora (`0` em dívida/falta) |

### Principais Variáveis de Configuração (`country`)

| Variável | Padrão | Significado |
| --- | --- | --- |
| `bp_api_enabled` | Não definida (OFF) | Chave principal (sua presença liga o mod) |
| `bp_api_marked_only` | Não definida (OFF) | Modo `Marcado` de expansão automática |
| `bp_api_cadence_mode` | `1` (Diário) | `0` mensal, `1` diário dias 1–20, `2` ao terminar o trabalho |
| `bp_api_max_payback_months` | `60` | Teto básico de retorno em meses (`12–240`) |
| `bp_api_reserve_months` | `1` | Meses de renda mantidos no Tesouro (`0–24`) |
| `bp_api_reserve_min` | `50` | Piso mínimo de ouro em ducados |
| `bp_api_non_treasury_weight` | `1` | Peso do lucro fora do Tesouro (`0–1`, só na ordem) |
| `bp_api_road_share` | `0.06` | Parcela da conta Estradas (`0–0.5`, padrão Crescimento) |
| `bp_api_market_share` | `0.1` | Parcela da conta Mercados (`0–0.5`, padrão Crescimento) |
| `bp_api_urban_share` | `0.1` | Parcela da conta Urbanização (`0–0.5`, padrão Crescimento) |
| `bp_api_control_share` | `0.04` | Parcela da conta Controle (`0–0.5`, padrão Crescimento) |
| `bp_api_base_share` | `0.2` | Parcela combinada legada, mantida sincronizada |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Parcelas das contas públicas (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Teto combinado de todas as contas não lucrativas (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Meses de estoque que isentam uma falta |
| `bp_api_debt_build` | Não definida (OFF) | Constrói normalmente mesmo com dívidas |
| `bp_api_war_prep` | Não definida (OFF) | Prioridade de mercadorias de guerra + manut. guerra + castelos. O mod só ajusta a manutenção militar com Finanças no geral e Manutenção militar ativos. |
| `bp_api_respect_building_limit` | Não definida (OFF) | Respeita Níveis de Edificação Suportados |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Não definida (OFF) | `2` = apenas recomendar, outro valor = automático |
| `bp_api_cab_enabled` | Não definida (OFF) | Liga a automação do Conselho de Ministros |
| `bp_api_navy_enabled` | Não definida (OFF) | Liga o módulo de Presença Marítima |
| `bp_api_road_mode` | `1` (Padrão) | `1` Padrão, `2` Melhores rotas, `3` Malha completa |
| `bp_api_road_max` | `5` | Limite mensal de estradas em Melhores rotas / Malha completa (`1–50`) |
| `bp_api_road_upgrade` | `1` | Substituir estradas antigas (`0` = só trechos novos) |
| `bp_api_tr_turns` | `1` | Limite anual compartilhado de Direitos Urbanos automáticos (`1–4`) |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | Não definida | Desativar / mudar modo para Indústria, Mercados ou Portos |
| `bp_api_tr_rgo_enabled` / `_off`, `_food_enabled` / `_off`, `_edu_enabled` / `_off` | Não definida (Recom.) | Ativar concessão automática ou desligar O.C.R., Comida ou Educação |
| `bp_nv_direct` | Não definida (Patrulha) | Usar Presença direta a partir dos portos em vez de patrulhas |
| `bp_nv_all_seas` | Não definida (Só ganho) | Elevar e manter todos os mares ao alcance até a meta |
| `bp_rf_army` | Não definida (OFF) | Construir instalações de mão de obra para reposição do exército |
| `bp_rf_target` | `0` (Auto) | Meta explícita de tropas (`0–5,000,000`; substitui referência auto) |
| `bp_rf_factor` | `1` | Multiplicador automático de investimento militar (`0–3×`) |
| `bp_rf_sea_share` | `1` | Fração da frota faltante planejada com portos/marinheiros (`0–1`) |

### Listas de Classificação Dinâmica de Efeitos (`bp_fx_*`)

Preenchidas quando `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand` e `bp_fx_idle`.
