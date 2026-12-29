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
| **Construction Review (extra)** | Daily (`bp_api_cadence_mode = 1`, default) / When work ends (`2`) / Monthly only (`0`) | Ordinary profitable buildings only (never R.G.O.s or long-term projects) | **Days 2–20 (after day-1 monthly review)**; `treasury ≥ gold_to_keep + typical_cost` AND `remaining_monthly_budget ≥ typical_cost`. When work ends also fires on cancellation. Applies from next month |
| **Production Methods** | Weekly (every 7 days) + immediately on enable | Working owned buildings, slot by slot | Runs even during debt or war |
| **War-start maintenance** | Instant (day war starts / joined) | The mod changes military upkeep only with both Overall Balance and Military Maintenance enabled. Military maintenance jumps to configured **War** share | Taxes, minting, and court cost still update monthly |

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
| `Admirals` (under Maritime Presence) | `Replace Admirals` & automatic admiral training (all fleets) |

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

### Roads (default ON)

Three laying modes (`bp_api_road_mode`), plus optional older road replacement (`bp_api_road_upgrade`, default ON):

- **Standard (`1`, default)**: one road at a time; while a mod-started road is under construction, the next one is selected and saved for.
  - Eligibility: `market_access < 75%`, own building profit `≥ 0.5`, and a land neighbour (never across a strait) with higher market access.
  - Uses live terrain, road type, and propagation speeds from active game rules (`bp_road_edge_cost`).
  - Gain & Rank: proximity gain must be **`≥ 1`**. Ranked by `gain × lower_tax_base / distance`.
  - Payback & Materials: expected cost must pay back within `Investments in Control: payback (years)` (including long-term extension). Waits when lumber, masonry, or sand stockpile is empty (`bp_api_road_goods_months = 0`). Downgrades railroad to the next lower road type if steel is missing or short.
  - Funding: paid from the **Roads** account (if Roads share = `0`, requires `≥ 100 ducats` above `gold_to_keep`).
- **Best Routes (`2`)**: lays every road on the routes that give the best Proximity (from capital, governors, and other sources) and Market Access (from market centers), ignoring payback.
- **Whole Mesh (`3`)**: lays Best Routes first, then a road between every remaining pair of neighbouring owned locations, ignoring payback.
- **Monthly limit** (`bp_api_road_max`): applies to Best Routes and Whole Mesh (default **`5`**, range **`1–50`**).

### Upgrades (default ON, max 1/month)

Highest level first; **not valued by profit**. Starts only if cost fits above `gold_to_keep`, within construction budget share, and within remaining monthly budget, and the next type's construction materials are not short. **Defensive buildings** (Stockade → Castle and beyond) upgrade **only while `War Preparation` is ON**.

### Urbanization — Town / City / Megalopolis (default ON)

Starts at most **1 location / month**; concurrent upgrades capped at **`1 + floor(owned_locations / 100)`** (max **`4`**), and **`1` per province**. A stalled upgrade (**6 months** without progress, or **2×** its normal build time) stops counting toward the cap. The place whose turn is near pauses new buildings for up to **`24 months`**.

| Step | Population gate | Notes |
| --- | --- | --- |
| Rural → **Town** | **`5,000`** *(`5,000–50,000`; `Grow First` exempt)* | Province Towns+Cities `< ceil(province_locations / 5)` (doubled when province avg pop `≥ 40k`; `0` when avg pop `< 10k`) |
| Town → **City** | **`30,000`** *(read dynamically if another mod lowers it)* | Ranked by market access (`< 65%` sorted after others) |
| City → **Megalopolis** | **`400,000`** | Capital acting as City at Market Center only; waits until no Town can become a City or none could start for **1 year** |

- **Town ranking**: building level capacity room (population, development, market access) minus monthly ducats lost (`1` ducat = `1` level, default R.G.O. weight `1`) + river (`0.5`) + Natural Harbor (`1`); food-deficit provinces sort after others. Defaults: `min_control = 0%`, `Near population capacity` (`≥ 60%`) = `As the others`, `Keep raw goods the market lacks` = ON.
- **Hard exclusions** *(`Grow First` exempt)*: `gold, silver, horses, iron`; Bailiff present; `< 1` building level room in Town; net loss; raw good lacked by market (used by construction/buildings/roads/units with `< 12m` stock).
- **Food & materials**: market food must cover the loss by its **12-month average**, with stockpile lasting **`24 months`**. Markets holding glass, masonry, and lumber go first (then ≥ half, then the rest; markets short of them upgrade one at a time).
- **Separate Town & City accounts** (cash gates use `free_treasury + matching account`):

| Target rank | Account savings threshold | Total cash gate |
| --- | --- | --- |
| Town | `max(700, 1.1 × last_cost)` *(less if game allows lower)* | `max(1,200, 1.1 × last_cost)` |
| City | `max(2,500, 1.1 × last_cost)` | `max(4,400, 1.1 × last_cost)` |
| Megalopolis | `max(8,800, 1.1 × last_cost)` | `max(16,000, 1.1 × last_cost)` |

### Canals, Wharfs & Bridges (Canals/Wharfs ON, Bridges OFF; 1/month)

- **Pound Lock Canal**: City with `development ≥ 20` on a river, lake, or coast.
- **Wharf**: coastal Town (ranked by distance to capital, market access, harbor quality).
- **Requirements**: `local_control ≥ 30%` and price `≤` construction budget share.
- **Bridges** (default OFF): built at river locations with a road when enabled.
- **Priority & staffing**: projects take priority when expected staffing and shorter routes add enough tax base to cover construction and upkeep. If the top choice has no workers in prospect, another staffed option comes first. Focus locations keep their priority.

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
- **Build for manpower** (`bp_rf_army`, default OFF): automatic mode uses tax base and estimated manpower costs even with `0` regular troops. **Investment factor** (`bp_rf_factor`, range `0–3×`, default `1×` = game reference; `0×` = current army only). An explicit **troop count** (`bp_rf_target`, `0–5,000,000`) overrides the automatic reference. Construction is considered after **2 months** of shortage, subject to workers, supplies, exclusions, and budget. Recruitment remains manual.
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

Each purpose saves into its own independent account with no cross-borrowing. Unused shares (step off, no target, or account full) stay in the ordinary building budget. Funds return to ordinary treasury when a step is switched off or after **`24 months`** without a target. Saving pauses when in deficit, while treasury keeps falling, in bankruptcy, in heavy debt, or at war below reserve (halved when surplus `< 5%` of income).

| Account | Growth / Balanced / Cautious (`0–50%`) | Target cap | Notes |
| --- | --- | --- | --- |
| **Roads** | `6%` / `5%` / `3%` | `1.05 ×` next road | Independent account |
| **Markets** | `10%` / `7%` / `5%` | `1.05 ×` next market | Shared by New Markets & Relocation |
| **Urbanization** | `10%` / `7%` / `5%` | `1.05 ×` next upgrade | Split **`3 : 1`** (Town : City) when both are short |
| **Control** | `4%` / `3%` / `2%` | `1.05 ×` next Bailiff | Independent account |
| **Education / Food / Health / Faith** | `5%` each (`0–30%`; Balanced Edu `10%`) | `1.05 ×` next target | Reduced when tight; `0` in crisis |
| **Court** *(only with Court Automation mod)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Only saves while that mod requests funds |

- **Combined cap (`bp_api_frame_cap`)**: default **`60%`** (range `30–90%`). Only accounts actively saving this month count; if their sum exceeds the cap, every active account scales proportionally by `cap / sum`.
- **No time cutoff**: each independent account saves until its `1.05×` target is reached, however long that takes.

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
| `Tariff revenue` | Export demand reaches `1` in at least one own-centered market | All other goods |
| `Excluded` | Never touched by the mod | Manual selection only |

### Trade Orders (ON, monthly)

- **Import orders**: construction good, insufficient without imports, stockpile `< 1` month demand. Max **2 new orders/run**. Capacity adjusts **±1/month**. Cancelled after **2 consecutive runs** with no shortage or no trade (**180-day** cooldown after no-trade cancel).
- **Pre-order lookahead** (ON by default): started buildings mark their construction materials for **60 days**; treated as short when `stockpile < max(5, 3 × demand)` and `local_supply < 1.1 × demand + 1`.
- **Default min profit**: with this mod alone, `bp_defines.txt` sets new Trade Order default minimum profit to **`0`** (vanilla `0.25`) regardless of toggle; another mod can override this default.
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

### Overall Balance (OFF) · Credit Management (ON)

Enable this to let the mod set taxes, minting and upkeep. Existing saves keep their choices. Borrowing and repayment are independent of Overall Balance. Turning the cog off restores game automation if the mod disabled it. Select manual control to set the values yourself. Opening settings in an earlier version may have saved a previous choice. Choose the rows before turning on Overall Balance. The checked rows are used when the mod takes over. Initial controls can change immediately. Turning a row off leaves its last value in place.

| Lever | Exact rule |
| --- | --- |
| **Estate taxes** | Default satisfaction targets are 50% normally and 40% in austerity. Set separate targets by estate. If long-term protection is on, the initial 25% floor applies even in heavy debt. The tax step is 5% of the maximum. The austerity target is limited to the normal target. Select an estate to set its own targets. The others use the common values. The lower of the two applies in austerity. Recovery margin 2% While recovering, allow this much above current satisfaction, up to the goal. The protected minimum takes priority. Heavy debt target 0% Shared across estates when debt exceeds 10 times the tax base. The protected minimum still applies. Max tax increase in heavy debt 100% |
| **Minting** | `+1%` while minting inflation `≤ allowed_cap` (default **`0%` / month**, range `0–0.5%`). On overshoot: drops immediately by excess (`≥ 1%`) and holds **1 year** |
| **Court cost** | Monthly adjustment aims for 60 government power, closing 50% of the gap after accounting for the trend without court spending. The old 55–65 switch remains selectable. The default reduction in a lasting deficit is 5 points. The default floor is 50, except for tribal cohesion. In countries with taxation disabled, court spending has no effect. |
| **Military maintenance** | Peace 50% · Alert 75% · War 100% · Each checked item follows its peace, alert or war rate. Preparation uses the war rate. Alert conditions · Neighbouring rival, Hostile neighbour, Hostile or rival one sea zone away A land threat affects the army and forts. A threat across one sea zone affects the navy. If off, either affects all three. When a rival or hostile neighbour triggers a land alert, also alert the navy if both countries have ports, even on different seas. Otherwise forts follow the army rates, even if the army is manual. To keep a manual rate when joining a war, uncheck that expense in the mod. With the game’s budget automation off, open Economy and disable the automatic wartime increase for each expense you manage yourself (Army Maintenance, Navy Maintenance, Fort Maintenance). In peacetime, the naval minimum applies to patrols, repairs for patrol and available forces in direct mode. It requires the mod to manage the navy rate. A higher rate takes precedence. During preparation and war the wartime rate replaces the patrol minimum, even when lower. |
| **Diplomatic Spending** | The mod uses the highest rate needed for the selected goals. A target of 0 disables that protection. Turn off this gear to set the rate yourself. A lower rate can reduce the number of diplomats you keep at the next replenishment. A target of 0% sends 0.1%. Check each direct subject. Below 50, payments may fall. The austerity target cannot exceed the normal one. Subject Loyalty 55 / 50 · Diplomats to keep 1 · Monthly Diplomats 0.10 · Monthly gain when short 0.20 · Minimum while annexing 50% · Max cut 20 points |
| **Other Maintenance** | Culture 0%, food and building upkeep 100%, colonial and exploration spending 100% (50% during austerity). |
| **Credit Management** | Automatic mode borrows when **BOTH** last month AND 12-month average are negative AND `treasury < 2 × min(|last|, |avg|)` (exception: single deficit if a repeat would exceed estate loan capacity). Takes estate loan if 1 suffices, else bonds (max **`3 / month`**). Redeems **1 dearest affordable bond/month** in non-deficit months |

To set Diplomatic Spending yourself, turn off its own gear before enabling Overall Balance. You can then adjust the slider in the game. The Other Maintenance switch controls the other five expenses separately.

**Diplomatic Spending** · Cash threshold × tax base 1.5 · Use austerity below this multiple of the tax base. Double it in war. · Also economize on loans, disasters, negative stability, government power below 0.55 or low cash. The mod still checks its own reserve and deficit. · Loyalty budget in austerity 50% · Raise for loyalty during a shortfall · Off by default. With heavy debt, a lasting deficit or cash below the mod’s reserve, loyalty alone cannot raise spending unless you enable this. · When full funding could reach the goal but the austerity cap cannot, fund up to the cap. Off ignores this goal unless 50 is reachable. An explicit payment safeguard can still apply. · After cash falls below the threshold, add this multiple of the tax base before resuming normal rates. Defaults are 1.50 to enter, 1.75 to leave, doubled in war. Set zero to use one threshold. · Months of cover on recovery 24 · After a shortage, use the tight budget until the increase is affordable for this many months above the reserve and deficit thresholds. Zero disables this check.

For example, if your base capacity is 4 diplomats and the full slider adds 3, keeping 5 requires 34% (a limit of 5.02). Other goals may require more. The slider sets a limit and does not grant diplomats instantly.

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

When both are set to `Automatic`, the one that adds more income for its price saves first regardless of duration, and saving continues during the 1-year cooldown after a create or move. While saving for a new market, the mod keeps evaluating other areas and switches when another adds more value for its price. Where relocating a market will serve an area, relocation goes before a new market there.

### Grow First & Places to Grow

- Reserves **1 slot/month each** for new buildings, Bailiffs, and public buildings, plus **`× 1.5` ranking multiplier** (payback gates unchanged).
- Rural **Grow First** builds nothing else there until upgraded to Town (unless in `Marked` mode or in debt).
- Paused (marks retained) while a rebellion past **`50%` progress** has **`≥ 10%`** local pop support.

### Urban Rights (6 independent groups)

Each group is configured independently: **Industry**, **Markets**, **R.G.O.s**, **Food**, and **Education** offer `Automatic` / `Show Recommendations` / `Off`; **Ports** offers `Show Recommendations` / `Off`. Initially **only Industry is `Automatic`** and all other groups show recommendations. Automatic grants spend Political Influence (`≥ 95`), respect laws, slots, and capital reserve, never revoke existing rights, and share a yearly limit of **`1–4`** (default **`1`**). Manual grants made via the game panel do not consume the automatic quota.

---

## 8. Cabinet & Maritime Presence {#optional-systems}

<FlowChartOps kind="cabinet" />

### Cabinet *(default OFF, up to 20 of 81 actions, max 12 delegated seats)*

Only the first **12 seats** can be delegated (13th+ seats remain manual).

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

- **Patrol method**: **Fleet patrols** (default) sends delegated fleets to sea. **Direct presence** (`bp_nv_direct`) keeps delegated fleets stationed in home ports — each month, fully repaired ships add presence to priority waters up to the target without moving or splitting ships.
- **Seas to patrol**: **Only seas that pay** (default) ranks sea provinces by control tax-base gain → own-market trade → foreign trade (if enabled) and weighs gain against cost. **Every sea in reach** (`bp_nv_all_seas`) raises and holds every non-excluded sea to target (Fleet patrols cap at the game's departure threshold, normally `90`; Direct presence uses your chosen target).
- **Target**: `90` presence over a **60-month** horizon.
- **Rough seas**: skips seas where attrition exceeds port repair unless marked **Priority** (`Calm waters only` keeps calm zones).
- **Damaged ship split (Fleet patrols)**: detaches ships into a separate fleet if any ship is **`< 50%`** strength OR fleet average is **`< 90%`** (`0%` disables splitting). Repaired fleets for rough seas launch **mid-month** to arrive by the 1st.
- **Panels that open automatically**: Fleet patrols and Shipbuilding briefly open Objectives or the recruitment panel. Scheduled refreshes wait while paused (Monthly / Yearly / Off); after a settings change, a visit can start even on manual pause once settings and side panels close. Opening recruitment manually suspends orders until the next automatic setup.
- **Admirals**: Diplomacy primary + speed, upkeep, and sea repair traits. Ruler & heir **excluded** by default (`Include` / `Prioritize` opt-in). Optional annual replacement when score gap `≥` threshold (suggested `20`, range `10–50`). Suspends vanilla **Replace Admirals** and automatic admiral training for all fleets (restored on OFF).
- **Upgrades & ports**: `Ship Upgrades` (OFF) upgrades one ship at a time in own ports in peace. **`Prioritize ports and sailors`** (OFF) starts at most one port building/month; **`Ships to plan for`** (`bp_rf_sea_share`, default `100%`; `0%` = next ship only) sets how much of the missing fleet to plan for when building facilities.
- **Shipbuilding & caps**: default weights **`Light 100 / Galley 0 / Heavy 0`** (optional galley fallback when light unavailable; never transports). Max **`50%`** monthly sailor regen for delegated fleets, **`50%`** sailor reserve after build/upgrade, **`100%`** minimum navy maintenance during peace patrols. All patrols, direct presence distribution, orders, upgrades, and admiral changes pause during war or `War Preparation`. The mod changes military upkeep only with both Overall Balance and Military Maintenance enabled.

---

## Live Code Constants & Scoring Weights {#live-constants}

Extracted directly from the active MOD code.

| Parameter | Value | Source |
| --- | --- | --- |
| `bp_api_version` — API | **`6`** | `bp_api_values.txt:4` |
| `bp_api_road_share` — Urbanization | **`6%`** | `bp_share_effects.txt:17` |
| `bp_api_market_share` — Market | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_urban_share` — Urbanization | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_control_share` — Control | **`4%`** | `bp_share_effects.txt:17` |
| `bp_urb_min_pop` — Urbanization (min) | **`5`** | `bp_cycle_effects.txt:540` |
| `bp_urb_w_river` — Urbanization (river) | **`0.5`** | `bp_cycle_effects.txt:543` |
| `bp_urb_w_harbor` — Urbanization (harbor) | **`1`** | `bp_cycle_effects.txt:544` |
| `bp_urb_w_rgo` — R.G.O. | **`1`** | `bp_cycle_effects.txt:542` |
| `bp_urb_min_control` — Control (min) | **`0%`** | `bp_cycle_effects.txt:541` |
| `bp_urb_town_part` — Urbanization (Town → City) | **`75%`** | `bp_urban_values.txt:4` |
| `bp_urb_city_access` — Market Access | **`65%`** | `bp_urban_values.txt:60` |
| `bp_urb_rest_months` — Urbanization | **`36`** | `bp_urban_values.txt:126` |
| `bp_api_road_max` — Proximity (road max) | **`5`** | `bp_cycle_effects.txt:574` |
| `bp_road_access_max` — Market Access (road max) | **`75%`** | `bp_cycle_effects.txt:526` |
| `bp_road_gain_min` — Proximity (road min gain) | **`1`** | `bp_cycle_effects.txt:534` |
| `bp_road_budget_min` — Treasury (road min no acct) | **`100`** | `bp_cycle_effects.txt:537` |
| `div_scale_coeff` — Buildings (saturation coeff) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Buildings (saturation scale min) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Buildings (saturation floor) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Control / Proximity | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Treasury (account target margin) | **`5%`** | `bp_cycle_effects.txt:356` |
| `bp_bs_far_months` — Treasury (far horizon mo) | **`36`** | `bp_cycle_effects.txt:353` |
| `bp_phase_thin` — Treasury (thin surplus) | **`5%`** | `bp_cycle_effects.txt:385` |
| `bp_phase_long_startup` — Treasury (thin acct factor) | **`50%`** | `bp_cycle_effects.txt:388` |
| `bp_fn_reads` — Buildings (unrecorded reads/mo) | **`24`** | `bp_cycle_effects.txt:516` |
| `bp_fn_work` — Buildings (unrecorded pairs/mo) | **`600`** | `bp_cycle_effects.txt:517` |
| `bp_fn_max` — Buildings (unrecorded starts/mo) | **`1`** | `bp_cycle_effects.txt:518` |
| `bp_fn_every` — Buildings (unrecorded cadence mo) | **`6`** | `bp_cycle_effects.txt:519` |
| `order_min_profit` — Trade (order min profit) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Trade (export profit floor) | **`0.25`** | `bp_cycle_effects.txt:345` |
| `bp_api_order_xfood` — Trade (food export stock) | **`50%`** | `bp_cycle_effects.txt:347` |
| `bp_api_order_xwar` — Trade (war export stock mo) | **`6`** | `bp_cycle_effects.txt:348` |
| `bp_pm_short_min` — Production Method (shortage min) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Market (exempt stock mo) | **`12`** | `bp_cycle_effects.txt:76` |
