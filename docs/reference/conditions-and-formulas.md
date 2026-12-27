---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Technical Reference"
chapterCode: "R1"
chapterLead: "Exact conditions, formulas, thresholds, and edge cases"
refBadges: [{"cls": "is-cadence", "text": "Code-verified specification"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "Covers sections 1–16"}]
---

# Exact Conditions, Thresholds & Formulas


This reference lists the exact gates, formulas, defaults, cooldowns, and exception rules used by **Economy Automation** so you can predict — or verify — every decision the mod makes.

::: tip Note on game-rule values
Values such as trade upkeep, minting inflation, market access distance factors, and R.G.O. cost scaling are read dynamically from the active game defines at runtime. The numbers shown below reflect unmodified EU5 1.4; if another mod changes those defines, Economy Automation adapts automatically.
:::

## 1. Cadence, Triggers & Automation Handoff {#cadence}

<FlowChart kind="loop" />

### Review Schedule

| Loop | Frequency | What it evaluates | Key gating condition |
| --- | --- | --- | --- |
| **Monthly full review** | 1st of every month | All enabled steps (PMs, buildings, R.G.O.s, control, markets, roads, upgrades, urbanization, canals/wharfs, public buildings, tariffs, trade orders, market trade, close/subsidize/demolish, balance, credit, Urban Rights, cabinet, navy) | Master switch `Build and improve automatically` is **ON** |
| **Construction Review (extra)** | Daily (`bp_api_cadence_mode = 1`, default) / On completion (`2`) / Monthly only (`0`) | Ordinary profitable buildings only (never R.G.O.s or long-term projects) | **Days 2–20 (after day-1 monthly review)**; `treasury ≥ gold_to_keep + typical_cost` AND `remaining_monthly_budget ≥ typical_cost`. Applies from next month |
| **Production Methods** | Weekly (every 7 days) + immediately on enable | Working owned buildings, slot by slot | Runs even during debt or war |
| **War-start maintenance** | Instant (day war starts / joined) | Military maintenance jumps to configured **War** share | Taxes, minting, and court cost still update monthly |

### Vanilla Automation Taken Over

Every monthly review (and immediately when a setting is toggled) switches off the matching vanilla automation while the mod owns that step:

| Mod setting (ON) | Vanilla automation switched OFF |
| --- | --- |
| Master switch (`Build and improve automatically`) | `Buildings`, `Auto-Expand Buildings` |
| `R.G.O. Expansion` OR `What to build = Marked` | `R.G.O.`, `Auto-Expand R.G.O.` |
| `Production Methods` | `Production Methods` |
| `Close and Reopen` | `Close and Open Buildings`, `Subsidize Buildings` |
| `Overall Balance` | `Balance`, `Automated Minting`, per-estate auto-tax |
| `Credit Management` | `Credit Management` |
| `Export Tariffs` | `Tariffs` |
| `Market Trade` | Per-market `Trade` automation for managed markets |
| `Cabinet` (`Cabinet` / `Filling Empty Seats`) | `Cabinet` (and `Cabinet Members` while filling seats) |
| `Shipbuilding` (under Maritime Presence) | `Navy construction` |

### `What to build = Marked` Mode

Setting **Conditions to Build → What to build** to `Marked` (`bp_api_marked_only`) switches the mod into a strict player-directed mode:

| Aspect | Behavior in `Marked` mode |
| --- | --- |
| **What IS built** | Only buildings and R.G.O.s marked **Auto-Expand** in the vanilla UI. Marks are read during review; construction starts on the following review |
| **Skipped checks** | Profitability, payback period, input shortage checks, and per-market start caps are **ignored** |
| **Still enforced** | `Gold to keep`, workers (+ promotion window), monthly budget, and engine construction eligibility |
| **What is STOPPED** | Unmarked expansions/new buildings, first buildings in a market, control (Bailiffs), markets, roads, urbanization, upgrades, canals/wharfs, public buildings, demolition |
| **Purpose accounts** | Stop saving; previously reserved account balances are released back to ordinary treasury funds *(except the Court Automation account)* |
| **R.G.O. interaction** | Marked R.G.O.s are built by the mod even if `R.G.O. Expansion` is OFF; vanilla `R.G.O.` and `Auto-Expand R.G.O.` stay OFF |
| **Grow First** | A rural location marked as Grow First does **not** wait to become a Town |
| **Unchanged systems** | Production methods, trade, tariffs, trade orders, close/reopen, finances, and automatic Urban Rights continue as configured |

### Reversibility Rules

- Turning a switch or the master switch **OFF** restores **only** the vanilla automations the mod itself turned off.
- **Export Tariffs OFF**: restores pre-mod values (any value that was neither `0` nor the tariff cap is reset to `0`).
- **Close and Reopen OFF**: removes mod subsidies immediately and reopens mod-closed buildings (retries monthly if the game blocks reopening).
- **Market Trade OFF**: returns mod-managed markets to vanilla automation while keeping active trades; markets you disabled manually remain off.
- **Treasury & Debt**: when the master switch is OFF, the mod starts nothing and only finishes releasing items it took over.

---

## 2. Production Methods {#production-methods}

<FlowChart kind="pm" />

Evaluated weekly across every working owned building (including buildings on foreign territory, which can be excluded by type only). Locked vanilla methods are **not** skipped; exclude types under **By Type → Methods** or locations under **Excluded Locations**.

### Switch Threshold Formula

A building with multiple method slots is evaluated independently slot by slot. A slot switches to `best_method` if and only if:

```text
best_profit > current_profit + max(0.02, 0.10 × max(|best_profit|, |current_profit|))
```

Buildings currently earning `0` profit are still checked and switch whenever a profitable method exists.

### Input Shortage Gate

An input good is treated as **short** when BOTH hold in that market:

- Market shortage **`> 5%`**
- Market stockpile **`< 12 months`** of demand (`bp_api_stock_months = 12`)

| Case | Rule |
| --- | --- |
| **Normal building** | Methods using a short input that the current method does **not** already use are excluded |
| **Stalled building exception** | A building standing idle for lack of inputs, with no unshortaged better method, may switch to a method whose input is short but **not completely exhausted** |
| **No shortage table yet** | Immediately after loading a save, switches wait until the monthly shortage table is built |

### Ramp Throttle (6-Table Memory)

To prevent dozens of buildings from shifting onto the same scarce input simultaneously:

- Any input that was short in **any of the last 6 monthly shortage tables** is throttled per `(market, good)`.
- Between the first two tables, at most **1 building** may switch into that input.
- In subsequent tables, switches are capped at the number that **spare supply** can cover.

---

## 3. Building Expansion, New Buildings & Ranking Formula {#buildings}

<FlowChart kind="buildings" />

### Expansion Eligibility & Safety Gates

**Base candidate**: owned producing building, profitable, fully staffed, below max level, not under construction, with **at least 3 months** of profit records.

**Expected monthly value**: current profit per level minus any profit decline observed over the last 3 months. (While the long-term payback extension is active, the falling trend is cut off after **8 quarters**.)

Every single gate below must pass to start 1 level:

| Gate | Exact condition |
| --- | --- |
| **Engine permission** | Game allows construction; location has free level capacity counting levels under construction |
| **Building level limit** *(optional, default OFF)* | Total building levels including construction underway `≤ Supported Building Levels`. Existing excess is never demolished; level-replacing upgrades, markets, roads, and R.G.O.s are unaffected |
| **Payback** | Summed value over `base_payback_months + extension_months` **`≥ price`**. Always uses **whole profit** (never discounted by `Value of Profit outside the Treasury`) |
| **Inputs** *(skipped in `Marked` mode)* | At least one PM has sufficient inputs in the market, AND no working owned building of the same type in that market earns zero/negative profit due to missing inputs |
| **Building materials** | Waits **only** when a construction material is short in the market **and** its stockpile cannot be read. If stockpile is readable, construction proceeds (drawing from stockpile) |
| **Workers** | `unemployed + promotions_within(months_allowed_for_promotion)` **`≥ new_level_staffing`** (default window: `24` months; `0` checks current unemployed only) |
| **Budget** | `price ≤ treasury - gold_to_keep` AND `price ≤ remaining_monthly_budget` |
| **Start caps** | `≤ starts_per_market` (default `6`, range `1–20`), **1 per location**, **50 total / month** |
| **Location safety** | Still owned and **not on a war front** (Section 5) |

### Ranking Multiplier Formula

All candidates that pass the gates are started in descending order of:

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

| Factor | Exact definition & default |
| --- | --- |
| **TreasuryFactor** | `treasury_share + (1 - treasury_share) × non_treasury_weight`, where `treasury_share = (profit × control × location_rate) / profit`. Default `non_treasury_weight = 100%` (Growth), `70%` (Balanced), `30%` (Cautious) |
| **ControlFactor** | Weighted by `Value of Control` (default `70%`): at `100%`, multiplies by `control`; at `0%`, ignores control |
| **ShortageBonus + EmploymentBonus** | `1 + shortage_weight × output_shortage_share + employment_weight × (eligible_unemployed / max_eligible_this_month)` (default `0%` each; additive, not multiplied) |
| **GrowFirst / Places to Grow** | `× 1.5` |
| **WarGoods** | `× 1.5` when at war **or** `War Preparation` is ON, for buildings making a good used by your units that is short in the market |
| **PipelineSaturation** | Soft same-market curve (`bp_diversity_effects.txt`, rank-only): `scale = max(3, floor(market_location_count × 0.02) + 1)`; `factor = max(0.4, scale / (scale + queued_levels))`. First project with no queued pipeline keeps `1.0` |
| **ScarceLabor** | Lowers rank when taking scarce workers (rank-only; safety gates unchanged) |
| **MaterialStockBalance** *(default OFF)* | Boosts profitable projects supplying pressured construction materials; penalizes overstocked outputs or expensive scarce inputs (rank-only) |
| **Explicit overrides** | Types set to **First** always sort ahead of ordinary candidates. **Excluded** types, buildings, and locations are removed before ranking |

### New Buildings & First Building in a Market

| Type | Default | Candidate rule | Value formula | Limit / Cooldown |
| --- | --- | --- | --- | --- |
| **Proven types (New Buildings)** | ON | Any profitable, full-staff building with 3m records in a market (even at max level or expansion OFF) unlocks other owned locations in the **same market** (highest control searched first when control weight `> 0`) | `min(proven_profit_per_level, engine_expected_profit)` | Up to **3 other locations** per type per market |
| **First building in a market** | ON | Proven type becomes candidate in **another market** where you own **0** of that type (foreign buildings allowed), only if output is short and inputs suffice with the proven PM | `0.5 × min(proven_profit_per_level, engine_expected_profit)` | **1 place/type**, **3/month** total; **3-month cooldown** after completion per `(market, type)` |

---

## 4. R.G.O., Roads, Upgrades, Urbanization, Canals & Public Accounts {#extra-construction}

<FlowChart kind="urban" />

### R.G.O. Expansion & Enhancement Buildings

- **R.G.O. Expansion** (default ON, mode `Upstream only`; optional `Growth and food`):
  - `Upstream only`: expands owned R.G.O.s producing an input that your buildings lack in the market, where full with unemployed peasants.
  - `Growth and food`: also considers profitable R.G.O.s and food shortages.
  - Competes in the **same monthly budget, labor, and start-cap pool** as buildings. Real cost is estimated from live defines (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) with a safety margin.
- **R.G.O. Enhancement Buildings** (default OFF): dedicated investments (e.g. Lumbermills) evaluated independently of `R.G.O. Expansion` by real R.G.O. output, full staffing, upkeep, supply, and construction delay.

### Roads (default ON, max 1/month)

No road starts while a mod-started road is still under construction.

- **Eligibility**: `market_access < 75%`, own building profit `≥ 0.5`, and a land neighbour (never across a strait) with higher market access.
- **Proximity edge cost (`bp_road_edge_cost`)**:

| Topography of edge | Speed factor | Road proximity cost (`16 / speed`) |
| --- | --- | --- |
| Flatland (or Plateau → Plateau) | `1.000` | `16.00` |
| Plateau → non-Plateau | `0.875` | `≈ 18.29` |
| Hills / Wetlands | `0.750` | `≈ 21.33` |
| Mountains | `0.500` | `32.00` |

- **Gain & Rank**: `gain = higher_proximity - edge_cost - lower_proximity` (must be **`≥ 1`**). Ranked by `gain × lower_tax_base / distance`.
- **Payback & Materials**: expected cost must pay back within `Investments in Control: payback (years)` (including long-term extension). Waits when lumber, masonry, or sand stockpile is empty (`bp_api_road_goods_months = 0`). Downgrades railroad to the next lower road type if steel is missing or short.
- **Funding**: paid from the Base road account (if Base share = `0`, requires `≥ 100 ducats` above `gold_to_keep`).

### Upgrades (default ON, max 1/month)

Highest level first; **not valued by profit**. Starts only if cost fits above `gold_to_keep`, within construction budget share, and within remaining monthly budget, and the next type's construction materials are not short. **Defensive buildings** (Stockade → Castle and beyond) upgrade **only while `War Preparation` is ON**.

### Urbanization — Town / City / Megalopolis (default ON, 1 at a time)

| Step | Population gate | Notes |
| --- | --- | --- |
| Rural → **Town** | **`10,000`** *(`5,000–50,000`; `Grow First` exempt)* | Blocked if **any** owned Town is below `30,000` people, OR province Towns+Cities `≥ ceil(province_locations / 5)` (doubled when province avg pop `≥ 40k`; `0` when avg pop `< 10k`) |
| Town → **City** | **`30,000`** *(read dynamically if another mod lowers it)* | — |
| City → **Megalopolis** | **`400,000`** | Capital acting as City at Market Center only |

- **Hard exclusions**: gold, silver, iron, lumber, wool, spices, mercury; mountains; control below threshold (default `40%`); river food RGOs; (except Grow First) rural settlements with a Bailiff or a profitable rural-only building. Never urbanizes when market food would enter deficit.
- **Cash gate** (`free_treasury + urbanization_account`):

| Target rank | Not paid in last 10 years | Paid within last 10 years |
| --- | --- | --- |
| Town | `max(1,200, 2 × last_cost)` | `1.5 × last_cost` |
| City | `max(4,400, 2 × last_cost)` | `1.5 × last_cost` |
| Megalopolis | `max(16,000, 2 × last_cost)` | `1.5 × last_cost` |

### Canals, Wharfs & Bridges (Canals/Wharfs ON, Bridges OFF; 1/month)

- **Pound Lock Canal**: City with `development ≥ 20` on a river, lake, or coast.
- **Wharf**: coastal Town (ranked by distance to capital, market access, harbor quality).
- **Requirements**: `local_control ≥ 30%` and price `≤` construction budget share.
- **Bridges** (default OFF): built at river locations with a road when enabled.

### Public Building Accounts & Manual Public Buildings

Exact location scoring formulas (`bp_np_stage_order`):

| Account (default share) | Target formula |
| --- | --- |
| **Education** (`5%`; Balanced `10%`) | `population × clamp((100 - literacy) / 100, 0.1, 1.0) × effect_size` |
| **Food Production** (`5%`) | `population × (1 + clamp((|consumption| - production) / max(|consumption|, 0.001), 0, 1)) × effect_size` |
| **Food Storage** (`5%`) | `population × (1.5 if province_food_percentage ≥ 80% else 1.0)` |
| **Health** (`5%`) | `population × effect_size × (2.0 if disease_present else 1.0)` |
| **Faith** (`5%`) | `population × non_state_share_weight × effect_size` where weights are `0.875` (`<25%` state), `0.625` (`<50%`), `0.375` (`<75%`), `0.17` (`<90%`), `0.05` (`<99%`), `0.01` (`≥99%`). Requires `has_any_convertable_pops` |

- Account-funded builds do **not** count toward `Public Buildings: Per month` (default `1`, range `0–10`) and continue even when `Per month = 0`.
- Setting a type to `Excluded` blocks both manual and account-funded builds.
- **Monasteries** (Orthodox / Miaphysite): paid in Religious Influence keeping `≥ keep_influence`, 1 at a time, counted toward `Per month`.

---

## 5. Treasury, Monthly Budget, Purpose Accounts, Debt & War {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Gold to Keep & Monthly Budget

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

Unspent monthly budget carries over to the next month up to **1 typical construction cost**.

### Purpose Accounts

| Account | Default share | Target cap | Pause condition |
| --- | --- | --- | --- |
| **Base** (Roads, Markets, Urbanization, Control) | `20%` (`0–50%`) | `1.05 ×` next target | Halved if surplus `< 5%` of income; `0` (frozen) in deficit, bankruptcy, heavy debt, or war below reserve |
| **Education / Food / Health / Faith** | `5%` each (`0–30%`) | `1.05 ×` next target | Reduced when tight; `0` in crisis |
| **Court** *(only with Court Automation mod)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Only saves while that mod requests funds |

- **Combined cap (`bp_api_frame_cap`)**: default **`60%`** (range `30–90%`). If enabled shares exceed the cap, every account scales proportionally by `cap / sum`.
- **Base allocation priority**: accounts whose target is reachable within **12 months** go first (nearest target first, with remaining gap reduced by **15% per month waited**), then targets within **36 months**. Any leftover returns to ordinary profit buildings.

### Long-Term Investment Extension

Extends building payback months by `+ext` (and control/market payback years by `+ext / 12`), up to **`+180 months`** (`+15 years`):

| Condition | Effect on extension |
| --- | --- |
| `year < 1800` AND `no loans` AND `balance ≥ 0` AND `3mo_avg ≥ 0` AND `typical_cost ≤ 1 month income` AND `treasury > reserve + typical_cost` | **`+12 months / month`** (cap `180`) |
| Any loan exists | **Reset to `0`** |
| Exactly one of current / 3-month average balance is negative | **Hold** |
| Both current and 3-month average balance are negative | **Drop `-12` to `-36 months`** |
| `year ≥ 1800` OR insufficient treasury | **Halve** |

### Spend Early in a Deficit *(default `0` = off)*

When set above `0`, `balance < 0`, and treasury will reach `0` within that many months: `gold_to_keep` drops to **1 month of expenses** and payback rises to **at least `120 months`**.

### Debt Tiers *(while `Also build while in debt` is OFF)*

| State | Behavior |
| --- | --- |
| `balance > 0` AND `debt ≤ 12 × monthly_surplus` | Debt amount is added to `gold_to_keep` (borrowed gold is never spent). Payback capped at **`36 months`**. Only ordinary buildings & R.G.O.s start |
| `debt > 12 × monthly_surplus` OR `(debt > 0 AND balance ≤ 0)` | **All new construction halts**. Production methods keep switching |
| **Credit Management ON** | Government Bonds do **not** count toward the debt halt; their amount is added to `gold_to_keep` instead |

### War Rules

- **Minimum war reserve**: `1.5 × (army + navy + fort + mercenary maintenance) + 6 × monthly_deficit`. If maintenance cannot be read yet, no construction starts.
- **Frontline**: own locations within **distance 50** of an enemy border, OR besieged/occupied own locations and their immediate neighbours. No buildings, R.G.O.s, upgrades, urbanization, markets, control buildings, or roads start on the frontline.

---

## 6. Trade, Export Tariffs, Operations, Balance & Credit {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Export Tariffs (ON, monthly)

Sets each good's export tariff to `0` or the country tariff cap (`max_tariff`):

| Purpose | Cap applied when | Default assignment |
| --- | --- | --- |
| `Construction` | Short in own-centered market, OR used in construction with stockpile `< 3` months demand | Construction materials |
| `Prevent shortages` | Short in own-centered market | Food |
| `Tariff revenue` | Exported from an own market | All other goods |
| `Excluded` | Never touched by the mod | Manual selection only |

### Trade Orders (ON, monthly)

- **Import orders**: construction good, insufficient without imports, stockpile `< 1` month demand. Max **2 new orders/run**. Capacity adjusts **±1/month**. Cancelled after **2 consecutive runs** with no shortage or no trade (**180-day** cooldown after no-trade cancel).
- **Pre-order lookahead** (ON by default): started buildings mark their construction materials for **60 days**; treated as short when `stockpile < max(5, 3 × demand)` and `local_supply < 1.1 × demand + 1`.
- **Default min profit**: `bp_defines.txt` sets new Trade Order default minimum profit to **`0`** (vanilla `0.25`) regardless of toggle.
- **Export orders** (default OFF): surplus `> max(1, 0.1 × demand)`, stockpile `≥ 3` months, free merchant capacity `≥ 1`, max **2/month**. Min profit floor `0.25` (2 consecutive misses → shrink by `1` or cancel + `180-day` cooldown). Food gate: stockpile `≥ 50%` and non-negative balance (cancels `< 25%`). War military-goods gate: stockpile `≥ 6` months.

### Market Trade (ON, monthly)

Covers own-centered markets, capital market, and any market where you hold **`≥ 0.1` Trade Capacity** (including foreign-centered markets):

- Up to **3 shortage imports/month/market** (construction, buildings, pops).
- Remaining capacity runs profitable arbitrage; unprofitable trades are cancelled.
- Player trade orders are untouched.
- No new/growing trades with markets centred in countries at war with you, embargoing you, or isolated (capital market excepted).

### Close/Reopen, Subsidies & Demolition (ON, monthly)

| Step | Exact condition | Limit |
| --- | --- | --- |
| **Close** | 3 consecutive loss months, output not short, not a 1-step input to a short good, not currently subsidized, no essential local non-goods effect | Up to **3 buildings / month** |
| **Reopen** | Closed `≥ 3` months AND (output or 1-step downstream becomes short, OR building makes no good) | Also applies to player-closed buildings |
| **Subsidies** *(requires Close/Reopen ON)* | Continuously losing money, output (or 1-step downstream) short, inputs sufficient. New subsidies allowed only while total `≤ 25%` of monthly surplus (none in deficit month). Ends when shortage stops, building profitable at full staff, or deficit month | Reviewed globally (player subsidies included) |
| **Demolish** | Above location's current limit AND (3m loss OR `≥ 3m` closed). **Never at war** | **1 level / month** |

### Overall Balance & Credit Management (ON)

| Lever | Exact rule |
| --- | --- |
| **Estate taxes** | Moves **`5%`** of max tax (`1%` near target; jumps directly to max if satisfaction `≥ target + 0.02`). Target satisfaction: **`50%`** normal, **`40%`** tight/in debt, **`0%`** when `debt ≥ 10 × tax_base` |
| **Minting** | `+1%` while minting inflation `≤ allowed_cap` (default **`0%` / month**, range `0–0.5%`). On overshoot: drops immediately by excess (`≥ 1%`) and holds **1 year** |
| **Court cost** | Hysteresis (default): pays `100%` when Gov Power `< 55` until `≥ 65` (or `≥ 55` while in debt), else `0%`. Smooth mode (OFF): closes `50%` of gap toward `60` monthly |
| **Military maintenance** | Peace **`50%`**, Alert **`75%`** (neighbour rival/rivalled-by, or hostile neighbour / 1 sea zone away), War **`100%`** (instant on war day, or in peace if `War Preparation` ON) |
| **Credit Management** | Automatic mode borrows when **BOTH** last month AND 12-month average are negative AND `treasury < 2 × min(|last|, |avg|)` (exception: single deficit if a repeat would exceed estate loan capacity). Takes estate loan if 1 suffices, else bonds (max **`3 / month`**). Redeems **1 dearest affordable bond/month** in non-deficit months |

---

## 7. Control, New Markets, Relocation, Priority Locations & Urban Rights {#territory}

<FlowChartOps kind="markets" />

### Control — Bailiffs (ON, max 1/month)

```text
added_tax_base = min(1 - max_control, max(0, prox_source - prox) × 0.0075 + control_bonus) × potential_tax_base
value          = added_tax_base - upkeep
```

- Upkeep must be **`≤ 50%`** of monthly surplus.
- Payback must fit `Investments in Control: payback (years)` (default **`20`**, range `5–100`, plus `extension / 12`).
- **Local & Naval Governors** are **always manual** (never planned or built by the mod; existing ones count in control/road/market calculations).

### New Markets & Market Relocation (both OFF by default)

Both use a 3-way switch: `Off` / `Show Recommendations` / `Automatic`.

| Feature | Candidate & eligibility | Cost & payback | Cooldowns & safety |
| --- | --- | --- | --- |
| **New Market** | Serves regions with `market_access < 50%`. Evaluates up to **8 sites** (Town/City or `MA < 25%`, no Market Attraction treaty). Gains **`≥ 6` locations** and beats estimate error | Est. `(250 + 5 × monthly_income) × (1 + inflation) × max(0.10, MA)`. When saving: payback within **`0.5 × control_payback_years`** (or full years if cash already held) | Max **1/year**. **5-year** site cooldown (waived if MA drops from `≥25%` to `<25%`). Blocked if rebellion `> 50%` progress & `≥ 10%` pop, or frontline |
| **Market Relocation** | Evaluates own markets 1 by 1 (2–4 months each). Moves centre to best own Town/City gaining tax base × control × MA, leaving **`≥ 6` locations** | `800 × (1 + inflation)` saved in Market account (`2×` cost above reserve if Base share = `0`). Must repay price + lost buildings within `control_payback_years` | Capital market **never** moved. **5-year** lock after create/move. **1-year** global cooldown between any create/move |

When both are set to `Automatic`, the next new market saves first **only if reachable within 36 months of saving** (`bp_bs_far_reach`); otherwise relocation proceeds.

### Grow First & Places to Grow

- Reserves **1 slot/month each** for new buildings, Bailiffs, and public buildings, plus **`× 1.5` ranking multiplier** (payback gates unchanged).
- Rural **Grow First** builds nothing else there until upgraded to Town (unless in `Marked` mode or in debt).
- Paused (marks retained) while a rebellion past **`50%` progress** has **`≥ 10%`** local pop support.

### Urban Rights (ON; Market Rights OFF)

Grants industrial rights up to **1/year** within Political Influence (`≥ 95`), existing rights, slots, laws, and capital reserve. Never revokes existing rights. Includes a read-only recommender across all 6 categories (industrial, market, RGO, food, education, port).

---

## 8. Cabinet & Maritime Presence {#optional-systems}

<FlowChartOps kind="cabinet" />

### Cabinet *(default OFF, up to 20 of 81 actions)*

Default 17-action priority order (`bp_cab_s1`–`bp_cab_s17`, nomadic countries omit action 67):

| # | Action | Start | Stop | Urgent / Rush | Default seats |
| --- | --- | --- | --- | --- | --- |
| 1 | Strengthen Government | `< 52` *(tribes `< 36`)* | `56` *(tribes `44`)* | `30` *(tribes `20`)* | — |
| 2 | Stabilize Country | `< 0` | `2` | `-25` | — |
| 3 | Recovery Effort | Prosperity `≤ -10%` | `0%` | — | `2` |
| 4 | Rebel Crackdown | Progress `≥ 50%` | `40%` | `≥ 75%` *(no stall rest)* | — |
| 5 | Appease Estate | Satisfaction `< 45%` | `50%` | — | — |
| 6 | Integrate Province | Conquered province | Integrated | — | `10` |
| 7 | Increase Control | `max - control ≥ 10%` | Reaches max | — | `1` *(country)* |
| 8 | Settle Tribesmen | `≥ 1,000` tribesmen | `< 500` | — | — |
| 9 | Promote Culture | Non-core province | Core *(or `95%`)* | — | `1` |
| 10 | Promote Religion | Below target share | `95%` | — | `2` |
| 11 | Reduce War Exhaustion | `3` war / `6` peace | `< 2` | `8` | — |
| 12 | Reduce Inflation | `≥ 2%` | `1%` | — | — |
| 13 | Alleviate Concerns | Available | — | — | — |
| 14 | Study Institutions | Province needs institution | — | — | — |
| 15 | Encourage Urbanization | Eligible town/province | — | — | — |
| 16 | Diplomatic Endeavors | Available | — | — | — |
| 17 | Develop Province | Priority / high-value | — | — | `10` |

- **Allocation**: assigns 1 seat per active job top-down before giving a 2nd seat. Urgent thresholds preempt order.
- **Stall cooldown**: `Strengthen Government`, `Stabilize Country`, `Rebel Crackdown`, `Reduce War Exhaustion`, and `Reduce Inflation` rest **1 year** if no improvement after 1 year (waived when Urgent or rebellion `≥ 75%`).
- **Appease Estate tax rule**: while mod controls taxes, only appeases estates that stay `< 25%` satisfaction even at minimum tax.
- **Promote Migration (`by_32`)**: default pulls toward Town closest to `30k` pop (5-year rest if stalled or ineligible); optional mode pulls toward largest free capacity.
- **Minister hiring (ON)**: selects best eligible character by relevant ability + cabinet efficiency + traits. Hires a courtier when PI `≥ 30` (max 1/month). Optional **Prioritize Crown Characters** (OFF).

### Maritime Presence *(default OFF, delegated fleets only)*

<FlowChartOps kind="navy" />

- **Target**: `90` presence over a **60-month** horizon; prioritizes sea provinces by control tax-base gain → own-market trade → foreign trade (if enabled).
- **Rough seas**: skips seas where attrition exceeds port repair unless marked **Priority** (`Calm waters only` keeps calm zones).
- **Damaged ship split**: detaches ships into a separate fleet if any ship is **`< 50%`** strength OR fleet average is **`< 90%`** (`0%` disables splitting). Repaired fleets for rough seas launch **mid-month** to arrive by the 1st.
- **Admirals**: Diplomacy primary + speed, upkeep, and sea repair traits. Ruler & heir **excluded** by default (`Include` / `Prioritize` opt-in). Optional annual replacement when score gap `≥` threshold (suggested `20`, range `10–50`).
- **Shipbuilding & caps**: default weights **`Light 100 / Galley 0 / Heavy 0`** (optional galley fallback when light unavailable; never transports). Max **`50%`** monthly sailor regen for delegated fleets, **`50%`** sailor reserve after build/upgrade, **`100%`** minimum navy maintenance during peace patrols. All patrols, orders, upgrades, and admiral changes pause during war or `War Preparation`.

---

## Live Code Constants & Scoring Weights {#live-constants}

Extracted directly from the active MOD code.

| Parameter | Value | Source |
| --- | --- | --- |
| `bp_urb_w_ma` — Market Access | **`3`** | `bp_cycle_effects.txt:530` |
| `bp_urb_w_prox` — Proximity | **`2`** | `bp_cycle_effects.txt:531` |
| `bp_urb_w_river` — Urbanization (river) | **`1`** | `bp_cycle_effects.txt:532` |
| `bp_urb_w_harbor` — Urbanization (harbor) | **`2`** | `bp_cycle_effects.txt:533` |
| `bp_urb_w_flat` — Urbanization (flatland / terrain) | **`0.5`** | `bp_cycle_effects.txt:534` |
| `bp_urb_w_rgo` — R.G.O. | **`1`** | `bp_cycle_effects.txt:535` |
| `bp_urb_w_city` — Urbanization (Town → City) | **`2`** | `bp_cycle_effects.txt:536` |
| `bp_urb_w_prov_food` — Urbanization (province food) | **`1.5`** | `bp_cycle_effects.txt:537` |
| `bp_urb_min_control` — Control (min) | **`40%`** | `bp_cycle_effects.txt:538` |
| `bp_urb_min_score` — Urbanization (min score) | **`2`** | `bp_cycle_effects.txt:539` |
| `road_cost_flat` — Proximity (flat road) | **`16.0`** | `bp_cycle_effects.txt:516` |
| `road_cost_plateau` — Proximity (plateau road) | **`18.3`** | `bp_cycle_effects.txt:516` |
| `road_cost_hills` — Proximity (hills / wetlands) | **`21.3`** | `bp_cycle_effects.txt:516` |
| `road_cost_mountains` — Proximity (mountains) | **`32.0`** | `bp_cycle_effects.txt:516` |
| `bp_road_access_max` — Market Access (road max) | **`75%`** | `bp_cycle_effects.txt:509` |
| `bp_road_gain_min` — Proximity (road min gain) | **`1`** | `bp_cycle_effects.txt:517` |
| `bp_road_budget_min` — Treasury (road min no acct) | **`100`** | `bp_cycle_effects.txt:520` |
| `div_scale_coeff` — Buildings (saturation coeff) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Buildings (saturation scale min) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Buildings (saturation floor) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Control / Proximity | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Treasury (account target margin) | **`5%`** | `bp_cycle_effects.txt:341` |
| `bp_bs_bank_months` — Treasury (priority horizon mo) | **`12`** | `bp_cycle_effects.txt:304` |
| `bp_bs_far_months` — Treasury (far horizon mo) | **`36`** | `bp_cycle_effects.txt:338` |
| `bp_phase_thin` — Treasury (thin surplus) | **`5%`** | `bp_cycle_effects.txt:368` |
| `bp_phase_long_startup` — Treasury (thin acct factor) | **`50%`** | `bp_cycle_effects.txt:371` |
| `bp_fn_reads` — Buildings (unrecorded reads/mo) | **`24`** | `bp_cycle_effects.txt:499` |
| `bp_fn_work` — Buildings (unrecorded pairs/mo) | **`600`** | `bp_cycle_effects.txt:500` |
| `bp_fn_max` — Buildings (unrecorded starts/mo) | **`1`** | `bp_cycle_effects.txt:501` |
| `bp_fn_every` — Buildings (unrecorded cadence mo) | **`6`** | `bp_cycle_effects.txt:502` |
| `order_min_profit` — Trade (order min profit) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Trade (export profit floor) | **`0.25`** | `bp_cycle_effects.txt:330` |
| `bp_api_order_xfood` — Trade (food export stock) | **`50%`** | `bp_cycle_effects.txt:332` |
| `bp_api_order_xwar` — Trade (war export stock mo) | **`6`** | `bp_cycle_effects.txt:333` |
| `bp_pm_short_min` — Production Method (shortage min) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Market (exempt stock mo) | **`12`** | `bp_cycle_effects.txt:76` |
