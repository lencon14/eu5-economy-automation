---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Referência Técnica"
chapterCode: "R3"
chapterLead: "Compatibilidade e API (v5)"
---

# Compatibilidade com Mods e API Externa (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">Leitura dinâmica de defines</span>
  <span class="ea-badge is-on">Pronto para Automação da Corte</span>
</div>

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

## 3. Referência da API Externa (`bp_api_version = 5`)

Os nomes publicados `bp_api_*` têm garantia de não serem renomeados nem removidos silenciosamente entre versões. Símbolos `bp_` não listados são internos e podem mudar sem aviso.

### Trigger

| Nome | Escopo | Significado |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Verdadeiro quando a Automatização da Economia está rodando para um país humano (`bp_api_enabled` definido) |

### Variáveis de Saída Somente Leitura (`country`)

| Variável | Significado |
| --- | --- |
| `bp_api_version` *(script value)* | Versão atual da API (`5`) |
| `bp_api_last_built` | Construções iniciadas na última análise |
| `bp_api_last_spent` | Ducados gastos na última análise (inclui contas Base e Públicas) |
| `bp_api_court_on` | `1` quando a conta Corte está ativa |
| `bp_api_court_bank` | Saldo atual guardado na conta Corte |
| `bp_api_court_budget` | Valor que a Automação da Corte pode gastar agora (`0` em dívida/falta) |

### Principais Variáveis de Configuração (`country`)

| Variável | Padrão | Significado |
| --- | --- | --- |
| `bp_api_enabled` | Não definida (OFF) | Chave principal (sua presença liga o mod) |
| `bp_api_marked_only` | Não definida (OFF) | Modo `Marcado` de expansão automática |
| `bp_api_cadence_mode` | `1` (Diária) | `0` mensal, `1` diária dias 1–20, `2` ao concluir |
| `bp_api_max_payback_months` | `60` | Teto básico de retorno em meses (`12–240`) |
| `bp_api_reserve_months` | `1` | Meses de renda mantidos no Tesouro (`0–24`) |
| `bp_api_reserve_min` | `50` | Piso mínimo de ouro em ducados |
| `bp_api_non_treasury_weight` | `1` | Peso do lucro fora do Tesouro (`0–1`, só na ordem) |
| `bp_api_base_share` | `0.2` | Parcela do orçamento mensal guardada nas contas Base |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Parcelas das contas públicas (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Teto combinado de todas as contas não lucrativas (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Meses de estoque que isentam uma falta |
| `bp_api_debt_build` | Não definida (OFF) | Constrói normalmente mesmo com dívidas |
| `bp_api_war_prep` | Não definida (OFF) | Prioridade de mercadorias de guerra + manut. guerra + castelos |
| `bp_api_respect_building_limit` | Não definida (OFF) | Respeita Níveis de Edificação Suportados |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Não definida (OFF) | `2` = apenas recomendar, outro valor = automático |
| `bp_api_cab_enabled` | Não definida (OFF) | Liga a automação do Conselho de Ministros |
| `bp_api_navy_enabled` | Não definida (OFF) | Liga o módulo de Presença Marítima |

### Listas de Classificação Dinâmica de Efeitos (`bp_fx_*`)

Preenchidas quando `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand` e `bp_fx_idle`.
