---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Technical Reference"
chapterCode: "R3"
chapterLead: "Compatibility & API (v6)"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "Dynamic define reading"}, {"cls": "is-on", "text": "Court Automation ready"}]
---

# Mod Compatibility & External API (v6)


## 1. Dynamic Game-Rule & Overhaul Compatibility

Economy Automation avoids hard-coding balance numbers whenever the engine exposes them:

- **Live defines**: trade capacity upkeep, levy satisfaction threshold, max intrinsic disease resistance, minting inflation factor, cabinet skill modifier, market distance & attraction rules, road propagation speeds, R.G.O. cost scaling, naval attrition/repair thresholds, and maximum sailor storage are read dynamically via `define:` values.
- **Dynamic building effects**: modded building types and altered vanilla effects are inspected at runtime (`bp_fx_*`, `bp_wt_*`) to classify education, food, storage, health, faith, fort, maritime presence, and control buildings automatically.
- **Rank thresholds**: if another mod lowers the population required to upgrade a Town to a City below `30,000`, the mod adapts dynamically once observed.
- **Known limitation**: avoid combining with other **automated construction** mods that compete for the same treasury and construction slots. Mods altering the **Military Objectives** panel may conflict with automated patrol creation (you can create patrols manually and delegated fleets will still join them).

## 2. Court Automation Integration

When the companion mod **Court Automation** is active:

- The decision opens a combined window (**Economy and Court Automation: Settings**) with an extra **Court** page.
- A dedicated **Court** account (default **`15%`**, range `0–30%`) is added alongside Roads, Markets, Urbanization, Control, Education, Food, Health, and Faith, subject to the shared `Cap on all account shares` (`60%`).
- The Court account only saves while Court Automation requests funds (`cau_api_court_want`) and only pays for that mod via `bp_api_court_budget`.

## 3. External API Reference (`bp_api_version = 6`)

Published `bp_api_*` names are guaranteed not to be renamed or removed silently across releases. Unlisted `bp_` symbols are internal and may change without notice.

### Trigger

| Name | Scope | Meaning |
| --- | --- | --- |
| `bp_api_is_active` | `country` | True when Economy Automation is running for a human player country (`bp_api_enabled` set) |

### Read-Only Output Variables (`country`)

| Variable | Meaning |
| --- | --- |
| `bp_api_version` *(script value)* | Current API version (`6`) |
| `bp_api_base_sum` *(script value)* | Sum of `road`, `market`, `urban`, and `control` budget shares |
| `bp_api_last_built` | Constructions started during the latest review |
| `bp_api_last_spent` | Ducats spent during the latest review (including purpose and public accounts) |
| `bp_api_court_on` | `1` when the Court account is active |
| `bp_api_court_bank` | Current balance saved in the Court account |
| `bp_api_court_budget` | Amount Court Automation may spend right now (`0` in debt/shortage) |

### Key Configuration Variables (`country`)

| Variable | Default | Meaning |
| --- | --- | --- |
| `bp_api_enabled` | Unset (OFF) | Master switch (presence enables the mod) |
| `bp_api_marked_only` | Unset (OFF) | `Marked` auto-expand mode |
| `bp_api_cadence_mode` | `1` (Daily) | `0` monthly, `1` daily days 1–20, `2` when work ends |
| `bp_api_max_payback_months` | `60` | Base payback ceiling in months (`12–240`) |
| `bp_api_reserve_months` | `1` | Months of income kept in treasury (`0–24`) |
| `bp_api_reserve_min` | `50` | Minimum gold floor in ducats |
| `bp_api_non_treasury_weight` | `1` | Weight for profit outside the treasury (`0–1`, rank-only) |
| `bp_api_road_share` | `0.06` | Roads account share (`0–0.5`, Growth default) |
| `bp_api_market_share` | `0.1` | Markets account share (`0–0.5`, Growth default) |
| `bp_api_urban_share` | `0.1` | Urbanization account share (`0–0.5`, Growth default) |
| `bp_api_control_share` | `0.04` | Control account share (`0–0.5`, Growth default) |
| `bp_api_base_share` | `0.2` | Legacy combined share, kept in sync for backward compatibility |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Public account shares (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Combined cap on all non-profit accounts (`0.3–0.9`) |
| `bp_api_road_mode` | `1` (Standard) | `1` Standard, `2` Best Routes, `3` Whole Mesh |
| `bp_api_road_max` | `5` | Monthly road limit for Best Routes / Whole Mesh (`1–50`) |
| `bp_api_road_upgrade` | `1` | Replace older roads when better types unlock (`0` = new links only) |
| `bp_api_tr_turns` | `1` | Shared yearly limit for automatic Urban Rights (`1–4`) |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | Unset | Disable / switch mode for Industry, Markets, or Ports rights |
| `bp_api_tr_rgo_enabled` / `_off`, `_food_enabled` / `_off`, `_edu_enabled` / `_off` | Unset (Recommend) | Enable auto-grant or turn off R.G.O., Food, or Education rights |
| `bp_api_stock_months` | `12` | Months of stockpile exempting a shortage |
| `bp_api_debt_build` | Unset (OFF) | Build normally even while in debt |
| `bp_api_war_prep` | Unset (OFF) | War goods priority + war upkeep + castle upgrades. The mod changes military upkeep only with both Overall Balance and Military Maintenance enabled. |
| `bp_api_respect_building_limit` | Unset (OFF) | Respect Supported Building Levels |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Unset (OFF) | `2` = recommend only, other value = automatic |
| `bp_api_cab_enabled` | Unset (OFF) | Enable Cabinet automation |
| `bp_api_navy_enabled` | Unset (OFF) | Enable Maritime Presence module |
| `bp_nv_direct` | Unset (Fleet patrols) | Use Direct presence from home ports instead of sea patrols |
| `bp_nv_all_seas` | Unset (Paying seas) | Raise and hold every sea in reach up to target |
| `bp_rf_army` | Unset (OFF) | Build manpower facilities for regular army replacement |
| `bp_rf_target` | `0` (Auto) | Explicit regular army target (`0–5,000,000`; overrides auto reference) |
| `bp_rf_factor` | `1` | Automatic manpower investment multiplier (`0–3×`) |
| `bp_rf_sea_share` | `1` | Share of missing patrol fleet planned via port/sailor buildings (`0–1`) |

### Dynamic Effect Classification Lists (`bp_fx_*`)

Populated once `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, and `bp_fx_idle`.
